"""Add reviewed Global Success grades 1–5 to the existing Lingo catalog."""
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
GRADES = range(1, 6)
SPOKEN_FORMS = {'en4-u8-it': 'I T', 'en4-u8-pe': 'P E', 'en4-u11-live': 'live here'}


def grade_content(grade):
    lines = (CONTENT / 'english-grades' / f'grade{grade}.txt').read_text(encoding='utf-8').splitlines()
    sources = {}
    while lines and lines[0].startswith('@'):
        key, kind, filename = lines.pop(0)[1:].split('|')
        sources[key] = (kind, filename)

    lessons = []
    words = []
    book = f'Tiếng Anh {grade} Global Success'
    course = f'en-{grade}'
    for unit_line, vocabulary in zip(lines[::2], lines[1::2], strict=True):
        number_text, title, default_reference = unit_line.split('|')
        unit = int(number_text)
        lesson_id = f'en{grade}-u{unit}'
        lesson = dict(id=lesson_id, lang='en', grade=grade, course=course, kind='unit',
                      number=unit, short=f'Lớp {grade} · Unit {unit}', title=title,
                      description='Từ trọng tâm trong sách học sinh, kèm mục chọn lọc từ sách bài tập.',
                      source=book, words=[])
        for entry in vocabulary.split('; '):
            text, translation = entry.split('=', 1)
            meaning, _, reference = translation.partition('@')
            reference = reference or default_reference
            kind, filename = sources[reference[0]]
            page = int(reference[1:])
            ascii_text = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode().lower()
            slug = re.sub(r'[^a-z0-9]+', '-', ascii_text).strip('-')
            word_id = f'{lesson_id}-{slug}'
            if not meaning or not slug or word_id in lesson['words'] or page < 1:
                raise ValueError(f'Invalid or duplicate vocabulary in {lesson_id}: {entry}')
            word = dict(id=word_id, lang='en', grade=grade, course=course, lesson=lesson_id,
                        text=text, pron='', pos='Từ / cụm từ', meaning=meaning, example='',
                        translation='', exampleKind='pending', exampleNote='Chưa có câu ví dụ cho mục này.',
                        source=f'{book} · Unit {unit} · {kind} · Trang PDF {page}',
                        sourceFile=filename, sourcePage=page)
            if word_id in SPOKEN_FORMS:
                word['speechText'] = SPOKEN_FORMS[word_id]
            if word_id == 'en4-u11-live':
                word['audioContext'] = 'Giọng đọc dùng cụm “live here” để làm rõ nghĩa sống ở một nơi.'
            words.append(word)
            lesson['words'].append(word_id)
        lessons.append(lesson)

    block = 4 if grade <= 2 else 5
    if [lesson['number'] for lesson in lessons] != list(range(1, 4 * block + 1)):
        raise ValueError(f'Missing or misordered units for grade {grade}')
    for review in range(1, 5):
        start, end = (review - 1) * block, review * block
        lessons.append(dict(id=f'en{grade}-r{review}', lang='en', grade=grade, course=course,
                            kind='review', number=review, short=f'Lớp {grade} · Review {review}',
                            title=f'Ôn tập Unit {start + 1}–{end}',
                            description='Dùng chung tiến độ từ vựng với các Unit gốc.',
                            source=book, symbol='↻',
                            words=[word for lesson in lessons[start:end] for word in lesson['words']]))
    return lessons, words


def main():
    catalog_file = CONTENT / 'catalog.json'
    catalog = json.loads(catalog_file.read_text(encoding='utf-8'))
    for key in ('lessons', 'words'):
        catalog[key] = [item for item in catalog[key]
                        if not (item['lang'] == 'en' and item.get('grade') in GRADES)]
    for grade in GRADES:
        lessons, words = grade_content(grade)
        catalog['lessons'].extend(lessons)
        catalog['words'].extend(words)
        print(f'Grade {grade}: {len(lessons) - 4} units, 4 reviews, {len(words)} items')
    catalog['version'] = 15
    catalog_file.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding='utf-8')
    data = json.dumps(catalog, ensure_ascii=False, separators=(',', ':'))
    (ROOT / 'www/data.js').write_text(f'const DATA = {data};\n', encoding='utf-8')


if __name__ == '__main__':
    main()
