# Code-rendered 3D vine and wand (no generated images): sphere-swept geometry, z-buffer, film-style lighting.
import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7); S=3

def noise(x,y,s):
    g=np.random.default_rng(s).random((256,256))
    xi=np.floor(x).astype(int)&255; yi=np.floor(y).astype(int)&255; fx=x%1; fy=y%1
    a=g[xi,yi]*(1-fx)+g[(xi+1)&255,yi]*fx; b=g[xi,(yi+1)&255]*(1-fx)+g[(xi+1)&255,(yi+1)&255]*fx
    return a*(1-fy)+b*fy

class Scene:
    def __init__(s,w,h):
        s.w,s.h=w*S,h*S; s.z=np.full((s.h,s.w),-1e9); s.n=np.zeros((s.h,s.w,3)); s.c=np.zeros((s.h,s.w,3))
    def ball(s,p,r,col,grain=None):
        x,y,z=p*S; r*=S
        if r<.6: r=.6
        x0,x1=max(int(x-r),0),min(int(x+r)+2,s.w); y0,y1=max(int(y-r),0),min(int(y+r)+2,s.h)
        if x0>=x1 or y0>=y1: return
        X,Y=np.meshgrid(np.arange(x0,x1)-x,np.arange(y0,y1)-y); d=1-(X*X+Y*Y)/(r*r)
        nz=np.sqrt(np.clip(d,0,1)); Z=z+nz*r; view=s.z[y0:y1,x0:x1]; m=(d>0)&(Z>view)
        if not m.any(): return
        view[m]=Z[m]; N=np.dstack([X/r,Y/r,nz]); C=np.broadcast_to(col,N.shape).copy()
        if grain:
            u,seed=grain; ang=np.arctan2(N[...,1],N[...,2]+1e-6)
            k=noise(u*.035+ang*.3,ang*5+u*.012,seed); k2=noise(u*.5,ang*14,seed+1)
            C*=(.62+.6*k+.22*k2)[...,None]; N[...,0]+=(k2-.5)*.45; N[...,1]+=(noise(u*.06,ang*9,seed+2)-.5)*.6
        s.n[y0:y1,x0:x1][m]=N[m]; s.c[y0:y1,x0:x1][m]=C[m]
    def tube(s,f,r,col,grain=None,n=2600):
        u=0; prev=None
        for t in np.linspace(0,1,n):
            p=np.array(f(t),float); u+=0 if prev is None else np.linalg.norm(p-prev); prev=p
            s.ball(p,r(t),np.array(col)/255,(u,grain) if grain else None)
    def leaf(s,base,ang,L,W,tilt,col):
        base=np.array(base,float); d=np.array([np.cos(ang),np.sin(ang),.12]); side=np.array([-np.sin(ang),np.cos(ang),0])
        seed=int(rng.integers(1000))
        for t in np.linspace(0,1,int(L*S*.9)):
            wt=W*np.sin(np.pi*t**.8)**.9*(1-.15*t)
            for v in np.linspace(-1,1,max(int(wt*S*1.6),2)):
                p=base+d*L*t+side*v*wt
                p=p+np.array([0,tilt*L*.35*t*t,(abs(v)**1.6)*wt*.55+np.sin(t*np.pi)*L*.10-t*t*L*.12])
                vein=max(0,1-abs(v)*14)+.55*max(0,1-abs(((t*7-abs(v)*2.2)%1)-.5)*7)*(abs(v)<.85)
                c=np.array(col)/255*(.82+.35*noise(np.array(t*14),np.array(v*6),seed))
                c=c+vein*np.array([.16,.19,.05])
                x,y,z=p*S; r=1.7
                for yy in range(int(y-r),int(y+r)+1):
                    for xx in range(int(x-r),int(x+r)+1):
                        if 0<=xx<s.w and 0<=yy<s.h and z+1>s.z[yy,xx]:
                            s.z[yy,xx]=z+1; s.c[yy,xx]=c
                            s.n[yy,xx]=(side[0]*v*.75,side[1]*v*.75-.25*np.sin(t*6)*.5-vein*.2,.75)
    def render(s,path,glow=None):
        a=(s.z>-1e8).astype(float); n=s.n/(np.linalg.norm(s.n,axis=2,keepdims=True)+1e-9)
        def unit(v): v=np.array(v,float); return v/np.linalg.norm(v)
        key=unit([-.55,-.7,.55]); rim=unit([.7,.45,.15]); H=unit(key+[0,0,1])
        dk=np.clip(n@key,0,1); wrap=np.clip((n@key+.5)/1.5,0,1)
        spec=np.clip(n@H,0,1)**38; edge=(1-np.clip(n[...,2],0,1))**2.2; rl=np.clip(n@rim,0,1)*edge
        zf=np.where(a>0,s.z,0)
        def blur(m,r):
            k=2*r+1; c=np.pad(np.pad(m,((r+1,r),(r+1,r)),mode="edge").cumsum(0).cumsum(1),0)
            return (c[k:,k:]-c[:-k,k:]-c[k:,:-k]+c[:-k,:-k])/(k*k)
        occ=blur(zf*a,6*S)/(blur(a,6*S)+1e-6); ao=1-np.clip((occ-zf)/(14*S),0,.6)
        col=s.c**1.25
        out=col*(.16*np.array([.75,.9,1.0])+1.45*(.65*dk+.35*wrap)[...,None]*np.array([1.0,.88,.66]))*ao[...,None]
        out+=spec[...,None]*np.array([1.0,.9,.7])*.5+rl[...,None]*np.array([.45,.85,.85])*.75
        out=out/(1+out*.22); out=np.clip(out*1.12,0,1)**(1/1.12)
        rgb=out*a[...,None]; al=a.copy()
        if glow:
            Y,X=np.mgrid[0:s.h,0:s.w]
            for gx,gy,r,col2,k in glow:
                g=np.exp(-((X-gx*S)**2+(Y-gy*S)**2)/(r*S)**2)*k
                add=g[...,None]*np.array(col2)/255
                rgb=rgb+add*(1-rgb); al=al+g*(1-al)
        # soft cast shadow beneath
        sh=blur(np.roll(np.roll(a,7*S,0),4*S,1),4*S)*.42
        al2=np.clip(al+sh*(1-al),0,1); rgb=rgb/(al2[...,None]+1e-6)
        im=Image.fromarray((np.dstack([np.clip(rgb,0,1),al2])*255).astype(np.uint8),"RGBA")
        im.resize((s.w//S*1,s.h//S*1),Image.LANCZOS).save(path,"WEBP",quality=90,method=6)

WOOD=(122,86,52); OLD=(92,66,42); STEM=(96,112,56); LEAF=(82,124,52); LEAF2=(132,150,62)

# Header vine: one continuous, non-repeating piece
v=Scene(1800,160)
main=lambda t:(t*1860-30, 80+11*np.sin(t*9.4)+4*np.sin(t*23+1), 8*np.sin(t*17))
def twin(phase,amp):
    def f(t):
        x,y,z=main(t); a=t*46+phase
        return (x, y+amp*np.sin(a), z+amp*np.cos(a))
    return f
v.tube(main,lambda t:7.5+2*np.sin(t*13)**2,OLD,11,4200)
v.tube(twin(0,12),lambda t:3.6+np.sin(t*31),WOOD,23,4200)
v.tube(twin(3.4,14),lambda t:2.2,STEM,37,4200)
for i,t in enumerate(np.linspace(.025,.975,21)):
    x,y,z=main(t); up=-1 if i%2 else 1; x+=rng.uniform(-18,18)
    ang=up*rng.uniform(.35,.95)+(0 if rng.random()<.7 else np.pi)
    stem_end=(x+16*np.cos(ang), y+16*np.sin(ang), z+12)
    v.tube(lambda q,x=x,y=y,z=z,e=stem_end:(x+(e[0]-x)*q,y+(e[1]-y)*q,z+(e[2]-z)*q),lambda q:2.4-q,STEM,n=80)
    v.leaf(stem_end,ang,rng.uniform(36,52),rng.uniform(12,18),up*-.5,LEAF if i%3 else LEAF2)
for t in [.13,.37,.62,.86]:
    x,y,z=main(t); d=1 if rng.random()<.5 else -1
    v.tube(lambda q,x=x,y=y,z=z,d=d:(x+46*q+(16*(1-q)+2)*np.sin(q*11)*q, y+d*(30*q+(14*(1-q))*(1-np.cos(q*11))), z+10),
           lambda q:2.6*(1-q)+.7,STEM,n=600)
v.render("../vine.webp")

# Wand: turned wood, wrapped tendril, amber tip
w=Scene(640,100)
axis=lambda t:(22+t*545, 58-t*10, 0)
def rad(t):
    knob=9*np.exp(-((t-.03)/.028)**2)+6*np.exp(-((t-.27)/.012)**2)+5*np.exp(-((t-.31)/.008)**2)
    return 9.5*(1-t)+3.4*t+knob
w.tube(axis,rad,WOOD,51,3200)
wrap=lambda t:(axis(.2+t*.72)[0], axis(.2+t*.72)[1]+(rad(.2+t*.72)+2)*np.sin(t*30), (rad(.2+t*.72)+2)*np.cos(t*30))
w.tube(wrap,lambda t:2.4-1.2*t,STEM,n=2600)
for t,ang,L in [(.52,-.6,40),(.68,.6,34),(.82,-.55,30)]:
    p=axis(t); w.leaf((p[0],p[1],6),ang,L,L*.3,-.4 if ang<0 else .4,LEAF2 if t>.6 else LEAF)
tip=axis(1); 
w.ball(np.array([tip[0]+9,tip[1],2.]),12,np.array([1.0,.74,.3]))
w.render("../wand.webp",glow=[(tip[0]+9,tip[1],30,(255,190,90),.75),(tip[0]+9,tip[1],9,(255,240,200),.85)])
