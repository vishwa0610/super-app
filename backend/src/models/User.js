const { Schema, model } = require('mongoose')

const userSchema = new Schema({
  name:         { type: String, required: true, trim: true },
  phone:        { type: String, required: true, unique: true, index: true },
  email:        { type: String, default: null },
  passwordHash: { type: String, required: true },
  upiId:        { type: String, required: true, unique: true },
  kycStatus:    { type: String, enum: ['pending','verified'], default: 'pending' },
  avatar:       { type: String, default: null },
}, {
  timestamps: true,
  toJSON: {
    transform(_, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      delete ret.passwordHash
      return ret
    },
  },
})

module.exports = model('User', userSchema)
