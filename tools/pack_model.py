"""Export only the prepared model files from a local House 3D preview."""

from pathlib import Path
import sys
from zipfile import ZIP_STORED, ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "custom_components" / "house_3d"))
from model import ASSET_NAME, MAX_MODEL_BYTES  # noqa: E402


def pack_model(preview: Path, output: Path):
    files = sorted(
        file for directory in (preview, preview / "media") for file in directory.iterdir()
        if ASSET_NAME.fullmatch(file.name) and file.is_file()
    )
    if sum(file.stat().st_size for file in files) > MAX_MODEL_BYTES:
        return
    with ZipFile(output, "w", compression=ZIP_STORED) as archive:
        for file in files:
            archive.write(file, file.name)
    if output.stat().st_size > MAX_MODEL_BYTES:
        output.unlink()


if __name__ == "__main__":
    pack_model(Path(sys.argv[1]), Path(sys.argv[2]))
