# Re-crops the finished tarot loops to art only (no frames, titles or arches). No new generation.
import subprocess
SRC='/home/user/workspace/live/vid'; OUT='/home/user/workspace/toolbox/loops'
# strategy id: (source, x, y, size)
# One source per spot: no image is used twice. Spots without a unique grounded scene stay as placeholders.
M={'absorb': ('the-magician', 0, 440, 720), 'create': ('wheel-of-fortune', 90, 500, 540), 'breathe': ('the-high-priestess', 80, 290, 560), 'hum': ('the-devil-v2', 0, 430, 720), 'pleasure': ('the-sun', 100, 450, 520), 'double': ('the-tower', 0, 330, 720), 'mistake': ('the-hanged-one', 0, 380, 720), 'howto': ('the-hierophant', 0, 330, 720), 'bid': ('the-star', 0, 330, 720), 'place': ('death', 0, 330, 720), 'advocate': ('justice', 0, 330, 720), 'contact': ('nine-of-swords-clean', 0, 360, 720), 'step': ('the-hermit', 0, 330, 720), 'shake': ('four-of-wands', 0, 450, 720), 'welcome': ('ten-of-cups', 0, 420, 720), 'witness': ('temperance', 90, 420, 540), 'repair': ('the-lovers-v2', 0, 360, 720), }
# Home banner: the Fool, whole card with gold frame, title plate covered with the frameless art. Plays once.
subprocess.run(['ffmpeg','-v','error','-y','-i','/home/user/workspace/repo/video/the-fool.mp4','-i',f'{SRC}/the-fool.mp4','-filter_complex','[1:v]crop=720:1080:0:100,crop=548:100:86:958[p];[0:v][p]overlay=86:958,scale=640:960:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop_duration=1.5[v]','-map','[v]','-an','-c:v','libx264','-crf','26','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'{OUT}/fool.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/fool.mp4','-frames:v','1','-q:v','3',f'{OUT}/fool.jpg'],check=True)
# Ground me: Strength, whole card without title, hand-on-heart half played forward then back.
subprocess.run(['ffmpeg','-v','error','-y','-i','/home/user/workspace/repo/video/strength.mp4','-i',f'{SRC}/strength.mp4','-filter_complex','[1:v]crop=720:1080:0:100,crop=548:100:86:958[p];[0:v][p]overlay=86:958,trim=0:2.4,setpts=(PTS-STARTPTS)*1.4,scale=640:960:flags=lanczos,setsar=1,fps=24,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]','-map','[v]','-an','-c:v','libx264','-crf','26','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'{OUT}/ground.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/ground.mp4','-frames:v','1','-q:v','3',f'{OUT}/ground.jpg'],check=True)
for k,(n,x,y,s) in M.items():
    base=f"crop={s}:{s}:{x}:{y},scale=480:480:flags=lanczos,setsar=1,fps=24"
    if k in ("breathe","mine"):  # calm opening only (no mouthing), forward then back, half speed
        f=f"[0:v]trim=0:1.5,setpts=2*(PTS-STARTPTS),{base},split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]"
    else:             # half-second crossfade from the end back into the start
        f=f"[0:v]{base},split[a][b];[a]trim=0.5:4,setpts=PTS-STARTPTS,fps=24[m];[b]trim=0:0.5,setpts=PTS-STARTPTS,fps=24[h];[m][h]xfade=transition=fade:duration=0.5:offset=3[v]"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{SRC}/{n}.mp4','-filter_complex',f,'-map','[v]','-an','-c:v','libx264','-crf','28','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'{OUT}/{k}.mp4'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/{k}.mp4','-frames:v','1','-q:v','4',f'{OUT}/{k}.jpg'],check=True)
