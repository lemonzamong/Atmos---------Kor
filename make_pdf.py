from playwright.sync_api import sync_playwright

URL = "http://localhost:8000/Atmos%20%E1%84%89%E1%85%A1%E1%84%8B%E1%85%A5%E1%86%B8%E1%84%80%E1%85%A8%E1%84%92%E1%85%AC%E1%86%A8%E1%84%89%E1%85%A5-print.html"
OUT = "atmos.pdf"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 720})

    # window.print()를 PDF 모드에선 무시하도록 (자동 인쇄 다이얼로그 방지)
    page.add_init_script("window.print = () => {};")

    page.goto(URL, wait_until="networkidle", timeout=60000)
    page.wait_for_timeout(2500)  # Babel 컴파일 + 렌더 + 폰트 안정화

    page.emulate_media(media="print")
    page.pdf(
        path=OUT,
        width="1280px",
        height="720px",
        margin={"top": "0", "bottom": "0", "left": "0", "right": "0"},
        print_background=True,
        prefer_css_page_size=True,
    )
    browser.close()

print(f"saved: {OUT}")

