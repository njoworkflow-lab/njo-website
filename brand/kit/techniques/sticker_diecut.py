"""Turn a transparent cut-out into an NJO die-cut sticker (white border + soft shadow).
Usage: python sticker_diecut.py cutout.png sticker.png [--border 0.012] [--noshadow]
Numbers = brand standard: border 1.2% of longest side, Card White #FAF7F5, Ink shadow 45%.
"""
import sys,cv2,numpy as np
from PIL import Image,ImageFilter
def sticker(im,border=0.012,shadow=True,maxside=1600):
    im.thumbnail((maxside,maxside),Image.LANCZOS)
    w,h=im.size;b=max(8,int(max(w,h)*border));pad=b*4
    can=Image.new('RGBA',(w+2*pad,h+2*pad));can.paste(im,(pad,pad),im)
    a=np.array(can.split()[-1])
    d=cv2.dilate((a>40).astype(np.uint8)*255,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*b+1,2*b+1)))
    d=cv2.morphologyEx(d,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(4*b+1,4*b+1)))
    d=cv2.GaussianBlur(d,(3,3),0)
    white=Image.new('RGBA',can.size,(250,247,245,255));white.putalpha(Image.fromarray(d))
    res=Image.new('RGBA',can.size)
    if shadow:
        s=Image.new('RGBA',can.size,(28,23,25,255))
        s.putalpha(Image.fromarray(d).filter(ImageFilter.GaussianBlur(b*1.2)).point(lambda v:int(v*0.45)))
        res.alpha_composite(s,(int(b*0.6),int(b*1.2)))
    res.alpha_composite(white);res.alpha_composite(can)
    return res.crop(res.getbbox())
if __name__=='__main__':
    bo=float(sys.argv[sys.argv.index('--border')+1]) if '--border' in sys.argv else 0.012
    sticker(Image.open(sys.argv[1]).convert('RGBA'),bo,'--noshadow' not in sys.argv).save(sys.argv[2]);print('saved',sys.argv[2])
