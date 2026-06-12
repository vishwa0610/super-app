const bcrypt        = require('bcryptjs')
const { v4: uuid }  = require('uuid')
const User          = require('../models/User')
const Wallet        = require('../models/Wallet')
const BankAccount   = require('../models/BankAccount')
const SavedCard     = require('../models/SavedCard')
const PayContact    = require('../models/PayContact')
const Transaction   = require('../models/Transaction')
const Notification  = require('../models/Notification')
const RefreshToken  = require('../models/RefreshToken')
const { signAccess, signRefresh, verifyRefresh } = require('../utils/jwt')
const { success, created, error } = require('../utils/response')

// In-memory OTP store (short-lived, no need for persistence)
const otpStore = new Map()  // phone → { otp, otpToken, expiresAt }
const OTP_TTL  = 10 * 60 * 1000

// POST /api/auth/register
exports.register = async (req, res) => {
  const { name, phone, password } = req.body
  if (await User.findOne({ phone })) return error(res, 'Phone already registered', 409)

  const passwordHash = await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS) || 10)
  const user = await User.create({
    name, phone, passwordHash,
    upiId: `${phone}@payz`, kycStatus: 'pending',
  })

  // Bootstrap wallet + empty collections for the new user
  await Promise.all([
    Wallet.create({ userId: user._id, balance: 0 }),
  ])

  return created(res, { userId: user._id.toString() }, 'Registration successful')
}

// POST /api/auth/send-otp
exports.sendOtp = (req, res) => {
  const { phone } = req.body
  const otp      = String(Math.floor(100000 + Math.random() * 900000))
  const otpToken = uuid()
  otpStore.set(phone, { otp, otpToken, expiresAt: Date.now() + OTP_TTL })
  console.log(`[OTP] ${phone} → ${otp}`)
  const payload = { otpToken, maskedPhone: `XXXXXX${phone.slice(-4)}` }
  if (process.env.NODE_ENV !== 'production') payload.otp = otp
  return success(res, payload, 'OTP sent')
}

// POST /api/auth/verify-otp
exports.verifyOtp = async (req, res) => {
  const { phone, otp, otpToken } = req.body
  const record = otpStore.get(phone)
  if (!record)                       return error(res, 'OTP not found or expired', 400)
  if (Date.now() > record.expiresAt) { otpStore.delete(phone); return error(res, 'OTP expired', 400) }
  if (record.otpToken !== otpToken)  return error(res, 'Invalid OTP token', 400)
  if (!/^\d{6}$/.test(otp))         return error(res, 'Invalid OTP', 400)
  otpStore.delete(phone)

  const user = await User.findOne({ phone })
  if (!user) return error(res, 'User not found', 404)

  const accessToken  = signAccess({ userId: user._id.toString() })
  const refreshToken = signRefresh({ userId: user._id.toString() })
  await RefreshToken.create({ token: refreshToken, userId: user._id })

  return success(res, { accessToken, refreshToken, user: user.toJSON() }, 'OTP verified')
}

// POST /api/auth/login
exports.login = async (req, res) => {
  const { phone, password } = req.body
  const user = await User.findOne({ phone }).select('+passwordHash')
  if (!user) return error(res, 'Invalid phone or password', 401)

  const match = await bcrypt.compare(password, user.passwordHash)
  if (!match) return error(res, 'Invalid phone or password', 401)

  const accessToken  = signAccess({ userId: user._id.toString() })
  const refreshToken = signRefresh({ userId: user._id.toString() })
  await RefreshToken.create({ token: refreshToken, userId: user._id })

  return success(res, { accessToken, refreshToken, user: user.toJSON() }, 'Login successful')
}

// POST /api/auth/refresh
exports.refresh = async (req, res) => {
  const { refreshToken } = req.body
  if (!refreshToken) return error(res, 'Refresh token required', 400)
  try {
    const payload = verifyRefresh(refreshToken)
    const stored  = await RefreshToken.findOne({ token: refreshToken })
    if (!stored) return error(res, 'Token revoked', 401)
    const accessToken = signAccess({ userId: payload.userId })
    return success(res, { accessToken })
  } catch {
    return error(res, 'Invalid refresh token', 401)
  }
}

// POST /api/auth/logout
exports.logout = async (req, res) => {
  const { refreshToken } = req.body
  if (refreshToken) await RefreshToken.deleteOne({ token: refreshToken })
  return success(res, null, 'Logged out')
}

// GET /api/auth/me
exports.me = (req, res) => success(res, { user: req.user.toJSON() })
