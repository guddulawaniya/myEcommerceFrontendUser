'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiHeart, FiStar } from 'react-icons/fi'
import { useRouter } from 'next/navigation'

export default function ProductsGrid() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState(new Set())
  const [page, setPage] = useState(1)

  async function fetchProducts(page = 1, limit = 20, append = false) {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`http://localhost:5000/api/products?page=${page}&limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      const data = await res.json()

      if (append) {
        setProducts(prev => [...prev, ...data.products])
      } else {
        setProducts(data.products) // initial load or refresh
      }
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  // Fetch user's wishlist from backend on mount or login
  async function fetchWishlist() {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const res = await fetch('http://localhost:5000/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (!res.ok) throw new Error('Failed to fetch wishlist')
      const data = await res.json()
      const items = Array.isArray(data?.products) ? data.products : [];
      setWishlist(new Set(items.map(p => p._id || p.id)));

    } catch (error) {
      console.error(error)
      setWishlist(new Set())
    }
  }

  useEffect(() => {
    fetchProducts(1, 20, false)
    fetchWishlist()
  }, [])

  // Toggle wishlist with backend update and refresh UI list
  const toggleWishlist = async (_id) => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login to modify your wishlist')
      return
    }
    try {
      const res = await fetch(`http://localhost:5000/api/wishlist/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId: _id }),
      })
      if (!res.ok) throw new Error('Failed to update wishlist')
      const data = await res.json()
      // Update wishlist state based on backend response
      const items = Array.isArray(data?.products) ? data.products : [];
      setWishlist(new Set(items.map(p => p._id || p.id)));
    } catch (error) {
      console.error(error)
      alert('Error updating wishlist')
    }
  }

  const calcDiscount = (orig, sale) => {
    if (!orig || orig <= sale) return 0
    return Math.round(((orig - sale) / orig) * 100)
  }

  const renderStars = (rating) => {
    const full = Math.floor(rating)
    const half = rating % 1 !== 0
    const empty = 5 - Math.ceil(rating)
    return [
      ...Array(full).fill().map((_, i) => <FiStar key={i} className="text-yellow-400 fill-current" />),
      half && <FiStar key="half" className="text-yellow-400" />,
      ...Array(empty).fill().map((_, i) => <FiStar key={`e${i}`} className="text-gray-300" />)
    ]
  }

  if (loading) return <div className="text-center p-6">Loading…</div>
  if (!products.length) return <div className="text-center p-6">No products found.</div>

  return (
    <>
      <div className="pt-5 px-5 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 h-98">
        {products.map(p => {
          const orig = p.originalPrice ?? p.original_price ?? 0
          const sale = p.price
          const disc = calcDiscount(orig, sale)

          return (
            <motion.div
              key={p._id || p.id}
              whileHover={{ y: -5, boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}
              className="relative bg-white rounded-lg shadow-sm hover:shadow-lg cursor-pointer"
              onClick={() => router.push(`/product/${p._id || p.id}`)}
            >
              {disc > 0 && (
                <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                  {disc}% OFF
                </div>
              )}
              <button
                onClick={e => { e.stopPropagation(); toggleWishlist(p._id || p.id) }}
                className="absolute top-2 right-2 bg-white p-1 rounded-full shadow"
              >
                <FiHeart className={wishlist.has(p._id || p.id) ? 'text-red-500' : 'text-gray-400'} />
              </button>
              <div className="relative h-80 w-full mt-6">
                <Image
                  src={p.images?.[0]?.url}
                  alt={p.name}
                  fill
                  className="object-contain p-1"
                  unoptimized={false}
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-medium line-clamp-2">{p.name}</h3>
                <div className="flex items-baseline mt-1 gap-2">
                  <span className="text-lg font-bold">₹{sale.toLocaleString('en-IN')}</span>
                  {disc > 0 && (
                    <span className="text-sm line-through text-gray-500">₹{orig.toLocaleString('en-IN')}</span>
                  )}
                </div>
                <div className="flex items-center mt-1 text-sm text-gray-500">
                  {renderStars(p.rating ?? p.avg_rating ?? 0)}
                  <span className="ml-1">({((p.rating ?? p.avg_rating) ?? 0).toFixed(1)})</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
      <div className=' flex justify-end mr-10'>
        <button
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded "
          onClick={() => {
            const nextPage = page + 1
            setPage(nextPage)
            fetchProducts(nextPage, 10, true)
          }}
        >
          Load More
        </button>
      </div>
    </>
  )
}
