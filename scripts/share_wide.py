#!/usr/bin/env python3
"""Link-preview pictures at Facebook's 1.91:1 shape, with the whole print or sign in view.

Facebook (and most chat apps) show a link's picture as a wide card. From our square garment photos and 4:3 place
pictures they keep only the middle band, which cut the top off the print (Culpepper, Beverly, FM Station). This
writes a 1200 x 630 copy beside each source picture, <name>-wide.jpg; V2Layout.astro uses it for og:image and
twitter:image when the file exists. Structured data and the Google feed keep the square originals.

  shirts         the chest band of the same photo (same scale, just a higher cut)
  everything else the same picture scaled until its subject fits, on its own background colour

Reads the og:image of every page in the given build folders, so only pictures in use are written.
  python3 scripts/share_wide.py dist_hammond dist_hattiesburg dist_sfv
  python3 scripts/share_wide.py --check dist_hammond dist_hattiesburg dist_sfv
--check writes nothing: it ends with an error if a page's picture has no wide copy, or the picture has changed since
its wide copy was made (the source's checksum is kept in src/v2/share-wide.json; git does not keep file dates).
Re-run after a place picture or a product's first picture changes, then build again.
"""
import glob
import hashlib
import json
import os
import re
import sys

import numpy as np
from PIL import Image

PUB = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public')
W, H = 1200, 630
STAMPS = os.path.join(os.path.dirname(PUB), 'src', 'v2', 'share-wide.json')
SHIRT = re.compile(r'tee|t-shirt|shirt')


def sources(dirs):
    out = set()
    for d in dirs:
        for f in glob.glob(d + '/**/*.html', recursive=True):
            m = re.search(r'property="og:image" content="https://[^/"]+(/images/[^"]+)"', open(f, encoding='utf8').read())
            if m:
                out.add(m[1].replace('-wide.jpg', '.jpg'))
    return sorted(out)


def subject(a):
    """Rows and columns that differ from the border colour: (left, top, right, bottom)."""
    e = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.median(e, axis=0)
    m = np.abs(a.astype(int) - bg).max(axis=2) > 38
    ys, xs = np.where(m.sum(axis=1) > 3)[0], np.where(m.sum(axis=0) > 3)[0]
    if not len(ys):
        return None, bg
    return (xs[0], ys[0], xs[-1] + 1, ys[-1] + 1), bg


def wide(im, shirt):
    w, h = im.size
    if shirt:
        band = round(w * H / W)
        top = round(h * 0.085)
        return im.crop((0, top, w, top + band)).resize((W, H), Image.LANCZOS), 'shirt'
    a = np.asarray(im)
    box, bg = subject(a)
    if box is None:
        box = (0, 0, w, h)
    band = w * H / W
    x0, y0, x1, y1 = box
    if x0 <= 4 and x1 >= w - 4 and y0 <= 4:  # a full-bleed picture has no background to carry outwards
        x0, y0, x1, y1 = 0, (h - band * 0.9) / 2, w, (h + band * 0.9) / 2
    if (y1 - y0) <= band * 0.9 + 1:  # the subject fits in a full-width cut: centre the cut on it
        top = min(max((y0 + y1) / 2 - band / 2, 0), h - band)
        return im.crop((0, round(top), w, round(top + band))).resize((W, H), Image.LANCZOS), 'cut'
    k = min(H * 0.9 / (y1 - y0), W * 0.94 / (x1 - x0)) if y0 > 4 and y1 < h - 4 else H / h
    k = max(k, H / h)
    s = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
    cy = (y0 + y1) / 2 * k
    top = round(min(max(cy - H / 2, 0), s.height - H))
    s = s.crop((max(0, (s.width - W) // 2), top, max(0, (s.width - W) // 2) + min(W, s.width), top + H))
    b = np.asarray(s)
    pad = W - s.width
    if pad > 0:  # carry the picture's own edge outwards (paper grain included)
        n = 10
        L, R = b[:, :n], b[:, -n:]
        b = np.concatenate([np.pad(L, ((0, 0), (pad // 2, 0), (0, 0)), 'symmetric')[:, :pad // 2], b,
                            np.pad(R, ((0, 0), (0, pad - pad // 2), (0, 0)), 'symmetric')[:, n:]], axis=1)
    return Image.fromarray(b), 'fit'


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16]


def is_wide(p):
    w, h = Image.open(p).size
    return abs(w / h - W / H) < 0.02


def check(dirs):
    stamps = json.load(open(STAMPS))
    srcs = sources(dirs)
    bad = []
    for src in srcs:
        p = PUB + src
        if not os.path.exists(p):
            bad.append('source picture missing: ' + src)
        elif is_wide(p):
            continue
        elif not os.path.exists(p.replace('.jpg', '-wide.jpg')):
            bad.append('no wide copy: ' + src)
        elif stamps.get(src) != sha(p):
            bad.append('picture changed since its wide copy: ' + src)
    print('\n'.join(bad + [f'{len(srcs)} pictures checked, {len(bad)} to fix']))
    return 1 if bad or not srcs else 0


def main():
    if sys.argv[1:2] == ['--check']:
        sys.exit(check(sys.argv[2:]))
    n = {}
    stamps = json.load(open(STAMPS)) if os.path.exists(STAMPS) else {}
    for src in sources(sys.argv[1:]):
        p = PUB + src
        im = Image.open(p).convert('RGB')
        if abs(im.width / im.height - W / H) < 0.02:
            continue
        out, how = wide(im, bool(SHIRT.search(os.path.basename(src))) and '/places/' not in src)
        assert out.size == (W, H), (src, out.size)
        out.save(p.replace('.jpg', '-wide.jpg'), quality=84, optimize=True, progressive=True)
        stamps[src] = sha(p)
        n[how] = n.get(how, 0) + 1
        print(how, src)
    json.dump(dict(sorted(stamps.items())), open(STAMPS, 'w'), indent=1)
    open(STAMPS, 'a').write('\n')
    print(n)


if __name__ == '__main__':
    main()
