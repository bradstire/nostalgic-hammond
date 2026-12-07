"""Q149: AVIF siblings for the local product and print-close-up images (public/images/<town>/{products,detail,socks}),
which were served as WebP only. For each image base (all its -<w>.webp widths together), encode every width from its
WebP at the lowest even AVIF quality whose SSIM against that WebP is >= TARGET (0.985: at 0.975 the paper grain of a framed print visibly smoothed in a 2x crop; at 0.985 it holds), measured on the image composited on
white AND on black (so a change in transparency counts) and on the raw colour channels; the image gets AVIF siblings
only if every width passes and the base's AVIF bytes are at most 90% of its WebP bytes (all-or-nothing, so a
<picture> source never lacks a width). Writes the files and src/v2/local-avif.json (the list of bases) with --write.
Usage: python3 scripts/local_avif.py [--write] [--jobs N] [base ...]"""
import io, sys, glob, os, re, json
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from hero_reenc_lib import ssim
TARGET = 0.985
def comp(im, bg):
    if im.mode != 'RGBA': return im.convert('RGB')
    base = Image.new('RGBA', im.size, bg); base.alpha_composite(im); return base.convert('RGB')
def score(ref, new):
    if ref.mode == 'RGBA':
        return min(ssim(comp(ref, (255, 255, 255, 255)), comp(new, (255, 255, 255, 255))), ssim(comp(ref, (0, 0, 0, 255)), comp(new, (0, 0, 0, 255))))
    return ssim(ref, new.convert('RGB'))
def enc(wf):
    ref = Image.open(wf); ref = ref.convert('RGBA' if ref.mode in ('RGBA', 'LA', 'P') or 'transparency' in ref.info else 'RGB')
    if ref.mode == 'RGBA' and ref.getchannel('A').getextrema()[0] == 255: ref = ref.convert('RGB')
    lo, hi, best = 30, 90, None
    while lo <= hi:
        q = (lo + hi) // 4 * 2
        b = io.BytesIO(); ref.save(b, 'AVIF', quality=q, speed=6); new = Image.open(io.BytesIO(b.getvalue())); new = new.convert(ref.mode)
        s = score(ref, new)
        if s >= TARGET: best = (q, b.getvalue(), s); hi = q - 2
        else: lo = q + 2
    return best
def do_base(base):
    ws = sorted(glob.glob(base + '-[0-9]*.webp'), key=lambda f: int(re.search(r'-(\d+)\.webp$', f).group(1)))
    out = []; old = new = 0
    for wf in ws:
        r = enc(wf); o = os.path.getsize(wf); old += o
        if not r: return base, old, None, 'width fails ' + wf
        new += len(r[1]); out.append((wf[:-5] + '.avif', r[1], r[0], r[2]))
    if new > 0.9 * old: return base, old, None, f'kept ({new} > 90%)'
    return base, old, out, f'{old} -> {new} q ' + '/'.join(str(x[2]) for x in out) + ' ssim>=' + str(round(min(x[3] for x in out), 4))
if __name__ == '__main__':
    write = '--write' in sys.argv; args = sys.argv[1:]
    jobs = int(args[args.index('--jobs') + 1]) if '--jobs' in args else 2
    only = [a for a in args if not a.startswith('--') and not a.isdigit()]
    bases = only or sorted({re.sub(r'-\d+\.webp$', '', f) for d in ('products', 'detail', 'socks') for f in glob.glob(f'public/images/*/{d}/*-[0-9]*.webp')})
    done, to, tn = [], 0, 0
    with ProcessPoolExecutor(jobs) as ex:
        for base, old, out, msg in ex.map(do_base, bases):
            print(base, msg, flush=True); to += old
            if out:
                done.append(base[len('public'):]); tn += sum(len(x[1]) for x in out)
                if write:
                    for f, data, q, s in out: open(f, 'wb').write(data)
            else: tn += old
    print('TOTAL', len(bases), 'bases', len(done), 'with AVIF', to, '->', tn)
    if write and not only:
        json.dump(sorted(done), open('src/v2/local-avif.json', 'w'), indent=0); open('src/v2/local-avif.json', 'a').write('\n')
