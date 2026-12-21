from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
PRODUCTS_DIR = ROOT / "Tovar"
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"}

def read_text(folder: Path, filename: str) -> str:
    path = folder / filename
    if not path.exists():
        return ""
    return path.read_text(encoding="utf-8-sig").strip()

def main():
    PRODUCTS_DIR.mkdir(exist_ok=True)
    products = []
    # Folder names are ASCII slugs and determine alphabetical display order.
    folders = sorted((p for p in PRODUCTS_DIR.iterdir() if p.is_dir()), key=lambda p: (p.name.casefold(), p.name))
    for folder in folders:
        images = []
        for number in range(1, 6):
            matches = [p for p in folder.iterdir() if p.is_file() and p.stem == str(number) and p.suffix.lower() in IMAGE_EXTENSIONS]
            if matches:
                image = sorted(matches, key=lambda p: p.suffix.lower())[0]
                images.append(image.relative_to(ROOT).as_posix())
        products.append({
            "folder": folder.name,
            "name": read_text(folder, "name.txt") or folder.name,
            "details": read_text(folder, "details.txt"),
            "price": read_text(folder, "price.txt"),
            "images": images,
        })
    (ROOT / "products.json").write_text(json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Catalogue updated: {len(products)} product(s).")

if __name__ == "__main__":
    main()
