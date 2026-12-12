"""3차 시안 로컬 프리뷰 — out/ 을 하위 경로로 서빙하고 캡처만 한다.

사용:
  LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/shot.py [page...]
"""
import os
import subprocess
import sys
import socket
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "screenshots")
os.makedirs(OUT, exist_ok=True)

PORT = 8123
SERVE_ROOT = "/workspace/tmp/tts3/serve"
os.makedirs(SERVE_ROOT, exist_ok=True)
link = os.path.join(SERVE_ROOT, "techtreespace-web-preview")
if os.path.islink(link) or os.path.exists(link):
    os.remove(link)
os.symlink(os.path.join(HERE, "out"), link)

srv = subprocess.Popen(
    [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", SERVE_ROOT],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
t0 = time.time()
while time.time() - t0 < 10:
    with socket.socket() as s:
        if s.connect_ex(("127.0.0.1", PORT)) == 0:
            break
    time.sleep(0.2)

UB = f"http://127.0.0.1:{PORT}/techtreespace-web-preview"

want = sys.argv[1:] or ["home", "course", "programs", "schedule", "about"]
pages = {
    "home": "/",
    "course": "/course/",
    "programs": "/programs/",
    "schedule": "/schedule/",
    "about": "/about/",
    "contact": "/contact/?purpose=school",
    "admin": "/admin/",
}

try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        errs = []
        page.on("console", lambda m: m.type == "error" and errs.append(m.text))
        page.on("pageerror", lambda e: errs.append(str(e)))
        for name in want:
            page.goto(f"{UB}{pages[name]}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/v4_desktop_{name}_1440.png", full_page=True)
            sw = page.evaluate("() => [document.documentElement.scrollWidth, window.innerWidth]")
            print(name, "scrollW/innerW", sw)
        page.goto(f"{UB}/", wait_until="networkidle")
        page.screenshot(path=f"{OUT}/v4_desktop_home_fold_1440.png", full_page=False)

        ctx2 = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        mp = ctx2.new_page()
        mp.on("console", lambda m: m.type == "error" and errs.append(m.text))
        for name in want:
            mp.goto(f"{UB}{pages[name]}", wait_until="networkidle")
            mp.screenshot(path=f"{OUT}/v4_mobile_{name}_390.png", full_page=True)
            sw = mp.evaluate("() => [document.documentElement.scrollWidth, window.innerWidth]")
            print("mobile", name, sw)
        mp.goto(f"{UB}/", wait_until="networkidle")
        mp.screenshot(path=f"{OUT}/v4_mobile_home_fold_390.png", full_page=False)
        print("console errors:", errs)
        browser.close()
finally:
    srv.terminate()
