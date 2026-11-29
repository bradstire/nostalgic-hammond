#!/usr/bin/env python3
"""Share images from the garment front, for products that have no local cut-out copy.

A product page's link preview (og:image), its structured-data image and its feed image come from shareImg() in
src/v2/catalog.ts. Where a Shopify image has a local cut-out (src/v2/*product-images.json) that is its -og.jpg.
Where it has none, the page fell back to the first opaque Shopify image (the on-model photo, print small) and the
feed sent the transparent PNG itself. This script gives those images an opaque copy: the transparent front mockup
from Shopify's CDN, composited on the site's tile colour, 1200 x 1200 JPG, under
public/images/<dir>/share/<basename>.jpg, and writes the map src/v2/share-images.json (basename -> path) that
shareImg() reads. It covers each product's first image and every variant image, when that image is transparent
and has no local copy. Nothing in Shopify or Printful is read-write: this only downloads public CDN images.

Usage:
  python3 scripts/share_images.py                 # all three towns
  python3 scripts/share_images.py --town sfv      # one town (the map keeps the other towns' entries)
  python3 scripts/share_images.py --dry-run       # list what would be written
  python3 scripts/share_images.py --tall          # also write 1000 x 1500 copies (<basename>-tall.jpg; Pinterest)
Re-run after a Printful mockup re-save (it renames the Shopify images), then build all three towns.
"""
import argparse
import io
import json
import os
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from opaque_images import ROOT, TOWNS, basename, gql  # noqa: E402  (same town selection and key as the catalog)

TILE = (232, 224, 203)  # the tile colour of the existing -og.jpg copies
DIRS = {'hattiesburg': 'hb', 'hammond': 'hm', 'sfv': 'sfv'}
LOCAL = {'hattiesburg': 'src/v2/product-images.json', 'hammond': 'src/v2/towns/hammond-product-images.json',
         'sfv': 'src/v2/towns/sfv-product-images.json'}
MAP = 'src/v2/share-images.json'


def products(town):
    out, after = [], None
    while True:
        args = 'first: 100' + (f', after: {json.dumps(after)}' if after else '') + (f", query: {json.dumps(town['query'])}" if town['query'] else '')
        d = gql(f'{{ products({args}) {{ pageInfo {{ hasNextPage endCursor }} nodes {{ handle tags images(first: 50) {{ nodes {{ url }} }} '
                f'variants(first: 100) {{ nodes {{ image {{ url }} }} }} }} }} }}')['products']
        out += [n for n in d['nodes'] if town['include'](n['tags'] or [])]
        if not d['pageInfo']['hasNextPage']:
            return out
        after = d['pageInfo']['endCursor']


def fetch(url):
    # Ask for PNG (the CDN would otherwise negotiate WebP/AVIF from the Accept header).
    req = urllib.request.Request(url + ('&' if '?' in url else '?') + 'width=1200', headers={'Accept': 'image/png,image/jpeg;q=0.9'})
    with urllib.request.urlopen(req, timeout=90) as r:
        im = Image.open(io.BytesIO(r.read()))
        im.load()
    return im


def transparent(im):
    if im.format != 'PNG' or not (im.mode in ('RGBA', 'LA', 'PA') or 'transparency' in im.info):
        return False
    a = im.convert('RGBA').getchannel('A')
    w, h = a.size
    return not all(a.getpixel(xy) == 255 for xy in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)))


def on_tile(im, w, h):
    im = im.convert('RGBA')
    s = min(w / im.width, h / im.height)
    if s != 1:
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    out = Image.new('RGB', (w, h), TILE)
    out.paste(im, ((w - im.width) // 2, (h - im.height) // 2), im)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--town', choices=sorted(TOWNS))
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--tall', action='store_true', help='also write 1000 x 1500 copies')
    args = ap.parse_args()
    path = os.path.join(ROOT, MAP)
    share = json.load(open(path)) if os.path.exists(path) else {}
    for name in ([args.town] if args.town else sorted(TOWNS)):
        local = json.load(open(os.path.join(ROOT, LOCAL[name])))
        prefix = f'/images/{DIRS[name]}/share/'
        share = {k: v for k, v in share.items() if not v.startswith(prefix)}
        want = {}
        for p in products(TOWNS[name]):
            urls = [im['url'] for im in p['images']['nodes'][:1]] + [v['image']['url'] for v in p['variants']['nodes'] if v.get('image')]
            for u in urls:
                if basename(u) not in local:
                    want.setdefault(basename(u), u)
        with ThreadPoolExecutor(8) as ex:
            ims = dict(zip(want, ex.map(fetch, want.values())))
        made = sorted(b for b, im in ims.items() if transparent(im))
        print(f'{name}: {len(want)} first or variant images without a local copy, {len(made)} transparent', file=sys.stderr)
        if args.dry_run:
            for b in made:
                print('  ' + b, file=sys.stderr)
            continue
        out_dir = os.path.join(ROOT, 'public' + prefix)
        os.makedirs(out_dir, exist_ok=True)
        for f in os.listdir(out_dir):
            os.remove(os.path.join(out_dir, f))
        for b in made:
            on_tile(ims[b], 1200, 1200).save(os.path.join(out_dir, b + '.jpg'), quality=84, optimize=True)
            if args.tall:
                on_tile(ims[b], 1000, 1500).save(os.path.join(out_dir, b + '-tall.jpg'), quality=84, optimize=True)
            share[b] = prefix + b + '.jpg'
    if args.dry_run:
        return
    with open(path, 'w') as f:
        f.write(json.dumps(dict(sorted(share.items())), indent=0) + '\n')
    print(f'wrote {MAP}: {len(share)} entries', file=sys.stderr)


if __name__ == '__main__':
    main()
