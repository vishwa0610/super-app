import { chromium } from 'playwright'

const browser = await chromium.launch()
const page    = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5175')
await page.waitForTimeout(1200)

// Skip splash → onboarding (click through slides) → arrive at login
for (let i = 0; i < 8; i++) {
  try { await page.click('button', { timeout: 700 }) } catch {}
  await page.waitForTimeout(300)
}

// Go to register
try {
  await page.click('text=Create Account', { timeout: 2000 })
  await page.waitForTimeout(600)
} catch (e) {
  try { await page.click('text=Register', { timeout: 2000 }) } catch {}
  await page.waitForTimeout(600)
}

// List all inputs
const inputs = await page.$$('input')
for (const inp of inputs) {
  const ph   = await inp.getAttribute('placeholder')
  const type = await inp.getAttribute('type')
  console.log(`type=${type} placeholder=${ph}`)
}

// Fill register form by index (0=name, 1=phone, 2=email, 3=password, 4=confirm)
try {
  await inputs[0].fill('Test User')
  await inputs[1].fill('9123456789')
  await inputs[2].fill('test@example.com')
  await inputs[3].fill('Test@1234')
  await inputs[4].fill('Test@1234')
  await page.waitForTimeout(300)
  // Check the T&C checkbox
  const checkbox = await page.$('input[type="checkbox"]')
  if (checkbox) { await checkbox.click(); await page.waitForTimeout(200) }
  await page.screenshot({ path: 'ss_register_filled2.png' })
  console.log('Register filled screenshot saved')
  // Submit
  await page.click('button[type="submit"], button:has-text("Create"), button:has-text("Next"), button:has-text("Continue")')
  await page.waitForTimeout(3000)
} catch (e) { console.log('register fill:', e.message) }

// Should be on OTP screen now
await page.screenshot({ path: 'ss_otp_design.png' })
console.log('OTP design screenshot saved')

// Fill a few OTP digits
const otpInputs = await page.$$('input[type="tel"]')
console.log('OTP inputs found:', otpInputs.length)
for (let i = 0; i < Math.min(4, otpInputs.length); i++) {
  await otpInputs[i].fill(String(i + 1))
  await page.waitForTimeout(120)
}
await page.screenshot({ path: 'ss_otp_partial2.png' })
console.log('Partial OTP screenshot saved')

await browser.close()
console.log('Done.')
