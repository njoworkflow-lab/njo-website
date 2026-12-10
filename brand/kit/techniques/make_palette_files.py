import json,struct,os
from PIL import Image,ImageDraw,ImageFont
K='./'  # run from brand/kit
C=[('INK','Ink','#1c1719','Primary dark: backgrounds, headlines on light'),
   ('PINK','NJO Pink','#ef3067','Accent: plaques, key numbers, eyebrows, CTAs'),
   ('PAPER','Paper','#f2eeec','Primary light background'),
   ('CREAM','Cream','#f4efec','Headlines on dark, cover plaques'),
   ('CARD','Card White','#faf7f5','Logo cards, photo frames, sticker borders'),
   ('BLUSH','Blush','#f7c9d4','Status chips, secondary plaques, soft accents'),
   ('DEEP','Deep Wine','#7a1032','Rare deep accent, print shadows'),
   ('MUTED_DARK','Mist (text on dark)','#cfc4c8','Body text on Ink'),
   ('GREY_DARK','Smoke (labels on dark)','#b8acb1','Captions, stat labels on Ink'),
   ('FOOT','Ash (footnotes)','#8c7f85','Footnotes, sources'),
   ('LINE_DARK','Hairline on dark','#3a3236','Dividers and card borders on Ink'),
   ('MUTED_LIGHT','Graphite (text on light)','#5a4f54','Body text on Paper')]
def rgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def cmyk(r,g,b):
    r,g,b=r/255,g/255,b/255;k=1-max(r,g,b)
    if k==1: return (0,0,0,100)
    return tuple(round(v*100) for v in ((1-r-k)/(1-k),(1-g-k)/(1-k),(1-b-k)/(1-k),k))
D=K+'03_Colors/';os.makedirs(D,exist_ok=True)
tok={k:{'name':n,'hex':h,'rgb':rgb(h),'cmyk_approx':cmyk(*rgb(h)),'use':u} for k,n,h,u in C}
json.dump(tok,open(D+'NJO_colors.json','w'),indent=2,ensure_ascii=False)
open(D+'NJO_colors.css','w').write(':root{\n'+''.join(f'  --njo-{k.lower().replace("_","-")}: {h}; /* {n} */\n' for k,n,h,u in C)+'}\n')
txt='NJO BUSINESS SOLUTIONS — COLOR PALETTE\n\n'
for k,n,h,u in C:
    r,g,b=rgb(h);c=cmyk(r,g,b);txt+=f'{n:26} {h.upper()}  RGB {r},{g},{b}  CMYK~ {c[0]}/{c[1]}/{c[2]}/{c[3]}\n   {u}\n'
txt+='\nCMYK values are mathematical conversions. For print, proof with the printer and pick the nearest Pantone from a physical swatch book.\nProportion guide: Ink 50-60% · Paper/Cream 25-35% · Pink 8-12% · Blush/Card ≤5%.\n'
open(D+'NJO_colors.txt','w').write(txt)
# ASE
def ase(cols):
    blocks=b''
    for k,n,h,u in cols:
        name=(n+'\0').encode('utf-16-be');r,g,b=[v/255 for v in rgb(h)]
        body=struct.pack('>H',len(name)//2)+name+b'RGB '+struct.pack('>fff',r,g,b)+struct.pack('>H',2)
        blocks+=struct.pack('>HI',1,len(body))+body
    return b'ASEF'+struct.pack('>HHI',1,0,len(cols))+blocks
open(D+'NJO_colors_Adobe.ase','wb').write(ase(C))
# swatch image
F='./02_Fonts/'  # the fonts are not in the repo: point this at a local font folder
fo=ImageFont.truetype(F+'Oswald/Oswald-Bold.ttf',40);fm=ImageFont.truetype(F+'Manrope/Manrope-Medium.ttf',24)
W=2400;im=Image.new('RGB',(W,1300),'#f2eeec');d=ImageDraw.Draw(im)
for i,(k,n,h,u) in enumerate(C):
    x=60+(i%6)*390;y=60+(i//6)*620
    d.rectangle((x,y,x+360,y+380),fill=h,outline='#d9d0cc' if h in('#f2eeec','#f4efec','#faf7f5') else None,width=2)
    r,g,b=rgb(h);c=cmyk(r,g,b)
    d.text((x,y+400),n.upper(),font=fo,fill='#1c1719')
    d.text((x,y+455),f'{h.upper()}   RGB {r} {g} {b}',font=fm,fill='#1c1719')
    d.text((x,y+490),f'CMYK ~ {c[0]} {c[1]} {c[2]} {c[3]}',font=fm,fill='#5a4f54')
im.save(D+'NJO_palette_swatches.png')
print('ok')
