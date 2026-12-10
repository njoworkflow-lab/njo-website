"""Trace a high-res logo PNG (transparent) into SVG: python vectorize_logo.py logo.png out_dir
Upscales 4x, finds contours (OpenCV), writes evenodd-filled paths in 4 brand colours."""
import cv2,numpy as np
from PIL import Image
import sys
src=sys.argv[1] if len(sys.argv)>1 else "logo_master.png"
im=Image.open(src).convert('RGBA'); a=np.array(im)[:,:,3]
S=4
big=cv2.resize(a,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC)
big=cv2.GaussianBlur(big,(5,5),0)
_,bw=cv2.threshold(big,127,255,cv2.THRESH_BINARY)
cnts,hier=cv2.findContours(bw,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
ys,xs=np.where(bw>0); x0,y0,x1,y1=xs.min(),ys.min(),xs.max(),ys.max()
W,H=(x1-x0)/S,(y1-y0)/S
def path(cs):
    d=[]
    for c in cs:
        if cv2.contourArea(c)<4*S*S: continue
        c=cv2.approxPolyDP(c,0.6,True).reshape(-1,2)
        pts=[((x-x0)/S,(y-y0)/S) for x,y in c]
        d.append('M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+' Z')
    return ' '.join(d)
D=path(cnts)
# split mark vs wordmark: mark is left of gap
cols=(bw>0).any(axis=0); gapx=None
run=0
for x in range(x0+int((x1-x0)*0.25),x1):
    if not cols[x]: run+=1
    else:
        if run>20*S: gapx=x-run; break
        run=0
mark=[c for c in cnts if c[:,0,0].max()<=gapx]
mb=np.vstack(mark).reshape(-1,2); mx1,my0,my1=mb[:,0].max(),mb[:,1].min(),mb[:,1].max()
def svg(d,w,h,fill): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.0f}" height="{h:.0f}"><path fill="{fill}" fill-rule="evenodd" d="{d}"/></svg>'
O=(sys.argv[2] if len(sys.argv)>2 else ".")+"/"
cols={'ink':'#1c1719','white':'#ffffff','pink':'#ef3067','black':'#000000'}
for n,c in cols.items():
    open(O+f'NJO_logo_full_{n}.svg','w').write(svg(D,W,H,c))
# mark only, tight
def pathm(cs):
    d=[]
    for c in cs:
        if cv2.contourArea(c)<4*S*S: continue
        c=cv2.approxPolyDP(c,0.6,True).reshape(-1,2)
        d.append('M'+' L'.join(f'{(x-x0)/S:.2f},{(y-my0)/S:.2f}' for x,y in c)+' Z')
    return ' '.join(d)
# exclude ® (small contour near top right of mark area?) — mark contours are left of gap so ® (right of square) included if before gap; filter by x
sq=[c for c in mark if cv2.boundingRect(c)[2]*cv2.boundingRect(c)[3]>(60*S)**2 or True]
Dm=pathm(mark); Wm=(mx1-x0)/S; Hm=(my1-my0)/S
for n,c in cols.items():
    open(O+f'NJO_mark_{n}.svg','w').write(svg(Dm,Wm,Hm,c))
print(W,H,Wm,Hm,gapx,len(cnts))
