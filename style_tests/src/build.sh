set -e
python3 aud.py
for p in a b; do for k in 0 1; do node r.js $p movie $p$k.mp4 $((k*150)) $((k*150+150)) & done; done; wait
for p in a b; do printf "file $p%s.mp4\n" 0 1 > $p.txt; ffmpeg -v error -y -f concat -i $p.txt -c copy ${p}_v.mp4; done
O=../out; mkdir -p $O
for p in "a Style_1_Ink_Woodcut_Viking" "b Style_2_Thick_Marker_Vegetable_Lamb"; do set -- $p
ffmpeg -v error -y -i $1_v.mp4 -i $1.wav -c:v copy -af loudnorm=I=-13.2:TP=-1.2 -ar 48000 -c:a aac -b:a 192k -t 10 -movflags +faststart $O/$2.mp4
ffprobe -v error -show_entries format=duration,size:stream=width,height,nb_frames -of csv=p=0 $O/$2.mp4
ffmpeg -i $O/$2.mp4 -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1
ffmpeg -v error -y -i $O/$2.mp4 -vf "fps=2.4,scale=480:-1,tile=4x6:padding=4" -frames:v 1 st/$1-film.jpg; done
ffmpeg -v error -y -i ../ref/big-ae9PhRIJyBg.png -ss 4.4 -i a_v.mp4 -i ../ref/big-ygpwLqdWkjY.png -ss 9.3 -i b_v.mp4 -filter_complex "[0]scale=960:540,setsar=1[a];[1]scale=960:540,setsar=1[b];[2]scale=960:540,setsar=1[c];[3]scale=960:540,setsar=1[d];[a][b]hstack[x];[c][d]hstack[y];[x][y]vstack" -frames:v 1 st/cmp.jpg
