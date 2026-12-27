# Code-drawn background textures: tileable sand grain and a waxy leaf surface.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
def noise(h,w,scale):  # periodic noise, so it tiles without seams
    fy=np.fft.fftfreq(h)[:,None]; fx=np.fft.fftfreq(w)[None,:]
    a=np.real(np.fft.ifft2(np.fft.fft2(rng.standard_normal((h,w)))*np.exp(-(fx**2+fy**2)*(scale**2)*20)))
    return (a-a.mean())/a.std()
def save(a,p,q): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(p,quality=q)
# Sand: fine grain, soft drifts, a few dark and light flecks
N=512; base=np.array([241,229,206.])
g=noise(N,N,.6)*7+noise(N,N,3)*4+noise(N,N,30)*4
s=base+g[...,None]*np.array([1,.95,.85])
f=rng.random((N,N)); s[f>.985]-=np.array([38,36,34]); s[f<.012]+=14
save(s,'sand.webp',72)
# Leaf: midrib, curving side veins, waxy sheen, fine cell grain
W,H=1400,700
v=Image.new('L',(W,H),0); d=ImageDraw.Draw(v)
mid=lambda x: H*.56+70*np.sin(x/W*2.6+.4)
d.line([(x,mid(x)) for x in range(-20,W+20,10)],fill=255,width=11)
for i,x0 in enumerate(range(-200,W,120)):
    for side in (-1,1):
        x=x0+(60 if side>0 else 0); pts=[(x+t*430,mid(x)+side*(t**.8)*470) for t in np.linspace(0,1,40)]
        for k in range(39): d.line(pts[k:k+2],fill=int(200-k*3.5),width=max(1,int(6*(1-k/40))))
vein=np.asarray(v.filter(ImageFilter.GaussianBlur(2)),float)/255
shade=np.asarray(v.filter(ImageFilter.GaussianBlur(9)).transform((W,H),Image.AFFINE,(1,0,0,0,1,-9)),float)/255
y,x=np.mgrid[0:H,0:W]
sheen=np.exp(-(((x-W*.28)*.55+(y-H*.2)*1.0)/190)**2)+.55*np.exp(-(((x-W*.78)*.6+(y-H*.75))/140)**2)
L=np.array([55,88,42.])+(noise(H,W,2)*3.5+noise(H,W,60)*7)[...,None]
L+=vein[...,None]*np.array([70,86,30])-shade[...,None]*np.array([22,28,16])
L+=(sheen*(1+noise(H,W,9)*.18))[...,None]*np.array([52,64,44])
save(L,'leaf.webp',78)
