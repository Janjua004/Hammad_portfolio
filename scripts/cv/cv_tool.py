"""Reusable CV PDF tool used to finalize assets/docs/*.pdf.

Requires: pip install pymupdf

Usage:
  python scripts/cv/cv_tool.py probe  path/to/resume.pdf
  python scripts/cv/cv_tool.py fix    path/to/resume.pdf [more.pdf ...]
  python scripts/cv/cv_tool.py render path/to/resume.pdf out_dir [dpi]

fix is idempotent: it only touches the contact line (portfolio URL), the
TECHNICAL SKILLS lines and the PERSONAL STATEMENT line, and does nothing
when they already match the values below. It writes a .bak next to the file.
"""
import os
import re
import shutil
import sys

import fitz

NEW_URL = 'https://hammad.runs-on.dev'
BLUE = (0.01960800029337406, 0.3882350027561188, 0.756862998008728)
BLACK = (0, 0, 0)
CONTACT_SIZE = 11.5
CONTACT_BASELINE = 87.4
BODY_SIZE = 11.98

SKILLS = [
    'Languages & Frameworks: PHP, Laravel, JavaScript, HTML5, CSS3, React.js, Vue.js, Next.js',
    'Backend & Database: MySQL, Supabase, Eloquent ORM, RESTful APIs, RBAC Authentication',
    'Tools & Platforms: Git, GitHub, Vercel, Technical SEO, Responsive Design, Debugging',
]
SENTENCE_PREFIX = ('Languages & Frameworks:', 'Backend & Database:', 'Tools & Platforms:')

STATEMENT = (
    'Full stack web developer in Lahore, Pakistan with 1+ year of hands-on experience '
    'delivering Laravel, PHP and React applications, e-commerce platforms and developer '
    'tools. I own projects end to end: database design, API integration, testing, '
    'deployment, performance optimization and SEO.'
)
OLD_STATEMENT_PREFIX = 'I believe in myself'


def text_width(text, size=CONTACT_SIZE, font='helv'):
    return fitz.get_text_length(text, fontname=font, fontsize=size)


def page_lines(page):
    out = []
    for block in page.get_text('rawdict')['blocks']:
        for line in block.get('lines', []):
            txt = ''.join(''.join(c['c'] for c in span.get('chars', [])) for span in line['spans'])
            out.append((txt, line))
    return out


def probe(path):
    doc = fitz.open(path)
    print('PAGES', doc.page_count, 'META', {k: v for k, v in doc.metadata.items() if v})
    for i, page in enumerate(doc):
        print('=== PAGE', i + 1)
        raw = page.get_text('rawdict')
        for block in raw['blocks']:
            for line in block.get('lines', []):
                txt = ''.join(''.join(c['c'] for c in s.get('chars', [])) for s in line['spans'])
                origin = [round(v, 1) for v in line['spans'][0]['origin']]
                print(' ', [round(v, 1) for v in line['bbox']], 'origin', origin, repr(txt))
        print('  links:', [l.get('uri') for l in page.get_links() if l.get('uri')])
        print('  images:', len(page.get_images()))
        print('  drawings:', [[round(v, 1) for v in d['rect']] for d in page.get_drawings()])


def fix_contact(page, log):
    lines = page_lines(page)
    hit = None
    for txt, line in lines:
        if '@' in txt and '|' in txt and 'Lahore' in txt:
            hit = (txt, line)
            break
    if not hit:
        log.append('contact line: not found')
        return
    txt, line = hit
    email = re.search(r'[\w.\-]+@[\w.\-]+', txt)
    phone = re.search(r'\+\d[\d\s]{7,}', txt)
    parts = [p.strip() for p in txt.split('|') if p.strip()]
    location = parts[-1] if parts else 'Lahore, Pakistan'
    email = email.group(0) if email else 'hammadjanjua004@gmail.com'
    phone = phone.group(0).strip() if phone else '+92 325 9964045'
    seg_a = '%s | %s | ' % (email, phone)
    seg_b = NEW_URL
    seg_c = ' | %s' % location
    new_line = seg_a + seg_b + seg_c
    if txt.strip() == new_line:
        log.append('contact line: already up to date')
        return
    rect = fitz.Rect(line['bbox'])
    rect.x0 = 20
    rect.x1 = 700
    rect.y0 -= 3
    rect.y1 = 96
    page.add_redact_annot(rect)
    page.apply_redactions(graphics=2)
    total = text_width(seg_a) + text_width(seg_b) + text_width(seg_c)
    x = 306 - total / 2
    y = CONTACT_BASELINE
    page.insert_text((x, y), seg_a, fontsize=CONTACT_SIZE, fontname='helv', color=BLACK)
    x += text_width(seg_a)
    page.insert_text((x, y), seg_b, fontsize=CONTACT_SIZE, fontname='helv', color=BLUE)
    page.draw_rect(fitz.Rect(x, y + 1.2, x + text_width(seg_b), y + 1.8), color=None, fill=BLUE, width=0)
    x += text_width(seg_b)
    page.insert_text((x, y), seg_c, fontsize=CONTACT_SIZE, fontname='helv', color=BLACK)
    log.append('contact line rebuilt: total %.1fpt, starts at x=%.1f' % (total, 306 - total / 2))


