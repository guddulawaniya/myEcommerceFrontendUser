// src/app/cart/page.jsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ShieldCheckIcon, TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import LoginModal from '../../form/login/page';

 

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
   const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const [loginOpen, setLoginOpen] = useState(false);

  const router = useRouter();

  //const { openLogin } = LoginModal();


  // Your Node.js backend base URL
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Fetch cart data on component mount
  useEffect(() => {
    fetchCartData();
    getUserInfo();
    fetchAddresses();
  }, []);

  const getUserInfo = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        //router.push('/login');

        setLoginOpen(true);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const userData = await response.json();
        setUserInfo(userData);
      } else if (response.status === 401) {
        localStorage.removeItem('token');
        //router.push('/login');

        setLoginOpen(true);
      }
    } catch (error) {
      console.error('Error fetching user info:', error);
    }
  };

  const fetchCartData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        
        setLoginOpen(true);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/cart`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          //router.push('/login');

          setLoginOpen(true);
          return;
        }
        throw new Error('Failed to fetch cart data');
      }

      const data = await response.json();
      console.log(data);
      setCartItems(data.items || []);
    } catch (error) {
      setError(error.message);
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/cart/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          quantity: newQuantity,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          //router.push('/login');

          setLoginOpen(true);
          return;
        }
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update quantity');
      }

      const updatedCart = await response.json();
      setCartItems(updatedCart.items);
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/cart/remove`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          //router.push('/login');

          setLoginOpen(true);
          return;
        }
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to remove item');
      }

      const updatedCart = await response.json();
      setCartItems(updatedCart.items);
    } catch (error) {
      console.error('Error removing item:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const fetchAddresses = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE_URL}/address`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setAddresses(data || []);
  };

  const clearCart = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/cart/clear`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
         // router.push('/login');

         setLoginOpen(true);
          return;
        }
        throw new Error('Failed to clear cart');
      }

      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal > 2500 ? 0 : 50;
    const tax = Math.round(subtotal * 0.1); // 10% tax
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={fetchCartData}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const totals = calculateTotals();

  return (
    <div className="min-h-screen bg-gray-50">
      <LoginModal
         isOpen={loginOpen}
         onClose={() => setLoginOpen(false)}
      />

      {/* Address Section */}
          <div className="bg-white p-4 rounded-md shadow-sm border">
            <h2 className="font-semibold text-gray-700 mb-3">Select Delivery Address</h2>

            {addresses.map((addr) => (
              <label key={addr._id} className="flex items-start gap-2 p-3 border rounded-md mb-2 cursor-pointer">
                <input
                  type="radio"
                  name="address"
                  onChange={() => setSelectedAddress(addr)}
                />
                <div>
                  <p className="font-medium">{addr.fullName} - {addr.phone}</p>
                  <p className="text-sm text-gray-600">
                    {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                </div>
              </label>
            ))}

            <button className="mt-2 text-blue-600 flex items-center text-sm font-medium">
              <PlusIcon className="w-4 h-4 mr-1" /> Add New Address
            </button>
          </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add some items to get started</p>
            <button
              onClick={() => router.push('/components/pages/products')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item._id} className="bg-white rounded-lg shadow-sm p-6 border">
                  <div className="flex items-start space-x-4">
                    
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <Image
                        src={item.product.images?.[0]?.url || '/placeholder.png'}
                        alt={item.product.name}
                        width={120}
                        height={120}
                        className="object-cover rounded-lg"
                      />

                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {item.product.name}
                      </h3>
                      
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {item.product.description}
                      </p>
                      
                      {item.product.category && (
                        <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs mb-3">
                          {item.product.category}
                        </span>
                      )}
                      
                      {/* Stock Status */}
                      <div className="mb-3">
                        {item.product.stock > 0 ? (
                          <span className="text-green-600 text-sm font-medium">In Stock ({item.product.stock} left)</span>
                        ) : (
                          <span className="text-red-600 text-sm font-medium">Out of Stock</span>
                        )}
                      </div>
                      
                      {/* Price */}
                      <div className="flex items-center space-x-2 mb-4">
                        <span className="text-xl font-bold text-gray-900">
                          {formatPrice(item.product.price)}
                        </span>
                        {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                          <>
                            <span className="text-sm text-gray-500 line-through">
                              {formatPrice(item.product.originalPrice)}
                            </span>
                            <span className="text-sm text-green-600 font-medium">
                              {Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100)}% Off
                            </span>
                          </>
                        )}
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <MinusIcon className="w-4 h-4" />
                          </button>
                          <span className="font-medium text-lg px-3">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <PlusIcon className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.product._id)}
                          className="flex items-center space-x-1 text-red-600 hover:text-red-800 font-medium"
                        >
                          <TrashIcon className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 border sticky top-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className={totals.shipping === 0 ? 'text-green-600' : ''}>
                      {totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>{formatPrice(totals.tax)}</span>
                  </div>
                  
                  <hr className="border-gray-200" />
                  
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(totals.total)}</span>
                  </div>
                </div>

                {totals.subtotal < 500 && (
                  <p className="text-sm text-amber-600 mt-3 p-3 bg-amber-50 rounded-md">
                    Add {formatPrice(500 - totals.subtotal)} more for free shipping!
                  </p>
                )}

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => router.push('/checkout')}
                    disabled={cartItems.some(item => item.product.stock === 0)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    Proceed to Checkout
                  </button>
                  
                  <button
                    onClick={() => router.push('/products')}
                    className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>

                {/* Security Badge */}
                <div className="mt-6 flex items-center space-x-2 text-sm text-gray-600">
                  <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                  <span>Secure checkout guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
