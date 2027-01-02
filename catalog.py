"""Export the editable catalog or rebuild index.html after human review."""
import json, re, sys, subprocess, tempfile, shutil
from pathlib import Path

root = Path(__file__).resolve().parent
page = root / "index.html"
source = page.read_text(encoding="utf8")
start, end = '<script type="application/json" id="catalog">', '</script>'
prefix, rest = source.split(start, 1)
raw, tail = rest.split(end, 1)
if sys.argv[1:] == ["export"]:
    print(json.dumps(json.loads(raw), ensure_ascii=False, indent=2))
elif len(sys.argv) == 3 and sys.argv[1] == "build":
    data = json.loads(Path(sys.argv[2]).read_text(encoding="utf8"))
    items = data["items"]
    articles = sum(bool(x.get("url")) for x in items)
    letters = sum(x.get("p")==0 and bool(x.get("url")) for x in items)
    prefix = re.sub(r"共 [0-9,]+ 项 · ", f"共 {len(items):,} 项 · ", prefix)
    numbers = f"{articles-letters} 篇文章 · {len(items)-articles} 本书 · {letters} 封股东信"
    prefix = re.sub(r"\d+ 篇文章 · \d+ 本书 · \d+ 封股东信", numbers, prefix)
    payload = json.dumps(data, separators=(',',':'), ensure_ascii=False).replace('<',r'\u003c').replace('},{"id"', '},\n{"id"')
    html = prefix + start + '\n' + payload + '\n' + end + tail
    with tempfile.TemporaryDirectory(dir=root) as folder:
        check = Path(folder) / "check.cjs"
        shutil.copyfile(root / "check.cjs", check)
        (Path(folder) / "index.html").write_text(html, encoding="utf8")
        subprocess.run(["node", str(check)], check=True)
    page.write_text(html, encoding="utf8")
else:
    sys.exit("Use python3 catalog.py export > catalog.json or python3 catalog.py build catalog.json")
