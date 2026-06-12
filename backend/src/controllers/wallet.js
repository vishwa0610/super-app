const Wallet      = require('../models/Wallet')
const BankAccount = require('../models/BankAccount')
const SavedCard   = require('../models/SavedCard')
const Transaction = require('../models/Transaction')
const { success, error } = require('../utils/response')

// GET /api/wallet
exports.getWallet = async (req, res) => {
  const [wallet, bankAccounts, savedCards] = await Promise.all([
    Wallet.findOne({ userId: req.user._id }),
    BankAccount.find({ userId: req.user._id }),
    SavedCard.find({ userId: req.user._id }),
  ])
  return success(res, {
    wallet:       wallet?.toJSON()             ?? { balance: 0, currency: 'INR' },
    bankAccounts: bankAccounts.map(b => b.toJSON()),
    savedCards:   savedCards.map(c => c.toJSON()),
  })
}

// POST /api/wallet/add-money
exports.addMoney = async (req, res) => {
  const amount = Number(req.body.amount)
  if (!amount || amount <= 0) return error(res, 'Invalid amount', 400)
  const wallet = await Wallet.findOneAndUpdate(
    { userId: req.user._id },
    { $inc: { balance: amount } },
    { new: true, upsert: true },
  )
  const now = new Date()
  await Transaction.create({
    userId:   req.user._id,
    txnRef:   'TXN' + Date.now(),
    name:     'Added to Wallet',
    category: 'Wallet',
    type:     'credit',
    amount,
    upiId:    req.user.upiId,
    date:     now.toISOString().slice(0, 10),
    time:     now.toTimeString().slice(0, 5),
    status:   'success',
    note:     req.body.note || '',
  })
  return success(res, { balance: wallet.balance }, 'Money added successfully')
}

// POST /api/wallet/withdraw
exports.withdraw = async (req, res) => {
  const amount = Number(req.body.amount)
  if (!amount || amount <= 0) return error(res, 'Invalid amount', 400)
  const wallet = await Wallet.findOne({ userId: req.user._id })
  if (!wallet || wallet.balance < amount) return error(res, 'Insufficient balance', 400)
  wallet.balance -= amount
  await wallet.save()
  return success(res, { balance: wallet.balance }, 'Withdrawal successful')
}

// GET /api/wallet/linked-accounts
exports.linkedAccounts = async (req, res) => {
  const accounts = await BankAccount.find({ userId: req.user._id })
  return success(res, { accounts: accounts.map(a => a.toJSON()) })
}

// GET /api/wallet/saved-cards
exports.savedCards = async (req, res) => {
  const cards = await SavedCard.find({ userId: req.user._id })
  return success(res, { cards: cards.map(c => c.toJSON()) })
}
