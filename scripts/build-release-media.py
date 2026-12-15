"""Turn the inspected fictional Pages capture sequence into README media."""
from PIL import Image
from pathlib import Path
import sys

if len(sys.argv)!=2:
    raise SystemExit('Use: python scripts/build-release-media.py path/to/pages-captures')
source=Path(sys.argv[1]); target=Path(__file__).resolve().parents[1]/'docs/screens'
frames=[Image.open(source/f'frame-{i}.png').convert('RGB') for i in range(4)]
if any(frame.size!=(1280,800) for frame in frames):
    raise SystemExit('Unexpected source dimensions')
frames=[f.crop((0,0,1280,784)) for f in frames]
frames[0].save(target/'release-hero.png',optimize=True)
frames=[im.resize((760,466),Image.Resampling.LANCZOS).quantize(colors=128) for im in frames]
frames[0].save(target/'release-walkthrough.gif',save_all=True,append_images=frames[1:],duration=[1600,1300,1300,1300],loop=0,optimize=True,disposal=2)
