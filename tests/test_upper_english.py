"""Check textbook coverage, old assets, and the signed 1.16 Android package."""
from pathlib import Path
import hashlib
import json
import os
import subprocess
import tempfile
import shutil
import zipfile
import sys

ROOT = Path(__file__).resolve().parents[1]
cat = json.loads((ROOT/'content/catalog.json').read_text(encoding='utf-8'))
byid = {w['id']: w for w in cat['words']}
assert len(byid) == len(cat['words']) == 20543
manifest = json.loads((ROOT/'content/audio-manifest.json').read_text(encoding='utf-8'))
with zipfile.ZipFile(ROOT/'output/Lingo-SoTuVung-1.15.0.apk') as old:
    old_audio = {i.filename: (i.CRC, i.file_size) for i in old.infolist() if i.filename.startswith('assets/www/audio/')}
    baseline = json.loads(old.read('assets/www/data.js').decode().removeprefix('const DATA = ').strip().removesuffix(';'))
    for w in baseline['words']:
        assert byid[w['id']] == w, w['id']
        if '--package-only' not in sys.argv:
            assert old.read('assets/www/audio/'+w['id']+'.mp3') == (ROOT/'www/audio'/(w['id']+'.mp3')).read_bytes()
    for l in baseline['lessons']:
        assert next(n for n in cat['lessons'] if n['id'] == l['id']) == l
for g, count in [(10,217),(11,241)]:
    words = [w for w in cat['words'] if w.get('grade') == g]
    assert len(words) == count
    units = [l for l in cat['lessons'] if l.get('grade') == g and l['kind'] == 'unit']
    assert [l['number'] for l in units] == list(range(1,11))
    for n, (start,end) in enumerate([(1,3),(4,5),(6,8),(9,10)],1):
        review = next(l for l in cat['lessons'] if l['id'] == f'en{g}-r{n}')
        assert review['words'] == [wid for l in units[start-1:end] for wid in l['words']]
    for w in words:
        assert w['meaning'] and w['pos'] and w['sourcePage'] and w['sourceFile']
        assert byid[w['id']]['id'] in next(l for l in units if l['id']==w['lesson'])['words']
        audio = (ROOT/'www/audio'/(w['id']+'.mp3')).read_bytes()
        assert len(audio)>2000 and hashlib.sha256(audio).hexdigest()==manifest[w['id']]['sha256']
with tempfile.TemporaryDirectory(prefix='lingo-upper-verify-') as folder:
    folder=Path(folder)
    shutil.copytree(ROOT/'tools/android-sdk/android-15',folder/'sdk')
    java = Path(os.environ.get('JAVA_HOME','C:/Program Files/Java/jdk-23'))/'bin/java.exe'
    certificates=[]
    for version in ['1.15.0','1.16.0']:
        apk=folder/(version+'.apk');shutil.copy(ROOT/f'output/Lingo-SoTuVung-{version}.apk',apk)
        output=subprocess.check_output([str(java),'-jar',str(folder/'sdk/lib/apksigner.jar'),'verify','--print-certs',str(apk)],encoding='utf-8')
        certificates.append(next(s for s in output.splitlines() if 'certificate SHA-256 digest:' in s))
    assert certificates[0]==certificates[1]
    output=subprocess.check_output([str(folder/'sdk/aapt2.exe'),'dump','badging',str(apk)],encoding='utf-8')
    assert "name='vn.lnb.sotuvung' versionCode='17' versionName='1.16.0'" in output
    with zipfile.ZipFile(apk) as release:
        assert release.read('assets/www/data.js')==(ROOT/'www/data.js').read_bytes()
        assert release.read('assets/www/app.compat.js')==(ROOT/'www/app.compat.js').read_bytes()
        for name, expected in old_audio.items():
            info=release.getinfo(name)
            assert (info.CRC,info.file_size)==expected,name
        for w in cat['words']:
            if '--package-only' not in sys.argv or w.get('grade') in [10,11]:
                assert release.read('assets/www/audio/'+w['id']+'.mp3')==(ROOT/'www/audio'/(w['id']+'.mp3')).read_bytes()
report=dict(result='passed',newWords=458,counts={'10':217,'11':241},newUnits=20,newReviewGroups=8,oldWordsUnchanged=20085,sameSigningCertificate=True,version='1.16.0',physicalDeviceTested=False)
(ROOT/'output/upper-english-test-report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(report)
