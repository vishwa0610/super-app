import { chromium } from 'playwright'
const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175')
await page.waitForTimeout(1200)
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}
try {
  await page.fill('input[type="tel"]', '9876543210')
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(3000)
} catch {}

const navBtns = await page.$$('.fixed.bottom-0 button')
if (navBtns[4]) { await navBtns[4].click(); await page.waitForTimeout(1200) }

await page.screenshot({ path: 'ss_profile_before.png', fullPage: true })
await browser.close()
console.log('Done')
