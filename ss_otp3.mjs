import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175')
await page.waitForTimeout(1200)

// Skip splash → onboarding
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}

// Go to register
try { await page.click('text=Create Account', { timeout: 2000 }) } catch {}
await page.waitForTimeout(600)

// Fill form
const inputs = await page.$$('input')
await inputs[0].fill('Test User')
await inputs[1].fill('9123456789')
await inputs[2].fill('test@example.com')
await inputs[3].fill('Test@1234')
await inputs[4].fill('Test@1234')
await page.waitForTimeout(200)

// Check the checkbox — try multiple strategies
try { await page.check('input[type="checkbox"]') } catch {}
await page.waitForTimeout(150)
// Also click the label text as fallback
try { await page.click('text=I agree', { timeout: 1000 }) } catch {}
await page.waitForTimeout(150)

// Submit
await page.click('button[type="submit"], button:has-text("Create Account")', { timeout: 3000 })
await page.waitForTimeout(4000)

// Screenshot current state
await page.screenshot({ path: 'ss_otp_after_register.png' })
const url = page.url()
console.log('URL after submit:', url)

// Check page content
const h1 = await page.$('h1')
if (h1) console.log('H1:', await h1.textContent())

// OTP inputs check
const otpInputs = await page.$$('input')
console.log('Total inputs:', otpInputs.length)
for (const inp of otpInputs) {
  console.log(' -', await inp.getAttribute('type'), await inp.getAttribute('placeholder'), await inp.getAttribute('maxlength'))
}

await browser.close()
console.log('Done.')