def fix_skills_and_statement(page, log):
    lines = page_lines(page)
    skills = [(t, l) for t, l in lines if t.startswith(SENTENCE_PREFIX)]
    if not skills:
        log.append('skills: not found')
    elif [t.strip() for t, _ in skills] == SKILLS:
        log.append('skills: already up to date')
    else:
        y0 = min(l['bbox'][1] for _t, l in skills) - 2
        y1 = max(l['bbox'][3] for _t, l in skills) + 3
        page.add_redact_annot(fitz.Rect(20, y0, 700, y1))
        page.apply_redactions(graphics=0)
        baselines = sorted({round(s['origin'][1], 1) for _t, l in skills for s in l['spans'] if s['origin'][1]})
        for i, txt in enumerate(SKILLS):
            y = baselines[i] if i < len(baselines) else baselines[-1] + 17.9 * (i - len(baselines) + 1)
            page.insert_text((50.4, y), txt, fontsize=BODY_SIZE, fontname='helv', color=BLACK)
            if text_width(txt, BODY_SIZE) > 512:
                log.append('WARN skill line too wide: ' + txt[:30])
        log.append('skills updated')

    body = [(t, l) for t, l in lines if t.startswith(OLD_STATEMENT_PREFIX)]
    if any(STATEMENT[:40] in t for t, _l in lines):
        log.append('statement: already up to date')
    elif body:
        _txt, line = body[0]
        rect = fitz.Rect(45, line['bbox'][1] - 3, 575, line['bbox'][3] + 4)
        page.add_redact_annot(rect)
        page.apply_redactions(graphics=0)
        target = fitz.Rect(50.4, rect.y0, 561, rect.y0 + 90)
        rc = page.insert_textbox(target, STATEMENT, fontsize=BODY_SIZE, fontname='heit', color=BLACK, align=0)
        log.append('statement replaced (%s)' % ('overflow %.1f' % rc if rc < 0 else 'fits'))
    else:
        log.append('statement: not found')


def fix(path):
    shutil.copy(path, path + '.bak')
    doc = fitz.open(path)
    log = []
    fix_contact(doc[0], log)
    for i in range(1, doc.page_count):
        fix_skills_and_statement(doc[i], log)
    tmp = path + '.tmp'
    doc.save(tmp, garbage=3, deflate=True)
    doc.close()
    os.replace(tmp, path)
    return log


def render(path, out_dir, dpi=110):
    os.makedirs(out_dir, exist_ok=True)
    doc = fitz.open(path)
    base = os.path.splitext(os.path.basename(path))[0]
    for i, page in enumerate(doc):
        out = os.path.join(out_dir, '%s_p%d.png' % (base, i + 1))
        page.get_pixmap(dpi=dpi).save(out)
        print('wrote', out)


def main(argv):
    if len(argv) < 3 or argv[1] not in ('probe', 'fix', 'render'):
        print(__doc__)
        return 2
    cmd = argv[1]
    if cmd == 'probe':
        probe(argv[2])
    elif cmd == 'fix':
        for path in argv[2:]:
            print('###', path)
            for line in fix(path):
                print('  -', line)
    elif cmd == 'render':
        out_dir = argv[3] if len(argv) > 3 else 'cv_render'
        dpi = int(argv[4]) if len(argv) > 4 else 110
        render(argv[2], out_dir, dpi)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
