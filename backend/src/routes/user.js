const router   = require('express').Router()
const { body } = require('express-validator')
const ctrl     = require('../controllers/user')
const auth     = require('../middleware/auth')
const validate = require('../middleware/validate')

router.get('/profile', auth, ctrl.getProfile)

router.put('/profile', auth,
  [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Invalid email'),
  ],
  validate, ctrl.updateProfile)

module.exports = router
