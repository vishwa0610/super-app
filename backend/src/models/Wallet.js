const { Schema, model, Types } = require('mongoose')

const walletSchema = new Schema({
  userId:   { type: Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  balance:  { type: Number, default: 0, min: 0 },
  currency: { type: String, default: 'INR' },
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

module.exports = model('Wallet', walletSchema)
