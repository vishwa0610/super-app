import { chromium } from 'playwright'

const phone = '8' + String(Date.now()).slice(-9) // unique number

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
await inputs[1].fill(phone.slice(0, 10))
await inputs[2].fill('testx@example.com')
await inputs[3].fill('Test@1234')
await inputs[4].fill('Test@1234')
await page.waitForTimeout(200)
try { await page.check('input[type="checkbox"]') } catch {}
try { await page.click('text=I agree', { timeout: 500 }) } catch {}
await page.waitForTimeout(150)
await page.click('button[type="submit"], button:has-text("Create Account")', { timeout: 3000 })
await page.waitForTimeout(4000)

const h1 = await page.$('h1')
if (h1) console.log('H1:', await h1.textContent())
const allInputs = await page.$$('input')
console.log('All inputs:', allInputs.length)
for (const inp of allInputs) {
  const ml = await inp.getAttribute('maxlength')
  const type = await inp.getAttribute('type')
  console.log(` type=${type} maxlength=${ml}`)
}

// Try to fill OTP boxes
const otpBoxes = await page.$$('input[maxlength="1"]')
console.log('OTP boxes with maxlength=1:', otpBoxes.length)

if (otpBoxes.length === 6) {
  // Use keyboard to type instead
  await otpBoxes[0].click()
  for (let i = 1; i <= 5; i++) {
    await page.keyboard.type(String(i))
    await page.waitForTimeout(100)
  }
  await page.screenshot({ path: 'ss_otp_partial_final.png' })
  console.log('Partial saved')
} else {
  await page.screenshot({ path: 'ss_otp_debug.png' })
  console.log('Debug screenshot saved — not on OTP screen')
}

await browser.close()
console.log('Done.')
