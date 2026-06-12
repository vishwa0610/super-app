import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })

// Login
await page.goto('http://localhost:5175')
await page.waitForTimeout(1000)

// Skip splash → onboarding → login
for (let i = 0; i < 5; i++) {
  try { await page.click('button', { timeout: 800 }) } catch {}
  await page.waitForTimeout(400)
}

// Fill login
try {
  await page.fill('input[type="tel"], input[type="text"]', '9876543210')
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.screenshot({ path: 'ss_login_filled.png' })
  await page.click('button[type="submit"], button:has-text("Login"), button:has-text("Sign"), button:has-text("Continue")')
  await page.waitForTimeout(2500)
} catch (e) { console.log('login:', e.message) }

// Home
await page.screenshot({ path: 'ss2_home.png' })

// Scroll home to see full content
await page.evaluate(() => window.scrollTo(0, 500))
await page.waitForTimeout(300)
await page.screenshot({ path: 'ss2_home_scrolled.png' })
await page.evaluate(() => window.scrollTo(0, 0))

// Pay tab
const navBtns = await page.$$('nav button, [role="navigation"] button')
console.log('Nav buttons:', navBtns.length)
for (const btn of navBtns) {
  const txt = await btn.textContent()
  console.log(' -', txt?.trim())
}
try {
  await page.click('text=Pay', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss2_pay.png', fullPage: true })
} catch (e) { console.log('pay tab:', e.message) }

// Profile tab
try {
  await page.click('text=Profile', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss2_profile.png', fullPage: true })
} catch (e) { console.log('profile tab:', e.message) }

// Notifications (bell icon)
try {
  await page.click('text=Home', { timeout: 2000 })
  await page.waitForTimeout(500)
  await page.click('[aria-label="notifications"], button svg[data-lucide="bell"]', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss2_notifications.png', fullPage: true })
} catch (e) { console.log('notifications:', e.message) }

await browser.close()
console.log('Done.')
