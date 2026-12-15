"""Draw the independent Genie Floorplan icon from simple geometric shapes."""
from pathlib import Path
from PIL import Image, ImageDraw

root=Path(__file__).resolve().parents[1]
folder=root/'custom_components/genie_floorplan/brand'
folder.mkdir(parents=True,exist_ok=True)
canvas=Image.new('RGBA',(512,512))
d=ImageDraw.Draw(canvas)
d.rounded_rectangle((21,21,491,491),radius=106,fill='#16272e',outline='#426571',width=8)
for y,col in [(304,'#507885'),(254,'#77bdc2'),(204,'#a9e8e6')]:
    d.polygon([(117,y),(256,y-81),(395,y),(256,y+81)],fill=col)
    d.line([(117,y),(256,y+81),(395,y)],fill='#12242b',width=8,joint='curve')
d.ellipse((235,136,277,178),fill='#ffe0a5',outline='#14282e',width=7)
canvas.resize((256,256),Image.Resampling.LANCZOS).save(folder/'icon.png',optimize=True)
