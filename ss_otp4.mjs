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
try { await page.click('text=Create Account', { timeout: 2000 }) } catch {}
await page.waitForTimeout(600)

const inputs = await page.$$('input')
await inputs[0].fill('Test User')
await inputs[1].fill('9123456789')
await inputs[2].fill('test@example.com')
await inputs[3].fill('Test@1234')
await inputs[4].fill('Test@1234')
await page.waitForTimeout(200)
try { await page.check('input[type="checkbox"]') } catch {}
try { await page.click('text=I agree', { timeout: 500 }) } catch {}
await page.waitForTimeout(150)
await page.click('button[type="submit"], button:has-text("Create Account")', { timeout: 3000 })
await page.waitForTimeout(3500)

// Now on OTP screen — fill 4 digits
const otpBoxes = await page.$$('input[maxlength="1"]')
console.log('OTP boxes:', otpBoxes.length)
for (let i = 0; i < 4; i++) {
  await otpBoxes[i].fill(String(i + 1))
  await page.waitForTimeout(100)
}
await page.screenshot({ path: 'ss_otp_partial_final.png' })
console.log('Partial saved')

// Fill remaining 2
await otpBoxes[4].fill('5')
await page.waitForTimeout(100)
// Don't fill last one to avoid auto-submit
await page.screenshot({ path: 'ss_otp_5filled.png' })
console.log('5 filled saved')

await browser.close()
console.log('Done.')
