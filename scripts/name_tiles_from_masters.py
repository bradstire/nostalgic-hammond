"""Tiles for the business-name pages (/places/<name>), built from the CURRENT production masters on print-assets.

Usage: PRINT_ASSETS=/path/to/print-assets python3 scripts/name_tiles_from_masters.py
Writes public/images/<hb|sfv>/places/<tile>-{900,600}.{webp,avif} and -900.jpg (same recipe as place_tiles_from_masters.py).
Rule: a tile always shows the master the live product prints from, never an earlier trace.
"""
import os
from PIL import Image
PA = os.environ.get('PRINT_ASSETS', '/home/claude/pa')
PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'images')
W, H = 900, 675   # H is 900 for a tall master (the town file sets tileTall on that entry)

def hex2(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def contain(rel, bg, pad, H=H):
    im = Image.open(os.path.join(PA, rel)).convert('RGBA')
    s = min(W * (1 - 2 * pad) / im.width, H * (1 - 2 * pad) / im.height)
    r = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    c = Image.new('RGB', (W, H), bg)
    c.paste(r, ((W - r.width) // 2, (H - r.height) // 2), r)
    return c

def save(im, town, name):
    p = os.path.join(PUB, town, 'places', name)
    for w in (900, 600):
        r = im if w == W else im.resize((w, round(im.height * w / W)), Image.LANCZOS)
        r.save(f'{p}-{w}.webp', quality=82); r.save(f'{p}-{w}.avif', quality=60)
        if w == 900: r.save(f'{p}-{w}.jpg', quality=85)

TILES = {
    ('hb', 'camelot-music'): ('hattiesburg/wave2/camelot_v3_bag1974.png', '#f6f1e6', 0.09),
    ('sfv', 'gemco'): ('sfv/wave2/sfv_gemco_membership.png', '#f6f1e6', 0.1),
    ('sfv', 'leons-steak-house'): ('sfv/wave2/sfv_leons.png', '#f6f1e6', 0.07, 900),
    ('sfv', 'zodys'): ('sfv/wave2/sfv_zodys.png', '#101010', 0.1),
    ('sfv', 'white-front'): ('sfv/wave2/sfv_white_front.png', '#f6f1e6', 0.08),
    ('sfv', 'valley-plaza'): ('sfv/wave2/sfv_valley_plaza.png', '#161a20', 0.07, 900),
    ('hb', 'mississippi-britches'): ('hattiesburg/wave2/britches_cloverleaf_cream.png', '#262b45', 0.1),
    ('sfv', 'builders-emporium'): ('sfv/wave2/sfv_builders_emporium.png', '#0f84a6', 0.07, 900),
    ('sfv', 'biffs'): ('sfv/wave2/sfv_biffs.png', '#2b422e', 0.08, 900),
    ('sfv', 'phils-diner'): ('sfv/wave2/sfv_phils_diner.png', '#eeb5bd', 0.09),
    ('sfv', 'dons'): ('sfv/wave2/sfv_dons.png', '#f6f1e6', 0.1),
    ('sfv', 'mikes-pizza'): ('sfv/wave2/sfv_mikes_pizza.png', '#f6f1e6', 0.08, 900),
    ('sfv', 'jolly-roger'): ('sfv/wave2/sfv_jolly_roger.png', '#f6f1e6', 0.07, 900),
    ('sfv', 'rustys-hacienda'): ('sfv/wave2/sfv_rustys_hacienda.png', '#f6f1e6', 0.08),
    ('sfv', 'encino-bowl'): ('sfv/wave2/sfv_encino_bowl.png', '#1c2340', 0.07),
    ('sfv', 'fm-station'): ('sfv/wave2/sfv_fm_station.png', '#101010', 0.07),
    ('sfv', 'webers-place'): ('sfv/wave2/sfv_webers_place.png', '#2b2a26', 0.08),
    ('sfv', 'moby-disc'): ('sfv/wave2/sfv_moby_disc.png', '#d6ebf5', 0.07, 900),
    ('sfv', 'sasch'): ('sfv/wave2/sfv_sasch.png', '#101010', 0.07),
    ('sfv', 'pass-club'): ('sfv/wave2/sfv_pass_club.png', '#1f6e3c', 0.07),
    ('sfv', 'sugar-shack'): ('sfv/wave2/sfv_sugar_shack.png', '#e3a42d', 0.07),
    ('sfv', 'san-fernando-raceway'): ('sfv/sfv_raceway_red.png', '#f6f1e6', 0.08),
    ('sfv', 'june-ellens'): ('sfv/wave2/sfv_june_ellens_v2.png', '#14171c', 0.07),
    ('sfv', 'fantasy-faire'): ('sfv/wave2/sfv_fantasy_faire_1967.png', '#f2d35b', 0.07, 900),
}
for (town, name), (rel, bg, pad, *h) in TILES.items():
    save(contain(rel, hex2(bg), pad, *h), town, name); print('built', town, name)
