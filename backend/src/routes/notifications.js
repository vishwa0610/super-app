const router = require('express').Router()
const ctrl   = require('../controllers/notifications')
const auth   = require('../middleware/auth')

router.get('/',              auth, ctrl.list)
router.patch('/read-all',    auth, ctrl.markAllRead)
router.delete('/read',       auth, ctrl.clearRead)
router.patch('/:id/read',    auth, ctrl.markRead)
router.delete('/:id',        auth, ctrl.dismiss)

module.exports = router
