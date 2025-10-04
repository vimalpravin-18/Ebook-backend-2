// ebook-backend/server.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')

const createOrder = require('./api/create-order')
const verifyPayment = require('./api/verify-payment')

const app = express()
app.use(cors())
app.use(express.json())

// Mount routers under a single prefix
app.use('/api', createOrder)
app.use('/api', verifyPayment)

// Optional health to test locally/after deploy
app.get('/health', (_req, res) => res.status(200).json({ ok: true }))

const PORT = process.env.PORT || 5000
app.listen(PORT, '0.0.0.0', () => console.log(`API running on port ${PORT}`))