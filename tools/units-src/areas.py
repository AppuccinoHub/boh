"""Updates assets/areas.js (the map of levels, units, stops and extra pages used by the Prof panel) from the live level pages,
and warns when a live student page is missing from the map. Boh. Created by Assunta Scotto, 2026. Not for redistribution.
Adds new units, uses the names and the order students see now, refreshes stop counts. Units students cannot see get "hide":1
(they stay in the unlock list, not in the Classroom list). Extra pages (songs, drills, side units) are written by hand in "extras".
Needs a local test server for the repo. Usage, from the repo root, after every new unit, song or drill:
  python3 -I tools/units-src/areas.py [port]            update the map, then check
  python3 -I tools/units-src/areas.py [port] --check    check only, change nothing (exit code 1 = something is missing)"""
import glob, json, os, shutil, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, 'assets', 'areas.js')
CHECK = '--check' in sys.argv
PORT = next((a for a in sys.argv[1:] if a.isdigit()), '8810')
# Live pages that are left out of the Classroom list on purpose, with the reason.
SKIP = {
    'italiano1': 'level home', 'italiano2': 'level home', 'italiano3': 'level home', 'italiano4': 'level home', 'ap': 'level home',
    'teacher': 'teacher only', 'teacher/testboh': 'teacher only', 'prof': 'teacher only', 'drills/check': 'teacher only', 'kit': 'teacher only',
    'audiotest': 'test page', 'reading-test': 'test page', 'preview': 'test page', 'passport-demo': 'test page', 'restore-bc': 'repair page',
    'scrivi': 'opens from inside a unit', 'italiano3/imperfetto': 'forwards to the unit L\'imperfetto',
    'in-classe': 'waiting for Assunta\'s yes', 'interrogazioni': 'waiting for Assunta\'s yes', 'aiutami': 'waiting for Assunta\'s yes',
    'aiutami3': 'waiting for Assunta\'s yes', 'aiutami4': 'waiting for Assunta\'s yes'}
SKIP_UNDER = ('italiano3/intervista/',)   # inside pages of a project that is already listed
src = open(P, encoding='utf-8').read()
head, body = src.split('window.BohAreas = ', 1)
data = json.loads(body.strip().rstrip(';'))
warn = []
with sync_playwright() as p:
    exe = next((e for e in ('/opt/pw-browsers/chromium', shutil.which('google-chrome') or '', shutil.which('chromium') or '') if e and os.path.exists(e)), None)
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
    for L in data['levels']:
        pg = b.new_page()
        pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        pg.add_init_script("localStorage.setItem('boh_profile_v1',JSON.stringify({bohBase:'m',bohName:'Gia'}))")
        pg.goto('http://127.0.0.1:' + PORT + '/' + L['id'] + '/', wait_until='load'); pg.wait_for_timeout(1500)
        live = pg.evaluate("""BT_UNIT_ORDER.map(function(k){var u=BT_UNITS[k];return {id:k,tab:u.tab,stops:(typeof BT_LESSONS!=='undefined'&&BT_LESSONS[k])?BT_LESSONS[k].stops.length:0,
          hide:(window.BT_UNIT_HIDDEN||[]).indexOf(k)!==-1?1:0,
          modes:(u.order||[]).filter(function(m){return m!=='prova'&&m!=='mistakes'&&u.MODES[m]}).map(function(m){return {k:m,label:u.MODES[m].label}})}})""")
        have = {u['id']: u for u in L['units']}
        out = []
        for u in live:
            if not u['hide']: del u['hide']
            old = have.pop(u['id'], None)
            if old is None: warn.append('unit not in the list: ' + L['id'] + ' · ' + u['tab'])
            elif (old['tab'], old['stops'], old.get('hide')) != (u['tab'], u['stops'], u.get('hide')): warn.append('unit changed: ' + L['id'] + ' · ' + old['tab'] + ' > ' + u['tab'])
            if old is not None: u = dict(old, tab=u['tab'], stops=u['stops'], **({'hide': 1} if u.get('hide') else {}))
            out.append(u)
        for u in have.values(): warn.append('in the list but not in the game: ' + L['id'] + ' · ' + u['tab']); out.append(u)
        L['units'] = out
        pg.close()
    b.close()
if not CHECK:
    open(P, 'w', encoding='utf-8').write(head + 'window.BohAreas = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    for w in warn: print('updated ·', w)
    warn = []
listed = {x['path'].strip('/') for L in data['levels'] for x in L.get('extras', [])}
pages = {os.path.relpath(os.path.dirname(f), ROOT).replace(os.sep, '/') for f in glob.glob(os.path.join(ROOT, '**', 'index.html'), recursive=True)} - {'.'}
pages = {f for f in pages if not f.startswith(('handoff', '.', 'tools'))}
for f in sorted(pages - listed - set(SKIP)):
    if not f.startswith(SKIP_UNDER): warn.append('page not in the list: /' + f + '/  (add it to "extras" in assets/areas.js, or to SKIP here with the reason)')
for f in sorted(listed - pages): warn.append('listed but there is no such page: /' + f + '/')
for w in warn: print('WARNING ·', w)
print('Teacher page list: ' + ('%d to fix' % len(warn) if warn else 'OK, nothing missing') + '. %d units, %d extra pages.' % (sum(len(L['units']) for L in data['levels']), len(listed)))
sys.exit(1 if warn else 0)
