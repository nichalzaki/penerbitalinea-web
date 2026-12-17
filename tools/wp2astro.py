#!/usr/bin/env python3
"""Konversi ekspor WordPress (WXR) Penerbit Alinea ke konten Astro.
Pemakaian: python3 tools/wp2astro.py path/ke/ekspor.xml
Menulis src/content/blog/*.md, src/content/pages/*.md, src/data/categories.json
"""
import sys, re, json, html, xml.etree.ElementTree as ET
from pathlib import Path

NS = {'wp': 'http://wordpress.org/export/1.2/',
      'content': 'http://purl.org/rss/1.0/modules/content/',
      'excerpt': 'http://wordpress.org/export/1.2/excerpt/',
      'dc': 'http://purl.org/dc/elements/1.1/'}
ROOT = Path(__file__).resolve().parent.parent
SKIP_PAGES = {'blog'}  # halaman kosong penampung arsip blog di WP

CATALOG_HTML = '''<section class="alinea-book-catalog" data-api="{api}" data-category="" data-limit="{limit}">
<div class="book-catalog__header"><h2 class="book-catalog__title">Katalog Buku Terbaru</h2></div>
<div class="book-catalog__grid book-catalog__grid--4" id="book-catalog-home"><div class="book-catalog__loading"><span class="book-catalog__spinner"></span><p>Memuat katalog buku…</p></div></div>
<div class="book-catalog__footer"><a href="https://katalog.penerbitalinea.com" class="book-catalog__cta" target="_blank" rel="noopener noreferrer">Lihat Semua Buku →</a></div>
</section>'''

def catalog_block(m):
    attrs = json.loads(m.group(1))
    return CATALOG_HTML.format(api=html.escape(attrs.get('apiUrl', '')), limit=attrs.get('limit', 6))

def clean(c):
    c = c or ''
    c = re.sub(r'<!-- wp:alinea/book-catalog (\{.*?\}) /-->', catalog_block, c)
    c = re.sub(r'<!-- /?wp:[^>]*?-->\n?', '', c)
    c = re.sub(r'https?://(?:www\.)?penerbitalinea\.com/wp-content/', '/wp-content/', c)
    c = re.sub(r'(href=")https?://(?:www\.)?penerbitalinea\.com/?', r'\1/', c)
    c = re.sub(r'<p>\s*</p>\n?', '', c)
    c = re.sub(r'\n{3,}', '\n\n', c)
    return c.strip() + '\n'

BLOCK = r'(?:table|thead|tfoot|caption|col|colgroup|tbody|tr|td|th|div|dl|dd|dt|ul|ol|li|pre|form|map|area|blockquote|address|math|style|p|h[1-6]|hr|fieldset|legend|section|article|aside|hgroup|header|footer|nav|figure|figcaption|details|menu|summary|script|iframe|video|audio|source|table)'

def wpautop(c):
    """Port ringkas wpautop() WordPress untuk naskah editor klasik (tanpa blok)."""
    keep = []
    def stash(m):
        keep.append(m.group(0)); return f'\n\n<!--KEEP{len(keep)-1}-->\n\n'
    c = re.sub(r'<(pre|script|style)[\s>].*?</\1>', stash, c, flags=re.S | re.I)
    c = re.sub(r'(<' + BLOCK + r'[\s/>])', r'\n\n\1', c, flags=re.I)
    c = re.sub(r'(</' + BLOCK + r'>)', r'\1\n\n', c, flags=re.I)
    c = re.sub(r'<hr\s*/?>', '<hr />\n\n', c)
    out = []
    for chunk in re.split(r'\n\s*\n', c.strip()):
        t = chunk.strip()
        if t:
            out.append('<p>' + t + '</p>')
    c = '\n'.join(out)
    c = re.sub(r'<p>\s*(<!--KEEP\d+-->)\s*</p>', r'\1', c)
    c = re.sub(r'<p>\s*(</?' + BLOCK + r'[^>]*>)', r'\1', c, flags=re.I)
    c = re.sub(r'(</?' + BLOCK + r'[^>]*>)\s*</p>', r'\1', c, flags=re.I)
    c = re.sub(r'<p>(<li.+?)</p>', r'\1', c)
    c = re.sub(r'(?<!<br />)(?<![>])\s*\n(?!\s*</?' + BLOCK + r'[\s/>])', '<br />\n', c, flags=re.I)
    c = re.sub(r'(</?' + BLOCK + r'[^>]*>)\s*<br />', r'\1', c, flags=re.I)
    c = re.sub(r'<br />(\s*</?(?:p|li|div|dl|dd|dt|th|pre|td|ul|ol)[^>]*>)', r'\1', c)
    c = re.sub(r'<p>\s*</p>', '', c)
    c = re.sub(r'<!--KEEP(\d+)-->', lambda m: keep[int(m.group(1))], c)
    return c

def img_ok(src):
    return not src.startswith('/') or (ROOT / 'public' / src.lstrip('/')).exists()

def yq(s):
    return json.dumps(s, ensure_ascii=False)

def main(xml_path):
    ch = ET.parse(xml_path).getroot().find('channel')
    cats = {c.find('wp:cat_name', NS).text: c.find('wp:category_nicename', NS).text
            for c in ch.findall('wp:category', NS)}
    tags = {t.find('wp:tag_name', NS).text: t.find('wp:tag_slug', NS).text
            for t in ch.findall('wp:tag', NS)}
    (ROOT / 'src/data/categories.json').write_text(json.dumps({'categories': cats, 'tags': tags}, ensure_ascii=False, indent=2))
    n = {'post': 0, 'page': 0}
    for it in ch.findall('item'):
        pt = it.find('wp:post_type', NS).text
        if pt not in ('post', 'page') or it.find('wp:status', NS).text != 'publish':
            continue
        slug = it.find('wp:post_name', NS).text
        if pt == 'page' and slug in SKIP_PAGES:
            continue
        meta = {m.find('wp:meta_key', NS).text: m.find('wp:meta_value', NS).text for m in it.findall('wp:postmeta', NS)}
        title = html.unescape(it.find('title').text or '')
        date = it.find('wp:post_date', NS).text.replace(' ', 'T')
        raw = it.find('content:encoded', NS).text or ''
        body = clean(raw)
        if '<!-- wp:' not in raw:
            body = wpautop(body) + '\n'
        fm = ['---', f'title: {yq(title)}', f'slug: {yq(slug)}', f'date: {date}']
        if pt == 'post':
            pc = [x.text for x in it.findall('category') if x.get('domain') == 'category']
            pg = [x.text for x in it.findall('category') if x.get('domain') == 'post_tag']
            fm += [f'categories: {yq(pc)}', f'tags: {yq(pg)}', f'author: {yq(it.find("dc:creator", NS).text)}']
            img = next((m for m in re.findall(r'<img[^>]+src="([^"]+)"', body) if img_ok(m)), None)
            if img:
                fm.append(f'image: {yq(img)}')
            ex = (it.find('excerpt:encoded', NS).text or '').strip()
            if ex:
                fm.append(f'excerpt: {yq(ex)}')
        else:
            tpl = meta.get('_wp_page_template') or 'default'
            fm.append(f'template: {yq("hero" if tpl == "page-hero" else "no-sidebar")}')
        fm += ['format: html', '---', '']
        out = ROOT / 'src/content' / ('blog' if pt == 'post' else 'pages') / f'{slug}.md'
        out.write_text('\n'.join(fm) + body)
        n[pt] += 1
    print('artikel:', n['post'], 'halaman:', n['page'])

if __name__ == '__main__':
    main(sys.argv[1])
