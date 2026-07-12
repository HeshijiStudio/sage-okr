"""Quick smoke test for SageOKR using Playwright."""
import sys
from playwright.sync_api import sync_playwright

URL = "http://localhost:5174/"

errors = []
console_msgs = []


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        page.on("console", lambda msg: console_msgs.append(f"[{msg.type}] {msg.text}"))
        page.on("pageerror", lambda exc: errors.append(f"PAGE ERROR: {exc}"))

        # 1. Home
        print("== Loading home ==")
        page.goto(URL, wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(1500)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/01-home-empty.png", full_page=False)
        print(f"  Title: {page.title()}")

        # 2. Add a new OKR via the floating + button
        print("== Creating OKR ==")
        plus_btn = page.locator('button[aria-label="新建 OKR"]')
        if plus_btn.count() > 0:
            plus_btn.first.click()
            page.wait_for_timeout(800)
            # Use placeholders that match the actual form
            page.fill('input[placeholder*="例如"]', "数学月考冲刺 90+")
            page.fill('textarea', "下次月考数学冲上 90 分，掌握压轴题套路")
            page.wait_for_timeout(200)
            # 第一条 KR 已经有默认值，直接填标题
            kr_title = page.locator('input[placeholder="KR 描述"]')
            if kr_title.count() > 0:
                kr_title.first.fill("完成 30 道压轴题")
            page.wait_for_timeout(200)
            page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/02-form.png")
            # 提交
            page.click('button:has-text("创建")')
            page.wait_for_timeout(1000)
            page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/03-home-with-okr.png")
        else:
            print("  ERROR: + button not found")

        # 3. Navigate to agile board
        print("== Board view ==")
        page.goto(URL + "#/board", wait_until="networkidle")
        page.wait_for_timeout(1000)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/04-board.png")

        # 4. Stats
        print("== Stats view ==")
        page.goto(URL + "#/stats", wait_until="networkidle")
        page.wait_for_timeout(1000)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/05-stats.png")

        # 5. Settings
        print("== Settings view ==")
        page.goto(URL + "#/settings", wait_until="networkidle")
        page.wait_for_timeout(800)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/06-settings.png")

        # 6. Docs
        print("== Docs view ==")
        page.goto(URL + "#/docs", wait_until="networkidle")
        page.wait_for_timeout(1500)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/07-docs.png")

        # 7. Command palette
        print("== Command palette ==")
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(500)
        page.keyboard.press("Control+k")
        page.wait_for_timeout(500)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/08-cmdk.png")
        page.keyboard.press("Escape")

        # 8. Dark mode
        print("== Dark mode ==")
        page.click('button[aria-label*="暗色"]')
        page.wait_for_timeout(500)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/09-dark.png")

        # 9. Sidebar collapse
        print("== Sidebar collapse ==")
        page.click('button[aria-label*="折叠"]')
        page.wait_for_timeout(500)
        page.screenshot(path="c:/Users/user/Desktop/OKR/screenshots/10-collapsed.png")

        browser.close()

    print()
    print("== Console messages ==")
    for m in console_msgs[-30:]:
        print(" ", m)
    print()
    print("== Page errors ==")
    for e in errors:
        print(" ", e)
    if errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
