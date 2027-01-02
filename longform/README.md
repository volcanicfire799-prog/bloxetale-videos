# Bloxetale longform

One 10–15 minute widescreen video **every 2 days at 9:00 AM Auckland**, posted to YouTube through **Metricool**.
Slots: 3 Jan 2027, 5 Jan, 7 Jan, 9 Jan and so on, always two days apart, straight through month ends.

| # | Title | Series | Goes live |
|---|---|---|---|
| 1 | Would You Survive 100 Floors? | Would you survive? | Sun 3 Jan 2027 |
| 2 | What If Time Stopped For Everyone But You? | What if? | Tue 5 Jan 2027 |

## What every episode needs
- Series take turns: *What would you do?*, *What if?*, *Would you survive?* Episode 3 is a *What would you do?*
- The clean stick figures from episode 2 exactly as they are (`web/chars2.js`), with its lighting (`web/light.js`). No redesigns.
- Kokoro voices. No burned-in captions; subtitles go in `subtitles.srt`.
- Captivating: a danger or mystery in the first 10 seconds, a clock or count that keeps getting worse, A/B choices for the viewer, jokes, one emotional turn, and a hidden clue that pays off at the end.
- New story, new places and new props each time. Nothing copied from earlier episodes or other channels.

## How to make one
1. Copy the newest episode's folder (without its mp4, audio and picture files). Write `script.txt` (`id|voice|text`) and `lines.json`, about 1,850 words.
2. Voices: `KOKORO_DIR=<models> python3 make_voice.py`, then `make_timeline.py` and `make_srt.py`. Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` (kokoro-onnx releases), and `sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8` (k2-fsa/sherpa-onnx, asr-models release).
3. Draw the shots in `web/part1.js` and `web/part2.js`; look at all of them with `node ../tools/sheet.js shots <from> <to> <out>`.
4. `node render.js cues`, `python3 make_audio.py`, then `bash ../tools/render_and_encode.sh <frames>` in the background (about 25 minutes).
5. Check: every line heard in the mix (`../tools/mixasr.py`), loudness near -14.5 LUFS, length, no black or stuck parts, and look through the whole film.
6. `make_thumb.js`, `youtube.md`, `script.md`. Commit and push. The mp4 must stay under 100 MB.
7. Schedule in Metricool (brand `bloxetale`) using the raw.githubusercontent.com links for that commit: public, not made for kids, Entertainment, custom thumbnail. Read it back, then add a row to the table above.
