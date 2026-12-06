"""SSIM (8x8 windows, stride 4, luma) used by the AVIF re-encode scripts (Q145, Q148)."""
import io, sys, numpy as np
from PIL import Image
from numpy.lib.stride_tricks import sliding_window_view as sw
def ssim(a,b):
    a=np.asarray(a.convert('L'),float);b=np.asarray(b.convert('L'),float);C1,C2=(0.01*255)**2,(0.03*255)**2
    A=sw(a,(8,8))[::4,::4];B=sw(b,(8,8))[::4,::4];ma,mb=A.mean((-1,-2)),B.mean((-1,-2));va,vb=A.var((-1,-2)),B.var((-1,-2))
    cov=((A-ma[...,None,None])*(B-mb[...,None,None])).mean((-1,-2));return float((((2*ma*mb+C1)*(2*cov+C2))/((ma**2+mb**2+C1)*(va+vb+C2))).mean())
