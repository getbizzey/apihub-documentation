"""Convert crawled documentation.isabel.eu pages into Docusaurus Markdown.

usage: python3 -I convert.py <pages_dir> <repo_dir>
"""
import copy, json, os, re, subprocess, sys, urllib.request
from urllib.parse import urlparse
from bs4 import BeautifulSoup, Comment, NavigableString

PAGES, REPO = sys.argv[1], sys.argv[2]
DOCS = os.path.join(REPO, "docs")
IMG_DIR = os.path.join(REPO, "static", "img", "docs")
ORIGIN = "https://documentation.isabel.eu"
os.makedirs(IMG_DIR, exist_ok=True)

PRODUCTS = {  # id: (name, version, services-slug)
    "xs2a": ("XS2A", 1, "products"),
    "isabel-connect": ("Isabel Connect", 2, "products"),
    "ponto-connect": ("Ponto Connect", 2, "products"),
    "checkr": ("Checkr", 1, "products"),
    "kube-kyc-consumer": ("Kube KYC Consumer", 1, "services"),
    "fi-interface": ("FI Interface", 1, "products"),
}
FUNDAMENTALS = ["getting-started", "go-live", "security", "versioning", "webhooks"]
SUPPORT = [("support", "index", "Support", "Overview"),
           ("support__products", "products", None, None),
           ("support__developer-portal", "developer-portal", None, None),
           ("support__service-desk", "service-desk", None, None)]
# Products without a spec: keep linking to the original site
EXTERNAL_PREFIXES = ("/consent", "/e-admin", "/webhooks/api", "/webhooks/1/api")

warnings = []


def load(name):
    p = os.path.join(PAGES, name + ".html")
    if not os.path.exists(p):
        return None
    soup = BeautifulSoup(open(p).read(), "lxml")
    c = soup.select_one("div.content")
    text = c.get_text(" ", strip=True) if c else ""
    if not c or "content you are looking for has moved" in text:
        return None
    return c


def page_title(c):
    h1 = c.select_one(".ib-pagetitle__title")
    if not h1:
        return None
    h1 = copy.copy(h1)
    for s in h1.select("select"):
        s.decompose()
    return h1.get_text(" ", strip=True)


def body_text_len(c):
    c = copy.copy(c)
    for e in c.select(".ib-pagetitle, .ib-navigation-cards"):
        e.decompose()
    return len(c.get_text(" ", strip=True))


# ---------------------------------------------------------------- API anchors
def api_index(pid):
    d = os.path.join(DOCS, pid, "api")
    ids, info = set(), None
    for root, _, files in os.walk(d):
        for f in files:
            if f.endswith(".mdx"):
                m = re.search(r"^id: (.+)$", open(os.path.join(root, f)).read(), re.M)
                if m:
                    ids.add(m.group(1).strip())
                    if f.endswith(".info.mdx"):
                        info = m.group(1).strip()
    return ids, info


API = {pid: api_index(pid) for pid in PRODUCTS}


def api_link(pid, anchor):
    ids, info = API[pid]
    if anchor:
        cands = [anchor] + [re.sub(sfx + "$", "", anchor) for sfx in
                            ("-object", "-attributes", "-relationships", "-links", "-meta")]
        for a in cands:
            if a in ids:
                return f"/{pid}/api/{a}"
    return f"/{pid}/api/{info}"


# ------------------------------------------------------------- link rewriting
ANCHOR_PAGES = {}  # (pid, anchor) -> new path   (filled while splitting services)
PAGE_IDS = {}       # new path -> set of ids on that page


