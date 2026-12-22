"""라이브 문의 폼 실제 제출 1건 — Web3Forms 응답과 화면 상태를 기록한다."""
import json
import os
from playwright.sync_api import sync_playwright

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "screenshots")
URL = "https://techtreespace.github.io/techtreespace-web-preview/contact/?purpose=workshop"
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, user_agent=UA)
    page = ctx.new_page()
    console = []
    page.on("console", lambda m: m.type == "error" and console.append(m.text))
    page.on("pageerror", lambda e: console.append(str(e)))

    page.goto(URL, wait_until="networkidle")
    page.fill("#org", "테스트 제출 (홈페이지 문의 폼 확인)")
    page.fill("#name", "뿅 자동 확인")
    page.fill("#phone", "010-0000-0000")
    page.fill("#email", "fairway911@techtreespace.com")
    page.select_option("#audience", "성인·교사")
    page.fill("#people", "1")
    page.fill("#date", "2027-01-01")
    page.fill(
        "#message",
        "문의 폼 직수신 자동 테스트입니다. 이 메일이 fairway911@techtreespace.com 받은편지함에 도착하면 정상입니다.",
    )

    captured = {}
    try:
        with page.expect_response(lambda r: "api.web3forms.com/submit" in r.url, timeout=30000) as info:
            page.get_by_role("button", name="문의 보내기").click()
        resp = info.value
        captured = {
            "status": resp.status,
            "url": resp.url,
            "body": resp.text()[:2000],
            "request_post": (resp.request.post_data or "")[:1200],
        }
    except Exception as exc:  # noqa: BLE001
        captured["error"] = str(exc)

    try:
        page.wait_for_selector(
            ".form-status[data-state='success'], .form-status[data-state='error']", timeout=15000
        )
    except Exception as exc:  # noqa: BLE001
        captured["wait_error"] = str(exc)
    page.wait_for_timeout(800)

    status_el = page.locator(".form-status")
    result = {
        "url": URL,
        "form_state": status_el.get_attribute("data-state"),
        "form_message": status_el.inner_text(),
        "response": captured,
        "console_errors": console,
        "mailto_fallback": page.locator("a[href^='mailto:']").count(),
    }
    page.screenshot(path=os.path.join(OUT, "live_1222_contact_form_submitted_1440.png"), full_page=True)
    print(json.dumps(result, ensure_ascii=False, indent=1))
    browser.close()
