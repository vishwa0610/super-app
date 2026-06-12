const { Schema, model, Types } = require('mongoose')

const notificationSchema = new Schema({
  userId:      { type: Types.ObjectId, ref: 'User', required: true, index: true },
  group:       { type: String, required: true },
  category:    { type: String, required: true },
  read:        { type: Boolean, default: false },
  title:       { type: String, required: true },
  body:        { type: String, required: true },
  time:        { type: String, required: true },
  actionLabel: { type: String, default: null },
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

module.exports = model('Notification', notificationSchema)
