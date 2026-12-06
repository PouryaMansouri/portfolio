"""Turn a folder of PNG frames into a GIF that loops forever (uses Pillow).

  python3 tools/make-gif.py <framesDir> <out.gif> [size=540] [every=2]

`every=2` keeps every second frame, so 30 fps frames become a 15 fps GIF.
"""
import glob
import sys

from PIL import Image

frames_dir, out = sys.argv[1], sys.argv[2]
size = int(sys.argv[3]) if len(sys.argv) > 3 else 540
every = int(sys.argv[4]) if len(sys.argv) > 4 else 2
source_fps = 30

files = sorted(glob.glob(frames_dir + "/f_*.png"))[::every]
if not files:
    sys.exit("no frames found in " + frames_dir)
images = [Image.open(f).convert("RGB").resize((size, size), Image.LANCZOS) for f in files]

# One shared palette, built from frames spread across the loop, keeps colours steady
# from frame to frame (a palette per frame makes dark gradients flicker).
sheet = Image.new("RGB", (size * 4, size * 2))
for k in range(8):
    sheet.paste(images[int(len(images) * k / 8)], ((k % 4) * size, (k // 4) * size))
palette = sheet.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
frames = [im.quantize(palette=palette, dither=Image.Dither.FLOYDSTEINBERG) for im in images]

# GIF delays are whole centiseconds; spread the remainder so the loop keeps its exact length.
n = len(frames)
total_cs = round(n * 100 * every / source_fps)
durations = [((i + 1) * total_cs // n - i * total_cs // n) * 10 for i in range(n)]

frames[0].save(out, save_all=True, append_images=frames[1:], duration=durations, loop=0, optimize=False, disposal=1)
print(f"{out}: {size}x{size}, {n} frames, {sum(durations) / 1000:.2f} s, loops forever")
