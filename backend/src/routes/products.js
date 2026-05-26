const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')

router.get('/', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sortBy } = req.query
    let query = supabase.from('products').select('*')

    if (category) query = query.eq('category', category)
    if (search) query = query.ilike('name', `%${search}%`)
    if (minPrice) query = query.gte('price', Number(minPrice))
    if (maxPrice) query = query.lte('price', Number(maxPrice))

    if (sortBy === 'price_asc') query = query.order('price', { ascending: true })
    else if (sortBy === 'price_desc') query = query.order('price', { ascending: false })
    else query = query.order('created_at', { ascending: false })

    const { data, error } = await query
    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/flash-sales', async (req, res) => {
  try {
    const { data, error } = await supabase.from('products').select('*').eq('flash_sale.is_active', true)
    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/auctions', async (req, res) => {
  try {
    const { data, error } = await supabase.from('products').select('*').eq('auction.is_active', true)
    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/ai-recommendations/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase.from('products').select('*').limit(8)
    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router