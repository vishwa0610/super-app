const success = (res, data, message = 'OK', statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data })

const created = (res, data, message = 'Created') =>
  success(res, data, message, 201)

const error = (res, message = 'Internal server error', statusCode = 500, errors = null) => {
  const body = { success: false, message }
  if (errors) body.errors = errors
  return res.status(statusCode).json(body)
}

const paginated = (res, items, { page, limit, total }) =>
  res.status(200).json({
    success: true,
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })

module.exports = { success, created, error, paginated }
