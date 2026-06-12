const { validationResult } = require('express-validator')
const { error }            = require('../utils/response')

module.exports = function validate(req, res, next) {
  const result = validationResult(req)
  if (!result.isEmpty()) {
    return error(res, 'Validation failed', 422, result.array().map(e => ({ field: e.path, msg: e.msg })))
  }
  next()
}
