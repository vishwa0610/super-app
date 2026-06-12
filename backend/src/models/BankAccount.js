const { Schema, model, Types } = require('mongoose')

const bankAccountSchema = new Schema({
  userId:  { type: Types.ObjectId, ref: 'User', required: true, index: true },
  bank:    { type: String, required: true },
  type:    { type: String, required: true },
  mask:    { type: String, required: true },
  color:   { type: String, default: '#2563eb' },
  primary: { type: Boolean, default: false },
}, {
  toJSON: {
    transform(_, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      return ret
    },
  },
})

module.exports = model('BankAccount', bankAccountSchema)
