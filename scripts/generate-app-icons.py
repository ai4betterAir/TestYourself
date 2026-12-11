"""Generate Acorn & Shine icon variants locally. Requires Pillow.
Run from repository root: python scripts/generate-app-icons.py
Review outputs visually before committing and updating manifest.
"""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
assets = root / "assets"
with Image.open(assets / "acorn-and-shine-icon.png") as source:
    original = source.convert("RGBA")
    for size in (32, 180, 192, 512):
        icon = ImageOps.contain(original, (size, size), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", (size, size), (250, 247, 239, 255))
        canvas.alpha_composite(icon, ((size-icon.width)//2, (size-icon.height)//2))
        canvas.convert("RGB").save(assets / f"acorn-shine-icon-{size}.png", optimize=True)
    # Fit the complete square artwork within the central safe circle.
    icon = ImageOps.contain(original, (288, 288), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (512, 512), (250, 247, 239, 255))
    canvas.alpha_composite(icon, ((512-icon.width)//2, (512-icon.height)//2))
    canvas.convert("RGB").save(assets / "acorn-shine-maskable-512.png", optimize=True)
print("Generated five variants. Inspect before deployment.")
