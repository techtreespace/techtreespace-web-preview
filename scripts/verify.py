"""정적 export 결과물을 로컬에서 띄워 데스크톱/모바일 캡처 + 기본 검증."""
import subprocess, sys, time, os, json, socket
from playwright.sync_api import sync_playwright

ROOT = "/workspace/work/techtreespace_next/out"
BASE = os.environ.get("BASE_URL")
UB = BASE or "http://127.0.0.1:8099"
OUT = "/workspace/work/techtreespace_next/screenshots"
os.makedirs(OUT, exist_ok=True)

PORT = 8099
srv = None if BASE else subprocess.Popen(
    [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", ROOT],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)

def wait_port(p, timeout=10):
    t0 = time.time()
    while time.time() - t0 < timeout:
        with socket.socket() as s:
            if s.connect_ex(("127.0.0.1", p)) == 0:
                return True
        time.sleep(0.2)
    return False

wait_port(PORT) if srv else None

pages = [
    ("home", "/"),
    ("programs", "/programs/"),
    ("brands", "/brands/"),
    ("labs", "/labs/"),
    ("cases", "/cases/"),
    ("contact", "/contact/?purpose=school"),
    ("admin", "/admin/"),
]

report = {"desktop": [], "mobile": [], "console_errors": [], "issues": []}

try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        # ---------- 데스크톱 1440 ----------
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and report["console_errors"].append(m.text))
        for name, path in pages:
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/{'live_' if BASE else ''}desktop_{name}_1440.png", full_page=True)
            metrics = page.evaluate(
                """() => ({
                    scrollW: document.documentElement.scrollWidth,
                    innerW: window.innerWidth,
                    h: document.documentElement.scrollHeight,
                    links: Array.from(document.querySelectorAll('a[href]')).length,
                    broken: Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0).length,
                })"""
            )
            report["desktop"].append({"page": name, **metrics})
            if metrics["scrollW"] > metrics["innerW"] + 1:
                report["issues"].append(f"{name} desktop horizontal scroll {metrics['scrollW']}>{metrics['innerW']}")
        ctx.close()

        # ---------- 모바일 390 ----------
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and report["console_errors"].append(m.text))
        for name, path in pages:
            page.goto(f"{UB}{path}", wait_until="networkidle")
            page.screenshot(path=f"{OUT}/{'live_' if BASE else ''}mobile_{name}_390.png", full_page=True)
            metrics = page.evaluate(
                """() => ({
                    scrollW: document.documentElement.scrollWidth,
                    innerW: window.innerWidth,
                    h: document.documentElement.scrollHeight,
                })"""
            )
            report["mobile"].append({"page": name, **metrics})
            if metrics["scrollW"] > metrics["innerW"] + 1:
                report["issues"].append(f"{name} mobile horizontal scroll {metrics['scrollW']}>{metrics['innerW']}")

        # 모바일 메뉴 동작
        page.goto(f"{UB}/", wait_until="networkidle")
        page.get_by_role("button", name="MENU").click()
        page.wait_for_timeout(300)
        page.screenshot(path=f"{OUT}/{'live_' if BASE else ''}mobile_menu_open_390.png", full_page=False)
        report["mobile_menu"] = page.locator("#mobile-nav").is_visible()

        # 브랜드 → 프로그램 이동, 실적 필터, 문의 폼
        page.goto(f"{UB}/cases/", wait_until="networkidle")
        before = page.locator(".case-row").count()
        page.get_by_role("tab", name="학교").click()
        page.wait_for_timeout(250)
        after = page.locator(".case-row").count()
        page.screenshot(path=f"{OUT}/{'live_' if BASE else ''}mobile_cases_filter_school_390.png", full_page=False)
        report["filter"] = {"before": before, "after_school": after}

        page.goto(f"{UB}/contact/?purpose=kit", wait_until="networkidle")
        page.fill("#org", "테스트중학교")
        page.fill("#people", "24")
        page.get_by_role("button", name="문의 내용 정리").click()
        page.wait_for_timeout(300)
        mailto = page.locator("a[href^='mailto:']").first.get_attribute("href")
        report["mailto"] = (mailto or "")[:160]
        page.screenshot(path=f"{OUT}/{'live_' if BASE else ''}mobile_contact_filled_390.png", full_page=False)
        ctx.close()

        # 데스크톱 실적 필터 + 내부 링크 전수 확인
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        page.goto(f"{UB}/", wait_until="networkidle")
        hrefs = page.eval_on_selector_all("a[href^='/']", "els => [...new Set(els.map(e => e.getAttribute('href')))]")
        status = {}
        for h in hrefs:
            origin = "https://techtreespace.github.io" if BASE else UB
            r = page.request.get(f"{origin}{h}")
            status[h] = r.status
        report["internal_links"] = status
        ctx.close()
        browser.close()
finally:
    srv and srv.terminate()

print(json.dumps(report, ensure_ascii=False, indent=1))
