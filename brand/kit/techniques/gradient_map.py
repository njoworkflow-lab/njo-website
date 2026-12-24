"""Recolour any cut-out into NJO brand tones with a luminance gradient map.
Usage: python gradient_map.py in.png out.png [njo|plum|mauve]
Photoshop equivalent: Layer > New Adjustment Layer > Gradient Map with the same stops.
"""
import sys,numpy as np
from PIL import Image
MAPS={'njo':[(0,(70,6,26)),(0.3,(176,20,60)),(0.6,(237,66,95)),(0.85,(255,150,172)),(1,(255,236,240))],
      'plum':[(0,(46,10,30)),(0.35,(128,40,78)),(0.65,(214,116,150)),(0.88,(250,196,210)),(1,(255,240,244))],
      'mauve':[(0,(52,22,40)),(0.35,(120,76,98)),(0.65,(190,150,168)),(0.88,(236,214,222)),(1,(252,244,247))]}
def gmap(im,stops):
    a=np.array(im.convert('RGBA')).astype(np.float32)/255;rgb,al=a[...,:3],a[...,3]
    L=0.3*rgb[...,0]+0.59*rgb[...,1]+0.11*rgb[...,2]
    lo,hi=np.percentile(L[al>0.5],[2,98]);L=np.clip((L-lo)/(hi-lo+1e-6),0,1)   # use full range
    out=np.zeros(L.shape+(3,),np.float32)
    for (p0,c0),(p1,c1) in zip(stops,stops[1:]):
        m=(L>=p0)&(L<=p1);t=((L-p0)/(p1-p0))[...,None]
        out[m]=(np.array(c0)*(1-t)+np.array(c1)*t)[m]
    res=np.dstack([out,al[...,None]*255]).astype(np.uint8);return Image.fromarray(res,'RGBA')
if __name__=='__main__':
    gmap(Image.open(sys.argv[1]),MAPS[sys.argv[3] if len(sys.argv)>3 else 'njo']).save(sys.argv[2]);print('saved',sys.argv[2])
