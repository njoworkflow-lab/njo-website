import numpy as np, cv2, sys
from PIL import Image, ImageFilter
def register(orig,edit):
    o=cv2.imread(orig); e=cv2.imread(edit)
    sc=1600/o.shape[1]; og=cv2.cvtColor(cv2.resize(o,None,fx=sc,fy=sc),cv2.COLOR_BGR2GRAY)
    se=1600/e.shape[1]; eg=cv2.cvtColor(cv2.resize(e,None,fx=se,fy=se),cv2.COLOR_BGR2GRAY)
    sift=cv2.SIFT_create(6000); k1,d1=sift.detectAndCompute(eg,None); k2,d2=sift.detectAndCompute(og,None)
    m=cv2.BFMatcher().knnMatch(d1,d2,k=2); good=[a for a,b in m if a.distance<0.7*b.distance]
    src=np.float32([k1[g.queryIdx].pt for g in good])/se; dst=np.float32([k2[g.trainIdx].pt for g in good])/sc
    M,inl=cv2.estimateAffine2D(src,dst,method=cv2.RANSAC,ransacReprojThreshold=4)
    print(edit.split('/')[-1],'matches',len(good),'inliers',int(inl.sum()),'scale x %.4f y %.4f'%(M[0,0],M[1,1]))
    return o,cv2.warpAffine(e,M,(o.shape[1],o.shape[0]),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
def comp(o,w,out,thr=0.10):
    O=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGR2RGB)); E=Image.fromarray(cv2.cvtColor(w,cv2.COLOR_BGR2RGB)); s=8
    ol=np.asarray(O.resize((O.size[0]//s,O.size[1]//s)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)/255
    el=np.asarray(E.resize((O.size[0]//s,O.size[1]//s)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)/255
    el=el-(np.median(el,(0,1))-np.median(ol,(0,1))); d=np.abs(el-ol).max(-1)
    mi=Image.fromarray((d>thr).astype(np.uint8)*255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2.5))
    print('  changed %.1f%%'%(100*float((np.asarray(mi)>40).mean())))
    mf=mi.resize(O.size,Image.BICUBIC).filter(ImageFilter.GaussianBlur(10)); res=Image.composite(E,O,mf); res.save(out,quality=94); return res
def run(orig,edit,out,thr=0.10):
    o,w=register(orig,edit); return comp(o,w,out,thr)
if __name__=='__main__':
    R='/home/user/njo-inputs/'; out={}
    for k,src in [('a1','anatomy'),('a2','anatomy'),('h1','haulers'),('h2','haulers')]: out[k]=run(R+'originals/'+src+'.jpg',R+'edits/'+k+'.png',R+'edits/'+k+'-comp.jpg')
    a=out['a1']; b=out['a2']; O=Image.open(R+'originals/anatomy.jpg').convert('RGB')
    d=np.abs(np.asarray(b).astype(np.int16)-np.asarray(O).astype(np.int16)).max(-1); m=Image.fromarray((d>6).astype(np.uint8)*255).filter(ImageFilter.GaussianBlur(3))
    Image.composite(b,a,m).save(R+'edits/a12-comp.jpg',quality=94)
    s=Image.new('RGB',(1600,1110)); h=out['h1']; s.paste(h.resize((1600,740)),(0,0))
    s.paste(h.crop((1500,500,2700,1240)).resize((600,370)),(0,740)); s.paste(Image.open(R+'edits/a12-comp.jpg').crop((1500,1700,3840,2893)).resize((726,370)),(620,740)); s.paste(out['h2'].crop((2900,300,3700,1500)).resize((247,370)),(1353,740))
    s.save('/tmp/claude-0/s/423584281763/scratchpad/edits2.jpg',quality=85)
