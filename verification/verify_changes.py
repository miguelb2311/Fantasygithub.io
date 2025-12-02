from playwright.sync_api import sync_playwright

def verify_changes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Go to local server
        page.goto("http://localhost:8000/index.html")
        
        # Wait for calendar to render
        page.wait_for_selector(".day-item.active")
        
        # Verify Background Image
        # We can check computed style or just rely on screenshot.
        # Let's take a screenshot of the whole page first
        page.screenshot(path="verification/screenshot_full.png", full_page=True)
        
        # Verify Calendar has correct matches
        # The script sets current date to Nov 22, 2025.
        # Match on Nov 22: AERA 51 vs AEGIS
        # Check if match row exists
        # We might need to click on Nov 22 if it's not active, but it should be close.
        # Actually, let's just click the "Future" button (TBD) to see the new TBD matches.
        
        tbd_btn = page.locator(".day-item:has-text('FUTURO')")
        if tbd_btn.count() > 0:
            tbd_btn.click()
            page.wait_for_timeout(500) # Wait for render
            page.screenshot(path="verification/screenshot_tbd.png")
            print("Clicked TBD button and took screenshot.")
        else:
            print("TBD button not found.")
            
        # Verify Aegis Logo Placeholder
        # Look for the shield emoji or the specific style
        aegis_logo = page.locator(".team-logo-mini:has-text('🛡️')")
        if aegis_logo.count() > 0:
            print("Aegis placeholder logo found.")
        else:
            print("Aegis placeholder logo NOT found.")

        browser.close()

if __name__ == "__main__":
    verify_changes()
