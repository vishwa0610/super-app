const { Schema, model, Types } = require('mongoose')

const transactionSchema = new Schema({
  userId:   { type: Types.ObjectId, ref: 'User', required: true, index: true },
  txnRef:   { type: String, index: true },          // human-readable display ID
  name:     { type: String, required: true },
  category: { type: String, required: true },
  type:     { type: String, enum: ['credit','debit'], required: true },
  amount:   { type: Number, required: true, min: 0 },
  upiId:    { type: String, default: null },
  date:     { type: String, required: true },        // 'YYYY-MM-DD'
  time:     { type: String, required: true },        // 'HH:MM'
  status:   { type: String, enum: ['success','pending','failed'], default: 'success' },
  note:     { type: String, default: '' },
}, {
  timestamps: true,
  toJSON: {
    transform(_, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      return ret
    },
  },
})

module.exports = model('Transaction', transactionSchema)
