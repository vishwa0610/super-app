const { Schema, model, Types } = require('mongoose')

const payContactSchema = new Schema({
  userId:  { type: Types.ObjectId, ref: 'User', required: true, index: true },
  name:    { type: String, required: true },
  upi:     { type: String, required: true },
  initial: { type: String, required: true },
  color:   { type: String, default: 'bg-blue-500' },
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

module.exports = model('PayContact', payContactSchema)
