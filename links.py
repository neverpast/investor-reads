"""Audit public reading and evidence links without downloading whole books or reports."""
import concurrent.futures, json, subprocess, time
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit
catalog = json.loads(Path('index.html').read_text().split('id="catalog">')[1].split('</script>')[0])
groups = defaultdict(set)
def collect(url):
    target = urlsplit(url)
    if target.scheme != 'https' or target.username or target.port:
        raise ValueError('Expected HTTPS public source')
    groups[target.hostname].add(url.split('#')[0])
for item in catalog['items']:
    if item.get('url'):
        collect(item['url'])
    for person, name, url, kind in item['extra']:
        collect(url)
for row in catalog['persons'].values():
    collect(row[2])
def audit(group):
    results = []
    for url in sorted(group):
        run = subprocess.run(['curl','--silent','--location','--proto','=https','--max-time','15',
            '--range','0-8191','--max-filesize','3000000','-o','/dev/null','-w','%{http_code}',url],
            capture_output=True, text=True)
        status = run.stdout
        if not status.startswith('2'):
            state='missing' if status in ('404','410') else 'review'
            results.append((state,status,url))
        time.sleep(.5)
    return results
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    results = sorted(x for group in pool.map(audit, groups.values()) for x in group)
print('URLs checked', sum(map(len,groups.values())), 'for review',len(results))
for row in results:
    print(*row)
if any(r[0]=='missing' for r in results):
    raise SystemExit(1)
