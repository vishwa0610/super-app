const router = require('express').Router()
const ctrl   = require('../controllers/transactions')
const auth   = require('../middleware/auth')

router.get('/',      auth, ctrl.list)
router.get('/stats', auth, ctrl.stats)
router.get('/:id',   auth, ctrl.getById)

module.exports = router
