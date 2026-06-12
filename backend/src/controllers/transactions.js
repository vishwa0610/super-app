const Transaction = require('../models/Transaction')
const { success, error, paginated } = require('../utils/response')

// GET /api/transactions
exports.list = async (req, res) => {
  const { type, category, dateRange, search, page = 1, limit = 20 } = req.query

  const query = { userId: req.user._id }
  if (type && type !== 'all')     query.type = type
  if (category && category !== 'all') query.category = { $regex: new RegExp(`^${category}$`, 'i') }
  if (search)                     query.name = { $regex: new RegExp(search, 'i') }

  if (dateRange && dateRange !== 'all') {
    const today = new Date()
    today.setHours(23, 59, 59, 999)
    const cutoffs = { today: 0, week: 6, month: 29, '3months': 89 }
    const days = cutoffs[dateRange]
    if (days !== undefined) {
      const from = new Date(today)
      from.setDate(from.getDate() - days)
      from.setHours(0, 0, 0, 0)
      const fromISO = from.toISOString().slice(0, 10)
      query.date = { $gte: fromISO }
    }
  }

  const pg  = Math.max(1, parseInt(page, 10))
  const lim = Math.min(100, Math.max(1, parseInt(limit, 10)))

  const [total, items] = await Promise.all([
    Transaction.countDocuments(query),
    Transaction.find(query).sort({ date: -1, time: -1, createdAt: -1 }).skip((pg - 1) * lim).limit(lim),
  ])

  return paginated(res, items.map(t => t.toJSON()), { page: pg, limit: lim, total })
}

// GET /api/transactions/stats
exports.stats = async (req, res) => {
  const agg = await Transaction.aggregate([
    { $match: { userId: req.user._id } },
    {
      $group: {
        _id: null,
        totalCredit: { $sum: { $cond: [{ $eq: ['$type','credit'] }, '$amount', 0] } },
        totalDebit:  { $sum: { $cond: [{ $eq: ['$type','debit']  }, '$amount', 0] } },
      },
    },
  ])
  const totals = agg[0] ?? { totalCredit: 0, totalDebit: 0 }

  const catAgg = await Transaction.aggregate([
    { $match: { userId: req.user._id, type: 'debit' } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } },
  ])
  const byCategory = {}
  catAgg.forEach(c => { byCategory[c._id] = c.total })

  return success(res, { totalCredit: totals.totalCredit, totalDebit: totals.totalDebit, byCategory })
}

// GET /api/transactions/:id
exports.getById = async (req, res) => {
  const txn = await Transaction.findOne({ _id: req.params.id, userId: req.user._id }).catch(() => null)
  if (!txn) return error(res, 'Transaction not found', 404)
  return success(res, { transaction: txn.toJSON() })
}
