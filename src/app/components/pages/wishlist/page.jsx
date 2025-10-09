'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { FiStar, FiTrash2 } from 'react-icons/fi'

export default function WishlistPage() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWishlist = async () => {
      const saved = JSON.parse(localStorage.getItem('wishlist') || '[]')
      if (!saved.length) {
        setProducts([])
        setLoading(false)
        return
      }

      try {
        const token = localStorage.getItem('authToken')
        const res = await fetch(`http://localhost:5000/api/products?ids=${saved.join(',')}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        })
        const data = await res.json()
        setProducts(data.products || [])
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [])

  const removeFromWishlist = (id) => {
    const saved = new Set(JSON.parse(localStorage.getItem('wishlist') || '[]'))
    saved.delete(id)
    localStorage.setItem('wishlist', JSON.stringify([...saved]))
    setProducts(prev => prev.filter(p => p._id !== id))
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

  if (loading) return <div className="text-center p-6">Loading wishlist…</div>
//  if (!products.length) return <div className="text-center p-6">Your wishlist is empty.</div>

if (!products.length) {
  return (
    <div className=" pt-40 flex flex-col items-center justify-center py-16 text-center">
      <Image
        src="/empty-wishlist.png" // Make sure this image is placed in your /public folder
        alt="Empty Wishlist"
        width={300}
        height={300}
        className="mb-6"
      />
      <h2 className="text-2xl font-semibold mb-2">Empty Wishlist</h2>
      <p className="text-gray-500 mb-4">You have no items in your wishlist. Start adding!</p>
      <button
        onClick={() => router.push('/')}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Browse Products
      </button>
    </div>
  )
}

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Wishlist</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map(p => (
          <div
            key={p._id}
            className="relative bg-white rounded-lg shadow-sm hover:shadow-lg cursor-pointer"
            onClick={() => router.push(`/product/${p._id}`)}
          >
            <button
              onClick={e => { e.stopPropagation(); removeFromWishlist(p._id) }}
              className="absolute top-2 right-2 bg-white p-1 rounded-full shadow"
            >
              <FiTrash2 className="text-red-500" />
            </button>
            <div className="relative h-40 w-full mt-6">
              <Image
                src={
                  p.images?.[0]
                    ? `http://localhost:5000/api/uploads/products/${p.images[0]}`
                    : p.image || '/placeholder.png'
                }
                alt={p.name}
                fill
                className="object-contain p-4"
                unoptimized
              />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-medium line-clamp-2">{p.name}</h3>
              <div className="flex items-baseline mt-1 gap-2">
                <span className="text-lg font-bold">₹{p.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center mt-1 text-sm text-gray-500">
                {renderStars(p.rating ?? p.avg_rating ?? 0)}
                <span className="ml-1">({((p.rating ?? p.avg_rating) ?? 0).toFixed(1)})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}