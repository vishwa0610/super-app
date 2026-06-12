const User = require('../models/User')
const { success } = require('../utils/response')

// GET /api/user/profile
exports.getProfile = (req, res) => success(res, { user: req.user.toJSON() })

// PUT /api/user/profile
exports.updateProfile = async (req, res) => {
  const { name, email } = req.body
  const update = {}
  if (name)             update.name  = name.trim()
  if (email !== undefined) update.email = email
  const user = await User.findByIdAndUpdate(req.user._id, update, { new: true })
  return success(res, { user: user.toJSON() }, 'Profile updated')
}
