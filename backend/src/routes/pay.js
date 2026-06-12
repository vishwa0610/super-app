const router   = require('express').Router()
const { body } = require('express-validator')
const ctrl     = require('../controllers/pay')
const auth     = require('../middleware/auth')
const validate = require('../middleware/validate')
const { pinLimiter } = require('../middleware/rateLimiter')

router.post('/validate-upi', auth,
  [body('upiId').notEmpty().withMessage('UPI ID required')],
  validate, ctrl.validateUpi)

router.get('/contacts', auth, ctrl.contacts)

router.post('/initiate', auth,
  [
    body('recipientUpi').notEmpty().withMessage('Recipient UPI required'),
    body('amount').isFloat({ gt: 0 }).withMessage('Amount must be positive'),
  ],
  validate, ctrl.initiate)

router.post('/confirm', auth, pinLimiter,
  [
    body('txnId').notEmpty().withMessage('Transaction ID required'),
    body('pin').matches(/^\d{6}$/).withMessage('PIN must be 6 digits'),
  ],
  validate, ctrl.confirm)

module.exports = router
