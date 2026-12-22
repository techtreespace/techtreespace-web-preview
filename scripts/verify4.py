"""3차 시안 검증 — 로컬 out/ 또는 라이브 URL을 열어 캡처와 기본 점검.

사용:
  LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/verify.py
  BASE_URL=https://techtreespace.github.io/techtreespace-web-preview python3 scripts/verify.py
"""
import os
import subprocess
import sys
import json
import socket
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "screenshots")
os.makedirs(OUT, exist_ok=True)

BASE = os.environ.get("BASE_URL")
PREFIX = "live_v4_" if BASE else "local_v4_"
PORT = 8099
SERVE_ROOT = "/workspace/tmp/tts3/serve-verify"

srv = None
if BASE:
    UB = BASE.rstrip("/")
else:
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

pages = [
    ("home", "/"),
    ("course", "/course/"),
    ("programs", "/programs/"),
    ("schedule", "/schedule/"),
    ("about", "/about/"),
    ("contact", "/contact/?purpose=school"),
    ("admin", "/admin/"),
]

report = {
    "base": UB,
    "desktop": [],
    "mobile": [],
    "console_errors": [],
    "issues": [],
}

suppress_console = [False]


def on_console(m):
    # 가짜 500 응답을 돌려주는 오류 UI 테스트에서 나는 콘솔 에러는 제외한다.
    if m.type == "error" and not suppress_console[0]:
        report["console_errors"].append(m.text)


def on_pageerror(e):
    if not suppress_console[0]:
        report["console_errors"].append(str(e))


def metrics(page):
    return page.evaluate(
        """() => ({
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            h: document.documentElement.scrollHeight,
            brokenImages: Array.from(document.querySelectorAll('img'))
                .filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src),
            h1: (document.querySelector('h1') || {}).innerText || '',
            navItems: Array.from(document.querySelectorAll('.nav a')).map(a => a.textContent.trim()),
            cta: (document.querySelector('.header__cta') || {}).textContent || '',
        })"""
    )


try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        # ---------- 데스크톱 1440 ----------
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("console", on_console)
        page.on("pageerror", on_pageerror)
        for name, path in pages:
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/{PREFIX}desktop_{name}_1440.png", full_page=True)
            m = metrics(page)
            report["desktop"].append({"page": name, **m})
            if m["scrollW"] > m["innerW"] + 1:
                report["issues"].append(f"{name} desktop horizontal scroll {m['scrollW']}>{m['innerW']}")
            if m["brokenImages"]:
                report["issues"].append(f"{name} broken images {m['brokenImages']}")
        page.goto(f"{UB}/", wait_until="networkidle")
        page.screenshot(path=f"{OUT}/{PREFIX}desktop_home_fold_1440.png", full_page=False)

        # 내부 링크 전수 확인
        hrefs = page.eval_on_selector_all("a[href^='/']", "els => [...new Set(els.map(e => e.getAttribute('href')))]")
        from urllib.parse import urlparse

        parsed = urlparse(UB)
        origin = f"{parsed.scheme}://{parsed.netloc}"
        status = {}
        for h in hrefs:
            status[h] = page.request.get(f"{origin}{h}").status
            if status[h] >= 400:
                report["issues"].append(f"internal link {h} -> {status[h]}")
        report["internal_links"] = status

        # 옛 경로 리다이렉트
        for old, expect in (("/brands/", "/course/"), ("/labs/", "/course/"), ("/cases/", "/schedule/")):
            page.goto(f"{UB}{old}", wait_until="networkidle")
            page.wait_for_timeout(900)
            report.setdefault("redirects", {})[old] = page.url.endswith(expect)
        ctx.close()

        # ---------- 모바일 390 ----------
        ctx = browser.new_context(
            viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True
        )
        page = ctx.new_page()
        page.on("console", on_console)
        page.on("pageerror", on_pageerror)
        for name, path in pages:
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/{PREFIX}mobile_{name}_390.png", full_page=True)
            m = metrics(page)
            report["mobile"].append({"page": name, **m})
            if m["scrollW"] > m["innerW"] + 1:
                report["issues"].append(f"{name} mobile horizontal scroll {m['scrollW']}>{m['innerW']}")
        page.goto(f"{UB}/", wait_until="networkidle")
        page.screenshot(path=f"{OUT}/{PREFIX}mobile_home_fold_390.png", full_page=False)

        # 모바일 메뉴
        page.get_by_role("button", name="메뉴").click()
        page.wait_for_timeout(350)
        page.screenshot(path=f"{OUT}/{PREFIX}mobile_menu_open_390.png", full_page=False)
        report["mobile_menu_visible"] = page.locator("#mobile-menu").is_visible()
        page.get_by_role("link", name="Programs").first.click()
        page.wait_for_timeout(700)
        report["mobile_menu_nav"] = page.url

        # 실적 필터
        page.goto(f"{UB}/schedule/", wait_until="networkidle")
        before = page.locator(".case-row").count()
        page.get_by_role("tab", name="학교", exact=True).click()
        page.wait_for_timeout(250)
        after = page.locator(".case-row").count()
        report["filter"] = {"before": before, "after_school": after}
        page.screenshot(path=f"{OUT}/{PREFIX}mobile_schedule_filter_390.png", full_page=False)

        # 문의 폼 → FormSubmit AJAX (검증 중 실발송을 막기 위해 응답을 가로챈다)
        page.goto(f"{UB}/contact/?purpose=kit", wait_until="networkidle")
        page.route(
            "https://api.web3forms.com/**",
            lambda route: route.fulfill(
                status=200,
                content_type="application/json",
                body='{"success":"true","message":"mocked"}',
            ),
        )
        page.fill("#org", "테스트중학교")
        page.fill("#people", "24")
        page.get_by_role("button", name="문의 보내기").click()
        page.wait_for_selector(".form-status[data-state='success']", timeout=5000)
        report["form_success_ui"] = page.locator(".form-status").inner_text()
        page.unroute("https://api.web3forms.com/**")
        page.route(
            "https://api.web3forms.com/**",
            lambda route: route.fulfill(status=500, content_type="application/json", body='{"success":"false"}'),
        )
        suppress_console[0] = True
        page.get_by_role("button", name="문의 보내기").click()
        page.wait_for_selector(".form-status[data-state='error']", timeout=5000)
        report["form_error_ui"] = page.locator(".form-status").inner_text()
        report["form_mailto_fallback"] = page.locator("a[href^='mailto:']").count() > 0
        suppress_console[0] = False
        page.unroute("https://api.web3forms.com/**")

        # 작은 화면(320) 가로 스크롤
        ctx3 = browser.new_context(viewport={"width": 320, "height": 700}, is_mobile=True, has_touch=True)
        p3 = ctx3.new_page()
        for name, path in pages[:5]:
            p3.goto(f"{UB}{path}", wait_until="networkidle")
            m = metrics(p3)
            if m["scrollW"] > m["innerW"] + 1:
                report["issues"].append(f"{name} 320px horizontal scroll {m['scrollW']}>{m['innerW']}")
        report["w320_checked"] = [n for n, _ in pages[:5]]

        ctx.close()
        ctx3.close()
        browser.close()
finally:
    if srv:
        srv.terminate()

print(json.dumps(report, ensure_ascii=False, indent=1))
