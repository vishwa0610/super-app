const { Schema, model, Types } = require('mongoose')

const savedCardSchema = new Schema({
  userId:   { type: Types.ObjectId, ref: 'User', required: true, index: true },
  bank:     { type: String, required: true },
  mask:     { type: String, required: true },
  expiry:   { type: String, required: true },
  network:  { type: String, required: true },
  gradient: { type: String, default: 'from-blue-600 to-blue-800' },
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

module.exports = model('SavedCard', savedCardSchema)
