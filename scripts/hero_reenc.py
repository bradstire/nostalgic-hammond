"""Q145: re-encode the phone hero AVIFs (tall 900/1200) from the WebP of the same crop at the lowest AVIF quality
whose SSIM against that WebP is >= the current AVIF's SSIM. Writes only when the new file is smaller. Prints a table."""
import io, sys, numpy as np
from PIL import Image
from numpy.lib.stride_tricks import sliding_window_view as sw
def ssim(a,b):
    a=np.asarray(a.convert('L'),float);b=np.asarray(b.convert('L'),float);C1,C2=(0.01*255)**2,(0.03*255)**2
    A=sw(a,(8,8))[::4,::4];B=sw(b,(8,8))[::4,::4];ma,mb=A.mean((-1,-2)),B.mean((-1,-2));va,vb=A.var((-1,-2)),B.var((-1,-2))
    cov=((A-ma[...,None,None])*(B-mb[...,None,None])).mean((-1,-2));return float((((2*ma*mb+C1)*(2*cov+C2))/((ma**2+mb**2+C1)*(va+vb+C2))).mean())
write='--write' in sys.argv
for p in ['public/images/hm/hero/rocks-tall','public/images/sfv/hero/ranchos-tall']:
  for w in (1200,900):
    ref=Image.open(f'{p}-{w}.webp').convert('RGB'); f=f'{p}-{w}.avif'; old=open(f,'rb').read()
    target=ssim(ref,Image.open(io.BytesIO(old)).convert('RGB')); best=None
    for q in range(36,61,2):
        b=io.BytesIO(); ref.save(b,'AVIF',quality=q,speed=4); s=ssim(ref,Image.open(io.BytesIO(b.getvalue())).convert('RGB'))
        if s>=target: best=(q,b.getvalue(),s); break
    if best and len(best[1])<len(old):
        print(f,len(old),'->',len(best[1]),'q',best[0],'ssim',round(target,4),'->',round(best[2],4))
        if write: open(f,'wb').write(best[1])
    else: print(f,len(old),'kept')
