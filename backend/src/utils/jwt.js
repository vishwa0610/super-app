const jwt    = require('jsonwebtoken')
const { v4: uuid } = require('uuid')

const signAccess = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' })

const signRefresh = (payload) =>
  jwt.sign({ ...payload, jti: uuid() }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' })

const verifyAccess = (token) => jwt.verify(token, process.env.JWT_SECRET)

const verifyRefresh = (token) => jwt.verify(token, process.env.JWT_REFRESH_SECRET)

module.exports = { signAccess, signRefresh, verifyAccess, verifyRefresh }
