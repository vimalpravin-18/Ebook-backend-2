// ebook-backend/api/create-order.js
const express = require('express')
const Razorpay = require('razorpay')

const router = express.Router()

const razor = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,      // FIX: use server env, not VITE_*
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

// POST /orders  (server will mount this under /api)
router.post('/orders', async (req, res) => {
  try {
    const { amount, currency = 'INR', productId, title } = req.body
    if (!amount || !productId) return res.status(400).json({ error: 'BAD_REQUEST' })

    const order = await razor.orders.create({
      amount,
      currency,
      receipt: `rcpt_${productId}_${Date.now()}`,
      notes: { productId, title }
    })

    return res.json({ id: order.id, amount: order.amount, currency: order.currency })
  } catch (err) {
    console.error('ORDER_CREATE_FAILED:', err)
    return res.status(500).json({ error: 'ORDER_CREATE_FAILED' })
  }
})

module.exports = router