require('dotenv').config()
const express      = require('express')
const helmet       = require('helmet')
const cors         = require('cors')
const morgan       = require('morgan')
const errorHandler = require('./src/middleware/errorHandler')

const app = express()

// ── security & logging ────────────────────────────────────────────────────────
app.use(helmet())
app.use(cors({
  origin: (process.env.CORS_ORIGINS || 'http://localhost:5173').split(','),
  credentials: true,
}))
app.use(morgan('dev'))
app.use(express.json())

// ── routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./src/routes/auth'))
app.use('/api/user',          require('./src/routes/user'))
app.use('/api/wallet',        require('./src/routes/wallet'))
app.use('/api/transactions',  require('./src/routes/transactions'))
app.use('/api/pay',           require('./src/routes/pay'))
app.use('/api/notifications', require('./src/routes/notifications'))
app.use('/api/offers',        require('./src/routes/offers'))

// ── health ────────────────────────────────────────────────────────────────────
app.get('/health', (_, res) => res.json({ status: 'ok', app: 'PayZ API', ts: new Date() }))

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((_, res) => res.status(404).json({ success: false, message: 'Not found' }))

// ── centralised error handler ─────────────────────────────────────────────────
app.use(errorHandler)

module.exports = app
