const router   = require('express').Router()
const { body } = require('express-validator')
const ctrl     = require('../controllers/wallet')
const auth     = require('../middleware/auth')
const validate = require('../middleware/validate')

router.get('/',               auth, ctrl.getWallet)
router.get('/linked-accounts',auth, ctrl.linkedAccounts)
router.get('/saved-cards',    auth, ctrl.savedCards)

router.post('/add-money', auth,
  [body('amount').isFloat({ gt: 0 }).withMessage('Amount must be positive')],
  validate, ctrl.addMoney)

router.post('/withdraw', auth,
  [body('amount').isFloat({ gt: 0 }).withMessage('Amount must be positive')],
  validate, ctrl.withdraw)

module.exports = router
