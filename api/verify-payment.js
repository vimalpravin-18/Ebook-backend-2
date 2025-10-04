// ebook-backend/api/verify-payment.js
const express = require('express')
const crypto = require('crypto')

const router = express.Router()

// POST /payments/verify  (server will mount under /api)
router.post('/payments/verify', async (req, res) => {
  try {
    const {
      razorpayPaymentId,
      razorpayOrderId,
      razorpaySignature,
      orderId,
      productId,
    } = req.body

    if (!razorpayPaymentId || !razorpaySignature || !orderId) {
      return res.status(400).json({ success: false, error: 'BAD_REQUEST' })
    }

    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    hmac.update(orderId + '|' + razorpayPaymentId)
    const expected = hmac.digest('hex')

    if (expected !== razorpaySignature) {
      return res.status(400).json({ success: false, error: 'INVALID_SIGNATURE' })
    }

    const entitlementId = `ent_${productId || 'unknown'}_${Date.now()}`
    return res.json({ success: true, entitlementId })
  } catch (err) {
    console.error('VERIFY_FAILED:', err)
    return res.status(500).json({ success: false, error: 'VERIFY_FAILED' })
  }
})

module.exports = router