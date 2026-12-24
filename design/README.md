# Design: interactive 3D portfolio

A snapshot of the redesign as it stood on 24 Dec 2026. These are the source
files of a Claude Design canvas. They are **not** a runnable website yet: each
`.dc.html` page needs the canvas runtime (`support.js`) to render, and the live
site (`index.html` on `main`) is unchanged by this branch.

## Pages

| File | What it is |
| --- | --- |
| `Main.dc.html` | Home: 3D portrait hero over a moving block field, five-layer platform model, tours, path, closing photo |
| `MyIrancell.dc.html` | Tour 1: tap a marker on the real app screens, follow the request through six layers |
| `GSM.dc.html` | Tour 2: the gsm.ir home page with markers, and the refactor-in-steps 3D scene |
| `WorldCup.dc.html` | Tour 3: the World Cup landing page with seven network and work lessons |
| `Courses.dc.html` | 8 tracks, 16 four-step lessons on one shared 3D platform map |
| `canvas.json` | Position and size of each page on the canvas |

## Images

Inside the pages, images are referenced by canvas upload ids (`/_blob/<id>`).
The files they point to:

| Upload id | File |
| --- | --- |
| `ec70be342a82616f17d3decd8b39e0c9` | `../assets/portrait-studio.jpg` |
| `a73adb7939ff5cf627df2eb50bf65b68` | `../assets/portrait-desk.jpg` |
| `5594c94e0aefa29a68fe8547d4126a2c` | `assets/gsm-home.jpg` (gsm.ir home page, captured 24 Dec 2026) |
| `16d841556e75f0572ee47933e9e751be` | `assets/wc-landing.jpg` (gsm.ir/worldcup, captured 24 Dec 2026) |
| `9ccefd3eb57de2fdc9d25fb5fc6123b7` | `assets/myirancell-screens.jpg` (MyIrancell promotional image) |
| `ba87e14428fc51bb1df26c135ebb30ab` | `assets/myirancell-phones.jpg` (MyIrancell promotional image) |

The GSM, World Cup and MyIrancell images belong to their owners. Check that
you may use them before the site built from this design goes public.

## Next step

Port the five pages to plain HTML, CSS and JavaScript so they can replace
`index.html`.
