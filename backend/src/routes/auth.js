const router = require('express').Router()
const { body } = require('express-validator')
const ctrl     = require('../controllers/auth')
const validate = require('../middleware/validate')
const auth     = require('../middleware/auth')
const { authLimiter } = require('../middleware/rateLimiter')

router.post('/register',
  authLimiter,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('phone').matches(/^\d{10}$/).withMessage('Valid 10-digit phone required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validate, ctrl.register)

router.post('/send-otp',
  authLimiter,
  [body('phone').matches(/^\d{10}$/).withMessage('Valid 10-digit phone required')],
  validate, ctrl.sendOtp)

router.post('/verify-otp',
  authLimiter,
  [
    body('phone').matches(/^\d{10}$/).withMessage('Phone required'),
    body('otp').matches(/^\d{6}$/).withMessage('6-digit OTP required'),
    body('otpToken').notEmpty().withMessage('OTP token required'),
  ],
  validate, ctrl.verifyOtp)

router.post('/login',
  authLimiter,
  [
    body('phone').matches(/^\d{10}$/).withMessage('Phone required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  validate, ctrl.login)

router.post('/refresh',
  [body('refreshToken').notEmpty().withMessage('Refresh token required')],
  validate, ctrl.refresh)

router.post('/logout', ctrl.logout)

router.get('/me', auth, ctrl.me)

module.exports = router
