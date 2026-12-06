# Motion brief 2: the Approach deck

## Part 1. Summary

The five approaches become a deck of solid cards on rails that run back into the distance, and each step the whole deck travels one place toward you: the front card leaves past the camera and comes round again at the back. Beside it, a compact stepper shows the five titles, fills a progress line while a step is in front, and shows that step's description and skills underneath. Every word comes from the page; colours are the proposed palette sampled from the studio portrait (not a confirmed brand) and the typeface is Geist, which you chose.

## Part 2. Build prompt

```text
Rebuild the "01 / Approach" motion as a travelling deck of five step cards.

SIZE AND LENGTH
- Stage: 600 x 512 px design space on desktop, 400 x 372 px on narrow screens,
  scaled as one drawing to the width it is given.
- Clip length 8.0 seconds, loops. On the live page the deck opens once, then
  advances on its own every 5.2 s (6.5 s on phones).

FOUR STATES (8 s clock)
1. Start, 0.0 s. One card: step 01. The other four sit exactly behind it.
2. Change, 0.0 to 2.2 s. The deck fans out backward along four dashed rails.
   Far cards get smaller, dimmer and slightly soft. Each card behind shows its
   number and title in the strip that peeks above the card in front.
3. Hold, 2.2 to 6.6 s. Five advances, 0.88 s each. On every advance all cards
   travel one slot toward the viewer; the front card slides forward and
   down-left, tilts 5 degrees and fades out past the camera, then fades in
   small at the back. The arriving front card gets an orange border and glow,
   a band of light crosses it, its title grows into a headline, and its skills
   and a large outlined numeral fade in. After five advances step 01 is in
   front again.
4. Return, 6.6 to 8.0 s. The deck closes back into one card.
   The frame at 8.0 s must match the frame at 0.0 s exactly.

FIXED TEXT (do not change, add to, or invent)
- Stage tag: FIVE STEPS · MOVING FORWARD
- Card titles: 01 Business requirement / 02 Best solution / 03 Build the team /
  04 Refactor, don't rewrite / 05 Deliver predictably
- Skills on each card: the first four skills listed for that approach on the
  page, read from the page at run time so they cannot drift.
- Stepper titles and descriptions: exactly the five headings, paragraphs and
  skill lists already in the Approach list. No numbers other than 01 to 05.

COLOURS (proposed palette sampled from portrait-studio.jpg.
Neutral default, replace with your brand)
- Page #120B08, stage #1A110C, card #35231A to #1E140E
- Text #F6EFE4, muted text #B3A396
- Accent #FD7F2D for the front card, rails, numerals and progress line

FONT
- Geist for titles and text, Geist Mono for numbers, tags and skill pills.

ASSETS
- None.

BUILD
- Part of index.html, no build step. The deck position is one number; every
  card's place, size, dimness, blur and opacity is computed from it.
- window.seek(seconds) draws the exact frame and pauses; seek(8) equals seek(0).
  ?render in the URL stops autoplay so an exporter can drive seek().
- Live page: the position follows its target on a spring (about 0.7 s, no
  bounce), integrated in small time steps so it looks the same at 60 or 120 Hz.
- Desktop: clicking a stepper title or a card brings that step to the front;
  clicking the front card means "next"; the deck pauses while the pointer is
  over the section and leans slightly toward the pointer.
- Phone: the cards under the deck are swiped; the deck follows them. The first
  touch stops the automatic advance for good.
- Reduced motion: show the open deck with the current step in front, no
  autoplay, no idle movement; choosing a step switches without animation.

AFTER THE BUILD
- Capture frames at 0.0, 1.0, 2.2, 3.2, 5.0, 7.2 and 8.0 s, plus real-speed
  captures of one advance on desktop and on phone.
- Check for overlapping titles, cut-off cards and changed words. Fix what is
  real. Keep the earlier version (index.v4-before-deck.html).

RULES
- No installs, spending, sending or publishing without asking me.
- Optional export: use tools/export-clips.mjs, tools/encode-mp4.swift and
  tools/make-gif.py, which need only Chrome, Swift and Python already on this
  Mac. State the real formats and sizes produced.
```

---

# Motion brief: "Refactor, don't rewrite"

## Part 1. Summary