def rewrite(href, cur_pid=None, cur_path=None):
    if href.strip() == ":coo":  # broken link on the original site
        return "https://datatracker.ietf.org/doc/html/draft-cavage-http-signatures-12"
    if href.startswith("#"):
        a = href[1:]
        if cur_path and a in PAGE_IDS.get(cur_path, ()):
            return href
        if cur_pid and (cur_pid, a) in ANCHOR_PAGES:
            return resolve_anchor(cur_pid, a)
        return href
    u = urlparse(href)
    if u.scheme in ("mailto", "tel"):
        return href
    if u.netloc and u.netloc not in ("documentation.isabel.eu",):
        return href
    path, anchor = (u.path.rstrip("/") or "/"), u.fragment
    if path.startswith(EXTERNAL_PREFIXES):
        return ORIGIN + path + (("#" + anchor) if anchor else "")
    if path == "/":
        return "/"
    seg = path.strip("/").split("/")
    if seg[0] == "http-signature":
        return "/fundamentals/security#http-signature"
    if seg[0] in FUNDAMENTALS and len(seg) == 1:
        return f"/fundamentals/{seg[0]}" + (("#" + anchor) if anchor else "")
    if seg[0] == "support":
        sub = seg[1] if len(seg) > 1 else ""
        if sub == "http-signature-generator":
            return "/support/http-signature-generator"
        return "/support" + (f"/{sub}" if sub else "") + (("#" + anchor) if anchor else "")
    if seg[0] == "products" and len(seg) > 1:
        seg = [seg[1], "products"]
    pid = seg[0]
    if pid in PRODUCTS:
        rest = [s for s in seg[1:] if not s.isdigit()]
        kind = rest[0] if rest else "products"
        if kind == "api":
            return api_link(pid, anchor)
        if kind in ("products", "services"):
            if anchor:
                return resolve_anchor(pid, anchor)
            return f"/{pid}/overview"
        if kind in ("getting-started", "go-live", "faq", "glossary", "changelog"):
            target = f"/{pid}/{kind}"
            if target in PAGE_IDS or kind in ("getting-started", "go-live"):
                return target + (("#" + anchor) if anchor else "")
    warnings.append(f"unmapped link {href}")
    return ORIGIN + u.path + (("#" + anchor) if anchor else "")


def resolve_anchor(pid, anchor):
    if anchor == "http-signature":
        return "/fundamentals/security#http-signature"
    tgt = ANCHOR_PAGES.get((pid, anchor))
    if not tgt:
        warnings.append(f"unknown anchor {pid}#{anchor}")
        return f"/{pid}/overview"
    path, keep = tgt
    return path + (f"#{anchor}" if keep else "")


# ------------------------------------------------------------ html cleanup
def download_image(src):
    if src.startswith("data:"):
        import base64, hashlib
        m = re.match(r"data:image/([a-z+]+);base64,(.*)", src, re.S)
        if not m:
            return src
        ext = {"svg+xml": "svg"}.get(m.group(1), m.group(1))
        raw = base64.b64decode(m.group(2))
        name = "inline-" + hashlib.sha1(raw).hexdigest()[:10] + "." + ext
        open(os.path.join(IMG_DIR, name), "wb").write(raw)
        return "/img/docs/" + name
    name = os.path.basename(urlparse(src).path)
    clean = re.sub(r"-[A-Za-z0-9_]{8}(\.\w+)$", r"\1", name)  # drop Vite hash
    dest = os.path.join(IMG_DIR, clean)
    if not os.path.exists(dest):
        url = src if src.startswith("http") else ORIGIN + src
        try:
            urllib.request.urlretrieve(url, dest)
        except Exception as e:  # noqa
            warnings.append(f"image download failed {url}: {e}")
            return src
    return "/img/docs/" + clean


def clean(c):
    """Normalise the rendered Vue DOM into simple semantic HTML."""
    for e in c.find_all(string=lambda t: isinstance(t, Comment)):
        e.extract()
    for e in c.select(".ib-pagetitle, .ib-navigation-cards, select, script, style"):
        e.decompose()
    # FAQ accordions -> plain question headings + answers
    for col in c.select("div.collapse"):
        col.unwrap()
    for h in c.select("h1,h2,h3,h4,h5,h6"):
        for a in h.find_all("a"):
            if a.get_text(strip=True) == "#":
                a.decompose()
    return c


def demote_levels(c, shift):
    if not shift:
        return
    for h in c.find_all(re.compile(r"^h[1-6]$")):
        lvl = max(2, min(6, int(h.name[1]) - shift))
        h.name = f"h{lvl}"


def slugify(text):
    """Approximation of github-slugger, which Docusaurus uses for heading ids."""
    t = text.lower().strip()
    t = re.sub(r"[^\w\- ]", "", t)
    return t.replace(" ", "-")


