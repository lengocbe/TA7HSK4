"""Exercise the Pinyin lesson, local audio and retry flow in Chromium."""
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
WWW = ROOT / 'www'
DATA = json.loads((WWW / 'pinyin.json').read_text(encoding='utf-8'))
audio_ids = [f'py-{ord(character):x}' for _, _, _, character in DATA['syllables']]
assert len(audio_ids) == len(set(audio_ids))

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel='chrome')
    page = browser.new_page(viewport={'width': 320, 'height': 760}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('http*://**/*', lambda route: route.abort())
    page.goto((WWW / 'index.html').as_uri())
    page.locator('[data-action="open-language"][data-lang="zh"]').click()
    page.locator('[data-action="open-pinyin"]').click()
    assert page.locator('.pinyin-sample').count() == 21
    page.locator('[data-tab="final"]').click()
    assert page.locator('.pinyin-sample').count() == 36
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    page.locator('[data-tab="blend"]').click()
    assert page.locator('.pinyin-sample').count() == 4
    page.locator('#pinyin-initial').select_option('j')
    assert page.locator('.pinyin-sample').all_inner_texts() == ['j + i\njī · 鸡', 'j + ü\njū · 居']
    page.locator('.pinyin-sample').first.click()
    page.wait_for_function('() => browserAudio && browserAudio.currentTime > 0')
    durations = page.evaluate("""ids => Promise.all(ids.map(id => new Promise((resolve, reject) => {
        const audio = new Audio('audio/' + id + '.mp3');
        audio.oncanplaythrough = () => resolve(audio.duration);
        audio.onerror = () => reject(new Error('Unreadable audio: ' + id));
    })))""", audio_ids)
    assert all(0.1 < duration < 4 for duration in durations)

    original_state = page.evaluate('backup()').split('"exportedAt"')[0]
    page.locator('[data-tab="listen"]').click()
    page.locator('[data-action="pinyin-start"]').click()
    wrong = page.evaluate('pinyinRound.questions[0].target.sound')
    for index in range(len(DATA['pairs']) + 1):
        target = page.evaluate('pinyinRound.questions[pinyinRound.index].target.id')
        options = page.locator('[data-action="pinyin-answer"]')
        if index == 0:
            page.locator(f'[data-action="pinyin-answer"]:not([data-id="{target}"])').first.click()
            assert page.locator('.choice.wrong').count() == 1
            assert page.locator('.choice:disabled').count() == options.count()
        else:
            page.locator(f'[data-action="pinyin-answer"][data-id="{target}"]').click()
        page.locator('[data-action="pinyin-next"]').click()

    assert page.get_by_text('Đúng 11/12 câu', exact=True).is_visible()
    assert page.locator('.pinyin-sample strong').all_inner_texts() == [wrong]
    page.locator('[data-action="pinyin-retry"]').click()
    assert page.evaluate('pinyinRound.questions.map(question => question.target.sound)') == [wrong]
    target = page.evaluate('pinyinRound.questions[0].target.id')
    page.locator(f'[data-action="pinyin-answer"][data-id="{target}"]').click()
    page.locator('[data-action="pinyin-next"]').click()
    assert page.get_by_text('Đúng 1/1 câu', exact=True).is_visible()
    assert not page.locator('[data-action="pinyin-retry"]').count()
    assert page.evaluate('backup()').split('"exportedAt"')[0] == original_state
    page.evaluate('handleBack()')
    assert page.get_by_role('heading', name='Phát âm Pinyin').is_visible()
    page.evaluate('handleBack()')
    assert page.locator('[data-action="open-pinyin"]').is_visible()
    assert not errors, errors
    browser.close()

print(f'Pinyin lesson, retry and all {len(audio_ids)} offline clips passed.')
