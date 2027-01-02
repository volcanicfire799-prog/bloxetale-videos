# Bo and his style: read this first
The owner of Bloxetale chose this on 2 January 2027 for **every new long video, starting with episode 5**: "forget ziggy i only want to use bo and is style". It replaces the old stick-figure look and the "no redesigns" rule. Episodes 1 to 4 stay as they are. Everything else in `longform/README.md` still applies: voices, titles, thumbnails, no subtitles, sourced facts, approvals and schedule.

## Bo, the main character of every video
- Round white face (the owner said "keep the round face"), thick black outline, pink cheeks
- Teal bobble hat with a white band and an orange bobble
- Yellow shirt with one small pocket, black tube arms and legs
- Costumes are fine, but the round face and pink cheeks always stay. Nobody else wears the bobble hat or yellow shirt.
- Made-up and *You were there* episodes: Bo lives the story as the viewer. *True stories*: Bo presents the facts.

## The style
- Very thick black outlines on characters and props (about a fifth of the head's radius). Flat colours.
- Small eyes and mouth, close together and pushed towards where the character is looking
- Backgrounds stay soft: gradients, blur, and thin lines in a darker shade of the same colour, never black
- Blurry blue burst screens for facts, sums and lists, with items popping in on the narration
- Chunky red labels and arrows (`#f24a55`, Rubik Mono One), used for names and punchlines, never as subtitles
- Hard cuts, slow push-ins, bouncy pops, and a new expression every few seconds

## Expressions
`host({ex:'laugh'})`. Names: `laugh angry cry sleepy sneaky blown love confused scared proud gross cool star shy evil`
For the exploding head: `host({ex:'blown',hat:boom})`
Ordinary faces: `host({mo:'talk',op:.8,lk:[.5,0]})`. `mo` is talk, O, smile, flat or frown. `op` is how open the mouth is (0 to 1). `lk` is where he looks (x and y, -1 to 1). `lid:1` is half-closed, `bl:1` is a blink, `ht` tilts the head.

## Files
- `sheets/` : Bo's character sheet and his 15 new expressions
- `transparent_png/` : 20 poses with no background
- `code/bo.js` : Bo, other people (`guy`), hats, lamb, meadow, blue burst, labels. Load `ink.js` first.
- `code/sample_clip.js` : how the sample was put together
- `code/render.js` : needs Node, Playwright and ffmpeg. Picture only, no sound:
  `node render.js sample_clip movie out.mp4`
- `Bo_Vegetable_Lamb_sample.mp4` : the finished 10-second sample. **It's a test: never upload or schedule it.**

Check the whole film against the sheets before publishing: Bo must look the same in every shot.
