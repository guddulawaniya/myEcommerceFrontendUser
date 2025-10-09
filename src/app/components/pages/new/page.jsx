'use client'
import { useState, useEffect } from 'react'
import { FiShoppingCart, FiHeart, FiStar, FiChevronRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import Image from 'next/image'

// Consistent date formatting function
function formatDate(dateString) {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export default function NewReleasesPage() {
  // Categories would ideally be fetched but can be static if set on backend
  const categories = [
    'All Products',
    'Electronics',
    'Home Appliances',
    'Gadgets',
    'Fashion',
    'Accessories'
  ]

  const [selectedCategory, setSelectedCategory] = useState('All Products')
  const [sortBy, setSortBy] = useState('Newest')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch new releases from backend
  useEffect(() => {
  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/newRelease');
      const data = await res.json();
      console.log('Fetched new releases:', data); // Log fetched data
      setProducts(data);
    } catch (error) {
      console.error('Error fetching new releases:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }
  fetchProducts();
}, []);


  // Filter products by category (assuming product.category exists)
  const filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(product => product.category === selectedCategory)

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Newest') {
      return new Date(b.releaseDate) - new Date(a.releaseDate)
    } else if (sortBy === 'Price: High to Low') {
      return b.price - a.price
    } else if (sortBy === 'Price: Low to High') {
      return a.price - b.price
    } else if (sortBy === 'Rating') {
      return b.rating - a.rating
    }
    return 0
  })

  // Loading or empty states
  if (loading) return <div className="text-center p-8">Loading new releases...</div>
  if (!products.length) return <div className="text-center p-8">No new releases found.</div>

  return (
    <div className="bg-gray-50 pt-26">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-96 w-full bg-gradient-to-r from-purple-900 to-blue-800 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">NEW RELEASES</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Discover the latest products just added to our collection. Be the first to experience cutting-edge technology.
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white shadow-sm py-4 px-4 md:px-8 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 mr-2">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Newest</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
                <option>Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* New Releases Grid */}
      <div className="py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map(product => (
              <motion.div
                key={product._id || product.id }
                whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col"
              >
                {/* Product image with new badge */}
                <div className="relative h-60 w-full">
                  <Image
                    src={product.image && product.image !== "" ? product.image : "/placeholder.png" }
                    alt={product.name || 'Product'}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                  {product.isNew && (
                    <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                      NEW
                    </div>
                  )}
                  <button className="absolute top-3 right-3 bg-white/90 rounded-full p-2 shadow-sm hover:bg-red-100 hover:text-red-500 transition-colors">
                    <FiHeart size={18} />
                  </button>
                </div>

                {/* Product details */}
                <div className="p-4 flex-grow flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(product.releaseDate)}
                    </span>
                  </div>
                  <ul className="mt-2 mb-3 flex flex-wrap gap-1">
                    {product.features?.slice(0, 3).map((feature, index) => (
                      <li key={index} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                      <div className="flex items-center">
                        <FiStar className="text-yellow-400 fill-yellow-400" size={16} />
                        <span className="text-sm font-medium ml-1">{product.rating}</span>
                      </div>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center">
                      <FiShoppingCart className="mr-2" size={18} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Load more button */}
          <div className="flex justify-center mt-10">
            <button className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center">
              Load More New Releases
              <FiChevronRight className="ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-blue-600 text-white py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">STAY UPDATED ON NEW RELEASES</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new product launches, exclusive deals, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-bold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
