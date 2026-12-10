"""Cut an object out of its background (NJO illustration pipeline).
Usage:  python cutout.py input.jpg output.png [--white]
  default : AI segmentation with rembg (isnet-general-use + u2net_human_seg merged = best hair/edges)
  --white : for drawings on white paper (engravings): flood-fills the white background from the edges
Install: pip install rembg pillow opencv-python numpy
"""
import sys,cv2,numpy as np
from PIL import Image,ImageChops
def white_bg(path,thr=222):
    im=np.array(Image.open(path).convert('RGB'));h,w=im.shape[:2]
    ff=(im.min(axis=2)>thr).astype(np.uint8);mask=np.zeros((h+2,w+2),np.uint8)
    for x in range(0,w,8):
        for y in (0,h-1):
            if ff[y,x]==1: cv2.floodFill(ff,mask,(x,y),2)
    for y in range(0,h,8):
        for x in (0,w-1):
            if ff[y,x]==1: cv2.floodFill(ff,mask,(x,y),2)
    bg=cv2.morphologyEx((ff==2).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    a=(1-bg)*255
    n,lab,st,_=cv2.connectedComponentsWithStats((a>0).astype(np.uint8))
    big=st[1:,4].max()
    for i in range(1,n):
        if st[i,4]<big*0.01: a[lab==i]=0          # delete islands < 1%
    a=cv2.GaussianBlur(a.astype(np.uint8),(3,3),0)
    out=Image.fromarray(im).convert('RGBA');out.putalpha(Image.fromarray(a));return out
def ai(path):
    from rembg import remove,new_session
    src=Image.open(path).convert('RGB')
    a1=remove(src,session=new_session('isnet-general-use')).split()[-1]
    a2=remove(src,session=new_session('u2net_human_seg')).split()[-1]
    a=ImageChops.lighter(a1,a2)                   # union keeps hair + body
    out=src.convert('RGBA');out.putalpha(a);return out
if __name__=='__main__':
    i,o=sys.argv[1],sys.argv[2]
    res=white_bg(i) if '--white' in sys.argv else ai(i)
    res.crop(res.getbbox()).save(o);print('saved',o)
