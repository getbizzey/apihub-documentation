"""Crawl documentation.isabel.eu (Vue SPA) via headless Chrome, save rendered pages."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup

BASE = "https://documentation.isabel.eu"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

SEEDS = ["/", "/getting-started", "/go-live", "/security", "/versioning", "/webhooks",
         "/support", "/support/developer-portal", "/support/products", "/support/service-desk",
         "/support/http-signature-generator"]
for p in ["xs2a", "isabel-connect", "ponto-connect", "checkr", "kube-kyc-consumer",
          "fi-interface", "consent", "e-admin", "webhooks"]:
    SEEDS += [f"/{p}", f"/{p}/faq", f"/{p}/glossary", f"/{p}/changelog"]


def skip(path):
    return (re.search(r"/api(/|$)", path) or path.startswith("/assets")
            or re.search(r"\.(png|svg|jpg|ico|css|js|pdf|zip)$", path))


def render(path):
    try:
        r = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=10000",
                            "--dump-dom", BASE + path], capture_output=True, text=True, timeout=90)
        return r.stdout
    except subprocess.TimeoutExpired:
        return ""


def fname(path):
    return (path.strip("/").replace("/", "__") or "index") + ".html"


seen, queue, meta = set(), list(SEEDS), {}
while queue:
    batch = [p for p in dict.fromkeys(queue) if p not in seen]
    queue = []
    if not batch:
        break
    seen.update(batch)
    with ThreadPoolExecutor(6) as ex:
        results = list(ex.map(render, batch))
    for path, html in zip(batch, results):
        soup = BeautifulSoup(html, "lxml")
        content = soup.select_one("div.content")
        title = soup.title.string if soup.title else ""
        final_links = set()
        for a in soup.select("a[href]"):
            href = a["href"]
            u = urlparse(urljoin(BASE + path, href))
            if u.netloc and u.netloc != urlparse(BASE).netloc:
                continue
            p = u.path.rstrip("/") or "/"
            if not skip(p):
                final_links.add(p)
        has = bool(content and content.get_text(strip=True))
        meta[path] = {"title": title, "file": fname(path), "has_content": has}
        if has:
            open(os.path.join(OUT, fname(path)), "w").write(str(content))
        # also save sidebar for structure
        side = soup.select_one("#menu-list")
        if side:
            open(os.path.join(OUT, fname(path) + ".nav"), "w").write(str(side))
        queue += [l for l in final_links if l not in seen]
        print(("OK  " if has else "--  ") + path, flush=True)

json.dump(meta, open(os.path.join(OUT, "_meta.json"), "w"), indent=1)
