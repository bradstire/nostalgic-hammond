# Same layout as scruff-tools/fb_card.py (1200 wide cream card, Roboto Serif 64/800 header), but the
# production master is placed straight on its tile colour at full resolution, no upscaled web tile.
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import hashlib
f=ImageFont.truetype('RS.ttf',64)
print([a['name'] for a in f.get_variation_axes()]); f.set_variation_by_axes([100,36,800,0])
lines=['Who remembers','Mississippi Britches?']
W=1200;A=(1100,400);top=60+84*2;H=top+30+A[1]+68
im=Image.new('RGB',(W,H),(240,236,225));d=ImageDraw.Draw(im);y=60
for t in lines:
    w=d.textlength(t,font=f);d.text(((W-w)/2,y),t,font=f,fill=(28,26,24));y+=84
m=Image.open('br.png').convert('RGBA');bb=m.getchannel('A').point(lambda p:255 if p>30 else 0).getbbox();m=m.crop(bb);print(m.size)
w=900;m=m.resize((w,round(w*m.height/m.width)),Image.LANCZOS)
art=Image.new('RGBA',A,(38,43,69,255));art.alpha_composite(m,((A[0]-w)//2,(A[1]-m.height)//2))
im.paste(art.convert('RGB'),((W-A[0])//2,top+30))
im.save('hb_mississippi_britches.jpg',quality=92,subsampling=0);print(im.size,hashlib.sha256(open('hb_mississippi_britches.jpg','rb').read()).hexdigest())
