'use client'

import { useState, useEffect } from 'react'
import { FiChevronRight, FiShoppingCart, FiHeart, FiStar, FiClock } from 'react-icons/fi'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function DealsPage() {
  const [deals, setDeals] = useState([])
  const [categories, setCategories] = useState([])
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 })
  const [loading, setLoading] = useState(true)
  const backendUrl = "http://localhost:5000/api/uploads/category/";

  // Fetch deals from backend API
  useEffect(() => {
    async function fetchData() {
      try {
        const [dealsRes, categoriesRes] = await Promise.all([
          fetch('http://localhost:5000/api/deals'),
          fetch('http://localhost:5000/api/categories')
        ])

        const dealsData = await dealsRes.json()
        const categoriesData = await categoriesRes.json()

        setDeals(dealsData)
        setCategories(categoriesData)
      } catch (error) {
        console.error('Failed to fetch deals or categories', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

 // console.log("Categories data :",categories);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          return { ...prev, seconds: seconds - 1 }
        } else if (minutes > 0) {
          return { hours, minutes: minutes - 1, seconds: 59 }
        } else if (hours > 0) {
          return { hours: hours - 1, minutes: 59, seconds: 59 }
        } else {
          clearInterval(timer)
          return { hours: 0, minutes: 0, seconds: 0 }
        }
      })
    }, 1000)
  
    return () => clearInterval(timer)
  }, [])

  if (loading) return <div className="p-6 text-center">Loading Deals...</div>

  return (
    <>
      {/* Flash Sale Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 py-4 px-4 md:px-8 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-3 md:mb-0">
            <FiClock className="mr-2" size={24} />
            <h2 className="text-xl md:text-2xl font-bold">MEGA DEALS FLASH SALE</h2>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="text-center">
              <div className="bg-black/30 px-3 py-2 rounded-md font-mono font-bold text-lg">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <span className="text-xs">HOURS</span>
            </div>
            <span className="text-xl font-bold">:</span>
            <div className="text-center">
              <div className="bg-black/30 px-3 py-2 rounded-md font-mono font-bold text-lg">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <span className="text-xs">MINS</span>
            </div>
            <span className="text-xl font-bold">:</span>
            <div className="text-center">
              <div className="bg-black/30 px-3 py-2 rounded-md font-mono font-bold text-lg">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <span className="text-xs">SECS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Deals Section */}
      <div className="bg-white shadow-sm mt-4 py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              <span className="text-red-600">DAILY</span> DEALS
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 hidden md:block">Ending soon</span>
              <button className="flex items-center text-blue-600 font-medium">
                View All <FiChevronRight className="ml-1" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {deals.slice(0, 4).map((deal) => (
              <motion.div
                key={deal.id}
                whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden relative flex flex-col"
              >
                {/* Discount badge */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded font-bold">
                    {deal.discount}% OFF
                  </span>
                </div>
                
                {/* Time left badge */}
                <div className="absolute top-2 right-2 z-10 bg-black/70 text-white text-xs px-2 py-1 rounded font-mono">
                  {deal.timeLeft}
                </div>
                
                {/* Wishlist button */}
                <button className="absolute top-10 right-2 z-10 bg-white/90 rounded-full p-1.5 shadow-sm hover:bg-red-100 hover:text-red-500 transition-colors">
                  <FiHeart size={16} />
                </button>
                
                {/* Product image */}
                <div className="relative h-40 w-full mt-8">
                  <Image
                    src={deal.image}
                    alt={deal.name}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
                
                {/* Product details */}
                <div className="p-3 pt-0 flex-grow flex flex-col">
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[40px]">{deal.name}</h3>
                  
                  <div className="flex items-center mt-2">
                    <span className="text-lg font-bold text-red-600">₹{deal.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 line-through ml-2">₹{deal.originalPrice.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center mt-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          size={14} 
                          className={i < Math.floor(deal.rating) ? 'fill-current' : ''} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">({deal.rating.toFixed(1)})</span>
                  </div>
                  
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full" 
                        style={{ width: `${Math.min(100, (deal.sold / 100) * 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Sold: {deal.sold}</p>
                  </div>
                  
                  <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition-colors flex items-center justify-center">
                    <FiShoppingCart className="mr-2" size={16} />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* All Deals Section */}
      <div className="bg-gray-50 py-6 px-4 md:px-8 mt-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              <span className="text-blue-600">ALL</span> DEALS
            </h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              <select className="border border-gray-300 rounded-md px-2 py-1 text-sm">
                <option>Most Popular</option>
                <option>Discount %</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {deals.map((deal) => (
              <motion.div
                key={deal.id}
                whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden relative flex flex-col"
              >
                {/* Discount badge */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded font-bold">
                    {deal.discount}% OFF
                  </span>
                </div>
                
                {/* Wishlist button */}
                <button className="absolute top-2 right-2 z-10 bg-white/90 rounded-full p-1.5 shadow-sm hover:bg-red-100 hover:text-red-500 transition-colors">
                  <FiHeart size={16} />
                </button>
                
                {/* Product image */}
                <div className="relative h-40 w-full mt-6">
                  <Image
                    src={deal.image}
                    alt={deal.name}
                    fill
                    className="object-contain p-4"
                    style={{ objectPosition: 'center' }}
                    unoptimized
                  />
                </div>
                
                {/* Product details */}
                <div className="p-3 pt-0 flex-grow flex flex-col">
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[40px]">{deal.name}</h3>
                  
                  <div className="flex items-center mt-2">
                    <span className="text-lg font-bold text-blue-600">₹{deal.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 line-through ml-2">₹{deal.originalPrice.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center mt-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          size={14} 
                          className={i < Math.floor(deal.rating) ? 'fill-current' : ''} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">({deal.rating.toFixed(1)})</span>
                  </div>
                  
                  <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition-colors flex items-center justify-center">
                    <FiShoppingCart className="mr-2" size={16} />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center mt-8">
            <button className="bg-white border border-blue-600 text-blue-600 px-6 py-2 rounded-md font-bold hover:bg-blue-50 transition-colors">
              Load More Deals
            </button>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="mt-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            <span className="text-blue-600">SHOP</span> BY CATEGORY
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="group relative rounded-lg overflow-hidden shadow-md h-40 md:h-52"
              >
                <Image
                  src={category.image ? backendUrl + category.image : "/placeholder.png"}
                  alt={category.name ? category.name : "Category"}
                  fill
                  className="object-cover brightness-90 group-hover:brightness-75 transition-all duration-300"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">{category.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 py-8 px-4 md:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl md:text-2xl font-bold mb-2">GET THE BEST DEALS FIRST!</h2>
            <p className="text-sm md:text-base">Subscribe to our newsletter for exclusive offers</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-4 py-2 rounded-l-md w-full md:w-64 text-gray-800 focus:outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-r-md font-bold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
