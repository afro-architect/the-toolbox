# Paints the wall swords out of the Nine of Swords clip with synthesized stone. No new generation.
import cv2,numpy as np,subprocess
SRC='/home/user/workspace/live/vid/nine-of-swords.mp4';OUT='/home/user/workspace/live/vid/nine-of-swords-clean.mp4'
cap=cv2.VideoCapture(SRC);fps=cap.get(5);frames=[]
while True:
    ok,f=cap.read()
    if not ok: break
    frames.append(f)
f0=frames[0].astype(np.float32);H,W=f0.shape[:2]
x0,x1,y0,y1=172,568,100,492
# smooth wall colour: blend the clean columns either side, row by row
L=cv2.GaussianBlur(f0[y0:y1,160:174].mean(1,keepdims=True),(1,31),0)
R=cv2.GaussianBlur(f0[y0:y1,566:580].mean(1,keepdims=True),(1,31),0)
t=np.linspace(0,1,x1-x0)[None,:,None];base=L*(1-t)+R*t
# stone grain from clean wall under the swords
src=f0[488:530,310:440];grain=src-cv2.GaussianBlur(src,(0,0),6)
rng=np.random.default_rng(3);tex=np.zeros_like(base);n=np.zeros(base.shape[:2]+(1,))
for _ in range(700):
    h,w=28,28;sy,sx=rng.integers(0,grain.shape[0]-h),rng.integers(0,grain.shape[1]-w);dy,dx=rng.integers(0,base.shape[0]-h),rng.integers(0,base.shape[1]-w)
    win=np.outer(np.hanning(h),np.hanning(w))[:,:,None];tex[dy:dy+h,dx:dx+w]+=grain[sy:sy+h,sx:sx+w]*win;n[dy:dy+h,dx:dx+w]+=win**2
plate=np.clip(base+tex/np.sqrt(n+1e-3),0,255)
mask=np.zeros((H,W),np.float32);mask[y0:y1,x0:x1]=1
for c,a in (((232,500),(100,108)),((527,505),(70,96))):cv2.ellipse(mask,c,a,0,0,360,0,-1)  # heads
mask=cv2.GaussianBlur(mask,(0,0),3)[y0:y1,x0:x1,None]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',OUT],stdin=subprocess.PIPE)
for f in frames:
    g=f.copy();g[y0:y1,x0:x1]=(f[y0:y1,x0:x1]*(1-mask)+plate*mask).astype(np.uint8);p.stdin.write(g.tobytes())
p.stdin.close();p.wait()
