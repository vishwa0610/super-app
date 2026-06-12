const { verifyAccess } = require('../utils/jwt')
const { error }        = require('../utils/response')
const User             = require('../models/User')

module.exports = async function auth(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) return error(res, 'No token provided', 401)

  const token = header.slice(7)
  try {
    const payload = verifyAccess(token)
    const user    = await User.findById(payload.userId).select('+passwordHash')
    if (!user) return error(res, 'User not found', 401)
    req.user = user
    next()
  } catch {
    return error(res, 'Token invalid or expired', 401)
  }
}
