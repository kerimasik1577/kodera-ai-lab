"""Run on a local build with Python Playwright and Chromium. No live storage is used."""
import http.server
import json
import os
from pathlib import Path
import tempfile
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SLUGS = 'training city llm social rl brain galaxy sound diff detective fair swarm'.split()


class Server(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, *args):
        pass


def run(page, base):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('https://**/*', lambda route: route.abort())
    page.set_default_timeout(8000)
    page.goto(base)
    page.locator('.navBar').wait_for()
    page.get_by_label('Görünüm ve ses', exact=True).first.click()
    page.locator('#k6quality').select_option('flat')
    page.keyboard.press('Escape')
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    tabs = json.loads(html.split('var rf=')[1].split(',af=')[0].replace('`', '"'))
    count = 0
    for lang in ('tr', 'en'):
        if lang == 'en':
            page.locator('.languageBtn').click()
        for slug, names in zip(SLUGS, tabs, strict=True):
            for name in names:
                path = slug + ('/' + name if name else '')
                page.evaluate('s=>location.hash=s', path)
                page.locator('.kp[data-lab=' + slug + ']').wait_for(state='attached')
                page.wait_for_timeout(150)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), path
                assert not errors, errors
                count += 1
    page.evaluate("location.hash='teacher'")
    page.locator('#k6launch').click()
    page.locator('#k6create').click()
    page.locator('#k6add').click()
    page.locator('#k6test0').click()
    assert page.locator('#k6submit').is_disabled()
    groups = page.locator('.k6pilot fieldset').all()
    assert len(groups) == 5
    for group in groups:
        group.locator('input').first.check()
    page.locator('#k6submit').click()
    page.locator('#k6learn').click()
    journey = page.locator('.k6pilot .kj')
    journey.get_by_text('Hint', exact=True).click()
    journey.get_by_text('Decreases', exact=True).click()
    for _ in range(3):
        journey.locator('button.primary').click()
    journey.locator('textarea').fill('Synthetic check')
    journey.get_by_text('Only plastic cans were classified correctly.', exact=True).click()
    journey.get_by_text('Test rainy days separately.', exact=True).click()
    page.locator('#k6back').click()
    page.locator('#k6test1').click()
    for group in page.locator('.k6pilot fieldset').all():
        group.locator('input').last.check()
    page.locator('#k6submit').click()
    assert page.locator('#k6test2').is_disabled()
    page.locator('#k6back').click()
    page.locator('#k6report').click()
    with tempfile.TemporaryDirectory() as temp:
        for i in range(5):
            with page.expect_download() as download:
                page.locator('.k6report button').nth(i).click()
            dest = Path(temp) / download.value.suggested_filename
            download.value.save_as(dest)
            assert dest.stat().st_size > 15
        record = json.loads(dest.read_text(encoding='utf-8'))
        assert record['demo'] and record['people'][0]['stats']['finished']
        assert page.evaluate("!localStorage.getItem('kodera.pilot.v1.live')")
    assert not errors, errors
    print(count, 'lab views, isolated practice session and five downloads passed')


if __name__ == '__main__':
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), Server) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pl:
            browser = pl.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-webgl'])
            try:
                run(browser.new_page(viewport={'width': 390, 'height': 844}), 'http://127.0.0.1:%d/' % server.server_port)
            finally:
                browser.close()
                server.shutdown()
