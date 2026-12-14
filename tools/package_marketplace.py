"""Write the versioned Marketplace release asset from the built integration."""

import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def package_marketplace(root):
    """Place integration files at the ZIP root for Marketplace extraction."""
    component = root / "custom_components" / "house_3d"
    manifest = json.loads((component / "manifest.json").read_text())
    marketplace = json.loads((root / "hacs.json").read_text())
    output = root / "dist" / manifest["version"]
    output.mkdir(parents=True, exist_ok=True)
    target = output / marketplace["filename"]
    temporary = target.with_suffix(".zip.tmp")
    with ZipFile(temporary, "w", compression=ZIP_DEFLATED) as archive:
        for file in sorted(component.rglob("*")):
            relative = file.relative_to(component)
            if not file.is_file() or any(part.startswith(".") or part == "__pycache__"
                                         for part in relative.parts):
                continue
            entry = ZipInfo(relative.as_posix())
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, file.read_bytes(), compress_type=ZIP_DEFLATED)
    temporary.replace(target)
    digest = hashlib.sha256(target.read_bytes()).hexdigest()
    target.with_suffix(".zip.sha256").write_text(f"{digest}  {target.name}\n", encoding="ascii")
    print(target)


if __name__ == "__main__":
    package_marketplace(Path(__file__).resolve().parents[1])
