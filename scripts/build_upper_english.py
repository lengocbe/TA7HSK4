"""Build reviewed Global Success 10/11 glossaries without changing older IDs."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]
FOLDER = ROOT / 'content/english-grades'
TITLES = {
    10: ['Family Life', 'Humans and the Environment', 'Music', 'For a Better Community', 'Inventions', 'Gender Equality', 'Viet Nam and International Organisations', 'New Ways to Learn', 'Protecting the Environment', 'Ecotourism'],
    11: ['A Long and Healthy Life', 'The Generation Gap', 'Cities of the Future', 'ASEAN and Viet Nam', 'Global Warming', 'Preserving Our Heritage', 'Education Options for School-leavers', 'Becoming Independent', 'Social Issues', 'The Ecosystem'],
}
FILES = {10: 'TIENG ANH 10 GLO BAL SUCCESS.pdf', 11: 'TIENG ANH 11 global Success.pdf'}


def build():
    cat = json.loads((ROOT / 'content/catalog.json').read_text(encoding='utf-8'))
    cat['words'] = [w for w in cat['words'] if w.get('grade') not in TITLES]
    cat['lessons'] = [l for l in cat['lessons'] if l.get('grade') not in TITLES]
    audit, sources = [], []
    for grade, titles in TITLES.items():
        records = []
        for line in (FOLDER / f'grade{grade}.txt').read_text(encoding='utf-8-sig').splitlines():
            if not line or line.startswith('#'):
                continue
            if line.startswith('@'):
                unit, source_page = map(int, line[1:].split('|'))
                continue
            text, pos, meaning = line.split('|')
            records.append(dict(unit=unit, page=source_page, text=text, pos=pos, meaning=meaning))
        lessons = []
        for unit, title in enumerate(titles, 1):
            lesson = dict(id=f'en{grade}-u{unit}', lang='en', grade=grade, course=f'en-{grade}', kind='unit', number=unit,
                          short=f'Lớp {grade} · Unit {unit}', title=title,
                          description='Từ trọng tâm theo Glossary cuối sách; có giọng đọc ngoại tuyến. Chưa bổ sung IPA và câu ví dụ.',
                          source=f'Tiếng Anh {grade} Global Success · Glossary', words=[])
            group = [r for r in records if r['unit'] == unit]
            assert group and len({r['text'].casefold() for r in group}) == len(group)
            for i, record in enumerate(group, 1):
                word = dict(id=f'en{grade}-{unit:02}-{i:02}', lang='en', grade=grade, course=f'en-{grade}', lesson=lesson['id'],
                            text=record['text'], pron='', pos=record['pos'], meaning=record['meaning'], example='', translation='',
                            exampleKind='pending', exampleNote='Chưa bổ sung phiên âm IPA và câu ví dụ cho mục này.',
                            source=f'Tiếng Anh {grade} Global Success · Unit {unit} · Glossary · Trang PDF {record["page"]}',
                            sourceFile=FILES[grade], sourcePage=record['page'])
                spoken = {'live': 'live broadcast', 'estimate': 'to estimate',
                          'AI (artificial intelligence)': 'A I, artificial intelligence',
                          'RAM (Random Access Memory)': 'RAM, random access memory',
                          'apply (for)': 'apply for', 'take part (in)': 'take part in'}.get(word['text'])
                if spoken:
                    word.update(speechText=spoken, audioContext=f'Giọng đọc dùng cụm “{spoken}” để làm rõ cách đọc.')
                cat['words'].append(word)
                lesson['words'].append(word['id'])
                audit.append(dict(id=word['id'], reviewed=record))
            cat['lessons'].append(lesson)
            lessons.append(lesson)
        # The books place Review after Units 3, 5, 8 and 10.
        for n, (start, end) in enumerate([(1, 3), (4, 5), (6, 8), (9, 10)], 1):
            cat['lessons'].append(dict(id=f'en{grade}-r{n}', lang='en', grade=grade, course=f'en-{grade}', kind='review', number=n,
                short=f'Lớp {grade} · Review {n}', title=f'Ôn tập Unit {start}–{end}',
                description='Ôn từ các Unit theo nhóm Review của sách; dùng chung tiến độ với bài gốc.',
                source=f'Tiếng Anh {grade} Global Success', symbol='↻', words=[wid for l in lessons[start-1:end] for wid in l['words']]))
        pdf = Path('D:/LeNgocBE/Download') / FILES[grade]
        sources.append(dict(grade=grade, file=FILES[grade], sha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),
                            glossaryPages=sorted({r['page'] for r in records}), words=len(records),
                            url='https://thpt-huynhthuckhang-quangngai.violet.vn/present/' +
                            ('tieng-anh-10-glo-bal-success-14000520.html' if grade == 10 else 'tieng-anh-11-global-success-14000566.html')))
    cat['version'] = max(cat['version'], 16)
    (ROOT / 'content/catalog.json').write_text(json.dumps(cat, ensure_ascii=False, indent=2), encoding='utf-8')
    (ROOT / 'www/data.js').write_text('const DATA = ' + json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    (FOLDER / 'upper-source-audit.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2), encoding='utf-8')
    (FOLDER / 'upper-sources.json').write_text(json.dumps(sources, ensure_ascii=False, indent=2), encoding='utf-8')
    print({s['grade']: s['words'] for s in sources})


if __name__ == '__main__':
    build()
