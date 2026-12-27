# Builds square site loops from the generated clips. Trims remove mouthed speech or camera looks.
import subprocess
A='/home/user/workspace/toolbox_art';OUT='/home/user/workspace/toolbox/loops'
base="crop=720:720:280:0,scale=480:480:flags=lanczos,setsar=1,fps=24"
def run(k,args,f):
    subprocess.run(['ffmpeg','-v','error','-y',*args,'-filter_complex',f,'-map','[v]','-an','-c:v','libx264','-crf','27','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'{OUT}/{k}.mp4'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/{k}.mp4','-frames:v','1','-q:v','4',f'{OUT}/{k}.jpg'],check=True)
for k in "listen feet culture elder flare routes collective group orient thought unhook part mine proof sharp".split():
    run(k,['-i',f'{A}/raw/{k}.mp4'],f"[0:v]{base}[v]")
run('loop',['-i',f'{A}/raw/loop.mp4'],f"[0:v]trim=0:2.6,setpts=PTS-STARTPTS,{base}[v]")
for k,end in (('sense',1.1),('ifthen',1.5)):  # calm opening, forward then back
    run(k,['-i',f'{A}/raw/{k}.mp4'],f"[0:v]trim=0:{end},setpts=1.6*(PTS-STARTPTS),{base},split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]")
for k in ('trust','ask'):
    run(k,['-i',f'{A}/raw/{k}.mp4'],f"[0:v]{base}[v]")
for k,end in (('log',2.1),('support',1.6)):  # calm opening, forward then back
    run(k,['-i',f'{A}/raw/{k}.mp4'],f"[0:v]trim=0:{end},setpts=1.5*(PTS-STARTPTS),{base},split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]")
for k in ('check','joy'):
    run(k,['-i',f'{A}/raw/{k}.mp4'],f"[0:v]{base}[v]")
# "I trust you", said once; stops before the hand drops and holds the smile. Never reversed.
run('validate',['-i',f'{A}/raw/validate_trust.mp4'],f"[0:v]trim=0:3,setpts=PTS-STARTPTS,{base},tpad=stop_mode=clone:stop_duration=1[v]")
