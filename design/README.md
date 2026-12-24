# Design: interactive 3D portfolio

The source of the live site. These are Claude Design canvas pages; the
pages at the repository root (`index.html`, `myirancell.html`, `gsm.html`,
`worldcup.html`, `courses.html`) are built from them.

To rebuild after changing a design page, run from the repository root:

    python3 design/build_site.py

The built pages load React from `site/vendor/` and are rendered by
`site/dc-lite.js`. Nothing is fetched from a CDN except the Geist fonts.

## Pages

| File | What it is |
| --- | --- |
| `Main.dc.html` | Home: 3D portrait hero over a moving block field, five-layer platform model, tours, path, closing photo |
| `MyIrancell.dc.html` | Tour 1: tap a marker on the real app screens, follow the request through six layers |
| `GSM.dc.html` | Tour 2: the gsm.ir home page with markers, and the refactor-in-steps 3D scene |
| `WorldCup.dc.html` | Tour 3: the World Cup landing page with seven network and work lessons |
| `Courses.dc.html` | 8 tracks, 16 four-step lessons, each step with its own drawn scene (assembled from `design/src/`) |
| `canvas.json` | Position and size of each page on the canvas |

## Images

Inside the design pages, images are referenced by canvas upload ids
(`/_blob/<id>`). The build maps them to these files:

| Upload id | File |
| --- | --- |
| `ec70be342a82616f17d3decd8b39e0c9` | `../assets/portrait-studio.jpg` |
| `a73adb7939ff5cf627df2eb50bf65b68` | `../assets/portrait-desk.jpg` |
| `5594c94e0aefa29a68fe8547d4126a2c` | `../assets/gsm-home.jpg` (gsm.ir home page, captured 24 Dec 2026) |
| `16d841556e75f0572ee47933e9e751be` | `../assets/wc-landing.jpg` (gsm.ir/worldcup, captured 24 Dec 2026) |
| `9ccefd3eb57de2fdc9d25fb5fc6123b7` | `../assets/myirancell-screens.jpg` (MyIrancell promotional image) |
| `ba87e14428fc51bb1df26c135ebb30ab` | `../assets/myirancell-phones.jpg` (MyIrancell promotional image) |

The GSM, World Cup and MyIrancell images belong to their owners. Check that
you may use them before the site built from this design goes public.

## Lessons page sources

`Courses.dc.html` is assembled from `design/src/`:

- `engine.js` — the isometric drawing kit (islands, servers, phones, boards, databases, moving requests), output as SVG strings
- `lessons_a.js`, `lessons_b.js`, `lessons_c.js` — the 16 lessons: text, panel examples and one scene function per lesson
- `page.html` — the page shell and its logic

After editing them: `python3 design/src/assemble.py && python3 design/build_site.py`.