A 10-second looping diagram for the portfolio's Approach section: a legacy platform is refactored one capability at a time into five standalone services while a line of live traffic never stops, then everything returns to the start. Every word comes from the resume, and the diagram is labelled illustrative because it shows the approach, not a real system map. Colours are a proposal sampled from the studio portrait, not a confirmed brand; the typeface (Geist) is your choice.

> **Version 3 note.** The Approach section now runs on the motion-effects 8-second clock (move 0 to 2.2, hold to 6.6, return by 8.0) instead of the 10-second timings written below, and it has a second effect, "Perspective shift", for the five approaches. One `window.seek(seconds)` drives both, and `?render` in the URL stops autoplay for an exporter.
>
> **Version 2 note.** The page now shows this loop as a real-time 3D model (`scene3d.js`, three.js) with the same timings, text and `window.seek(seconds)` behaviour. The SVG build described below is kept as the fallback when WebGL is unavailable, and can be forced with `?flat` in the URL.

## Part 2. Build prompt

```text
Build one looping motion graphic called "Refactor, don't rewrite".

SIZE AND LENGTH
- Responsive SVG, drawn from one time function.
- Wide layout: viewBox 1200 x 490 px. Narrow layout (container under 900 px wide): viewBox 600 x 680 px.
- Total length 10.0 seconds. Loops forever.

FOUR STATES
1. Start, 0.0 to 1.4 s. A frame labelled LEGACY PLATFORM holds six blocks:
   Core product, Catalog, Search, Payments, Credit, Partners. One line of
   live traffic (small dots, always moving) runs past it and connects to
   the frame. Five empty dashed slots wait beside the line.
2. Change, 1.4 to 5.7 s. One block at a time (Catalog, Search, Payments,
   Credit, Partners; a new one every 0.8 s, each move 1.1 s, ease in-out)
   leaves the frame, grows into a service tile in its slot, turns orange,
   gets its own connector to the traffic line and the label STANDALONE.
   A dashed outline stays behind in the frame. Traffic never pauses.
3. Hold, 5.7 to 8.4 s. Five standalone services hang off the traffic line.
   Core product is still in the frame. Small pulses travel down each connector.
4. Return, 8.4 to 10.0 s. All five tiles travel back into the frame, staggered
   0.1 s. The frame at 10.0 s must match the frame at 0.0 s exactly.
   Traffic dots move a whole number of spacings per loop so the seam is invisible.

FIXED TEXT (do not change, add to, or invent)
- In the diagram: LIVE TRAFFIC / BUSINESS STAYS LIVE / LEGACY PLATFORM /
  Core product / Catalog / Search / Payments / Credit / Partners / STANDALONE
- Captions under the diagram, one per state:
  "One legacy platform carries all the live traffic."
  "Extract {name} as a standalone service ({n} of 5)."
  "Five standalone services. The business stayed live throughout."
  "Back to the start. The loop repeats."
- Footnote: "Illustrative diagram of the approach, not a map of a production system."
- The only numbers allowed are the step count 1 of 5 to 5 of 5. No metrics,
  no percentages, no uptime figures.

COLOURS (proposed palette sampled from portrait-studio.jpg.
Neutral default, replace with your brand)
- Page #120B08, stage #1A110C, block fill #2A1A12
- Text #F6EFE4, muted text #B3A396
- Accent #FD7F2D, deep accent #E6641D, traffic dots #FFC08F

FONTS
- Geist for headings and body, Geist Mono for diagram labels (chosen by you on the live comparison).

ASSETS
- None inside the loop. The page around it uses portrait-studio.jpg and portrait-desk.jpg.

BUILD
- One self-contained HTML file, no build step.
- Expose window.seek(seconds): renders that exact frame and pauses.
  window.seek(10) must equal window.seek(0).
- Reduced motion: show the held frame (t = 7.0 s), do not autoplay,
  keep a Play button so motion is opt-in.
- Include a Pause/Play button and pause the loop while it is off screen.

AFTER THE BUILD
- Capture named frames: start 0.0, change 3.1, hold 7.0, return 9.2, loop 10.0,
  in both the wide and the narrow layout.
- Check each frame for overlap, cut-off text and changed words. Fix what is
  real. Keep the earlier version.

RULES
- No installs, spending, sending or publishing without asking me.
- Optional export: first check which tools exist on this machine (for example
  ffmpeg or a headless browser), then state the real file formats and sizes
  you can produce. Do not assume the HTML file becomes an MP4 on its own.
```
