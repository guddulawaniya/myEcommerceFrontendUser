'use client'
import { useState, useEffect, useMemo } from 'react'
import { FiShoppingCart, FiHeart, FiStar, FiChevronRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import Image from 'next/image'

// Safe date formatting
function formatDate(dateString) {
  if (!dateString) return '—'
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return '—'

  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export default function NewReleasesPage() {
  const [sortBy, setSortBy] = useState('Newest')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch new releases
  useEffect(() => {
    let cancel = false

    async function fetchProducts() {
      setLoading(true)
      try {
        const res = await fetch('http://localhost:5000/api/newRelease')
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`)
        }

        const data = await res.json()
        if (!cancel) {
          setProducts(Array.isArray(data) ? data : [])
        }
      } catch (error) {
        console.error('Error fetching new releases:', error)
        if (!cancel) setProducts([])
      } finally {
        if (!cancel) setLoading(false)
      }
    }

    fetchProducts()
    return () => (cancel = true)
  }, [])

  // Sorting Logic
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      if (sortBy === 'Newest') {
        return new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)
      }
      if (sortBy === 'Price: High to Low') {
        const priceA = a.onSale ? a.discountPrice : a.price
        const priceB = b.onSale ? b.discountPrice : b.price
        return priceB - priceA
      }
      if (sortBy === 'Price: Low to High') {
        const priceA = a.onSale ? a.discountPrice : a.price
        const priceB = b.onSale ? b.discountPrice : b.price
        return priceA - priceB
      }
      if (sortBy === 'Rating') {
        return (b.averageRating ?? 0) - (a.averageRating ?? 0)
      }
      return 0
    })
  }, [products, sortBy])

  if (loading) return <div className="text-center p-8">Loading new releases...</div>
  if (!products.length) return <div className="text-center p-8">No new releases found.</div>

  return (
    <div className="bg-gray-50 pt-24">
      {/* Hero */}
      <div className="relative h-64 md:h-96 w-full bg-gradient-to-r from-purple-900 to-blue-800 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">NEW RELEASES</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Discover the latest products just added to our collection.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-sm py-4 px-4 md:px-8 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-end items-center">
          <span className="text-sm text-gray-600 mr-2">Sort by:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option>Newest</option>
            <option>Price: High to Low</option>
            <option>Price: Low to High</option>
            <option>Rating</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {sortedProducts.map(product => (
            <motion.div
              key={product._id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-60 w-full">
                <Image
                  src={product.images?.[0]?.url ?? "/placeholder.png"}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                  unoptimized
                />
                {product.onSale && (
                  <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                    SALE
                  </div>
                )}
                <button type="button" className="absolute top-3 right-3 bg-white/90 rounded-full p-2 shadow-sm hover:bg-red-100 hover:text-red-500 transition-colors">
                  <FiHeart size={18} />
                </button>
              </div>

              {/* Info */}
              <div className="p-4 flex-grow flex flex-col">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
                  <span className="text-xs text-gray-500">
                    {formatDate(product.createdAt)}
                  </span>
                </div>

                {/* Variants Display */}
                <ul className="mt-2 mb-3 flex flex-wrap gap-1">
                  {product.variants?.slice(0, 3).map(v => (
                    <li key={v._id} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                      {v.size}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-xl font-bold">
                        ₹{(product.onSale ? product.discountPrice : product.price).toLocaleString()}
                      </span>
                      {product.onSale && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₹{product.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      <FiStar className="text-yellow-400 fill-yellow-400" size={16} />
                      <span className="text-sm ml-1">{product.averageRating ?? 0}</span>
                    </div>
                  </div>

                  <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium flex items-center justify-center">
                    <FiShoppingCart className="mr-2" size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More (disabled until pagination is implemented) */}
        {sortedProducts.length > 16 && (
          <div className="flex justify-center mt-10">
            <button className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 flex items-center">
              Load More New Releases
              <FiChevronRight className="ml-1" />
            </button>
          </div>
        )}
      </div>

      {/* Newsletter */}
      <div className="bg-blue-600 text-white py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">STAY UPDATED ON NEW RELEASES</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Subscribe for product launch alerts and exclusive deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-lg text-gray-800 focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-bold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
