import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 }) // iPhone 14 Pro

// Login
await page.goto('http://localhost:5175')
await page.waitForTimeout(1500)
await page.screenshot({ path: 'ss_splash.png', fullPage: false })

// Skip splash/onboarding
try { await page.click('button', { timeout: 2000 }) } catch {}
await page.waitForTimeout(500)
try { await page.click('button', { timeout: 2000 }) } catch {}
await page.waitForTimeout(500)
await page.screenshot({ path: 'ss_login.png', fullPage: false })

// Fill login form
try {
  await page.fill('input[type="tel"], input[placeholder*="phone"], input[placeholder*="Phone"], input[placeholder*="mobile"], input[placeholder*="Mobile"]', '9876543210', { timeout: 3000 })
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.click('button[type="submit"], button:has-text("Login"), button:has-text("Sign in"), button:has-text("Continue")')
  await page.waitForTimeout(2000)
} catch (e) { console.log('login form:', e.message) }

await page.screenshot({ path: 'ss_home.png', fullPage: true })

// Wallet tab
try {
  await page.click('button:has-text("Wallet"), [data-tab="wallet"]', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss_wallet.png', fullPage: true })
} catch {}

// History tab
try {
  await page.click('button:has-text("History"), [data-tab="history"]', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss_history.png', fullPage: true })
} catch {}

// Pay tab
try {
  await page.click('button:has-text("Pay"), [data-tab="pay"]', { timeout: 2000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'ss_pay.png', fullPage: true })
} catch {}

await browser.close()
console.log('Screenshots saved.')
