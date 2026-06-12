import { chromium } from 'playwright'
const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175', { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}
try {
  await page.fill('input[type="tel"]', '9876543210')
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(4000)
} catch {}

const navBtns = await page.$$('.fixed.bottom-0 button')
console.log('nav buttons:', navBtns.length)
if (navBtns[2]) { await navBtns[2].click(); await page.waitForTimeout(2000) }

// Check what text is visible
const h1 = await page.$eval('h1', el => el.textContent).catch(() => 'none')
console.log('h1:', h1)

await page.screenshot({ path: 'ss_pay_after.png', fullPage: true })
await browser.close()
console.log('Done')
