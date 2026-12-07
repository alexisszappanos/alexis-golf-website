"""Packt dist/index.html in eine einzelne HTML-Datei, die ohne Server läuft.

Aufruf im Projektordner (nach npm run build):
    python3 scripts/vorschau.py
Ergebnis: vorschau-golftrainer-mannheim.html
"""
import base64
import os
import re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dist = os.path.join(root, 'dist')
out = os.path.join(root, 'vorschau-golftrainer-mannheim.html')


def b64(path, mime):
    with open(path, 'rb') as f:
        return f'data:{mime};base64,{base64.b64encode(f.read()).decode()}'


def asset(url):
    return os.path.join(dist, url.split('?')[0].lstrip('/'))


with open(os.path.join(dist, 'index.html'), encoding='utf8') as f:
    html = f.read()

# CSS einbetten: nur latin/latin-ext behalten, Schriften als data-URI
css = ''
for tag in re.findall(r'<link[^>]+rel="stylesheet"[^>]*>', html):
    with open(asset(re.search(r'href="([^"]+)"', tag).group(1)), encoding='utf8') as f:
        css += f.read()
    html = html.replace(tag, '')


def face(match):
    block = match.group(0)
    woff2 = re.search(r'url\(([^)]*latin[^)]*?\.woff2)\)', block)
    if not woff2 or re.search(r'(cyrillic|greek|vietnamese)', block):
        return ''
    data = b64(asset(woff2.group(1).strip('"\'')), 'font/woff2')
    return re.sub(r'src:[^;}]+', f'src:url({data}) format("woff2")', block)


css = re.sub(r'@font-face\s*\{[^}]*\}', face, css)
html = html.replace('</head>', f'<style>{css}</style></head>', 1)

# Preloads, Canonical und Social-Tags entfallen, die Vorschau nicht indexieren
html = re.sub(r'<link[^>]+rel="(preload|canonical)"[^>]*>', '', html)
html = re.sub(r'<meta[^>]+(property="og:[^"]*"|name="twitter:[^"]*")[^>]*>', '', html)
html = html.replace('</title>', '</title><meta name="robots" content="noindex">', 1)
html = html.replace('href="/favicon.svg"', f'href="{b64(os.path.join(dist, "favicon.svg"), "image/svg+xml")}"')


# <picture> durch ein <img> mit dem größten WebP ersetzen
def picture(match):
    block = match.group(0)
    webp = re.search(r'<source[^>]*srcset="([^"]+)"[^>]*type="image/webp"|<source[^>]*type="image/webp"[^>]*srcset="([^"]+)"', block)
    srcset = webp.group(1) or webp.group(2)
    candidates = [c.strip().split() for c in srcset.split(',')]
    best = max(candidates, key=lambda c: int(c[1].rstrip('w')) if len(c) > 1 else 0)[0]
    img = re.search(r'<img[^>]*>', block).group(0)
    img = re.sub(r'\s(srcset|sizes)="[^"]*"', '', img)
    img = re.sub(r'\ssrc="[^"]*"', f' src="{b64(asset(best), "image/webp")}"', img)
    # Das Hero-Foto soll sofort mit der ersten Darstellung erscheinen
    if 'fetchpriority="high"' in img:
        img = img.replace('decoding="async"', 'decoding="sync"')
    return img


html = re.sub(r'<picture.*?</picture>', picture, html, flags=re.S)

# Anker funktionieren lokal, Links auf noch nicht gebaute Seiten melden sich
html = re.sub(r'href="/#', 'href="#', html)
html = re.sub(r'href="/"', 'href="#"', html)
html = re.sub(r'href="/[a-z0-9-]+/"', 'href="#" data-folgt', html)
script = """<script>
document.addEventListener('click',function(e){var a=e.target.closest('a[data-folgt]');if(a){e.preventDefault();alert('Diese Unterseite folgt noch – das hier ist nur die Vorschau der Startseite.');}});
document.querySelector('form').addEventListener('submit',function(e){e.preventDefault();alert('In der Vorschau wird nichts gesendet.');});
</script>"""
html = html.replace('</body>', script + '</body>', 1)

with open(out, 'w', encoding='utf8') as f:
    f.write(html)

left = sorted(set(re.findall(r'(?:src|href)="(/[^"]*|https?://[^"]+)"', html))) + re.findall(r'url\((?!data:)[^)]+\)', html)
print('Vorschau:', out)
print('Größe MB', round(os.path.getsize(out) / 1e6, 2), '| Bilder', html.count('data:image/webp'), '| externe Verweise', left or 'keine')
