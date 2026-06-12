const { Schema, model, Types } = require('mongoose')

const refreshTokenSchema = new Schema({
  token:  { type: String, required: true, unique: true, index: true },
  userId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
}, {
  timestamps: true,
})

// Auto-expire after 7 days
refreshTokenSchema.index({ createdAt: 1 }, { expireAfterSeconds: 7 * 24 * 60 * 60 })

module.exports = model('RefreshToken', refreshTokenSchema)
