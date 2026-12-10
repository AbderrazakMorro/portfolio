import json
d = json.load(open('graphify-out/.graphify_detect.json'))
print(f'total_files: {d["total_files"]}')
print(f'total_words: {d["total_words"]}')
print(f'skipped_sensitive: {d["skipped_sensitive"]}')
for k,v in d['files'].items():
    print(f'  {k}: {len(v)} files')