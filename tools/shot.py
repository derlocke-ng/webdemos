import sys, asyncio
from playwright.sync_api import sync_playwright
# usage: shot.py url out.png [width] [fullpage]
url, out = sys.argv[1], sys.argv[2]
w = int(sys.argv[3]) if len(sys.argv) > 3 else 1280
full = len(sys.argv) > 4 and sys.argv[4] == 'full'
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': w, 'height': 800}, reduced_motion='reduce')
    pg.goto(url); pg.wait_for_timeout(400)
    pg.screenshot(path=out, full_page=full)
    b.close()
