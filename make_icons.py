"""Generate all app icons.
Usage:  python3 tools/make_icons.py            -> placeholder "UG" icons
        python3 tools/make_icons.py logo.png   -> icons from your real logo
Requires: pip install pillow
"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
BG=(5,8,5); GREEN=(31,170,89)
OUT=os.path.join(os.path.dirname(__file__),'..','icons')

def placeholder(size):
    im=Image.new('RGB',(size,size),BG); d=ImageDraw.Draw(im)
    m=int(size*.12); d.ellipse([m,m,size-m,size-m],outline=GREEN,width=max(4,size//40))
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','arialbd.ttf'):
        try: f=ImageFont.truetype(p,int(size*.34)); break
        except Exception: f=ImageFont.load_default()
    d.text((size/2,size/2),'UG',font=f,fill=(238,245,238),anchor='mm'); return im

def from_logo(path,size,pad):
    logo=Image.open(path).convert('RGBA'); im=Image.new('RGBA',(size,size),BG+(255,))
    box=int(size*(1-2*pad)); logo.thumbnail((box,box),Image.LANCZOS)
    im.paste(logo,((size-logo.width)//2,(size-logo.height)//2),logo); return im.convert('RGB')

src=sys.argv[1] if len(sys.argv)>1 else None
mk=(lambda s,pad: from_logo(src,s,pad)) if src else (lambda s,pad: placeholder(s))
mk(192,.06).save(f'{OUT}/icon-192.png'); mk(512,.06).save(f'{OUT}/icon-512.png')
mk(512,.20).save(f'{OUT}/maskable-512.png')   # extra padding = safe zone for round masks
mk(180,.06).save(f'{OUT}/apple-touch-icon.png')
print('Icons written to',os.path.abspath(OUT))
