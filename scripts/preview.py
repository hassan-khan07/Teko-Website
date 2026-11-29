"""Turn the Next static export into a JS-free, relative-path preview bundle."""
import os, re, shutil, sys
src, dst = 'out', sys.argv[1] if len(sys.argv) > 1 else 'preview'
shutil.rmtree(dst, ignore_errors=True)
pages = []
for root, _, files in os.walk(src):
    for f in files:
        p = os.path.join(root, f); rel = os.path.relpath(p, src)
        if rel.startswith('_next/static/chunks') or rel.endswith('.txt') or rel.startswith('_next/static/') and rel.endswith('.js'): continue
        if '_not-found' in rel or rel == '404.html': continue
        out = os.path.join(dst, rel.replace('_next/', 'assets/', 1)); os.makedirs(os.path.dirname(out), exist_ok=True)
        if f.endswith('.html'): pages.append(rel)
        shutil.copy(p, out)
def fix(rel):
    depth = rel.count('/'); up = '../' * depth
    s = open(os.path.join(dst, rel)).read()
    s = re.sub(r'<script\b(?![^>]*data-keep)[^>]*>.*?</script>', '', s, flags=re.S)
    s = re.sub(r'<link[^>]+as="script"[^>]*/?>', '', s)
    s = re.sub(r'<link[^>]+rel="preload"[^>]+as="font"[^>]*/?>', '', s)
    def h(m):
        attr, url = m.group(1), m.group(2)
        if url.startswith('/_next/'): return f'{attr}="{up}assets/{url[7:]}"'
        if not url.startswith('/') or url.startswith('//'): return m.group(0)
        path, sep, rest = re.match(r'([^?#]*)([?#]?)(.*)', url).groups()
        path = path.strip('/')
        target = (path + '.html') if path else 'index.html'
        if re.search(r'\.[a-z0-9]{2,5}$', path): target = path
        if path and os.path.isdir(os.path.join(src, path)) and not os.path.exists(os.path.join(src, path + '.html')):
            target = path + '/index.html'
        return f'{attr}="{up}{target}{sep}{rest}"'
    s = re.sub(r'\b(href|src)="([^"]*)"', h, s)
    # css url() for fonts
    open(os.path.join(dst, rel), 'w').write(s)
for rel in pages: fix(rel)
for root, _, files in os.walk(os.path.join(dst, 'assets')):
    for f in files:
        if f.endswith('.css'):
            p = os.path.join(root, f); c = open(p).read()
            c = c.replace('url(/_next/static/media/', 'url(../media/')
            open(p, 'w').write(c)
print(len(pages), 'pages ->', dst)
