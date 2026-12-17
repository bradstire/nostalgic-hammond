# Second-look cards (image 2 of a pair): Roboto Serif 64/800 header on the cream card, art placed straight
# from the production masters on print-assets. The header says what the picture is, since image 1 is the original.
from PIL import Image,ImageDraw,ImageFont
import hashlib
P='/home/claude/pa/hattiesburg/'
f=ImageFont.truetype('RS.ttf',64);f.set_variation_by_axes([100,36,800,0])
def card(out,lines,src,w,panel=None,pad=60):
    m=Image.open(src).convert('RGBA');m=m.crop(m.getchannel('A').point(lambda p:255 if p>30 else 0).getbbox())
    m=m.resize((w,round(w*m.height/m.width)),Image.LANCZOS)
    W=1200;top=60+84*len(lines)+50
    ph=m.height+(2*pad if panel else 0);H=top+ph+70
    im=Image.new('RGBA',(W,H),(240,236,225,255));d=ImageDraw.Draw(im);y=60
    for t in lines:
        l=d.textlength(t,font=f);assert l<1120,(t,l);d.text(((W-l)/2,y),t,font=f,fill=(28,26,24));y+=84
    if panel: d.rectangle([50,top,W-51,top+ph-1],fill=panel)
    im.alpha_composite(m,((W-w)//2,top+(pad if panel else 0)))
    im.convert('RGB').save(out,quality=92,subsampling=0);print(out,im.size,len(open(out,'rb').read()),hashlib.sha256(open(out,'rb').read()).hexdigest())
card('hb_albert_speeds_2.jpg',["Albert Speed's sign,",'redrawn'],P+'wave2/speeds_sign_front_blackloc.png',960)
card('hb_camelot_music_2.jpg',['The Camelot Music rainbow bag,','redrawn'],P+'wave2/camelot_v3_bag1974.png',880,(252,250,245,255))
card('hb_hub_city_2.jpg',['The 1966 ad, restored'],P+'hubcity_ad_front_v3.png',1080)
card('hb_beverly_2.jpg',['The Beverly lettering,','redrawn'],P+'beverly_tee_front_teal.png',900,(22,25,32,255))
