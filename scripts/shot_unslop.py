"""unslop 전/후 비교 캡처.

사용:
  BASE_URL=https://techtreespace.github.io/techtreespace-web-preview \
  OUTDIR=/workspace/browser/unslop-before \
  LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/shot_unslop.py

BASE_URL 을 주지 않으면 로컬 out/ 을 하위 경로로 서빙해서 찍는다.
"""
import os
import subprocess
import sys
import socket
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get("OUTDIR", os.path.join(HERE, "screenshots", "unslop"))
os.makedirs(OUT, exist_ok=True)

BASE = os.environ.get("BASE_URL")
PREFIX = os.environ.get("PREFIX", "before_")
PORT = int(os.environ.get("PORT", "8131"))
SERVE_ROOT = "/workspace/tmp/tts3/serve-unslop"

srv = None
if BASE:
    UB = BASE.rstrip("/")
else:
    os.makedirs(SERVE_ROOT, exist_ok=True)
    link = os.path.join(SERVE_ROOT, "techtreespace-web-preview")
    if os.path.islink(link) or os.path.exists(link):
        if os.path.islink(link):
            os.remove(link)
    if not os.path.exists(link):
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


def shoot(page, name, selector=None, full=False):
    path = os.path.join(OUT, f"{PREFIX}{name}.png")
    if selector:
        el = page.locator(selector).first
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        el.screenshot(path=path)
    else:
        page.screenshot(path=path, full_page=full)
    print("saved", path)


try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(f"{UB}/", wait_until="networkidle")
        page.wait_for_timeout(600)
        shoot(page, "desktop_home_fold_1440")
        shoot(page, "desktop_home_courses_1440", ".course-flush")
        shoot(page, "desktop_home_schedule_1440", ".sched-list")
        shoot(page, "desktop_footer_1440", "footer.footer")
        for name, path in (
            ("course", "/course/"),
            ("programs", "/programs/"),
            ("schedule", "/schedule/"),
            ("about", "/about/"),
            ("contact", "/contact/?purpose=school"),
        ):
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.wait_for_timeout(400)
            shoot(page, f"desktop_{name}_fold_1440")
        ctx.close()

        ctx = browser.new_context(
            viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True
        )
        page = ctx.new_page()
        page.goto(f"{UB}/", wait_until="networkidle")
        page.wait_for_timeout(600)
        shoot(page, "mobile_home_fold_390")
        shoot(page, "mobile_home_courses_390", ".course-flush")
        shoot(page, "mobile_footer_390", "footer.footer")
        page.goto(f"{UB}/schedule/", wait_until="networkidle")
        page.wait_for_timeout(400)
        shoot(page, "mobile_schedule_fold_390")
        ctx.close()

        browser.close()
finally:
    if srv:
        srv.terminate()
