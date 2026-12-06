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
