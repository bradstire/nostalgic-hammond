from PIL import Image,ImageDraw,ImageFont
import hashlib
f=ImageFont.truetype('RS.ttf',64);f.set_variation_by_axes([100,36,800,0])
lines=['Who remembers','Didi-Wa Restaurant?'];W=1200;top=60+84*2
m=Image.open('dw.png').convert('RGBA');m=m.crop(m.getchannel('A').point(lambda p:255 if p>30 else 0).getbbox());print(m.size)
w=940;m=m.resize((w,round(w*m.height/m.width)),Image.LANCZOS)
H=top+70+m.height+100
im=Image.new('RGBA',(W,H),(240,236,225,255));d=ImageDraw.Draw(im);y=60
for t in lines:
    l=d.textlength(t,font=f);d.text(((W-l)/2,y),t,font=f,fill=(28,26,24));y+=84
im.alpha_composite(m,((W-w)//2,top+70));im.convert('RGB').save('hm_didi_wa_restaurant.jpg',quality=92,subsampling=0)
print(im.size,hashlib.sha256(open('hm_didi_wa_restaurant.jpg','rb').read()).hexdigest())
a=im.convert('RGB').resize((800,800*H//W));b=Image.open('dwlive.png').convert('RGB').resize((800,800));s=Image.new('RGB',(1600,max(a.height,800)),'white');s.paste(a,(0,0));s.paste(b,(800,0));s.save('dwcmp.png')
