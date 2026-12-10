import json
from pathlib import Path

d = json.load(open('graphify-out/.graphify_detect.json'))
images = d['files'].get('image', [])
print(f'Total images: {len(images)}')
for img in images[:20]:
    rel = Path(img).relative_to('C:\\Users\\pc\\Desktop\\abdeport\\src')
    print(f'  {rel}')
if len(images) > 20:
    print(f'  ... and {len(images) - 20} more')