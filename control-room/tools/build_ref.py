# Builds site/ref.html: the page that follows the reference's structure.
# Fixed frame (bar, name, chapter list), the approved opening and two camera chapters, then hero-and-sheet chapters:
# one full picture (a real masterpiece with one pink thing in it from the first frame), the chapter word and a serif
# line as ordinary page text, a pale sheet of designed cards, a melt into the next picture.
# Base: the tested frame of commit c523482 (index.html, css, main.js, scenes.js), kept under control-room/tools/ref-base/.
# Run: python3 -I control-room/tools/build_ref.py   (needs the clean edited pictures in EDITS)
import os, re, json, html as H
from PIL import Image
ROOT = '/home/user/njo-website/'; SITE = ROOT + 'site/'; BASE = ROOT + 'control-room/tools/ref-base/'
EDITS = '/home/user/njo-inputs/edits/'; ART = SITE + 'art/ref/'
os.makedirs(ART, exist_ok=True)

def q(s): return s.replace('"', '&quot;')
def T(tag, ru, en, cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} data-en="{q(en)}">{ru}</{tag}>'

# ---------- pictures ----------
# id -> (clean picture, where the eye should rest (u, v) on wide screens, light picture?)
PICS = {
 'product': ('haulers-clean', (0.5, 0.52), True), 'brand': ('pearl-clean', (0.45, 0.46), False),
 'media': ('tea-clean', (0.5, 0.5), True), 'promo': ('babel-clean', (0.52, 0.36), True),
 'diagnosis': ('anatomy-clean', (0.5, 0.56), False), 'cases': ('bookworm-clean', (0.5, 0.33), False),
 'geo': ('wanderer-clean', (0.5, 0.52), True), 'russia': ('bogatyrs-clean', (0.5, 0.36), True),
 'usha': ('astronomer-clean', (0.48, 0.5), False), 'start': ('wave-clean', (0.5, 0.5), True),
}
PU = {'product': 0.74, 'brand': 0.36, 'media': 0.56, 'promo': 0.57, 'diagnosis': 0.62, 'geo': 0.6, 'russia': 0.38, 'usha': 0.4, 'start': 0.6}
EXTRA = {'bears': 'bears-clean', 'scream': 'scream-clean', 'watch': 'nightwatch-clean'}
# painted textures for the cards: (picture, box as shares l, t, r, b)
TEX = {'sand': ('haulers-clean', (.1, .72, .7, .98)), 'sky': ('haulers-clean', (.05, .02, .6, .3)), 'dark': ('anatomy-clean', (.55, .0, 1, .4)),
       'fog': ('wanderer-clean', (.0, .45, .45, .7)), 'moss': ('bears-clean', (.0, .0, .5, .45)), 'blue': ('pearl-clean', (.42, .12, .8, .32)),
       'grass': ('bogatyrs-clean', (.0, .78, .6, 1)), 'stone': ('babel-clean', (.2, .4, .6, .7)), 'wave': ('wave-clean', (.3, .1, .75, .55)),
       'night': ('astronomer-clean', (.55, .0, 1, .35)), 'robe': ('astronomer-clean', (.5, .55, .85, .9)), 'tea': ('tea-clean', (.0, .0, .45, .3)),
       'books': ('bookworm-clean', (.0, .25, .45, .6)), 'gold': ('babel-clean', (.56, .4, .86, .7))}
import numpy as np
def grade(im, target=0.37, protect=True):
    """One tonal world for every picture, as in a gallery at evening: light paintings are brought down so that
    pale lettering reads on all of them. The pink thing is left exactly as it is."""
    import cv2
    a = np.asarray(im).astype(np.float32) / 255; lum = (a * [0.299, 0.587, 0.114]).sum(-1); m = float(lum.mean())
    if m <= target + 0.02: return im
    g = np.log(target) / np.log(m)                      # a gamma that moves the mean to the target
    l2 = np.power(np.clip(lum, 1e-4, 1), g); k = (l2 / np.clip(lum, 1e-4, 1))[..., None]
    out = np.clip(a * k, 0, 1); grey = (out * [0.299, 0.587, 0.114]).sum(-1, keepdims=True)
    out = np.clip(grey + (out - grey) * 1.08, 0, 1)
    if protect:
        hsv = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2HSV); h = hsv[..., 0].astype(int) * 2; sa = hsv[..., 1] / 255; v = hsv[..., 2] / 255
        pk = (((h >= 312) | (h <= 6)) & (sa > 0.55) & (v > 0.4)).astype(np.uint8)
        pk = cv2.morphologyEx(pk, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
        kc = max(31, int(0.02 * im.size[0])) | 1; pk = cv2.morphologyEx(pk, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kc, kc)))
        pk = cv2.dilate(pk, np.ones((9, 9), np.uint8)).astype(np.float32); pk = cv2.GaussianBlur(pk, (0, 0), 6)[..., None]
        out = out * (1 - pk) + a * pk
    return Image.fromarray((out * 255).astype(np.uint8))
