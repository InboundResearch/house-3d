"""Validate and install a prepared House 3D model bundle."""

from collections.abc import Mapping
import hashlib
import json
import logging
from pathlib import Path
import re
import shutil
import stat
from tempfile import TemporaryDirectory
from zipfile import BadZipFile, ZipFile

MAX_MODEL_BYTES = 95 * 1024 * 1024
ASSET_NAME = re.compile(
    r"(?:manifest\.json|bindings\.json|model-licenses\.txt|house-plan\.json|textures\.webp"
    r"|house\.json\.gz|house-stack(?:-mobile)?\.mesh\.gz"
    r"|house-(?:photons|skylight)-stack\.bin\.gz|house-mobile-[0-9]+\.mesh\.gz"
    r"|mobile-textures-[0-9]+\.webp)"
)
DIGEST = re.compile(r"[0-9a-f]{64}")
_LOGGER = logging.getLogger(__name__)


def read_json(path):
    """Read an object from a model or settings file."""
    with path.open(encoding="utf-8") as file:
        result = json.load(file)
    if not isinstance(result, dict):
        raise ValueError(f"{path.name} must contain a JSON object")
    return result


def validate_model(root):
    """Check that revisioned assets match the manifest."""
    manifest = read_json(root / "manifest.json")
    if manifest.get("schema") != 3:
        raise ValueError("Unsupported model schema")
    stack = manifest["stacked_ray_view"]
    if not stack["levels"] or not manifest["mobile_floors"] or not isinstance(manifest["door_floors"], dict):
        raise ValueError("The model has no rendered floors")

    revisions = {
        "house.json.gz": manifest["asset_sha256"],
        "bindings.json": manifest["bindings_sha256"],
        "house-plan.json": manifest["plan_sha256"],
        "textures.webp": stack["textures"]["sha256"],
    }
    descriptors = [stack["geometry"], stack["mobileGeometry"], stack["photons"], stack["skylight"]]
    for floor in manifest["mobile_floors"]:
        descriptors.append(floor)
        if floor.get("atlas"):
            descriptors.append(floor["atlas"])
    for asset in descriptors:
        revisions[asset["filename"]] = asset["sha256"]
    for name, digest in revisions.items():
        if not ASSET_NAME.fullmatch(name) or not DIGEST.fullmatch(digest):
            raise ValueError("Invalid asset revision")
        with (root / name).open("rb") as file:
            if hashlib.file_digest(file, "sha256").hexdigest() != digest:
                raise ValueError(f"{name} does not match the model manifest")

    bindings = read_json(root / "bindings.json")
    lights = bindings["lights"]
    if not isinstance(bindings["title"], str) or not isinstance(lights, list) or any(
        not isinstance(light, Mapping) or not isinstance(light.get("entity_id"), str) for light in lights
    ):
        raise ValueError("Invalid model bindings")
    return bindings


def cleanup_uploads(model_store: Path, keep: set[str]) -> None:
    """Remove only intact, unreferenced bundles installed by House 3D."""
    if model_store.parent.is_symlink() or model_store.is_symlink():
        return
    try:
        candidates = list(model_store.iterdir())
    except FileNotFoundError:
        return
    except OSError as error:
        _LOGGER.warning("Could not list House 3D uploads: %s", error)
        return

    for root in candidates:
        if root.name in keep or not DIGEST.fullmatch(root.name):
            continue
        try:
            if root.is_symlink() or not root.is_dir():
                continue
            files = list(root.iterdir())
            if any(not ASSET_NAME.fullmatch(path.name) or path.is_symlink()
                   or not path.is_file() for path in files):
                continue
            validate_model(root)
            # Never recursively delete a directory containing unexpected data.
            for path in files:
                path.unlink()
            root.rmdir()
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
            _LOGGER.warning("Could not clean up House 3D upload %s: %s", root.name, error)


def install_bundle(bundle, model_store):
    """Stage an upload and keep the previous model valid if validation fails."""
    if bundle.stat().st_size > MAX_MODEL_BYTES:
        raise ValueError("Model exceeds the 95 MiB bundle limit")
    with bundle.open("rb") as file:
        model_id = hashlib.file_digest(file, "sha256").hexdigest()
    target = model_store / model_id
    if target.is_dir():
        return model_id, validate_model(target)

    model_store.mkdir(parents=True, exist_ok=True)
    try:
        with TemporaryDirectory(dir=model_store) as staging, ZipFile(bundle) as archive:
            files = archive.infolist()
            if not files or len(files) > 512 or sum(info.file_size for info in files) > MAX_MODEL_BYTES:
                raise ValueError("The model bundle is too large")
            names = set()
            root = Path(staging)
            for info in files:
                mode = stat.S_IFMT(info.external_attr >> 16)
                if (not ASSET_NAME.fullmatch(info.filename) or info.filename in names
                        or mode not in (0, stat.S_IFREG)):
                    raise ValueError("The model bundle contains an invalid file")
                names.add(info.filename)
                with archive.open(info) as source, (root / info.filename).open("xb") as output:
                    shutil.copyfileobj(source, output)
            bindings = validate_model(root)
            try:
                root.rename(target)
            except OSError:
                if not target.is_dir():
                    raise
            return model_id, bindings
    except (BadZipFile, KeyError, RuntimeError, TypeError, AttributeError) as error:
        raise ValueError("Invalid House 3D model bundle") from error
