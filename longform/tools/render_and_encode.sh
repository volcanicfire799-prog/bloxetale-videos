# run inside an episode folder: bash ../tools/render_and_encode.sh <frames>   -> /tmp/longform/ch2/out.mp4
set -e
S=/tmp/longform; mkdir -p $S/ch2; N=${1:?number of frames (printed by: node render.js cues)}
python3 - <<P > $S/ch2/jobs
n=$N;k=32
for i in range(k): print(i*n//k,(i+1)*n//k,"$S/ch2/c%02d.mp4"%i)
P
xargs -P4 -L1 node render.js chunk < $S/ch2/jobs
for i in $(seq -w 0 31); do echo "file '$S/ch2/c$i.mp4'"; done > $S/ch2/list
ffmpeg -v error -y -f concat -safe 0 -i $S/ch2/list -c copy $S/ch2/v.mp4
echo RENDERED
# master the sound, then encode to about 90 MB (GitHub refuses files over 100 MB)
ffmpeg -v error -y -i audio/mix.wav -af "volume=5.6dB,alimiter=limit=0.84:level=false:attack=3:release=60" -ar 48000 -c:a aac -b:a 160k $S/ch2/final.m4a
 C=/tmp/longform/ch2; cd $C
X="-c:v libx264 -preset fast -tune animation -b:v 850k -pix_fmt yuv420p"
ffmpeg -v error -y -i v.mp4 $X -pass 1 -an -f null /dev/null
ffmpeg -v error -y -i v.mp4 -i final.m4a -map 0:v -map 1:a $X -pass 2 -c:a copy -movflags +faststart out.mp4
ls -l out.mp4; ffprobe -v error -show_entries format=duration:stream=codec_name,duration -of csv out.mp4
