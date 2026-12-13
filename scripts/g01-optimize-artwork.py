"""Generate smaller derivatives of existing artwork; never overwrite originals."""
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
import json
import re

root = Path(__file__).resolve().parents[1]
assets = root / "assets"
report = []
def derivative(source, target, max_size, lossless):
    src, dst = root / source, root / target
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as image:
        has_alpha = "A" in image.getbands() or "transparency" in image.info
        ref = image.convert("RGBA" if has_alpha else "RGB")
        ref.thumbnail(max_size, Image.Resampling.LANCZOS)
        opts = {"lossless": lossless, "method": 6, "quality": 100 if lossless else 88}
        if lossless:
            opts["exact"] = True
        if image.info.get("icc_profile"):
            opts["icc_profile"] = image.info["icc_profile"]
        ref.save(dst, format="WEBP", **opts)
        with Image.open(dst) as result:
            got = result.convert(ref.mode)
            assert got.size == ref.size, f"Invalid size: {target}"
            if has_alpha:
                assert ImageChops.difference(ref.getchannel("A"), got.getchannel("A")).getbbox() is None, f"Alpha changed: {target}"
            def composite(im, bg):
                if im.mode == "RGBA":
                    return Image.alpha_composite(Image.new("RGBA", im.size, bg), im).convert("RGB")
                return im.convert("RGB")
            errors = [sum(ImageStat.Stat(ImageChops.difference(composite(ref, bg), composite(got, bg))).mean)/3 for bg in ("white", "black")]
            error = max(errors)
            assert error <= (0 if lossless else 3.0), f"Pixel comparison failed: {target}: {error}"
    before, after = src.stat().st_size, dst.stat().st_size
    assert after < before * 0.8, f"Insufficient savings: {target}"
    report.append({"source": source, "derivative": target, "original_bytes": before, "optimized_bytes": after, "dimensions": list(ref.size), "mean_absolute_pixel_error": round(error, 3)})

logo = "assets/acorn-and-shine-logo-transparent.png"
new_logo = "assets/acorn-and-shine-logo-display.webp"
derivative(logo, new_logo, (1086, 362), True)
for year in ["kindergarten"] + [f"year-{n}" for n in range(1, 7)]:
    derivative(f"assets/year-levels/{year}.webp", f"assets/year-levels/optimized/{year}.webp", (600, 600), False)

# Restrict first rollout to homepage and Learning Hub. Keep intrinsic dimensions
# and existing classes, alt text, loading priority, metadata and original assets.
for name in ("index.html", "learning.html"):
    page = root / name
    old = page.read_text(encoding="utf-8")
    new, count = re.subn(r'(<img\b[^>]*?\bsrc=")' + re.escape(logo) + r'(?:\?[^"]*)?(")', lambda m: m[1] + new_logo + "?v=g01-20261213" + m[2], old)
    assert count >= 1, f"Logo reference missing in {name}"
    if name == "learning.html":
        new, count = re.subn(r'(<img\b[^>]*?\bsrc="assets/year-levels/)(kindergarten|year-[1-6])\.webp(")', r'\g<1>optimized/\g<2>.webp\g<3>', new)
        assert count == 7, f"Expected seven learning illustrations, found {count}"
    page.write_text(new, encoding="utf-8")
print(json.dumps({"assets": report, "original_bytes": sum(x["original_bytes"] for x in report), "optimized_bytes": sum(x["optimized_bytes"] for x in report)}, indent=2))