def to_markdown(c, cur_pid, cur_path):
    c = copy.copy(c)
    codes, hids = [], []
    for pre in c.find_all("pre"):
        lang = ""
        for cl in (pre.get("class", []) + (pre.code.get("class", []) if pre.code else [])):
            if cl.startswith("language-"):
                lang = cl[9:]
        code = pre.get_text()
        codes.append((lang, code))
        p = BeautifulSoup("", "lxml").new_tag("p")
        p.string = f"ZZCODE{len(codes) - 1}ZZ"
        pre.replace_with(p)
    for h in c.find_all(re.compile(r"^h[1-6]$")):
        if h.get("id") and h["id"] != slugify(h.get_text(" ", strip=True)):
            hids.append(h["id"])
            h.append(NavigableString(f" ZZHID{len(hids) - 1}ZZ"))
    for a in c.find_all("a", href=True):
        a["href"] = rewrite(a["href"], cur_pid, cur_path)
    for img in c.find_all("img"):
        if img.get("src"):
            img["src"] = download_image(img["src"])
    # strip presentational attributes / wrappers so pandoc emits clean markdown
    for e in c.find_all(True):
        keep = {"href", "src", "alt", "colspan", "rowspan"}
        e.attrs = {k: v for k, v in e.attrs.items() if k in keep}
    for e in c.find_all(["span", "div", "small", "wbr", "fieldset", "legend"]):
        e.unwrap()
    html = c.decode_contents()
    md = subprocess.run(["pandoc", "-f", "html", "-t", "gfm", "--wrap=none"],
                        input=html, capture_output=True, text=True, check=True).stdout

    def code_sub(m):
        lang, code = codes[int(m.group(1))]
        fence = "````" if "```" in code else "```"
        return f"{fence}{lang}\n{code.rstrip()}\n{fence}"
    md = re.sub(r"^ZZCODE(\d+)ZZ$", code_sub, md, flags=re.M)
    md = re.sub(r" ?ZZHID(\d+)ZZ", lambda m: " {#" + hids[int(m.group(1))] + "}", md)
    # pandoc leaves raw <div>/<span> remnants occasionally; drop empty ones
    md = re.sub(r"API Hub([a-z])", r"API Hub \1", md)  # Vue component rendered without trailing space
    md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
    return md


def frontmatter(**kw):
    lines = ["---"]
    for k, v in kw.items():
        if v is None:
            continue
        if isinstance(v, str):
            v = json.dumps(v, ensure_ascii=False)
        lines.append(f"{k}: {v}")
    lines.append("---\n")
    return "\n".join(lines) + "\n"


def write(rel, md, **fm):
    p = os.path.join(DOCS, rel + ".md")
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w").write(frontmatter(**fm) + md)


# ---------------------------------------------------------------- planning
jobs = []  # (rel_path, node, pid, frontmatter, url_path)
sidebar = {}  # sidebar id -> list of items (doc ids or (label, [doc ids]))


def ids_of(nodes):
    out = set()
    for n in nodes:
        if getattr(n, "get", None) and n.get("id"):
            out.add(n["id"])
        if hasattr(n, "find_all"):
            out |= {e["id"] for e in n.find_all(id=True)}
    return out


def fragment(nodes):
    soup = BeautifulSoup("<div></div>", "lxml")
    d = soup.div
    for n in nodes:
        d.append(copy.copy(n))
    return d


def plan_simple(src, rel, pid, title, label, pos):
    c = load(src)
    if not c or body_text_len(c) < 60:
        return False
    t = title or page_title(c)
    clean(c)
    url = "/" + rel.replace("/index", "")
    PAGE_IDS[url] = ids_of([c])
    jobs.append((rel, c, pid, dict(title=t, sidebar_label=label, sidebar_position=pos), url))
    return True


