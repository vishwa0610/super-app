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

// Switch to light mode (click sun/moon toggle)
try {
  const toggle = await page.$('[aria-label="Toggle dark mode"], button:has(.lucide-moon), button:has(.lucide-sun)')
  if (toggle) { await toggle.click(); await page.waitForTimeout(400) }
} catch {}
// Or just click the first icon button in the header area
try { await page.click('button:nth-of-type(1)', { timeout: 1000 }) } catch {}
await page.waitForTimeout(400)

await page.screenshot({ path: 'ss_home_light.png', fullPage: false })
console.log('Light mode screenshot saved')

await page.evaluate(() => window.scrollTo(0, 400))
await page.waitForTimeout(200)
await page.screenshot({ path: 'ss_home_light_scroll.png', fullPage: false })
console.log('Light scrolled saved')

await browser.close()
console.log('Done.')
