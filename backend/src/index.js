require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// Mock data for development
const mockProducts = [
  { id: 1, name: 'Samsung 55" Smart TV', price: 45000, oldPrice: 65000, category: 'Electronics', stock: 10, ukOrigin: true },
  { id: 2, name: 'iPhone 14 Pro', price: 85000, oldPrice: 120000, category: 'Electronics', stock: 5, ukOrigin: true },
  { id: 3, name: 'Nike Air Max', price: 8999, oldPrice: 15000, category: 'Shoes', stock: 20, ukOrigin: true },
]

const mockFlashSales = [
  { id: 1, name: 'Louis Vuitton Bag', price: 12000, oldPrice: 25000, timeLeft: '3:15:45' },
  { id: 2, name: 'Gaming Console', price: 35000, oldPrice: 50000, timeLeft: '1:30:00' },
]

// Routes
const productsRouter = express.Router()
const paymentsRouter = express.Router()

// Products
productsRouter.get('/', (req, res) => {
  res.json(mockProducts)
})

productsRouter.get('/flash-sales', (req, res) => {
  res.json(mockFlashSales)
})

productsRouter.get('/auctions', (req, res) => {
  res.json([])
})

productsRouter.get('/ai-recommendations/:userId', (req, res) => {
  res.json(mockProducts.slice(0, 2))
})

// Payments (mock)
paymentsRouter.post('/stk-push', (req, res) => {
  res.json({ success: true, message: 'STK Push sent successfully' })
})

paymentsRouter.post('/callback', (req, res) => {
  res.json({ received: true })
})

app.use('/api/products', productsRouter)
app.use('/api/payments', paymentsRouter)

app.get('/', (req, res) => res.send('Ex-UK Store API - Mock Mode'))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))