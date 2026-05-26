const express = require('express')
const router = express.Router()
const axios = require('axios')

const DARAJA_CONSUMER_KEY = process.env.DARAJA_CONSUMER_KEY
const DARAJA_CONSUMER_SECRET = process.env.DARAJA_CONSUMER_SECRET
const DARAJA_PASSKEY = process.env.DARAJA_PASSKEY
const DARAJA_SHORTCODE = process.env.DARAJA_SHORTCODE

const getAccessToken = async () => {
  const auth = Buffer.from(`${DARAJA_CONSUMER_KEY}:${DARAJA_CONSUMER_SECRET}`).toString('base64')
  const response = await axios.get('https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
    headers: { Authorization: `Basic ${auth}` }
  })
  return response.data.access_token
}

router.post('/stk-push', async (req, res) => {
  try {
    const { phoneNumber, amount, orderId } = req.body
    const token = await getAccessToken()
    
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3)
    const password = Buffer.from(`${DARAJA_SHORTCODE}${DARAJA_PASSKEY}${timestamp}`).toString('base64')
    
    const response = await axios.post('https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
      BusinessShortCode: DARAJA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phoneNumber,
      PartyB: DARAJA_SHORTCODE,
      PhoneNumber: phoneNumber,
      CallBackURL: `${process.env.BACKEND_URL}/api/payments/callback`,
      AccountReference: `Order-${orderId}`,
      TransactionDesc: 'Ex-UK Store Payment'
    }, { headers: { Authorization: `Bearer ${token}` } })
    
    res.json(response.data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/callback', async (req, res) => {
  const { Body: { stkCallback } } = req
  if (stkCallback.ResultCode === 0) {
    const { MerchantRequestID, CheckoutRequestID, ResultDesc } = stkCallback
    // Update order payment status
  }
  res.json({ received: true })
})

module.exports = router