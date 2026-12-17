# Same card as hm_didi_wa_restaurant.jpg (1200 wide cream, Roboto Serif 64/800 header), built straight from
# the production master hammond/wave2/magnolia_sign_hammond_v5.png. The header carries the full name
# (Magnolia Inn Restaurant), never the bare name.
from PIL import Image,ImageDraw,ImageFont
import hashlib
f=ImageFont.truetype('RS.ttf',64);f.set_variation_by_axes([100,36,800,0])
lines=['Who remembers the','Magnolia Inn Restaurant?'];W=1200;top=60+84*2
m=Image.open('mg.png').convert('RGBA');m=m.crop(m.getchannel('A').point(lambda p:255 if p>30 else 0).getbbox());print(m.size)
h=900;m=m.resize((round(h*m.width/m.height),h),Image.LANCZOS)
H=top+60+h+70
im=Image.new('RGBA',(W,H),(240,236,225,255));d=ImageDraw.Draw(im);y=60
for t in lines:
    l=d.textlength(t,font=f);d.text(((W-l)/2,y),t,font=f,fill=(28,26,24));y+=84
im.alpha_composite(m,((W-m.width)//2,top+60));im.convert('RGB').save('hm_magnolia_inn_restaurant.jpg',quality=92,subsampling=0)
print(im.size,hashlib.sha256(open('hm_magnolia_inn_restaurant.jpg','rb').read()).hexdigest())
