"""2차 시안 검증 — 로컬 out/ 또는 라이브 URL을 열어 데스크톱·모바일 캡처와 기본 점검.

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
PREFIX = "live_v2_" if BASE else "local_v2_"
PORT = 8099
SERVE_ROOT = "/workspace/tmp/tts2/serve"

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
    ("programs", "/programs/"),
    ("brands", "/brands/"),
    ("labs", "/labs/"),
    ("cases", "/cases/"),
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


def metrics(page):
    return page.evaluate(
        """() => ({
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            h: document.documentElement.scrollHeight,
            brokenImages: Array.from(document.querySelectorAll('img'))
                .filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src),
            h1: (document.querySelector('h1') || {}).innerText || '',
        })"""
    )


try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        # ---------- 데스크톱 1440 ----------
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and report["console_errors"].append(m.text))
        page.on("pageerror", lambda e: report["console_errors"].append(str(e)))
        for name, path in pages:
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/{PREFIX}desktop_{name}_1440.png", full_page=True)
            m = metrics(page)
            report["desktop"].append({"page": name, **m})
            if m["scrollW"] > m["innerW"] + 1:
                report["issues"].append(f"{name} desktop horizontal scroll {m['scrollW']}>{m['innerW']}")
        page.goto(f"{UB}/", wait_until="networkidle")
        page.screenshot(path=f"{OUT}/{PREFIX}desktop_home_fold_1440.png", full_page=False)

        # 내부 링크 전수 확인
        hrefs = page.eval_on_selector_all("a[href^='/']", "els => [...new Set(els.map(e => e.getAttribute('href')))]")
        base_prefix = UB[len("http://127.0.0.1:8099"):] if not BASE else ""
        origin = UB[: -len(base_prefix)] if base_prefix else UB
        status = {}
        for h in hrefs:
            url = h if h.startswith(base_prefix or "/techtreespace-web-preview") else f"{UB}{h}"
            r = page.request.get(f"{origin}{url}" if url.startswith("/") else url)
            status[h] = r.status
            if r.status >= 400:
                report["issues"].append(f"internal link {h} -> {r.status}")
        report["internal_links"] = status
        ctx.close()

        # ---------- 모바일 390 ----------
        ctx = browser.new_context(
            viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True
        )
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and report["console_errors"].append(m.text))
        page.on("pageerror", lambda e: report["console_errors"].append(str(e)))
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
        page.wait_for_timeout(600)
        report["mobile_menu_nav"] = page.url

        # 실적 필터
        page.goto(f"{UB}/cases/", wait_until="networkidle")
        before = page.locator(".case-row").count()
        page.get_by_role("tab", name="학교", exact=True).click()
        page.wait_for_timeout(250)
        after = page.locator(".case-row").count()
        report["filter"] = {"before": before, "after_school": after}
        page.screenshot(path=f"{OUT}/{PREFIX}mobile_cases_filter_390.png", full_page=False)

        # 문의 폼 → mailto
        page.goto(f"{UB}/contact/?purpose=kit", wait_until="networkidle")
        page.fill("#org", "테스트중학교")
        page.fill("#people", "24")
        page.get_by_role("button", name="문의 내용 정리").click()
        page.wait_for_timeout(300)
        mailto = page.locator("a[href^='mailto:']").first.get_attribute("href")
        report["mailto_ok"] = bool(mailto) and "purpose" not in (mailto or "")
        report["mailto_head"] = (mailto or "")[:120]
        ctx.close()

        browser.close()
finally:
    if srv:
        srv.terminate()

print(json.dumps(report, ensure_ascii=False, indent=1))
