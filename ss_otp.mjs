import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175')
await page.waitForTimeout(1200)

// Skip splash → onboarding (click through slides)
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}

// Should be at login — click "Create Account"
try {
  await page.click('text=Create Account', { timeout: 2000 })
  await page.waitForTimeout(600)
} catch (e) { console.log('create account:', e.message) }

await page.screenshot({ path: 'ss_register_new.png' })
console.log('Register screenshot saved')

// Fill register form
try {
  const inputs = await page.$$('input')
  console.log('Inputs found:', inputs.length)
  for (const inp of inputs) {
    const ph = await inp.getAttribute('placeholder')
    console.log(' -', ph)
  }
  await page.fill('input[placeholder*="name"], input[placeholder*="Name"]', 'Demo User')
  await page.fill('input[type="tel"], input[placeholder*="mobile"], input[placeholder*="Mobile"], input[placeholder*="phone"]', '9999999999')
  await page.fill('input[type="email"], input[placeholder*="email"], input[placeholder*="Email"]', 'demo@test.com')
  await page.fill('input[type="password"]', 'Demo@1234')
  await page.screenshot({ path: 'ss_register_filled.png' })
  await page.click('input[type="checkbox"]', { timeout: 1000 })
  await page.waitForTimeout(300)
  await page.click('button[type="submit"], button:has-text("Create"), button:has-text("Register"), button:has-text("Next")')
  await page.waitForTimeout(2500)
} catch (e) { console.log('register:', e.message) }

await page.screenshot({ path: 'ss_otp_new.png' })
console.log('OTP screenshot saved')

// Also screenshot the empty state (before any digits)
await page.waitForTimeout(500)
await page.screenshot({ path: 'ss_otp_empty.png' })

// Fill 3 digits to show partial state
try {
  const inputs = await page.$$('input[type="tel"]')
  console.log('Tel inputs:', inputs.length)
  for (let i = 0; i < Math.min(3, inputs.length); i++) {
    await inputs[i].fill(String(i + 1))
    await page.waitForTimeout(80)
  }
  await page.screenshot({ path: 'ss_otp_partial.png' })
  console.log('Partial OTP screenshot saved')
} catch (e) { console.log('fill otp:', e.message) }

await browser.close()
console.log('Done.')
