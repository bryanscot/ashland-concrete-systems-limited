# Shrinks every WebP in assets/images that is over the size limit. No cropping, no upscaling.
#   python shrink_images.py            -> report only (changes nothing)
#   python shrink_images.py --apply    -> shrink; originals are copied to ../image-originals first
# Needs Pillow:  pip install pillow
import os, sys, shutil
from PIL import Image
SRC, BAK = "assets/images", "../image-originals"
LIMIT, MAXSIDE = 300 * 1024, 1600
apply = "--apply" in sys.argv
if apply: os.makedirs(BAK, exist_ok=True)
tot_before = tot_after = 0
for name in sorted(os.listdir(SRC)):
    if not name.lower().endswith(".webp"): continue
    f = f"{SRC}/{name}"; size = os.path.getsize(f); tot_before += size
    im = Image.open(f); w, h = im.size
    if size <= LIMIT:
        print(f"ok      {size//1024:5d} KB  {w}x{h}  {name}"); tot_after += size; continue
    if not apply:
        print(f"SHRINK  {size//1024:5d} KB  {w}x{h}  {name}"); tot_after += size; continue
    shutil.copy2(f, f"{BAK}/{name}")
    im.load(); alpha = "A" in im.getbands()
    im = im.convert("RGBA" if alpha else "RGB")
    if max(w, h) > MAXSIDE:
        s = MAXSIDE / max(w, h); im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    best = None
    for q in range(85, 20, -5):
        tmp = f + ".tmp"; im.save(tmp, "WEBP", quality=q, method=6)
        best = (tmp, q)
        if os.path.getsize(tmp) <= LIMIT: break
    new = os.path.getsize(best[0])
    if new < size: os.replace(best[0], f); tot_after += new; print(f"shrunk  {size//1024:5d} -> {new//1024} KB  q{best[1]}  {im.width}x{im.height}  {name}" + ("  <-- still over 300 KB" if new > LIMIT else ""))
    else: os.remove(best[0]); tot_after += size; print(f"kept    {size//1024:5d} KB  (could not get smaller)  {name}")
print(f"\nTotal: {tot_before//1024} KB -> {tot_after//1024} KB" + ("" if apply else "  (report only; run with --apply to shrink)"))
