import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175')
await page.waitForTimeout(1200)

// Skip splash + onboarding
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}

// Login
try {
  await page.fill('input[type="tel"]', '9876543210')
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(3000)
} catch (e) { console.log('login:', e.message) }

// Home screenshot
await page.screenshot({ path: 'ss_home_current.png', fullPage: false })
console.log('Home screenshot saved')

// Scroll down
await page.evaluate(() => window.scrollTo(0, 400))
await page.waitForTimeout(300)
await page.screenshot({ path: 'ss_home_scrolled.png', fullPage: false })
console.log('Scrolled saved')

await page.evaluate(() => window.scrollTo(0, 999))
await page.waitForTimeout(300)
await page.screenshot({ path: 'ss_home_bottom.png', fullPage: false })

await browser.close()
console.log('Done.')
