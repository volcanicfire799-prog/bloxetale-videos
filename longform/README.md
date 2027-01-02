# Bloxetale longform

One 10–15 minute widescreen video **every 2 days at 9:00 AM Auckland**, posted to YouTube through **Metricool**.
Slots: 3 Jan 2027, 5 Jan, 7 Jan, 9 Jan and so on, always two days apart, straight through month ends.

| # | Title | Series | Goes live |
|---|---|---|---|
| 1 | Would You Survive 100 Floors? | Would you survive? | Sun 3 Jan 2027 |
| 2 | What If Time Stopped? | What if? | Tue 5 Jan 2027 |
| 3 | Your Island Is Alive | What would you do? | Thu 7 Jan 2027 |
| 4 | The Worst Olympic Race Ever | You were there (real) | Sat 9 Jan 2027 |

## The look: Bo (every new video, from episode 5)
On 2 January 2027 the owner sent the Bo style kit and said "from now on only use this new animation style". It replaces the old stick figures. Episodes 1 to 4 stay as they are.
- Everything is in `bo/`. Read `bo/START_HERE.md` first, look at both pictures in `bo/sheets/`, and use `bo/code/ink.js` and `bo/code/bo.js`.
- Bo stars in every video: round white face, pink cheeks, teal bobble hat with an orange bobble, yellow shirt with one pocket. Don't redesign him, and nobody else wears his hat or shirt.
- Don't use the old characters or lighting (`chars2.js`, `light.js`, `cast.js`) or the optional looks in `tools/looks.js`.
- The sample clip is only a test. Never upload it.

