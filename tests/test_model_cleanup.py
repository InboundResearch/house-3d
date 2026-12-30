"""Exercise upload storage without requiring a Home Assistant installation."""

from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "house_3d"
spec = spec_from_file_location("house_3d_model", COMPONENT / "model.py")
model = module_from_spec(spec)
spec.loader.exec_module(model)


class UploadCleanupTest(unittest.TestCase):
    def setUp(self):
        temporary = TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.store = self.root / "house_3d" / "models"
        self.bundle = self.root / "upload.zip"
        with ZipFile(self.bundle, "w") as archive:
            for path in (COMPONENT / "demo").iterdir():
                if model.ASSET_NAME.fullmatch(path.name):
                    archive.write(path, path.name)

    def upload(self, label):
        with ZipFile(self.bundle, "a") as archive:
            archive.comment = label.encode()
        model_id, _ = model.install_bundle(self.bundle, self.store)
        return self.store / model_id

    def test_replacement_demo_and_removal(self):
        first = self.upload("first")
        second = self.upload("second")
        current = self.upload("current")
        other = self.upload("other entry")
        model.cleanup_uploads(self.store, {current.name, other.name})
        self.assertFalse(first.exists())
        self.assertFalse(second.exists())
        model.validate_model(current)
        model.cleanup_uploads(self.store, {"demo", other.name})
        self.assertFalse(current.exists())
        model.validate_model(other)
        model.cleanup_uploads(self.store, set())
        self.assertEqual(list(self.store.iterdir()), [])
        model.validate_model(COMPONENT / "demo")

    def test_duplicate_and_failed_upload_preserve_original(self):
        active = self.upload("active")
        self.assertEqual(active.name, model.install_bundle(self.bundle, self.store)[0])
        with ZipFile(self.bundle, "w") as archive:
            archive.writestr("manifest.json", "{}")
        with self.assertRaises(ValueError):
            model.install_bundle(self.bundle, self.store)
        self.assertEqual(list(self.store.iterdir()), [active])
        model.validate_model(active)

    def test_preserves_unrelated_files_and_unrecognized_models(self):
        extra = self.upload("extra")
        (extra / "notes").write_text("keep")
        changed = self.upload("changed")
        (changed / "bindings.json").write_text("{}")
        foreign = self.upload("foreign").rename(self.store / "backup")
        settings = self.store.parent / "rendering.json"
        settings.write_text("{}")
        unrelated = self.store / ("b" * 64)
        unrelated.write_text("keep")
        with self.assertLogs(model.__name__, level="WARNING"):
            model.cleanup_uploads(self.store, set())
        model.validate_model(extra)
        model.validate_model(foreign)
        self.assertTrue((changed / "manifest.json").is_file())
        self.assertEqual(settings.read_text(), "{}")
        self.assertEqual(unrelated.read_text(), "keep")

    def test_skips_symlinks_at_store_directory_and_file_levels(self):
        external = self.upload("outside").rename(self.root / "outside")
        alias = self.store / ("a" * 64)
        alias.symlink_to(external, target_is_directory=True)
        linked = self.upload("linked")
        (linked / "bindings.json").unlink()
        (linked / "bindings.json").symlink_to(external / "bindings.json")
        model.cleanup_uploads(self.store, set())
        self.assertTrue(alias.is_symlink())
        model.validate_model(external)
        model.validate_model(linked)
        active = self.upload("active")
        alias_store = self.root / "alias"
        alias_store.symlink_to(self.store, target_is_directory=True)
        model.cleanup_uploads(alias_store, set())
        model.validate_model(active)
