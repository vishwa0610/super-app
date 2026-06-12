require('dotenv').config()
const connectDB = require('./src/config/db')
const seed      = require('./src/config/seed')
const app       = require('./app')

const PORT = process.env.PORT || 4000

async function start() {
  await connectDB()
  await seed()
  app.listen(PORT, () => {
    console.log(`PayZ API running  →  http://localhost:${PORT}`)
    console.log(`Demo login        →  phone: 9876543210  password: Demo@1234`)
  })
}

start().catch(err => {
  console.error('Server failed to start:', err)
  process.exit(1)
})
