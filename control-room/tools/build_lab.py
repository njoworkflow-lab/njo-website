# Builds the moving mockup (site/lab.html) from edited masterpieces.
# For each painting: the untouched original becomes the back layer; the pink object is cut out of the
# edited composite with a difference mask and becomes a front layer fixed to its place on the painting.
# Needs: originals in ORIG, composites (edit pasted on original, same size) in EDITS. python3 -I build_lab.py
import json, math, os, sys
import numpy as np, cv2
from PIL import Image, ImageFilter
ORIG='/home/user/njo-inputs/originals/'; EDITS='/home/user/njo-inputs/edits/'; SITE='/home/user/njo-website/site/'; OUT=SITE+'art/lab/'
# id, original, composite, where the eye starts (u,v), how the pink thing comes in, dark text?, text block place (css), texts
S=[
 ('pearl','pearl','pearl-comp',(0.5,0.42),'grow',False,'--top:16vh;--left:6vw;--w:24vw','Айдентика','Identity','Образ','Image','Образ, который запоминают и&nbsp;не&nbsp;путают с&nbsp;другими. Иногда хватает одной детали.','A picture people remember and never mix up with another. Sometimes one detail is enough.'),
 ('wanderer','wanderer','wanderer-comp',(0.5,0.4),'fade',True,'--top:13vh;--left:7vw;--w:26vw','Симптом 09','Symptom 09','Экспорт','Export','«Хотим выйти в&nbsp;ОАЭ и&nbsp;Саудовскую Аравию, но&nbsp;не&nbsp;знаем, с&nbsp;чего начать». Анализ рынка, локализация, выход через офисы NJO в&nbsp;регионе.','“We want to export to the UAE and Saudi Arabia but don’t know where to start.” Market analysis, localisation, entry through NJO’s offices in the region.'),
 ('haulers','haulers','h1-comp',(0.38,0.5),'fade',True,'--top:12vh;--left:7vw;--w:26vw','Симптом 04','Symptom 04','Запуск','Launch','«Есть новый продукт. Для кого он и&nbsp;нужен&nbsp;ли рынку — неясно». Сначала исследование спроса, потом запуск.','“There is a new product. For whom, and whether the market needs it, is unclear.” Demand research first, launch second.'),
 ('anatomy','anatomy','a12-comp',(0.42,0.45),'fade',False,'--top:9vh;--left:64vw;--w:26vw','Симптом 10','Symptom 10','Диагноз','Diagnosis','«Пять подрядчиков, и&nbsp;никто не&nbsp;отвечает за&nbsp;результат». Одна команда полного цикла и&nbsp;одна цифра в&nbsp;отчёте: выручка.','“Five contractors and nobody answers for the result.” One full-cycle team and one number in the report: revenue.'),
 ('babel','babel','babel-comp',(0.45,0.5),'sway',True,'--top:8vh;--left:6vw;--w:24vw','Симптом 01','Symptom 01','Охваты','Reach','«Делаем мемы, тренды и&nbsp;охваты. Как это связано с&nbsp;продажами — никто не&nbsp;знает». Сквозная аналитика и&nbsp;цели в&nbsp;выручке.','“We make memes, trends and reach; nobody knows how it links to sales.” End-to-end analytics and targets in revenue.'),
 ('scream','scream','scream-comp',(0.5,0.45),'fade',False,'--top:58vh;--left:62vw;--w:27vw','Симптом 06','Symptom 06','Отчёт','The report','«Деньги дорогие, а&nbsp;агентство отчитывается охватами». Цели в&nbsp;выручке, доле рынка и&nbsp;окупаемости бюджета.','“Money is expensive and the agency reports reach.” Targets in revenue, market share and budget payback.'),
 ('tea','kustodiev','kustodiev-comp',(0.5,0.4),'fade',True,'--top:7vh;--left:60vw;--w:28vw','Бесплатное демо','Free demonstration','Проба','A taste','Не&nbsp;верьте нам на&nbsp;слово. Драфт стратегии и&nbsp;демо медиапродакшна: 0&nbsp;₽.','Don’t take our word for it. A strategy draft and a media production demo: 0&nbsp;₽.'),
 ('bears','bears','bears-comp',(0.45,0.45),'fade',False,'--top:10vh;--left:7vw;--w:28vw','Брендинг и&nbsp;дизайн','Branding and design','Упаковка','Packaging','Нейминг, айдентика, упаковка. Упакуем что угодно. Даже это.','Naming, identity, packaging. We’ll package anything. Even this.'),
 ('bogatyrs','bogatyrs','bogatyrs-comp',(0.5,0.45),'fade',True,'--top:7vh;--left:7vw;--w:26vw','NJO в&nbsp;России · с&nbsp;2025','NJO in Russia · since 2025','Россия','Russia','Бизнес, креатив и&nbsp;технологии. В&nbsp;одной команде.','Business, creative and technology. In one team.'),
]
# Where the edit is allowed to replace the original (pixel boxes on the original, found by a strict check at 100%).
# Outside these boxes every pixel stays the original painting.
BOX={'pearl':[(700,2050,1750,2750)],'wanderer':[(2144,2708,2981,4048),(1639,1735,2224,2056)],'haulers':[(2514,33,3455,1480)],
 'anatomy':[(2610,1906,3840,2893),(1742,2223,2041,2497)],'babel':[(1860,90,2700,1250)],'scream':[(780,1080,1230,1450)],
 'tea':[(533,664,888,1134)],'bears':[(1221,1801,2543,2470)],'bogatyrs':[(939,32,1703,890)]}
