"""Q148: generalises Q145's rule (scripts/hero_reenc.py) to every hero and place-tile AVIF of the three towns:
re-encode each AVIF from the WebP of the same name at the lowest AVIF quality whose SSIM against that WebP is >= the
current AVIF's SSIM. Writes only when the new file is at least 5% smaller (--write). Prints one line per file and a total."""
import io, sys, glob, os
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from hero_reenc_lib import ssim
write = '--write' in sys.argv
only = [a for a in sys.argv[1:] if not a.startswith('--')]
files = only or sorted(glob.glob('public/images/*/hero/*.avif') + glob.glob('public/images/*/places/*.avif'))
tot_old = tot_new = 0; changed = 0
for f in files:
    wf = f[:-5] + '.webp'
    if not os.path.exists(wf): print(f, 'no webp, kept'); continue
    ref = Image.open(wf); ref = ref.convert('RGBA' if ref.mode in ('RGBA', 'LA', 'P') else 'RGB')
    old = open(f, 'rb').read(); target = ssim(ref.convert('RGB'), Image.open(io.BytesIO(old)).convert('RGB')); best = None
    lo, hi = 30, 80  # SSIM rises with quality: binary search for the lowest passing even quality
    while lo <= hi:
        q = (lo + hi) // 4 * 2
        b = io.BytesIO(); ref.save(b, 'AVIF', quality=q, speed=6); s = ssim(ref.convert('RGB'), Image.open(io.BytesIO(b.getvalue())).convert('RGB'))
        if s >= target: best = (q, b.getvalue(), s); hi = q - 2
        else: lo = q + 2
    tot_old += len(old)
    if best and len(best[1]) <= 0.95 * len(old):
        tot_new += len(best[1]); changed += 1
        print(f, len(old), '->', len(best[1]), 'q', best[0], 'ssim', round(target, 4), '->', round(best[2], 4))
        if write: open(f, 'wb').write(best[1])
    else:
        tot_new += len(old); print(f, len(old), 'kept')
print('TOTAL', len(files), 'files', changed, 'changed', tot_old, '->', tot_new)
