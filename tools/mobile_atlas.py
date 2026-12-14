"""Pack the used source tiles into a small WebP sheet with repeating borders."""
from itertools import product
import json
import sys

from PIL import Image


def pack(source_path, output_path, layout):
    size, gutter = layout['size'], layout['gutter']
    columns, rows = layout['columns'], layout['rows']
    source_size, source_columns = layout['source_size'], layout['source_columns']
    interior = size - 2 * gutter
    sheet = Image.new('RGB', (columns * size, rows * size))
    with Image.open(source_path) as source:
        for slot, layer in enumerate(layout['layers']):
            x = layer % source_columns * source_size
            y = layer // source_columns * source_size
            tile = source.crop((x, y, x + source_size, y + source_size))
            tile = tile.resize((interior, interior), Image.Resampling.LANCZOS)
            padded = Image.new('RGB', (size, size))
            for dx, dy in product((-interior, 0, interior), repeat=2):
                padded.paste(tile, (gutter + dx, gutter + dy))
            sheet.paste(padded, (slot % columns * size, slot // columns * size))
    sheet.save(output_path, format='WEBP', quality=88, method=6)


if __name__ == '__main__':
    pack(sys.argv[1], sys.argv[2], json.loads(sys.argv[3]))
