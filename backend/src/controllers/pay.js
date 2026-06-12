const { v4: uuid }  = require('uuid')
const User          = require('../models/User')
const Wallet        = require('../models/Wallet')
const Transaction   = require('../models/Transaction')
const PayContact    = require('../models/PayContact')
const { success, error } = require('../utils/response')

const WRONG_PINS   = new Set(['000000', '123456'])
const UPI_REGEX    = /^[\w.-]+@[\w]+$/
const pendingStore = new Map()  // payRef → { userId, recipientUpi, amount, note, fromAccount }

// POST /api/pay/validate-upi
exports.validateUpi = async (req, res) => {
  const { upiId } = req.body
  if (!upiId || !UPI_REGEX.test(upiId)) return error(res, 'Invalid UPI ID format', 400)
  // Look up name from registered users first, then saved contacts
  const user    = await User.findOne({ upiId })
  const contact = !user && await PayContact.findOne({ userId: req.user._id, upi: upiId })
  const name = user?.name || contact?.name
    || upiId.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  return success(res, { valid: true, name, upiId })
}

// GET /api/pay/contacts
exports.contacts = async (req, res) => {
  const contacts = await PayContact.find({ userId: req.user._id })
  return success(res, { contacts: contacts.map(c => c.toJSON()) })
}

// POST /api/pay/initiate
exports.initiate = async (req, res) => {
  const { recipientUpi, amount, note, fromAccount } = req.body
  const amt = Number(amount)
  if (!recipientUpi || !UPI_REGEX.test(recipientUpi)) return error(res, 'Invalid UPI ID', 400)
  if (!amt || amt <= 0)                                 return error(res, 'Invalid amount', 400)
  if (req.user.upiId === recipientUpi)                  return error(res, 'Cannot pay yourself', 400)

  // Resolve recipient name (user → contact → parse UPI)
  const recipientUser    = await User.findOne({ upiId: recipientUpi })
  const recipientContact = !recipientUser && await PayContact.findOne({ userId: req.user._id, upi: recipientUpi })
  const recipientName = recipientUser?.name || recipientContact?.name
    || recipientUpi.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

  const payRef = 'TXN' + Date.now()
  pendingStore.set(payRef, {
    userId: req.user._id.toString(), recipientUpi, amount: amt, note, fromAccount, recipientName,
  })
  return success(res, { txnId: payRef, recipientUpi, amount: amt, recipient: { name: recipientName, upi: recipientUpi } }, 'Payment initiated — confirm with PIN')
}

// POST /api/pay/confirm
exports.confirm = async (req, res) => {
  const { txnId, pin } = req.body
  if (!pin || !/^\d{6}$/.test(pin)) return error(res, 'PIN must be 6 digits', 400)
  if (WRONG_PINS.has(pin))          return error(res, 'Wrong PIN', 403)

  const pending = pendingStore.get(txnId)
  if (!pending || pending.userId !== req.user._id.toString()) {
    return error(res, 'Payment not found or expired', 404)
  }
  pendingStore.delete(txnId)

  // Deduct from wallet if paying from wallet
  if (pending.fromAccount === 'wallet') {
    const wallet = await Wallet.findOne({ userId: req.user._id })
    if (!wallet || wallet.balance < pending.amount) return error(res, 'Insufficient wallet balance', 400)
    wallet.balance -= pending.amount
    await wallet.save()
  }

  const now   = new Date()
  const txn   = await Transaction.create({
    userId:   req.user._id,
    txnRef:   txnId,
    name:     pending.recipientName || pending.recipientUpi.split('@')[0],
    category: 'UPI',
    type:     'debit',
    amount:   pending.amount,
    upiId:    pending.recipientUpi,
    date:     now.toISOString().slice(0, 10),
    time:     now.toTimeString().slice(0, 5),
    status:   'success',
    note:     pending.note || '',
  })

  return success(res, { transaction: txn.toJSON() }, 'Payment successful')
}
