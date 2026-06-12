const Notification = require('../models/Notification')
const { success, error } = require('../utils/response')

// GET /api/notifications
exports.list = async (req, res) => {
  const notifications = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 })
  const unreadCount = notifications.filter(n => !n.read).length
  return success(res, { notifications: notifications.map(n => n.toJSON()), unreadCount })
}

// PATCH /api/notifications/:id/read
exports.markRead = async (req, res) => {
  const notif = await Notification.findOne({ _id: req.params.id, userId: req.user._id }).catch(() => null)
  if (!notif) return error(res, 'Notification not found', 404)
  notif.read = true
  await notif.save()
  return success(res, { id: notif._id.toString() }, 'Marked as read')
}

// PATCH /api/notifications/read-all
exports.markAllRead = async (req, res) => {
  await Notification.updateMany({ userId: req.user._id, read: false }, { $set: { read: true } })
  return success(res, null, 'All notifications marked as read')
}

// DELETE /api/notifications/:id
exports.dismiss = async (req, res) => {
  const result = await Notification.deleteOne({ _id: req.params.id, userId: req.user._id }).catch(() => null)
  if (!result?.deletedCount) return error(res, 'Notification not found', 404)
  return success(res, null, 'Notification dismissed')
}

// DELETE /api/notifications/read
exports.clearRead = async (req, res) => {
  await Notification.deleteMany({ userId: req.user._id, read: true })
  return success(res, null, 'Read notifications cleared')
}