info = {}
for sid, (src, focus, light) in PICS.items():
    im = grade(Image.open(EDITS + src + '.jpg').convert('RGB')); W, Hh = im.size; info[sid] = (W / Hh, focus, False)
    k = min(1, 2400 / max(W, Hh)); im.resize((int(W * k), int(Hh * k)), Image.LANCZOS).save(ART + sid + '.webp', quality=80, method=5)
    for suf, (tw, th) in (('', (1920, 1080)), ('-p', (1080, 1920))):
        kk = max(tw / W, th / Hh); r = im.resize((int(W * kk) + 1, int(Hh * kk) + 1), Image.LANCZOS)
        l = min(max(0, int(focus[0] * r.size[0]) - tw // 2), r.size[0] - tw); t = min(max(0, int(focus[1] * r.size[1]) - th // 2), r.size[1] - th)
        r.crop((l, t, l + tw, t + th)).save(SITE + f'art/still-ref-{sid}{suf}.webp', quality=80)
for name, src in EXTRA.items():
    im = Image.open(EDITS + src + '.jpg').convert('RGB'); k = min(1, 1400 / max(im.size)); im.resize((int(im.size[0] * k), int(im.size[1] * k)), Image.LANCZOS).save(ART + 'x-' + name + '.webp', quality=82)
for name, (src, (l, t, r, b)) in TEX.items():
    im = Image.open(EDITS + src + '.jpg').convert('RGB'); W, Hh = im.size
    c = grade(im.crop((int(l * W), int(t * Hh), int(r * W), int(b * Hh))), 0.27, False); k = 1200 / max(c.size); c.resize((int(c.size[0] * k), int(c.size[1] * k)), Image.LANCZOS).save(ART + 'tex-' + name + '.webp', quality=74)
for sid in PICS:  # small copies of the heroes for cards
    im = Image.open(ART + sid + '.webp'); k = 1400 / max(im.size); im.resize((int(im.size[0] * k), int(im.size[1] * k))).save(ART + 'x-' + sid + '.webp', quality=80)

# ---------- scene sheets for the stage ----------
def hero_scene(sid):
    ia, (u, v), light = info[sid]; over = 1.05; pu = PU.get(sid, u)
    # where in the scene's own length the word enters and where the sheet takes over (page laid out in window heights, see ref-extra.css)
    pe, pf = (0.57, 0.81) if sid == 'product' else (0.45, 0.75)
    a = 16 / 9
    if a > ia: ys = max(-(a * over / ia - 1), min(a * over / ia - 1, (v - 0.5) * 2 * a * over / ia)); xs = 0
    else: ys = 0; xs = max(-(over * ia / a - 1), min(over * ia / a - 1, (0.5 - u) * 2 * over * ia / a))
    ap = 0.46
    if ap > ia: yp = max(-(ap * over / ia - 1), min(ap * over / ia - 1, (v - 0.5) * 2 * ap * over / ia)); xp = 0
    else: yp = 0; xp = max(-(over * ia / ap - 1), min(over * ia / ap - 1, (0.5 - pu) * 2 * over * ia / ap))
    return {'id': sid, 'stills': [[0, 'ref-' + sid]], 'textAlpha': 0.92,
            'camera': {'fov': 40, 'x': [[0, 0]], 'y': [[0, 0.47], [pe, 0.47], [pf, -0.08, 'out']], 'z': [[0, -1.3], [pe, -1.3], [pf, 0, 'out']]},
            'cameraPortrait': {'fov': 40, 'x': [[0, 0]], 'y': [[0, 0.3], [pe, 0.3], [pf, 0, 'out']], 'z': [[0, -1.0], [pe, -1.0], [pf, 0, 'out']]},
            'layers': [{'id': 'pic', 'src': f'art/ref/{sid}.webp', 'depth': 10, 'fit': 'cover', 'over': over, 'x': round(xs, 4), 'y': round(ys, 4),
                        'portrait': {'x': round(xp, 4), 'y': round(yp, 4)}}]}
scenes = [hero_scene(s) for s in PICS]
scenes.append({'id': 'onward', 'stills': [[0, 'opening-2']], 'textAlpha': 0.92, 'camera': {'fov': 40, 'x': [[0, 0]], 'y': [[0, 0]], 'z': [[0, -0.9], [0.8, 0, 'out']]},
               'cameraPortrait': {'fov': 40, 'x': [[0, 0]], 'y': [[0, 0]], 'z': [[0, -0.9], [0.8, 0, 'out']]},
               'layers': [{'id': 'pic', 'src': 'art/still-opening-2.webp', 'depth': 10, 'fit': 'cover', 'over': 1.08, 'portrait': {'x': 0, 'y': 0}}]})
base_js = open(BASE + 'scenes.js', encoding='utf-8').read()
open(SITE + 'js/ref-base-scenes.js', 'w', encoding='utf-8').write(base_js)
open(SITE + 'js/ref-scenes.js', 'w', encoding='utf-8').write(
    "// The page that follows the reference: the three built scenes, then one full picture for each further chapter.\n"
    "// Written by control-room/tools/build_ref.py.\nimport { SCENES as BASE } from './ref-base-scenes.js';\nconst HERO = "
    + json.dumps(scenes, ensure_ascii=False, indent=1) + ";\nexport const SCENES = [...BASE, ...HERO];\n")

# ---------- sheet pieces ----------
def tex(name): return f"background-image:url(art/ref/tex-{name}.webp)"
def pic(name): return f"background-image:url(art/ref/x-{name}.webp)"
def head(kick_ru, kick_en, ru, en, lead=None):
    s = T('p', kick_ru, kick_en, 'rs-kick') + T('h3', ru, en, 'rs-head')
    if lead: s += T('p', lead[0], lead[1], 'rs-lead')
    return s
def feat(bg, inner, title, text, cls=''):
    return f'<div class="rs-block"><div class="feat {cls}" style="{bg}">{inner}</div><div class="cap">{T("h4", *title)}{T("p", *text)}</div></div>'
def tiles(n, items):
    out = [f'<div class="tiles t{n}">']
    for bg, inner, title, text in items:
        out.append(f'<div class="tile"><div class="pic" style="{bg}">{inner}</div>{T("h4", *title)}{T("p", *text) if text[0] else ""}</div>')
    return ''.join(out) + '</div>'
def glass(inner, cls=''): return f'<div class="glass {cls}">{inner}</div>'
EN_NUM = {'$7&nbsp;млн': '$7M', '$5,25&nbsp;млрд': '$5.25bn', '≈&nbsp;$400&nbsp;млн': '≈ $400M', '1&nbsp;000&nbsp;000': '1,000,000', '×26,7': '×26.7'}
def num(big, ru, en):
    plain = re.sub(r'&nbsp;|\s', '', big); cls = 'g-num' + (' long' if len(plain) > 5 else '') + (' xlong' if len(plain) > 8 else '')
    return glass(T('b', big, EN_NUM.get(big, big), cls) + T('span', ru, en, 'g-lab'))
def band(inner): return '<div class="band">' + inner + '</div>'
def dense(rows):
    return '<dl class="dense">' + ''.join(f'<div>{T("dt", *l)}{T("dd", *r)}</div>' for l, r in rows) + '</dl>'
def note(ru, en): return T('p', ru, en, 'rs-note')
def bars(rows):
    mx = max(v for _, _, v in rows)
    return glass('<div class="g-bars">' + ''.join(f'<div><i>{n}</i><u style="--w:{int(100 * v / mx)}%"></u><b>{lab}</b></div>' for n, lab, v in rows) + '</div>', 'wide')
def steps(rows):
    return glass('<ol class="g-steps">' + ''.join(f'<li><b>0{i + 1}</b>{T("strong", *t)}{T("span", *d)}</li>' for i, (t, d) in enumerate(rows)) + '</ol>', 'wide')
def play(label): return f'<span class="g-play" aria-hidden="true"></span><b class="g-tag">{label}</b>'
def sheet(inner, torn=False): return f'<div class="sheet rs{" torn" if torn else ""}" data-sheet><div class="rs-in">{inner}</div></div>'

SH = {}
SH['approach'] = sheet(
    head('NJO в&nbsp;цифрах', 'NJO in numbers', 'За&nbsp;каждой большой цифрой&nbsp;— <em>своя история</em>', 'Behind every big number there is <em>a&nbsp;story</em>')
    + feat(tex('fog'), glass('<div class="g-pass"><div>' + T('i', 'Вылет', 'From') + '<b>2016</b>' + T('span', 'год начала работы', 'the year we started') + '</div><div>' + T('i', 'Направления', 'To') + '<b>20+</b>' + T('span', 'стран', 'countries') + '</div><div class="pk">' + T('i', 'Проекты', 'Projects') + '<b>700+</b>' + T('span', 'проектов', 'completed') + '</div><div>' + T('i', 'Отрасли', 'Sectors') + '<b>30+</b>' + T('span', 'отраслей', 'industries') + '</div></div>', 'wide'),
           ('Посадочный талон', 'Boarding pass'), ('Пассажир: ваш бизнес. Класс: бизнес + технологии + креатив. Багаж: 10&nbsp;лет опыта.', 'Passenger: your business. Class: business + technology + creative. Baggage: 10 years of experience.'))
    + tiles(3, [(tex('sand'), num('$7&nbsp;млн', 'рекламных бюджетов', 'in advertising budgets'), ('Бюджеты', 'Budgets'), ('Каждый доллар отчитывается продажами.', 'Every dollar answers in sales.')),
                (tex('blue'), num('$5,25&nbsp;млрд', 'продаж клиентов*', 'in client sales*'), ('Продажи клиентов', 'Client sales'), ('Совокупный объём за&nbsp;годы работы.', 'The total over the years.')),
                (tex('moss'), num('50+', 'компаний с&nbsp;нами более 7&nbsp;лет', 'companies with us for over 7 years'), ('Лояльность', 'Loyalty'), ('Мы&nbsp;не&nbsp;держим клиентов на&nbsp;крючке&nbsp;— они остаются сами.', 'We don’t keep clients on a hook. They stay.'))])
    + tiles(4, [(tex('night'), glass('<b class="g-num">01</b>'), ('Создать продукт, который полюбят миллионы', 'Create a product millions will love'), ('', '')),
                (tex('grass'), glass('<b class="g-num">02</b>'), ('Превратить локальный бренд в&nbsp;международный', 'Turn a local brand into an international one'), ('', '')),
                (tex('stone'), glass('<b class="g-num">03</b>'), ('Найти новый путь на&nbsp;конкурентном рынке', 'Find a new path in a competitive market'), ('', '')),
                (tex('robe'), glass('<b class="g-num">04</b>'), ('Переосмыслить привычный бизнес', 'Rethink a familiar business'), ('', ''))])
    + band(dense([(('Запустить новое', 'Launch something new'), ('Продукт, бренд или направление&nbsp;— от&nbsp;гипотезы до&nbsp;рынка.', 'A product, a brand or a business line, from hypothesis to market.')),
             (('Переосмыслить существующее', 'Rethink what exists'), ('Позиционирование, продукт, упаковка или образ.', 'Positioning, product, packaging or image.')),
             (('Стать заметнее', 'Become visible'), ('Идеи и&nbsp;кампании, которые выделяют среди конкурентов.', 'Ideas and campaigns that set you apart.')),
             (('Усилить продвижение', 'Strengthen promotion'), ('Контент, digital и&nbsp;реклама вокруг целей бизнеса.', 'Content, digital and advertising around business goals.')),
             (('Выйти за&nbsp;привычные границы', 'Go beyond the usual borders'), ('Новые рынки, аудитории и&nbsp;возможности.', 'New markets, audiences and opportunities.')),
             (('Получить новые ресурсы', 'Get new resources'), ('Специалисты или целое направление под ключ.', 'Specialists or a whole direction, turnkey.'))])
    + note('* совокупный объём продаж клиентов&nbsp;— расчётная оценка NJO', '* total client sales: NJO’s own estimate')), torn=True)

SH['strategy'] = sheet(
    head('Инструмент · аналитика', 'Tool · analytics', 'Сначала цифры рынка, <em>потом бюджет</em>', 'First the market’s numbers, <em>then the budget</em>',
         ('Шесть исследований, с&nbsp;которых начинается любой проект.', 'Six studies every project starts with.'))
    + tiles(3, [(tex('night'), glass(T('b', 'TAM / SAM / SOM', 'TAM / SAM / SOM', 'g-word')), ('Рынок и&nbsp;категория', 'Market and category'), ('Ёмкость, динамика и&nbsp;сегменты, драйверы и&nbsp;барьеры роста.', 'Capacity, dynamics and segments, growth drivers and barriers.')),
                (tex('robe'), glass(T('b', 'Карта поля', 'The field map', 'g-word')), ('Конкуренты', 'Competitors'), ('Позиционирование, ассортимент, цены и&nbsp;коммуникации.', 'Positioning, range, prices and communications.')),
                (tex('books'), glass(T('b', 'U&amp;A', 'U&amp;A', 'g-word')), ('Поведение покупателя', 'Consumer behaviour'), ('Как выбирают, покупают и&nbsp;пользуются.', 'How people choose, buy and use.')),
                (tex('gold'), glass(T('b', '₽ · $', '₽ · $', 'g-word')), ('Цены', 'Prices'), ('Сколько готовы платить и&nbsp;за&nbsp;что.', 'What people will pay, and for what.')),
                (tex('stone'), glass(T('b', 'Полка', 'The shelf', 'g-word')), ('Каналы и&nbsp;полка', 'Channels and shelf'), ('Где продукт встречает покупателя.', 'Where the product meets the buyer.')),
                (tex('dark'), glass(T('b', 'P&amp;L', 'P&amp;L', 'g-word')), ('Экономика маркетинга', 'Marketing economics'), ('Каждый рубль бюджета привязан к&nbsp;продажам.', 'Every rouble of budget is tied to sales.'))])
    + feat(tex('dark'), bars([('WD-40', '×100', 100), ('Bison', '×75–100', 88), ('Bausch + Lomb', '×50–60', 55), ('Bubblzz', '×26,7', 26.7), ('Avanti', '×25', 25), ('Servex', '×25', 25), ('Givrex', '×20', 20)]),
           ('Продажи на&nbsp;$1 маркетинга', 'Sales per $1 of marketing'), ('По&nbsp;клиентам. Расчёт NJO; методика и&nbsp;сноски&nbsp;— в&nbsp;презентации «Кейсы».', 'By client. NJO’s calculation; method and footnotes are in the Cases presentation.')))

SH['product'] = sheet(
    head('Продукт и&nbsp;инновации', 'Product and innovation', 'Новые продукты, ассортимент, <em>запуски</em>', 'New products, the range, <em>launches</em>',
         ('Сначала исследование рынка и&nbsp;аудитории, позиционирование, тест концепции и&nbsp;упаковки. Потом запуск.', 'First market and audience research, positioning, a test of the concept and the packaging. Then the launch.'))
    + feat(tex('sand'), num('6%', 'рынка за&nbsp;три года', 'of the market in three years'), ('Oniro: от&nbsp;пустого листа до&nbsp;6% рынка', 'Oniro: from a blank sheet to 6% of the market'),
           ('Бренд с&nbsp;нуля: нейминг, упаковка, разработка продукта. Потом&nbsp;— спонсорство клуба «Замалек», активации, блогеры и&nbsp;весь digital.', 'A brand from zero: naming, packaging, product development. Then the Zamalek sponsorship, activations, bloggers and all of digital.'))
    + tiles(2, [(tex('stone'), num('15%', 'рынка нарезанных сыров', 'of the shredded-cheese market'), ('Avanti', 'Avanti'), ('Категория, где покупатель выбирает за&nbsp;три секунды у&nbsp;холодильника. Трёхлетний план развития линейки.', 'A category where the buyer chooses in three seconds at the fridge. A three-year plan for the line.')),
                (tex('sky'), num('×5', 'дилеры и&nbsp;продажи', 'dealers and sales'), ('Crystal RTC', 'Crystal RTC'), ('Завод в&nbsp;Китае, 50+ товаров и&nbsp;ни&nbsp;одной упаковки под местного покупателя. Адаптировали ассортимент и&nbsp;упаковку.', 'A factory in China, 50+ products and no packaging for the local buyer. We adapted the range and the packaging.'))]))

SH['brand'] = sheet(
    head('Брендинг и&nbsp;дизайн', 'Branding and design', 'Нейминг, айдентика, <em>упаковка</em>', 'Naming, identity, <em>packaging</em>',
         ('Перед макетом всегда исследование: аудит полки, конкуренты, Jobs-to-be-Done и&nbsp;тест концепций.', 'Research comes before every layout: a shelf audit, competitors, Jobs-to-be-Done and a concept test.'))
    + feat(tex('blue'), num('+70%', 'доли рынка после ребрендинга', 'market share after rebranding'), ('Abu Auf: сильный продукт в&nbsp;старой обёртке', 'Abu Auf: a strong product in an old wrapper'),
           ('Комплексный ребрендинг: логотип и&nbsp;визуальная система, упаковка, дизайн магазинов, соцсети. Дальше выросла доля рынка, а&nbsp;сеть пошла в&nbsp;масштаб.', 'A full rebranding: logo and visual system, packaging, store design, social media. Then market share grew and the chain scaled.'))
    + tiles(3, [(tex('tea'), num('64%', 'среднегодовой рост выручки', 'average yearly revenue growth'), ('Два года подряд', 'Two years running'), ('Abu Auf после ребрендинга.', 'Abu Auf after the rebranding.')),
                (tex('gold'), num('400+', 'магазинов к&nbsp;концу 2025', 'stores by the end of 2025'), ('Сеть в&nbsp;масштабе', 'A chain at scale'), ('От&nbsp;локального бренда к&nbsp;международному FMCG-бизнесу.', 'From a local brand to an international FMCG business.')),
                (pic('bears'), '', ('Упакуем что угодно', 'We’ll package anything'), ('Даже это.', 'Even this.'))])
    + band(dense([(('Визитки и&nbsp;каталоги', 'Business cards and catalogues'), ('Всё, с&nbsp;чем бизнес выходит к&nbsp;клиенту.', 'Everything a business takes to a client.')),
             (('Презентации', 'Presentations'), ('От&nbsp;инвестора до&nbsp;дилера.', 'From investor to dealer.')),
             (('Упаковка', 'Packaging'), ('Для совершенно разных продуктов: от&nbsp;кофе до&nbsp;автохимии.', 'For very different products, from coffee to car chemicals.')),
             (('Аудит полки', 'A shelf audit'), ('Исследование перед каждым макетом.', 'Research before every layout.'))])))

SH['media'] = sheet(
    head('Креатив и&nbsp;медиапродакшн', 'Creative and media production', 'Идеи, съёмки, AI и&nbsp;<em>реальный продакшн</em>', 'Ideas, shooting, AI and <em>real production</em>',
         ('Придумываем концепцию, пишем сценарий, снимаем на&nbsp;площадке и&nbsp;в&nbsp;студии, усиливаем AI-инструментами там, где это быстрее и&nbsp;дешевле без потери качества.', 'We invent the concept, write the script, shoot on location and in the studio, and add AI tools where they are faster and cheaper with no loss of quality.'))
    + feat(pic('media'), play('Sting × Рамадан'), ('10+ лет медиапродакшна', '10+ years of media production'), ('Под ключ: от&nbsp;идеи до&nbsp;эфира.', 'Turnkey: from the idea to the air.'), 'film')
    + tiles(2, [(tex('tea'), play('Juhayna'), ('Juhayna', 'Juhayna'), ('Рекламный фильм.', 'A commercial film.')), (tex('night'), play('FOGG'), ('FOGG', 'FOGG'), ('Рекламный фильм.', 'A commercial film.')),
                (tex('sand'), play('Oniro'), ('Oniro', 'Oniro'), ('Ролик с&nbsp;игроками клуба «Замалек».', 'A film with the Zamalek players.')), (tex('blue'), play('Abu Auf'), ('Abu Auf', 'Abu Auf'), ('Ролик для обновлённого бренда.', 'A film for the renewed brand.'))])
)

SH['promo'] = sheet(
    head('Digital и&nbsp;продвижение', 'Digital and promotion', 'Сначала модель продаж, <em>потом медиамикс</em>', 'First the sales model, <em>then the media mix</em>',
         ('B2B или B2C, performance или охват&nbsp;— запускаем тот канал, который приносит деньги именно вашему бизнесу.', 'B2B or B2C, performance or reach: we start the channel that brings money to your business.'))
    + feat(tex('stone'), num('$1 → $100', 'в&nbsp;продажах на&nbsp;каждый доллар маркетинга', 'in sales for every marketing dollar'), ('WD-40: синюю банку знают все', 'WD-40: everyone knows the blue can'),
           ('Наша задача&nbsp;— чтобы её чаще выбирали: полный digital-пакет для MENA. Бюджет&nbsp;— 1% выручки, и&nbsp;каждый доллар из&nbsp;него отчитывается продажами.', 'Our job is to make it chosen more often: a full digital package for MENA. The budget is 1% of revenue, and every dollar of it answers in sales.'))
    + tiles(3, [(tex('grass'), glass(T('b', 'Oniro × «Замалек»', 'Oniro × Zamalek', 'g-word')), ('Коллаборации', 'Collaborations'), ('Рекомендации, которым верят. Не&nbsp;только блогеры: клубы, амбассадоры, сообщества.', 'Recommendations people believe. Not only bloggers: clubs, ambassadors, communities.')),
                (tex('gold'), glass(T('b', 'ESCRS', 'ESCRS', 'g-word')), ('Event и&nbsp;активации', 'Events and activations'), ('События, после которых покупают. С&nbsp;понятной конверсией в&nbsp;заказ.', 'Events after which people buy. With a clear conversion into orders.')),
                (tex('dark'), glass(T('b', '10+ брендов', '10+ brands', 'g-word')), ('Выставки и&nbsp;материалы', 'Exhibitions and materials'), ('Стенд, у&nbsp;которого подписывают контракты.', 'A stand where contracts get signed.'))])
    + band(dense([(('Meta', 'Meta'), ('Официальный сертифицированный партнёр&nbsp;— одно из&nbsp;62 таких агентств в&nbsp;мире.', 'An official certified partner, one of 62 such agencies in the world.')),
             (('Bison', 'Bison'), ('×75–100 к&nbsp;маркетинговому бюджету.', '×75–100 on the marketing budget.')),
             (('Bausch + Lomb', 'Bausch + Lomb'), ('×50–60 в&nbsp;digital. Линзы продаёт офтальмолог, а&nbsp;не&nbsp;баннер.', '×50–60 in digital. Lenses are sold by the ophthalmologist, not by a banner.')),
             (('Самое вирусное', 'The most viral one'), ('Под NDA.', 'Is under NDA.'))])))

RX = [('Делаем мемы, тренды и&nbsp;охваты. Как это связано с&nbsp;продажами&nbsp;— никто не&nbsp;знает', 'We make memes, trends and reach. Nobody knows how it links to sales', 'Сквозная аналитика и&nbsp;KPI в&nbsp;выручке: каждый рубль бюджета привязан к&nbsp;продажам', 'End-to-end analytics and KPIs in revenue: every rouble is tied to sales'),
      ('Instagram продавал, но&nbsp;каналы блокируют, а&nbsp;лиды дорожают', 'Instagram used to sell, but channels get blocked and leads get dearer', 'Диверсификация медиамикса и&nbsp;пересборка воронки', 'A wider media mix and a rebuilt funnel'),
      ('Комиссии маркетплейсов растут, а&nbsp;свои продажи не&nbsp;запускаются', 'Marketplace commissions grow and our own sales won’t start', 'Omnichannel-модель: свой e-commerce, розница и&nbsp;CRM рядом с&nbsp;маркетплейсами', 'An omnichannel model: own e-commerce, retail and CRM beside the marketplaces'),
      ('Есть новый продукт. Для кого он и&nbsp;нужен&nbsp;ли рынку&nbsp;— непонятно', 'There is a new product. For whom, and whether the market needs it, is unclear', 'Исследование рынка и&nbsp;ЦА, позиционирование, тест концепции и&nbsp;упаковки до&nbsp;запуска', 'Market and audience research, positioning, a concept and packaging test before launch'),
      ('Продажи растут медленнее рынка, а&nbsp;бренд перестали замечать на&nbsp;полке', 'Sales grow slower than the market and the brand is no longer noticed on the shelf', 'Ребрендинг, обновление ассортиментной матрицы и&nbsp;упаковки', 'Rebranding, a renewed range and packaging'),
      ('Деньги дорогие, а&nbsp;агентство отчитывается охватами', 'Money is expensive and the agency reports reach', 'KPI в&nbsp;выручке, доле рынка и&nbsp;окупаемости бюджета вместо охватов', 'KPIs in revenue, market share and budget payback instead of reach'),
      ('Сеть не&nbsp;берёт товар, а&nbsp;бонусы уходят в&nbsp;минус', 'The chain won’t take the product and the bonuses take us into the red', 'Trade-маркетинг: аргументы для сетей, промомеханики и&nbsp;условия, которые окупаются', 'Trade marketing: arguments for the chains, promo mechanics and terms that pay back'),
      ('Западные бренды ушли, полку заняли китайцы и&nbsp;СТМ', 'Western brands left; the shelf went to Chinese brands and private labels', 'Дифференциация: ценностное предложение, продукт и&nbsp;упаковка, за&nbsp;которые платят больше', 'Differentiation: a value proposition, a product and packaging people pay more for'),
      ('Хотим экспорт в&nbsp;ОАЭ и&nbsp;Саудовскую Аравию, но&nbsp;не&nbsp;знаем, с&nbsp;чего начать', 'We want to export to the UAE and Saudi Arabia but don’t know where to start', 'Анализ рынков, локализация продукта и&nbsp;выход через наши представительства в&nbsp;регионе', 'Market analysis, product localisation and entry through our offices in the region'),
      ('Пять подрядчиков&nbsp;— и&nbsp;никто не&nbsp;отвечает за&nbsp;результат', 'Five contractors and nobody answers for the result', 'Одна команда полного цикла и&nbsp;одна цифра в&nbsp;отчёте', 'One full-cycle team and one number in the report'),
      ('Стратегию третий раз пишут и&nbsp;кладут в&nbsp;папку', 'The strategy is written a third time and put in a folder', 'Стратегия с&nbsp;дорожной картой, которую мы сами внедряем и&nbsp;измеряем', 'A strategy with a roadmap that we carry out and measure ourselves')]
SH['diagnosis'] = sheet(
    head('Форма № NJO-026/У · Пациент: ваш бизнес · Врач: NJO', 'Form No. NJO-026 · Patient: your business · Doctor: NJO', 'Что мы слышим от&nbsp;собственников&nbsp;— и&nbsp;<em>что назначаем</em>', 'What we hear from business owners, and <em>what we prescribe</em>')
    + band('<ol class="rxl">' + ''.join(f'<li><b>{i + 1:02d}</b>{T("q", s, se)}{T("p", r, re_)}</li>' for i, (s, se, r, re_) in enumerate(RX)) + '</ol>'
    + '<div class="cure"><b>Rx</b>' + T('p', 'Курс лечения: одна команда полного цикла и&nbsp;одна цифра в&nbsp;отчёте&nbsp;— выручка. Повторный приём&nbsp;— по&nbsp;результатам первого квартала.', 'The course of treatment: one full-cycle team and one number in the report, revenue. A follow-up appointment after the first quarter.') + '</div>'))

SH['cases'] = sheet(
    head('Кейсы', 'Cases', 'В&nbsp;среднем&nbsp;— 5&nbsp;лет вместе. <em>Дольше всех&nbsp;— 10</em>', 'Five years together on average. <em>The longest, ten</em>')
    + tiles(3, [(tex('gold'), num('≈&nbsp;$400&nbsp;млн', 'продаж в&nbsp;год', 'in sales a year'), ('Kandeel', 'Kandeel'), ('При маркетинге 0,5–1,5% выручки. Вместе 7&nbsp;лет.', 'With marketing at 0.5–1.5% of revenue. Seven years together.')),
                (tex('fog'), num('1&nbsp;000&nbsp;000', 'доставок в&nbsp;год', 'deliveries a year'), ('Servex', 'Servex'), ('Единая система маркетинга на&nbsp;шесть стран. ≈&nbsp;$200&nbsp;млн выручки в&nbsp;год.', 'One marketing system for six countries. ≈ $200M revenue a year.')),
                (tex('moss'), num('+25%', 'в&nbsp;год. Десять лет подряд', 'a year. Ten years running'), ('Givrex', 'Givrex'), ('Экспортная стратегия: Франция, Португалия, Бельгия, Германия.', 'An export strategy: France, Portugal, Belgium, Germany.')),
                (tex('blue'), num('15', 'стран экспорта, $30&nbsp;млн', 'export countries, $30M'), ('Palma', 'Palma'), ('Локальная марка стала экспортной.', 'A local label became an export one.')),
                (tex('night'), num('30+', 'студий работают по&nbsp;нашей модели', 'studios run on our model'), ('i-motion', 'i-motion'), ('NJO&nbsp;— официальный маркетинговый партнёр бренда. Вместе 10&nbsp;лет.', 'NJO is the brand’s official marketing partner. Ten years together.')),
                (tex('robe'), num('10+', 'собственных магазинов за&nbsp;4&nbsp;года', 'own stores in four years'), ('Bubblzz', 'Bubblzz'), ('Из&nbsp;молодого бренда&nbsp;— в&nbsp;сеть.', 'From a young brand to a chain.'))])
    + '<div class="rs-block">' + T('h3', 'Нам доверяют бренды и&nbsp;корпорации. <em>700+ проектов в&nbsp;30+ отраслях</em>', 'Brands and corporations trust us. <em>700+ projects in 30+ industries</em>', 'rs-head sm')
    + '<ul class="sectors">' + ''.join(T('li', r, e) for r, e in [('FMCG: продукты и&nbsp;напитки', 'FMCG: food and drinks'), ('Косметика и&nbsp;уход', 'Cosmetics and care'), ('Корма для животных', 'Pet food'), ('Бытовая и&nbsp;автохимия', 'Household and car chemicals'), ('Медицина', 'Medicine'), ('Образование', 'Education'), ('Fashion', 'Fashion'), ('Спорт', 'Sport'), ('Логистика', 'Logistics'), ('Недвижимость', 'Real estate'), ('IT-продукты', 'IT products'), ('Промышленность', 'Industry')])
    + T('li', '+ ваш логотип', '+ your logo', 'yours') + '</ul></div>'
    + band(dense([(('Caterpillar', 'Caterpillar'), ('Одна дилерская модель на&nbsp;три страны Залива.', 'One dealer model for three Gulf countries.')),
             (('Sien Group', 'Sien Group'), ('$50&nbsp;млн экспортных продаж: Африка и&nbsp;страны Залива.', '$50M in export sales: Africa and the Gulf.')),
             (('Bausch + Lomb', 'Bausch + Lomb'), ('×15–20 по&nbsp;всему маркетингу, ×50–60 в&nbsp;digital.', '×15–20 across all marketing, ×50–60 in digital.')),
             (('Bison', 'Bison'), ('Клей держит крепко. Клиенты тоже.', 'The glue holds firmly. So do the clients.')),
             (('WD-40', 'WD-40'), ('$1 в&nbsp;маркетинг&nbsp;— $100 в&nbsp;продажах.', '$1 into marketing, $100 in sales.')),
             (('17 из&nbsp;18', '17 of 18'), ('клиентов этой подборки работают с&nbsp;нами прямо сейчас.', 'clients in this selection work with us right now.'))])))

SH['geo'] = sheet(
    head('Наши проекты', 'Our projects', '7&nbsp;стран. 3&nbsp;континента. <em>Одна команда</em>', '7 countries. 3 continents. <em>One team</em>',
         ('Представительства NJO&nbsp;— в&nbsp;России, Грузии, Египте, ОАЭ, Саудовской Аравии, Катаре и&nbsp;Того. Мы знаем местные рынки изнутри.', 'NJO has offices in Russia, Georgia, Egypt, the UAE, Saudi Arabia, Qatar and Togo. We know local markets from inside.'))
    + feat(tex('fog'), glass('<ul class="g-route">' + ''.join(f'<li><b>{c}</b>{T("span", r, e)}</li>' for c, r, e in [('EGY', 'Египет', 'Egypt'), ('UAE', 'ОАЭ', 'UAE'), ('KSA', 'Саудовская Аравия', 'Saudi Arabia'), ('QAT', 'Катар', 'Qatar'), ('TGO', 'Того', 'Togo'), ('GEO', 'Грузия', 'Georgia'), ('RUS', 'Россия', 'Russia')]) + '</ul>', 'wide'),
           ('Каждый проект&nbsp;— отдельное приключение', 'Every project is a separate adventure'), ('Помогаем брендам расти&nbsp;— дома и&nbsp;на&nbsp;новых рынках.', 'We help brands grow at home and in new markets.'))
    + tiles(3, [(tex('grass'), num('1M+', 'дополнительных туристов за&nbsp;первый год', 'more tourists in the first year'), ('Visit Georgia', 'Visit Georgia'), ('Международная кампания: открывая Грузию заново.', 'An international campaign: discovering Georgia anew.')),
                (tex('sand'), num('8', 'стадионов на&nbsp;одной футболке', 'stadiums on one T-shirt'), ('Q-Shirt', 'Q-Shirt'), ('FIFA выбрала Q-Shirt официальным продуктом для болельщиков. Катар, 2022.', 'FIFA chose Q-Shirt as an official fan product. Qatar, 2022.')),
                (tex('tea'), num('229', 'магазинов сети в&nbsp;Египте', 'stores of the chain in Egypt'), ('Mansour Group', 'Mansour Group'), ('Исследования, концепции брендов, упаковка и&nbsp;продвижение розничных форматов.', 'Research, brand concepts, packaging and promotion of the retail formats.'))])
    + band(dense([(('Qatar Charity', 'Qatar Charity'), ('Коммуникационные кампании и&nbsp;цифровой контент.', 'Communication campaigns and digital content.')),
             (('ООН', 'UN'), ('Коммуникации и&nbsp;креативные материалы для инициатив ООН.', 'Communications and creative materials for UN initiatives.')),
             (('МВД и&nbsp;Таможня Катара', 'Qatar’s Ministry of Interior and Customs'), ('Ребрендинг: айдентика и&nbsp;коммуникации.', 'Rebranding: identity and communications.')),
             (('Abu Auf', 'Abu Auf'), ('От&nbsp;локального бренда к&nbsp;международному FMCG-бизнесу.', 'From a local brand to an international FMCG business.'))])))

SH['russia'] = sheet(
    head('NJO в&nbsp;России&nbsp;— с&nbsp;2025&nbsp;года', 'NJO in Russia, since 2025', 'Глобальный взгляд. Российские задачи. <em>Реальные продукты</em>', 'A global view. Russian tasks. <em>Real products</em>',
         ('Не&nbsp;продаём «ведение соцсетей»&nbsp;— продаём результат: стратегию и&nbsp;её внедрение до&nbsp;цифры в&nbsp;выручке.', 'We don’t sell “running your social media”. We sell the result: a strategy and its implementation up to a figure in revenue.'))
    + tiles(2, [(tex('tea'), glass(T('b', '500+ продуктов', '500+ products', 'g-word')), ('VanSlad', 'VanSlad'), ('Один из&nbsp;крупнейших производителей кондитерских изделий Поволжья. Позиционирование новых продуктов, упаковка, рекламные сценарии и&nbsp;кампании.', 'One of the largest confectionery makers of the Volga region. Positioning of new products, packaging, advertising scripts and campaigns.')),
                (tex('moss'), glass(T('b', '25&nbsp;000 точек', '25,000 outlets', 'g-word')), ('Роданика', 'Rodanika'), ('Натуральный квас, морсы и&nbsp;лимонады. Архитектура портфеля, новые линейки, позиционирование, упаковка, реклама.', 'Natural kvass, mors and lemonades. Portfolio architecture, new lines, positioning, packaging, advertising.')),
                (tex('fog'), glass(T('b', 'Сколково', 'Skolkovo', 'g-word')), ('AIRONIC', 'AIRONIC'), ('Дыхательные тренажёры. Стратегия выхода на&nbsp;Ближний Восток, редизайн продукта и&nbsp;упаковки.', 'Breathing trainers. A strategy for entering the Middle East, a redesign of product and packaging.')),
                (tex('grass'), glass(T('b', 'UPF 50+', 'UPF 50+', 'g-word')), ('AXE FEEL', 'AXE FEEL'), ('Технологичная одежда для спорта. Рекламные концепции, визуальные решения и&nbsp;цифровые коммуникации.', 'Technical sportswear. Advertising concepts, visual solutions and digital communications.'))]))

SH['usha'] = sheet(
    head('Собственный продукт · USHA by NJO', 'Our own product · USHA by NJO', 'От&nbsp;данных&nbsp;— к&nbsp;решениям. <em>От&nbsp;решений&nbsp;— к&nbsp;действиям</em>', 'From data to decisions. <em>From decisions to actions</em>',
         ('Цифровая система управления маркетингом: искусственный интеллект, бизнес-аналитика и&nbsp;маркетинговая экспертиза в&nbsp;одном интерфейсе.', 'A digital marketing-management system: artificial intelligence, business analytics and marketing expertise in one interface.'))
    + feat(tex('night'), glass('<ol class="g-usha">' + ''.join(T('li', r, e) for r, e in [('Анализировать рынок, конкурентов и&nbsp;маркетплейсы', 'Analyse the market, competitors and marketplaces'), ('Разрабатывать стратегии и&nbsp;планы действий', 'Develop strategies and action plans'), ('Создавать контент и&nbsp;управлять коммуникациями', 'Create content and manage communications'), ('Автоматизировать рабочие процессы', 'Automate the work'), ('Получать аналитику и&nbsp;рекомендации', 'Get analytics and recommendations')]) + '</ol>', 'wide'),
           ('USHA помогает бизнесу', 'USHA helps a business'), ('Мы не&nbsp;только используем технологии в&nbsp;клиентских проектах. Мы создаём собственные продукты.', 'We don’t only use technology in client projects. We build our own products.'))
    + band(dense([(('Бизнес-подход', 'A business approach'), ('вместо маркетинга ради маркетинга. Решения&nbsp;— под реальные ресурсы.', 'instead of marketing for its own sake. Solutions sized to real resources.')),
             (('Бизнес, технологии и&nbsp;креатив', 'Business, technology and creative'), ('в&nbsp;одной команде.', 'in one team.')),
             (('Усиление команды', 'A stronger team'), ('или направление под ключ, с&nbsp;ответственностью за&nbsp;результат.', 'or a turnkey direction, with responsibility for the result.')),
             (('Международный опыт', 'International experience'), ('плюс понимание российского рынка.', 'plus an understanding of the Russian market.')),
             (('Гибкость', 'Flexibility'), ('без лишних обязательств: от&nbsp;одной задачи до&nbsp;развития бренда.', 'without extra obligations: from one task to brand development.')),
             (('usha.one', 'usha.one'), ('Подробнее о&nbsp;продукте.', 'More about the product.'))])))

SH['start'] = sheet(
    head('Как мы работаем', 'How we work', 'Смелые идеи хороши. <em>Работающие&nbsp;— ещё лучше</em>', 'Bold ideas are good. <em>Working ones are better</em>')
    + feat(tex('wave'), steps([(('Погружаемся', 'We dive in'), ('Продукт, аудитория, конкуренты, цели.', 'Product, audience, competitors, goals.')), (('Ищем возможности', 'We look for openings'), ('Точки роста и&nbsp;гипотезы.', 'Growth points and hypotheses.')), (('Создаём решение', 'We create the solution'), ('Стратегия + технологии + креатив.', 'Strategy + technology + creative.')), (('Воплощаем', 'We carry it out'), ('Команда под задачу, качество и&nbsp;сроки.', 'A team for the task, quality and deadlines.')), (('Двигаемся дальше', 'We move on'), ('Анализ результата и&nbsp;новые возможности.', 'Analysis of the result and new openings.'))]),
           ('Пять остановок', 'Five stops'), ('Наш продакт-менеджер: восемь рук&nbsp;— и&nbsp;все заняты вашим проектом.', 'Our product manager has eight arms, all busy with your project.'))
    + tiles(3, [(tex('sky'), glass(T('b', 'Лодка', 'A boat', 'g-word')), ('Одна задача', 'One task'), ('Упаковка, концепция, исследование или ролик.', 'Packaging, a concept, research or a film.')),
                (tex('fog'), glass(T('b', 'Яхта', 'A yacht', 'g-word')), ('Проект под ключ', 'A turnkey project'), ('Стратегия, ресурсы, производство и&nbsp;координация&nbsp;— на&nbsp;нас.', 'Strategy, resources, production and coordination are on us.')),
                (tex('wave'), glass(T('b', 'Лайнер', 'A liner', 'g-word')), ('Долгосрочное партнёрство', 'A long partnership'), ('Продолжение вашей команды или целое направление.', 'An extension of your team or a whole direction.'))])
    + feat(tex('tea'), glass('<div class="g-menu">' + T('i', 'Меню дегустации', 'Tasting menu') + '<div>' + T('b', 'Драфт стратегии', 'A strategy draft') + '<u>0&nbsp;₽</u></div><div>' + T('b', 'Демо медиапродакшна', 'A media production demo') + '<u>0&nbsp;₽</u></div></div>', 'wide'),
           ('Не&nbsp;верьте нам на&nbsp;слово', 'Don’t take our word for it'), ('После знакомства с&nbsp;бизнесом команда NJO готовит бесплатную персональную демонстрацию подхода&nbsp;— ещё до&nbsp;договора.', 'After getting to know the business, the NJO team prepares a free personal demonstration of the approach, before any contract.'))
    + feat(pic('watch'), '', ('Проекты ведут люди, которые сами отвечали за&nbsp;выручку', 'Projects are led by people who answered for revenue themselves'),
           ('Директор по&nbsp;маркетингу в&nbsp;5&nbsp;корпорациях, консультант 150+ компаний в&nbsp;15+ странах и&nbsp;55+ стартапов. MBA, University of Cambridge.', 'Marketing director in 5 corporations, consultant to 150+ companies in 15+ countries and 55+ startups. MBA, University of Cambridge.'), 'photo')
    + band('<div class="contact" id="contact">' + T('h3', 'У&nbsp;каждого бизнеса есть следующая большая история. <em>Давайте начнём с&nbsp;вашей</em>', 'Every business has a next big story. <em>Let’s start with yours</em>', 'rs-head')
    + '<p class="links"><a href="https://t.me/njo_manager">Telegram · @njo_manager</a><a href="https://wa.me/79278828327">WhatsApp · +7&nbsp;927&nbsp;882&nbsp;83&nbsp;27</a><a href="https://njobusinesssolutions.com">njobusinesssolutions.com</a></p>'
    + note('Почтовый голубь на&nbsp;месте. Но&nbsp;Telegram быстрее.', 'The carrier pigeon is at its post. But Telegram is faster.') + '</div>'))

# ---------- chapters ----------
CH = [  # id, numeral, word ru/en, serif line ru/en
 ('product', 'III', 'Продукт', 'Product', '«Есть новый продукт. Для кого он и&nbsp;нужен&nbsp;ли рынку&nbsp;— непонятно».', '“There is a new product. For whom, and whether the market needs it, is unclear.”'),
 ('brand', 'IV', 'Бренд', 'Brand', 'Дизайн, который продаёт, а&nbsp;не&nbsp;нравится вашему ассистенту.', 'Design that sells, not design your assistant likes.'),
 ('media', 'V', 'Медиа', 'Media', '10+ лет медиапродакшна: придумываем, пишем, снимаем.', '10+ years of media production: we invent, write and shoot.'),
 ('promo', 'VI', 'Охваты', 'Reach', 'Мы не&nbsp;подрядчик по&nbsp;таргету. Канал&nbsp;— только когда он нужен бизнесу.', 'We are not a targeting contractor. A channel only when the business needs it.'),
 ('diagnosis', 'VII', 'Диагноз', 'Diagnosis', 'Узнаёте симптомы? Пять подрядчиков&nbsp;— и&nbsp;никто не&nbsp;отвечает за&nbsp;результат.', 'Recognise the symptoms? Five contractors, and nobody answers for the result.'),
 ('cases', 'VIII', 'Кейсы', 'Cases', '18&nbsp;брендов. 17&nbsp;из&nbsp;них работают с&nbsp;нами прямо сейчас.', '18 brands. 17 of them work with us right now.'),
 ('geo', 'IX', 'Экспорт', 'Export', '«Хотим в&nbsp;ОАЭ и&nbsp;Саудовскую Аравию, но&nbsp;не&nbsp;знаем, с&nbsp;чего начать».', '“We want the UAE and Saudi Arabia, but don’t know where to start.”'),
 ('russia', 'X', 'Россия', 'Russia', 'Российский рынок&nbsp;— отдельное приключение.', 'The Russian market is a separate adventure.'),
 ('usha', 'XI', 'USHA', 'USHA', 'Будущее маркетинга не&nbsp;наступит однажды. Мы уже работаем над ним.', 'The future of marketing won’t arrive one day. We are already working on it.'),
 ('start', 'XII', 'Шаг', 'A step', 'Для большого путешествия не&nbsp;обязательно делать большой первый шаг.', 'A big journey does not need a big first step.'),
]
src = open(BASE + 'index.html', encoding='utf-8').read()
head_html = src[:src.index('<nav class="chapters"')]
nav = ['<nav class="chapters" id="chapters" aria-label="Главы / Chapters">\n  <ol>',
       '    <li><a href="#approach" data-ch="approach"><span data-en="Approach">Подход</span><i>I</i></a></li>',
       '    <li><a href="#strategy" data-ch="strategy"><span data-en="Strategy">Стратегия</span><i>II</i></a></li>']
for sid, numr, wr, we, lr, le in CH:
    nav.append(f'    <li><a href="#{sid}" data-ch="{sid}"><span data-en="{we}">{wr}</span><i>{numr}</i></a></li>')
nav.append('  </ol>\n  <p class="legal">© NJO Business Solutions<br><span data-en="A private test page">Закрытая пробная страница</span></p>\n</nav>\n')
m = src[src.index('<main id="top">'):]
opening = m[:m.index('<section class="scene chapter" id="approach"')]
ap = m[m.index('<section class="scene chapter" id="approach"'):]; ap_beats = ap[:ap.index('<div class="sheet')]
st_all = m[m.index('<div class="melt" data-from="approach"'):]; st_beats = st_all[:st_all.index('<div class="sheet')]
body = [opening, ap_beats, SH['approach'], '  </section>\n', st_beats, SH['strategy'], '<div class="tailgap"></div>\n  </section>\n']
prev = 'strategy'; anchor = 'moon,0.5,0.5'
for i, (sid, numr, wr, we, lr, le) in enumerate(CH):
    ia, focus, light = info[sid]
    center = '0.62,0.3' if prev == 'strategy' else '0.5,0.5'
    body.append(f'  <div class="melt{"" if prev == "strategy" else " short"}" data-from="{prev}" data-to="{sid}" data-center="{center}" aria-hidden="true"></div>\n')
    body.append(f'  <section class="scene chapter hero-ch" id="{sid}" data-scene="{sid}" data-tone="{"light" if light else "dark"}" data-label="{numr} · {wr}" data-label-en="{numr} · {we}">\n'
                f'    <div class="hero{" ink" if light else ""}">{T("h2", wr, we, "hword")}{T("p", lr, le, "hline")}</div>\n    {SH[sid]}\n  </section>\n')
    prev = sid
body.append('  <div class="melt short" data-from="start" data-to="onward" data-center="0.5,0.5" aria-hidden="true"></div>\n'
            '  <section class="scene chapter hero-ch" id="onward" data-scene="onward" data-tone="dark" data-label="New Journey Onward">\n'
            '    <div class="hero fin-hero">' + T('h2', 'Продолжение<br>следует', 'To be<br>continued', 'hword') + T('p', 'New Journey Onward. У&nbsp;каждого пути есть капитан.', 'New Journey Onward. Every journey has a captain.', 'hline') + '<p class="finlinks"><a href="https://t.me/njo_manager">Telegram</a><a href="https://wa.me/79278828327">WhatsApp</a><a href="https://njobusinesssolutions.com">njobusinesssolutions.com</a></p>' + '</div>\n  </section>\n</main>\n'
            '<script type="module" src="js/ref.js"></script>\n</body>\n</html>\n')
page = head_html + '\n'.join(nav) + '\n' + ''.join(body)
page = page.replace('<div class="lang" role="group"', '<a class="pill cta" href="#contact" data-en="Discuss a project">Обсудить проект</a>\n  <div class="lang" role="group"')
page = page.replace('href="css/site.css"', 'href="css/ref.css"').replace('<title>NJO Business Solutions: proof scene</title>', '<title>NJO Business Solutions</title>')
page = re.sub(r'<meta name="claude:search"[^>]*>', '<meta name="description" content="NJO Business Solutions: business, creative and technology in one team.">', page)
open(SITE + 'ref.html', 'w', encoding='utf-8').write(page)

js = open(BASE + 'main.js', encoding='utf-8').read().replace("import { SCENES } from './scenes.js';", "import { SCENES } from './ref-scenes.js';")
js = js.replace("marker.textContent = (el && ((root.lang === 'en' && el.dataset.labelEn) || el.dataset.label)) || '';",
                "marker.textContent = (el && ((root.lang === 'en' && el.dataset.labelEn) || el.dataset.label)) || '';\n  root.dataset.tone = (el && el.dataset.tone) || 'dark';")
assert "root.dataset.tone" in js
a5 = "mark(st.b && st.melt > 0.5 ? st.b : st.a);"
assert a5 in js
js = js.replace(a5, "{ let cur = null; for (const e of document.querySelectorAll('[data-scene]')) { if (e.getBoundingClientRect().top <= 2) cur = e.dataset.scene; } mark(cur || st.a); }")
# As in the reference, the picture hands over to the next one WHILE the sheet is still leaving: the story starts to move
# again when the last part of a sheet (its "tail") is still on screen, and the melt that follows is pulled up over that tail.
a1 = "sheets = [...document.querySelectorAll('[data-sheet]')].map((el) => { const t = rawTop(el); return { el, top: t, h: el.offsetHeight, hold: t - vh * 0.5 }; });"
b1 = ("for (const m of document.querySelectorAll('.melt')) { const sec = m.previousElementSibling; const sh = sec && sec.querySelector ? [...sec.querySelectorAll('[data-sheet]')].pop() : null; m.style.marginTop = sh ? -tail(sh, vh) + 'px' : ''; }\n"
      "  sheets = [...document.querySelectorAll('[data-sheet]')].map((el) => { const t = rawTop(el), full = el.offsetHeight; return { el, top: t, full, h: full - tail(el, vh), hold: t - vh * 0.5 }; });")
assert a1 in js; js = js.replace(a1, b1)
a2 = "let sheets = [];"
assert a2 in js; js = js.replace(a2, "let sheets = [];\nconst tail = (el, vh) => (el.closest('.hero-ch') ? vh * 0.28 : Math.min(el.offsetHeight * 0.5, vh * 0.9)); // the part of a sheet during which the story already moves on", 1)
a3 = "const a = s.top - y, b = a + s.h;"
assert a3 in js; js = js.replace(a3, "const a = s.top - y, b = a + s.full;")
a4 = "if (a <= 0 && b >= vh) covered = true;"
assert a4 in js; js = js.replace(a4, "if (narrow() && a <= 0 && b >= vh) covered = true; // on a wide screen the picture stays in sight beside the sheet")
js = js.replace("const faces = ['700 100px Oswald',", "const faces = ['700 100px \"Inter Tight\"', '500 100px \"Inter Tight\"', '400 100px \"Playfair Display\"', '700 100px Oswald',")
assert 'Inter Tight' in js
open(SITE + 'js/ref.js', 'w', encoding='utf-8').write(js)
css = open(BASE + 'site.css', encoding='utf-8').read() + '\n' + open(ROOT + 'control-room/tools/ref-extra.css', encoding='utf-8').read()
open(SITE + 'css/ref.css', 'w', encoding='utf-8').write(css)
print('chapters', len(CH) + 2, 'page bytes', len(page))