# where the chapter word and the line sit on each painting (an empty part of it), and whether that part is light (dark letters) or dark (pale letters)
PLACE={'pearl':('--top:14vh;--left:6vw;--w:22vw',False,'--top:66vh;--left:6vw;--w:27vw',False),
 'wanderer':('--top:12vh;--left:13vw;--w:24vw',True,'--top:64vh;--left:7vw;--w:29vw',False),
 'haulers':('--top:11vh;--left:7vw;--w:24vw',True,'--top:70vh;--left:7vw;--w:34vw',True),
 'anatomy':('--top:17vh;--left:64vw;--w:24vw',False,'--top:62vh;--left:6vw;--w:29vw',False),
 'babel':('--top:8vh;--left:5vw;--w:22vw',True,'--top:66vh;--left:5vw;--w:30vw',False),
 'scream':('--top:60vh;--left:66vw;--w:24vw',False,'--top:62vh;--left:6vw;--w:28vw',False),
 'tea':('--top:7vh;--left:62vw;--w:26vw',True,'--top:34vh;--left:64vw;--w:26vw',True),
 'bears':('--top:9vh;--left:7vw;--w:27vw',False,'--top:66vh;--left:60vw;--w:30vw',False),
 'bogatyrs':('--top:8vh;--left:66vw;--w:24vw',True,'--top:68vh;--left:6vw;--w:30vw',False)}
def cut(orig,comp,sid):
    o=np.asarray(orig).astype(np.int16); c=np.asarray(comp).astype(np.int16)
    d=np.abs(c-o).max(-1).astype(np.float32); d=cv2.GaussianBlur(d,(0,0),2)
    keep=np.zeros(d.shape,np.float32)
    for (x0,y0,x1,y1) in BOX[sid]: keep[y0:y1,x0:x1]=1
    f=max(9,int(0.006*orig.size[0]))|1
    keep=cv2.GaussianBlur(cv2.erode(keep,np.ones((f,f),np.uint8)),(0,0),f/2)   # the box edge fades inward
    a=np.clip((d-5)/14,0,1)*keep; a=cv2.GaussianBlur(a,(0,0),1.2)
    clean=(o*(1-a[...,None])+c*a[...,None]).astype(np.uint8)
    ys,xs=np.where(a>0.04); pad=10
    x0,x1=max(0,xs.min()-pad),min(orig.size[0],xs.max()+pad); y0,y1=max(0,ys.min()-pad),min(orig.size[1],ys.max()+pad)
    rgba=np.dstack([np.asarray(comp)[y0:y1,x0:x1],(a[y0:y1,x0:x1]*255).astype(np.uint8)])
    return Image.fromarray(rgba,'RGBA'),(int(x0),int(y0),int(x1),int(y1)),Image.fromarray(clean)
