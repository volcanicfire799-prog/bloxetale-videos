# Bloxetale longform

One 10–15 minute widescreen video **every 2 days at 9:00 AM Auckland**, posted to YouTube through **Metricool**.
Slots: 3 Jan 2027, 5 Jan, 7 Jan, 9 Jan and so on, always two days apart, straight through month ends.

| # | Title | Series | Goes live |
|---|---|---|---|
| 1 | Would You Survive 100 Floors? | Would you survive? | Sun 3 Jan 2027 |
| 2 | What If Time Stopped For Everyone But You? | What if? | Tue 5 Jan 2027 |
| 3 | What Would You Do If Your Island Was Alive? | What would you do? | Thu 7 Jan 2027 |

## The three-day buffer
- Keep at least three days of long videos finished and scheduled ahead: the next **three** slots should always be filled. If one is empty, make that episode now.
- Shorts belong to another chat and post 4 times a day (10, 11, 12 and 1 o'clock). The fifth upload of the day, 9:00 AM, is for long videos. Never touch the shorts.

## Approving a script
The owner has approved scripts in advance, but only when **all three** are true. Write the result in `APPROVALS.md` before making the video.
1. **New.** Checked against `APPROVALS.md`, every story on `main` and the `longform` branch, and the titles on the channel. If those records can't be read, it is not approved.
2. **Suits YouTube's advertiser-friendly guidelines** (read the current page each time). No graphic violence, sexual, hateful, shocking or dangerous material. Calling it fiction or adding a disclaimer doesn't fix a problem. Never promise that YouTube will monetise a video.
3. **Meets the rules below** for quality, format and audience.

If one fails, don't queue it. Write down why, and suggest a safer and clearly different version.

## Thumbnails (approved look, always use it)
The owner called the first ones too gimmicky, then approved this look on 2 January 2027: "yes perfect keep this as a rule". Copy it from episodes 1 to 3; don't bring back the old style.
- One calm image that looks like a still from a film, with real mood and light and one thing to wonder about.
- Always include a few words (two to four): clean bold Poppins in white, usually with one warm yellow part (`#ffcf6b`) and a soft shadow. Put them in empty space, touching nothing. They add to the title and never repeat it. Used so far: "Room for one.", "Still 3:07.", "It woke up."
- No thick outlines, tilted words, yellow banners, or shocked and shouting faces.
- It must still be clear at 210 pixels wide.

## What every episode needs
- Series take turns: *What would you do?*, *What if?*, *Would you survive?* Episode 4 is a *Would you survive?*
- The clean stick figures from episodes 2 and 3 exactly as they are (`web/chars2.js`), with its lighting (`web/light.js`). No redesigns.
- Kokoro voices. No burned-in captions; skip `subtitles.srt`. The owner only wants subtitles that are part of the video itself, never ones they have to add by hand (2 January 2027).
- Captivating: a danger or mystery in the first 10 seconds, a clock or count that keeps getting worse, A/B choices for the viewer, jokes, one emotional turn, and a hidden clue that pays off at the end.
- New story, new places and new props each time. Nothing copied from earlier episodes or other channels.

## How to make one
1. Copy the newest episode's folder (without its mp4, audio and picture files). Write `script.txt` (`id|voice|text`) and `lines.json`, about 1,850 words.
2. Voices: `KOKORO_DIR=<models> python3 make_voice.py`, then `make_timeline.py`. Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` (kokoro-onnx releases), and `sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8` (k2-fsa/sherpa-onnx, asr-models release).
3. Draw the shots in `web/part1.js` and `web/part2.js`; look at all of them with `node ../tools/sheet.js shots <from> <to> <out>`.
4. `node render.js cues`, `python3 make_audio.py`, then `bash ../tools/render_and_encode.sh <frames>` in the background (about 25 minutes).
5. Check: every line heard in the mix (`../tools/mixasr.py`), loudness near -14.5 LUFS, length, no black or stuck parts, and look through the whole film.
6. `make_thumb.js`, `youtube.md`, `script.md`. Commit and push. The mp4 must stay under 100 MB.
7. Schedule in Metricool (brand `bloxetale`) using the raw.githubusercontent.com links for that commit: public, not made for kids, Entertainment, custom thumbnail. Read it back, then add a row to the table above.
