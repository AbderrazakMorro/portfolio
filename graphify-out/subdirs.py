import json
from pathlib import Path

d = json.load(open('graphify-out/.graphify_detect.json'))
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding='utf-8-sig').strip()

all_files = []
for cat in ('code', 'document', 'paper', 'image', 'video'):
    all_files.extend(d['files'].get(cat, []))

# Filter out graphify-out converted sidecars
filtered = [f for f in all_files if not f.startswith(str(Path(INPUT_PATH) / 'graphify-out'))]

# Group by first-level subdirectory
from collections import Counter
subdirs = Counter()
for f in filtered:
    rel = Path(f).relative_to(INPUT_PATH)
    parts = rel.parts
    if len(parts) > 1:
        subdirs[parts[0]] += 1
    else:
        subdirs['(root)'] += 1

print('Top subdirectories:')
for subdir, count in subdirs.most_common(5):
    print(f'  {subdir}: {count} files')