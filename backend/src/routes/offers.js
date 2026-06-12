const router = require('express').Router()
const ctrl   = require('../controllers/offers')
const auth   = require('../middleware/auth')

router.get('/', auth, ctrl.list)

module.exports = router
