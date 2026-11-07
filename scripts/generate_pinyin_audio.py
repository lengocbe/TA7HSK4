"""Generate the bundled Mandarin audio for the Pinyin lesson."""
import asyncio
import json
from pathlib import Path

import edge_tts

WWW = Path(__file__).resolve().parents[1] / 'www'


async def main():
    syllables = json.loads((WWW / 'pinyin.json').read_text(encoding='utf-8'))['syllables']
    slots = asyncio.Semaphore(4)

    async def generate(character):
        output = WWW / 'audio' / f'py-{ord(character):x}.mp3'
        if output.exists():
            return
        async with slots:
            for attempt in range(4):
                try:
                    voice = edge_tts.Communicate(character, 'zh-CN-XiaoxiaoNeural', rate='-8%')
                    temporary = output.with_suffix('.tmp')
                    await asyncio.wait_for(voice.save(str(temporary)), timeout=40)
                    if temporary.stat().st_size < 1000:
                        raise ValueError('Incomplete audio')
                    temporary.replace(output)
                    return
                except Exception:
                    if attempt == 3:
                        raise
                    await asyncio.sleep(2 * (attempt + 1))

    await asyncio.gather(*(generate(row[3]) for row in syllables))
    print(f'{len(syllables)} Pinyin audio clips ready.')


if __name__ == '__main__':
    asyncio.run(main())