def cam(ia,aspect,focus,obj,over):
    th=math.tan(math.radians(20)); D=10; vh=2*D*th; vw=vh*aspect
    if vw/vh>ia: w=vw*over; h=w/ia
    else: h=vh*over; w=h*ia
    def clampv(x,y,z):
        k=(D+z)/D; mx=max(0,(w-vw*k)/2); my=max(0,(h-vh*k)/2); return max(-mx,min(mx,x)),max(-my,min(my,y))
    zend=-2.0
    sx,sy=clampv((focus[0]-.5)*w*0.8,(.5-focus[1])*h*0.8,0)
    ex,ey=clampv((obj[0]-.5)*w*0.8,(.5-obj[1])*h*0.8,zend)
    r=lambda v: round(v,3)
    return {'fov':40,'x':[[0,r(sx)],[0.22,r(sx)],[0.82,r(ex)]],'y':[[0,r(sy)],[0.22,r(sy)],[0.82,r(ey)]],'z':[[0,0],[0.2,-0.2],[0.85,zend]]}
scenes=[]; html=[]; css=[]
for i,(sid,of,cf,focus,how,dark,place,ey_ru,ey_en,w_ru,w_en,l_ru,l_en) in enumerate(S):
    if not (os.path.exists(ORIG+of+'.jpg') and os.path.exists(EDITS+cf+'.jpg')): print('skip',sid); continue
    orig=Image.open(ORIG+of+'.jpg').convert('RGB'); comp=Image.open(EDITS+cf+'.jpg').convert('RGB')
    if comp.size!=orig.size: comp=comp.resize(orig.size)
    spr,(x0,y0,x1,y1),comp=cut(orig,comp,sid); W,H=orig.size; ia=W/H
    os.makedirs('/home/user/njo-website/control-room/plans/stills/night-2',exist_ok=True); kk=min(1,2000/max(W,H)); comp.resize((int(W*kk),int(H*kk)),Image.LANCZOS).save(f'/home/user/njo-website/control-room/plans/stills/night-2/{sid}.jpg',quality=88); comp.save(EDITS+sid+'-clean.jpg',quality=94)
    sc=min(1,2560/max(W,H)); orig.resize((int(W*sc),int(H*sc)),Image.LANCZOS).save(OUT+sid+'.webp',quality=82,method=5)
    spr.resize((max(8,int(spr.size[0]*sc)),max(8,int(spr.size[1]*sc))),Image.LANCZOS).save(OUT+sid+'-pink.webp',quality=88,method=5)
    for suf,(tw,thh) in (('',(1920,1080)),('-p',(1080,1920))):
        k=max(tw/W,thh/H); im=comp.resize((int(W*k)+1,int(H*k)+1)); cx=int(((x0+x1)/2/W)*im.size[0]); cy=int(((y0+y1)/2/H)*im.size[1])
        l=min(max(0,cx-tw//2),im.size[0]-tw); t=min(max(0,cy-thh//2),im.size[1]-thh); im.crop((l,t,l+tw,t+thh)).save(SITE+f'art/still-lab-{sid}{suf}.webp',quality=80)
    u=(x0+x1)/2/W; v=(y0+y1)/2/H; size=(y1-y0)/H; asp=(x1-x0)/(y1-y0); over=1.22
    pink={'id':'pink','src':f'art/lab/{sid}-pink.webp','alpha':True,'attach':{'to':'pic','u':round(u,4),'v':round(v,4)},'size':round(size,4),'aspect':round(asp,4),
          'opacity':[[0.36,0],[0.44,1]]}
    if how=='grow': pink['scale']=[[0.34,0.05],[0.6,1,'out']]; pink['opacity']=[[0.33,0],[0.36,1]]
    if how=='sway': pink['rot']=[[0.36,-0.1],[0.48,0.12],[0.6,-0.09],[0.72,0.1],[0.84,-0.06]]
    wcss,wdark,lcss,ldark=PLACE[sid]
    col='#2b1d14' if wdark else '#FFE4E8'
    scenes.append({'id':sid,'stills':[[0,'lab-'+sid]],'textAlpha':0.92,'camera':cam(ia,16/9,focus,(u,v),over),'cameraPortrait':cam(ia,0.5,focus,(u,v),over),
      'layers':[{'id':'pic','src':f'art/lab/{sid}.webp','depth':10,'fit':'cover','over':over},
                {'kind':'type','el':f'#{sid} .word','depth':9.7,'color':col,'opacity':[[0.2,0],[0.28,0.9],[0.45,0.9],[0.52,0]]},pink]})
    last=(i==len(S)-1)
    html.append(f'''  <div class="melt" data-from="{'opening' if not scenes[:-1] else scenes[-2]['id']}" data-to="{sid}" data-center="0.5,0.5" data-anchor="{'lantern' if not scenes[:-1] else 'pink'},0.5,0.5" aria-hidden="true"></div>
  <section class="scene chapter lab" id="{sid}" data-scene="{sid}" data-label="{w_ru}" data-label-en="{w_en}">
    <div class="beat b-word">
      <div class="say s-word">
        <p class="eyebrow" data-en="{ey_en}">{ey_ru}</p>
        <h2 class="word fit" data-en="{w_en}">{w_ru}</h2>
      </div>
    </div>
    <div class="beat b-visit{' b-last' if last else ''}">
      <div class="say s-line">
        <p class="head" data-en="{l_en}">{l_ru}</p>
      </div>
    </div>
  </section>''')
    css.append(f'#{sid} .s-word{{{wcss};{"--c:#2b1d14;" if wdark else ""}}}\n#{sid} .s-line{{{lcss};{"--c:#2b1d14;" if ldark else ""}}}')
    print(sid,'object box',(x0,y0,x1,y1),'u,v',round(u,3),round(v,3),'size',round(size,3))
open(SITE+'js/lab-scenes.js','w',encoding='utf-8').write("// Mockup sheet, generated by control-room/tools/build_lab.py. Each scene: the untouched original painting, and the one pink thing fixed to it.\nimport { SCENES as BASE } from './scenes.js';\nconst LAB = "+json.dumps(scenes,ensure_ascii=False,indent=1)+";\nexport const SCENES = [BASE[0], ...LAB];\n")
src=open(SITE+'index.html',encoding='utf-8').read()
head=src[:src.index('<div class="melt"')]; tail=src[src.index('</main>'):]
head=head.replace('<title>NJO Business Solutions: proof scene</title>','<title>NJO Business Solutions: mockup</title>').replace('</head>','<style>\n.lab .b-word{height:150vh}\n.lab .b-visit{height:150vh}\n.lab .s-line .head{font-size:calc(var(--head)*0.62);line-height:1.25}\n'+'\n'.join(css)+'\n</style>\n</head>')
tail=tail.replace('js/main.js','js/lab.js')
open(SITE+'lab.html','w',encoding='utf-8').write(head+'\n'.join(html)+'\n'+tail)
m=open(SITE+'js/main.js',encoding='utf-8').read().replace("import { SCENES } from './scenes.js';","import { SCENES } from './lab-scenes.js';")
open(SITE+'js/lab.js','w',encoding='utf-8').write(m)
print('scenes',len(scenes))
