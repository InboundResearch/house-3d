"""Create a small, independent .sh3d for the complete local import smoke test."""
from io import BytesIO
from pathlib import Path
import sys
from zipfile import ZipFile, ZIP_DEFLATED

from PIL import Image, ImageDraw


def create_model(target):
    image = Image.new('RGB', (32, 32), '#c8ad83')
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 15, 15), fill='#dfcba9')
    draw.rectangle((16, 16, 31, 31), fill='#dfcba9')
    texture = BytesIO()
    image.save(texture, format='PNG')
    cube = '''mtllib cube.mtl
v -.5 -.5 -.5
v .5 -.5 -.5
v .5 .5 -.5
v -.5 .5 -.5
v -.5 -.5 .5
v .5 -.5 .5
v .5 .5 .5
v -.5 .5 .5
usemtl wood
f 1 4 3 2
f 5 6 7 8
f 1 2 6 5
f 2 3 7 6
f 3 4 8 7
f 4 1 5 8
'''
    home = '''<?xml version="1.0"?>
<home wallHeight="260">
  <wall id="south" xStart="0" yStart="0" xEnd="500" yEnd="0" thickness="12"/>
  <wall id="east" xStart="500" yStart="0" xEnd="500" yEnd="400" thickness="12"/>
  <wall id="north" xStart="500" yStart="400" xEnd="0" yEnd="400" thickness="12"/>
  <wall id="west" xStart="0" yStart="400" xEnd="0" yEnd="0" thickness="12"/>
  <room id="room" name="Studio" floorColor="ffcab795">
    <point x="0" y="0"/><point x="500" y="0"/><point x="500" y="400"/><point x="0" y="400"/>
    <texture attribute="floorTexture" image="floor.png" width="100" height="100"/>
  </room>
  <doorOrWindow id="door" name="Entry" model="cube.obj" x="90" y="0" width="85" depth="12" height="210" angle="0"/>
  <doorOrWindow id="window" name="Window" model="cube.obj" x="330" y="0" width="130" depth="12" height="130" elevation="80" angle="0"/>
  <pieceOfFurniture id="blind" name="Blind" model="cube.obj" x="330" y="10" width="130" depth="4" height="100" elevation="110" angle="0"/>
  <pieceOfFurniture id="table" name="Table" model="cube.obj" x="250" y="200" width="120" depth="70" height="65" elevation="0" color="ff8d613e"/>
  <light id="lamp-a" name="Lamp" x="160" y="140" width="12" depth="12" height="20" elevation="190" power="0.5" description="2800K">
    <lightSource x="0.5" y="0.5" z="0.8"/>
  </light>
  <light id="lamp-b" name="Lamp" x="340" y="260" width="12" depth="12" height="20" elevation="190" power="0.8">
    <lightSource x="0.5" y="0.5" z="0.8"/>
  </light>
  <light id="lamp-off" name="Off lamp" x="100" y="300" width="10" depth="10" height="20" elevation="100" power="0"/>
  <light id="lamp-default" name="Default power" x="400" y="100" width="10" depth="10" height="20" elevation="100"/>
</home>'''
    with ZipFile(target, 'w', compression=ZIP_DEFLATED) as archive:
        archive.writestr('Home.xml', home)
        archive.writestr('cube.obj', cube)
        archive.writestr('cube.mtl', 'newmtl wood\nKd .65 .5 .35\nmap_Kd missing-wood.png\n')
        archive.writestr('floor.png', texture.getvalue())


if __name__ == '__main__':
    create_model(Path(sys.argv[1]))
