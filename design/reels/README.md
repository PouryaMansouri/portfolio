# Reels

The vertical films (1080×1920, about 30 seconds) that go with the lessons, numbers 1 to 61.
Each one is a page drawn with code and filmed frame by frame: a hook, four moving scenes and an end card.
The finished videos are large, so they are not in git.

| File | What it does |
| --- | --- |
| `src/reels-a.js` to `reels-i.js` | the films: every spoken line and the scene under it. Numbers match the lessons from 17 on |
| `src/lessons.js` | lets reels 39 to 61 use the scenes of the lessons themselves, in their tall layout. `TALE` in `lib.js` says which second of the scene belongs to which spoken word |
| `src/lib.js` | the player: captions timed word by word, phones, the end card, the clock |
| `src/iso.js`, `src/base.css` | the isometric drawing kit and the styles |
| `lines.mjs` | writes `lines.json`: every line, split into words |
| `tts.py` | speaks the lines with Kokoro and works out when each word starts |
| `film.py` | takes stills (`look`) or films the silent video and its cover (`film`) |
| `sheet.py` | puts the stills of a film on one sheet |
| `mix.py`, `instruments.py` | the soundtrack: the voice, a quiet piano bed, small sounds on the cues |
| `mux.py` | puts picture and sound together |

The phone screens come from `assets/lessons/`, the same files the site uses.

## Make one again

Needs Python with `playwright`, `numpy`, `scipy`, `soundfile`, `pillow` and `kokoro-onnx`, and Node 21.2 or newer and ffmpeg.
Set `KOKORO` to the folder that holds `kokoro-v1.0.onnx` and `voices-v1.0.bin`. `CHROMIUM` is optional.

    cd design/reels
    node lines.mjs
    python3 tts.py 28            # only when a line has changed
    python3 film.py look 28      # stills first
    python3 sheet.py sheet.jpg 28 29
    python3 film.py film 28      # about three minutes
    python3 mix.py 28
    python3 mux.py 28            # out/28-*.mp4

The films end with "The link’s in my bio", for Instagram. Set `PROFILE=1` for all the commands and they end with
"The link’s on my profile", for LinkedIn.