def plan_services(pid):
    name, ver, slug = PRODUCTS[pid]
    c = load(f"{pid}__{ver}__{slug}")
    items = []
    if not c or body_text_len(c) < 200:
        return items
    clean(c)
    body = c
    changed = True
    while changed:  # unwrap wrapper divs so every h2/h3 becomes a direct child
        changed = False
        for d in list(body.find_all("div", recursive=False)):
            if d.find(["h2", "h3"]):
                d.unwrap()
                changed = True
    nodes = [n for n in body.children if not (isinstance(n, NavigableString) and not n.strip())]
    # group into h2 sections
    sections, cur = [], None
    for n in nodes:
        if getattr(n, "name", None) == "h2":
            cur = [n.get("id"), n.get_text(" ", strip=True), []]
            sections.append(cur)
        elif cur:
            cur[2].append(n)
    pos = 10
    for sid, stitle, snodes in sections:
        if sid == "general":
            rel = f"{pid}/overview"
            url = "/" + rel
            frag = fragment(snodes)
            demote_levels(frag, 1)
            PAGE_IDS[url] = ids_of(snodes) | {"general"}
            for i in PAGE_IDS[url]:
                ANCHOR_PAGES[(pid, i)] = (url, i != "general")
            jobs.append((rel, frag, pid, dict(title=f"{name} Overview", sidebar_label="Overview",
                                              sidebar_position=1), url))
            items.insert(0, f"{pid}/overview")
            continue
        # split by h3
        subs, intro, sub = [], [], None
        for n in snodes:
            if getattr(n, "name", None) == "h3":
                sub = [n.get("id"), n.get_text(" ", strip=True), []]
                subs.append(sub)
            elif sub:
                sub[2].append(n)
            else:
                intro.append(n)
        cat_items = []
        first_url = None
        for i, (hid, htitle, hnodes) in enumerate(subs):
            rel = f"{pid}/{sid}/{hid.removesuffix('-workflow')}"
            url = "/" + rel
            first_url = first_url or url
            frag = fragment((intro if i == 0 else []) + hnodes)
            demote_levels(frag, 2)
            PAGE_IDS[url] = ids_of(hnodes) | {hid}
            ANCHOR_PAGES[(pid, hid)] = (url, False)
            for a in ids_of(hnodes):
                ANCHOR_PAGES[(pid, a)] = (url, True)
            jobs.append((rel, frag, pid, dict(title=htitle, sidebar_position=i + 1), url))
            cat_items.append(rel)
        ANCHOR_PAGES[(pid, sid)] = (first_url, False)
        items.append((stitle, cat_items))
        pos += 1
    return items


# fundamentals
fund_items = []
for i, slug in enumerate(FUNDAMENTALS):
    if plan_simple(slug, f"fundamentals/{slug}", None, None, None, i + 1):
        fund_items.append(f"fundamentals/{slug}")
sidebar["fundamentals"] = fund_items

# support
sup_items = []
for i, (src, out, title, label) in enumerate(SUPPORT):
    if plan_simple(src, f"support/{out}", None, title, label, i + 1):
        sup_items.append(f"support/{out}")
sidebar["support"] = sup_items

# products
for pid, (name, ver, slug) in PRODUCTS.items():
    svc = plan_services(pid)
    items = []
    if svc and isinstance(svc[0], str):
        items.append(svc.pop(0))
    for kind, src in [("getting-started", f"{pid}__{ver}__getting-started"),
                      (None, None), ("go-live", f"{pid}__{ver}__go-live"),
                      ("faq", f"{pid}__faq"), ("glossary", f"{pid}__glossary"),
                      ("changelog", f"{pid}__changelog")]:
        if kind is None:  # workflow categories go after Getting Started
            items.extend(svc)
            continue
        label = {"getting-started": "Getting Started", "go-live": "Go Live", "faq": "FAQ",
                 "glossary": "Glossary", "changelog": "Changelog"}[kind]
        if plan_simple(src, f"{pid}/{kind}", pid, f"{name} {label}", label, None):
            items.append(f"{pid}/{kind}")
    if not items:
        items.append(f"{pid}/overview")
    sidebar[pid] = items

# ------------------------------------------------------------------- emit
for rel, node, pid, fm, url in jobs:
    md = to_markdown(node, pid, url)
    write(rel, md, **fm)
    print("wrote", rel)

json.dump(sidebar, open(os.path.join(PAGES, "_sidebar.json"), "w"), indent=1)
# legacy "<product>#<anchor>" -> new functional page, used by scripts/prepare-specs.mjs
legacy = {f"{pid}#{a}": tgt[0] + (f"#{a}" if tgt[1] else "") for (pid, a), tgt in sorted(ANCHOR_PAGES.items())}
os.makedirs(os.path.join(REPO, "scripts"), exist_ok=True)
json.dump(legacy, open(os.path.join(REPO, "scripts", "legacy-anchors.json"), "w"), indent=1)
print("\n".join(sorted(set(warnings))))
