'use client';
import { useRouter } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import LoginModal from '../../components/form/login/page';


export default function ProductDetail({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  

  const [loginOpen, setLoginOpen] = useState(false);


  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await res.json();
        setProd(data);
        setSelectedImage(data.images?.[0] || null);
        setSelectedColor(data.colors?.[0] || null);
      } catch {
        router.replace('/products');
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id, router]);

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (!prod) return null;

  const discount = prod.original_price > prod.price
    ? Math.round(((prod.original_price - prod.price) / prod.original_price) * 100)
    : 0;

  // Check if size is in stock
  const getSizeStock = (size) => {
    return prod.sizeStock?.[size] || Math.floor(Math.random() * 20); // Mock stock for demo
  };

  const isSizeInStock = (size) => {
    return getSizeStock(size) > 0;
  };

  // Mock color variants - you can replace with actual data
  const colorVariants = [
    { name: 'Maroon', image: selectedImage, color: '#8B0000' },
    { name: 'Navy', image: selectedImage, color: '#000080' },
    { name: 'Black', image: selectedImage, color: '#000000' },
    { name: 'Grey', image: selectedImage, color: '#808080' },
    { name: 'White', image: selectedImage, color: '#FFFFFF' },
    { name: 'Green', image: selectedImage, color: '#008000' },
  ];

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function handleAddToCart( product) {
  const token = localStorage.getItem('token');
  if (!token) {
    // show login modal or route to login
     setLoginOpen(true);
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
       'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ productId: product._id, quantity: 1 }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('token');
        //router.push('/login');

        setLoginOpen(true);
        return;
      }
      throw new Error('Failed to add to cart');
    }

    // You can trigger re-fetch of cart or show feedback
    alert(`${product.name} added to cart!`);
    // Optionally, re-fetch the cart in the parent if updated
     fetchCartData();
  } catch (error) {
    alert('Error adding to cart: ' + error.message);
  }
}


  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            <span className="text-gray-900">{prod.brand || 'TRIPR'}</span>
          </div>
        </div>
      </div>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Images */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex gap-4">
              {/* Thumbnail column */}
              <div className="flex flex-col gap-2 w-16">
                {prod.images?.slice(0, 4).map((img, index) => (
                  <button
                    key={img}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 border-2 rounded ${
                      selectedImage === img ? 'border-blue-500' : 'border-gray-200'
                    } overflow-hidden hover:border-blue-400`}
                  >
                    <Image
                      src={`http://localhost:5000/api/uploads/products/${img}`}
                      alt={`View ${index + 1}`}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                      unoptimized
                    />
                  </button>
                ))}
              </div>

              {/* Main image */}
              <div className="flex-1 h-9/10 w-full">
                <div className="relative w-full aspect-square bg-gray-50 rounded-lg overflow-hidden">
                  {selectedImage && (
                    <Image
                      src={`http://localhost:5000/api/uploads/products/${selectedImage}`}
                      alt={prod.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <button  onClick={() => handleAddToCart(prod)}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded font-medium transition-colors">
                🛒 ADD TO CART
              </button>
              <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 px-6 rounded font-medium transition-colors">
                ⚡ BUY NOW
              </button>
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="space-y-4">
            {/* Brand and Title */}
            <div>
              <p className="text-gray-600 text-sm font-medium">{prod.brand || 'TRIPR'}</p>
              <h1 className="text-lg font-normal text-gray-800 mt-1">{prod.name}</h1>
            </div>

            {/* Special Price Label */}
            <div className="inline-block bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">
              Special price
            </div>

            {/* Price Section */}
            <div className="flex items-baseline gap-3"> 
              <span className="text-2xl font-medium text-gray-900">
                ₹{prod?.price !== undefined ? prod.price.toLocaleString("en-IN") : "—"}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-base text-gray-500 line-through">
                    ₹{prod.original_price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-green-600 font-medium">
                    {discount}% off
                  </span>
                </>
              )}
            </div>

            {/* Rating and Reviews */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm">
                <span className="font-semibold">{prod?.avg_rating !== undefined ? prod.avg_rating.toFixed(1) : "0.0"}</span>
                <svg className="w-3 h-3 ml-1 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              </div>
              <span className="text-blue-600 text-sm underline cursor-pointer">
                {(prod.total_reviews || 0).toLocaleString()} ratings and {prod.review_count || 0} reviews
              </span>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-medium text-gray-800 mb-3">Color</h3>
              <div className="grid grid-cols-6 gap-2 max-w-xs">
                {colorVariants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(variant.name)}
                    className={`relative w-12 h-16 border-2 rounded overflow-hidden ${
                      selectedColor === variant.name ? 'border-blue-500' : 'border-gray-200'
                    } hover:border-blue-400`}
                  >
                    <Image
                      src={`http://localhost:5000/api/uploads/products/${variant.image}`}
                      alt={variant.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div 
                      className="absolute inset-0 opacity-20"
                      style={{ backgroundColor: variant.color }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-800">Size</h3>
                <button className="text-pink-600 text-sm font-medium hover:underline">
                  Size Chart
                </button>
              </div>
              
              <div className="flex gap-2">
                {['S', 'M', 'L', 'XL', 'XXL'].map(size => {
                  const inStock = isSizeInStock(size);
                  return (
                    <button
                      key={size}
                      onClick={() => inStock && setSelectedSize(size)}
                      disabled={!inStock}
                      className={`
                        w-12 h-10 border rounded text-sm font-medium transition-all
                        ${selectedSize === size && inStock
                          ? 'border-pink-600 text-pink-600 bg-pink-50'
                          : inStock
                            ? 'border-gray-300 text-gray-700 hover:border-gray-400'
                            : 'border-gray-200 text-gray-400 bg-gray-100 cursor-not-allowed line-through'
                        }
                      `}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Coupons Section */}
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-medium text-gray-800 mb-2">Coupons for you</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <div>
                    <span className="font-medium">Special Price</span>
                    <span className="text-gray-600 ml-1">Get extra 20% off upto ₹20 on 20 item(s)</span>
                    <button className="text-blue-600 ml-1 font-medium">T&C</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Offers */}
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-medium text-gray-800 mb-2">Available offers</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <div>
                    <span className="font-medium">Bank Offer</span>
                    <span className="text-gray-600 ml-1">5% cashback on Flipkart Axis Bank Credit Card upto ₹4,000</span>
                    <button className="text-blue-600 ml-1 font-medium">T&C</button>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <div>
                    <span className="font-medium">Bank Offer</span>
                    <span className="text-gray-600 ml-1">5% cashback on Flipkart SBI Credit Card upto ₹4,000</span>
                    <button className="text-blue-600 ml-1 font-medium">T&C</button>
                  </div>
                </div>
                <button className="text-blue-600 font-medium text-sm">+9 more offers</button>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-white border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-medium text-gray-800">Deliver to</p>
                  <p className="text-sm text-gray-600">Chandrapura - 833102</p>
                </div>
              </div>
              <div className="text-sm text-gray-700 space-y-1">
                <p>✓ Cash on Delivery available</p>
                <p>Services: ✓ Cash on Delivery available</p>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
}
