'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import { ClockIcon, FireIcon } from '@heroicons/react/24/outline'
import Navbar from '@/components/Navbar'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

const banners = [
  {
    id: 1,
    title: 'Premium Ex-UK Goods Delivered Across Kenya',
    subtitle: 'Original UK Imports with Warranty',
    image: 'https://placehold.co/1200x400/0ea5e9/ffffff?text=UK+Goods+Banner',
    cta: 'Shop Now',
    url: '/category/all'
  },
  {
    id: 2,
    title: 'Affordable UK Lifestyle',
    subtitle: 'Up to 70% Off Original UK Prices',
    image: 'https://placehold.co/1200x400/eab308/ffffff?text=UK+Lifestyle',
    cta: 'New Arrivals',
    url: '/new-arrivals'
  },
  {
    id: 3,
    title: 'Flash Sale - Limited Time Only!',
    subtitle: 'Deals Starting from KSh 999',
    image: 'https://placehold.co/1200x400/ef4444/ffffff?text=Flash+Sale',
    cta: 'View Deals',
    url: '/flash-sales'
  }
]

const flashProducts = [
  { id: 1, name: 'Samsung 55" Smart TV', price: 45000, oldPrice: 65000, image: 'https://placehold.co/300x300', timeLeft: '2:45:30' },
  { id: 2, name: 'iPhone 14 Pro', price: 85000, oldPrice: 120000, image: 'https://placehold.co/300x300', timeLeft: '1:30:15' },
  { id: 3, name: 'Nike Air Max', price: 8999, oldPrice: 15000, image: 'https://placehold.co/300x300', timeLeft: '0:45:22' },
  { id: 4, name: 'Louis Vuitton Bag', price: 12000, oldPrice: 25000, image: 'https://placehold.co/300x300', timeLeft: '3:15:45' }
]

export default function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      
      <section className="relative pt-16">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          effect="fade"
          loop
          className="h-[400px] md:h-[500px]"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="relative h-full bg-gradient-to-r from-primary-600 to-primary-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white px-4">
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-3xl md:text-5xl font-bold mb-4"
                    >
                      {banner.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-lg md:text-xl mb-6"
                    >
                      {banner.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Link
                        href={banner.url}
                        className="inline-block bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                      >
                        {banner.cta}
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <FireIcon className="h-6 w-6 text-red-500" />
              <h3 className="text-2xl font-bold">Flash Sales</h3>
            </div>
            <Link href="/flash-sales" className="text-primary-600 hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {flashProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"
              >
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-2" />
                <h4 className="font-medium text-sm">{product.name}</h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary-600 font-bold">KSh {product.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-500 line-through">KSh {product.oldPrice.toLocaleString()}</span>
                </div>
                <div className="flex items-center mt-1 text-red-500">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  <span className="text-xs">{product.timeLeft}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-2xl font-bold mb-6">Shop by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Electronics', 'Furniture', 'Fashion', 'Kitchenware', 'Shoes', 'Kids', 'Appliances', 'Gaming'].map((cat) => (
              <Link key={cat} href={`/category/${cat.toLowerCase()}`} className="group">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <span className="font-medium">{cat}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}