## The three-day buffer
- Keep at least three days of long videos finished and scheduled ahead: the next **three** slots should always be filled. If one is empty, make that episode now.
- Shorts belong to another chat and post 4 times a day (10, 11, 12 and 1 o'clock). The fifth upload of the day, 9:00 AM, is for long videos. Never touch the shorts.

## How the owner wants to work
- Work on your own: "you dont need my approval". Scripts that pass the three conditions below, uploads and scheduling don't need a question first. Ask only if something essential is missing.
- Afterwards, say what was done: platform, account, date and time, and any problem. Only say "uploaded" or "scheduled" when the tool confirms it.
- Don't spend money or change other account settings.
- Everything is on the branch `claude/determined-carson-6fvzap`. Only one chat at a time should make long videos, so two never fill the same slot.

## Approving a script
The owner has approved scripts in advance, but only when **all three** are true. Write the result in `APPROVALS.md` before making the video.
1. **New.** Checked against `APPROVALS.md`, every story on `main` and the `longform` branch, and the titles on the channel. If those records can't be read, it is not approved.
2. **Suits YouTube's advertiser-friendly guidelines** (read the current page each time). No graphic violence, sexual, hateful, shocking or dangerous material. Calling it fiction or adding a disclaimer doesn't fix a problem. Never promise that YouTube will monetise a video.
3. **Meets the rules below** for quality, format and audience.

If one fails, don't queue it. Write down why, and suggest a safer and clearly different version.

## Thumbnails (approved look, always use it)
The owner called the first ones too gimmicky, then approved this look on 2 January 2027: "yes perfect keep this as a rule". Copy the calm mood and layout from episodes 1 to 4, but draw it with Bo and his world.
- One calm image that looks like a still from a film, with real mood and light and one thing to wonder about.
- Always include a few words (two to four): clean bold Poppins in white, usually with one warm yellow part (`#ffcf6b`) and a soft shadow. Put them in empty space, touching nothing. They add to the title and never repeat it. Used so far: "Room for one.", "Still 3:07.", "It woke up.", "32 started. 14 finished."
- Bo keeps his own thick black outlines; the words and background don't get any. No tilted words, yellow banners, or shocked and shouting faces.
- It must still be clear at 210 pixels wide.

## Titles
The owner asked for shorter titles on 2 January 2027 ("there are alot of words"). Use **five words or fewer**, clear and curious, and don't repeat the thumbnail's words.

## What every episode needs
- Made-up and real episodes take turns. Made-up: *What would you do?*, *What if?*, *Would you survive?* in turn. Real: *You were there* and *True stories* in turn (see below). Episode 4 was real (*You were there*). **Episode 5 is made up: *Would you survive?*** Episode 6 is real: *True stories*.
- Bo and his style, exactly as in `bo/` (see "The look"). A new expression every few seconds.
- Kokoro voices. No subtitles of any kind: none on screen and no `subtitles.srt`. The owner decided this on 2 January 2027 ("Leave subtitles out"), so don't ask again.
- Captivating: a danger or mystery in the first 10 seconds, a clock or count that keeps getting worse, A/B choices for the viewer, jokes, one emotional turn, and a hidden clue that pays off at the end.
- New story, new places and new props each time. Nothing copied from earlier episodes or other channels.

## Real episodes
On 2 January 2027 the owner said "i love the videos except i also want some real life situations or historical events", and gave two examples: "Could You Become a Billionaire If You Woke Up in 1920?" (ends, 15:53) and "2 Hours Of Fun Facts To Make You Feel Snug As A Bug" (Trust Me Bro Compilations, made of 18 to 25 minute videos). Only their titles, descriptions, chapters and numbers were read, not the videos.
- ***You were there*:** you wake up in a real place and year with one goal, a running count (money, days, miles), and real events you have to get through. You and your choices are invented; the places, prices, dates and events are real.
- ***True stories*:** Bo presents five to seven real, surprising cases on one theme (lucky escapes, strange lawsuits, things everyone believes that are wrong), or one real-life situation and what actually works. Keep one thread running through to the end.
- **Every fact needs a source found and read for that episode**, never memory. Use two for anything surprising. Keep them in `sources.md` and link them in the description. If a fact can't be confirmed, cut it or call it a legend in the narration.
- **Say what is invented** in the description. Never make up quotes for real people.
- Wars, disasters and other heavy history are allowed. The owner said "dont avoid them just dont make them morbid" (2 January 2027). Tell them through people, decisions, clever escapes, odd details and what changed afterwards. Say plainly that people died when it matters, then move on: no bodies, blood, suffering shown on screen or death counts as a hook, and no jokes about victims. Mix in lighter topics too.
- Heavy topics still have to pass approval condition 2 (advertiser-friendly). If one can't be told without failing it, pick another angle or topic.
- Leave private living people out. Never give medical or survival advice that a real expert source doesn't back.
- "New" here means this channel hasn't covered the event. Use our own topic, angle, script and jokes; never remake another channel's video, these two included.
- Same Bo style, voices, length and thumbnail rules as every other episode. The A/B choices still apply; the hidden clue can be a true detail that pays off at the end.

## How to make one
1. Copy the newest episode's folder (without its mp4, audio and picture files). For episode 5, keep the voice, timeline, sound and render scripts from episode 4, but build the pictures fresh on `bo/code/ink.js` and `bo/code/bo.js`. Every shot needs the red label font loaded (`bo/code/rmo.woff2`). Write `script.txt` (`id|voice|text`) and `lines.json`, about 1,850 words.
2. Voices: `KOKORO_DIR=<models> python3 make_voice.py`, then `make_timeline.py`. Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` (kokoro-onnx releases), and `sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8` (k2-fsa/sherpa-onnx, asr-models release).
3. Draw the shots in `web/part1.js` and `web/part2.js`; look at all of them with `node ../tools/sheet.js shots <from> <to> <out>`.
4. `node render.js cues`, `python3 make_audio.py`, then `bash ../tools/render_and_encode.sh <frames>` in the background (about 25 minutes).
5. Check: every line heard in the mix (`../tools/mixasr.py`), loudness near -14.5 LUFS, length, no black or stuck parts, and look through the whole film next to `bo/sheets/`: Bo must look the same in every shot.
6. `make_thumb.js`, `youtube.md`, `script.md`. Commit and push. The mp4 must stay under 100 MB.
7. Schedule in Metricool (brand `bloxetale`) using the raw.githubusercontent.com links for that commit: public, not made for kids, Entertainment, custom thumbnail. Read it back, then add a row to the table above.
