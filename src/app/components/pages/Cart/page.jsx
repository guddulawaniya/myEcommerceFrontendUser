'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ShieldCheckIcon, TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import LoginModal from '../../form/login/page';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);
  const [error, setError] = useState(null);

  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchCart();
    fetchAddresses();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoginOpen(true);
      return false;
    }
    return token;
  };

  const fetchCart = async () => {
    const token = checkAuth();
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to load cart");
      const data = await res.json();
      setCartItems(data.items || []);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAddresses = async () => {
    const token = checkAuth();
    if (!token) return;

    const res = await fetch(`${API_BASE_URL}/address`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    setAddresses(data || []);
  };

  // Update quantity using cartItemId
  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) return;
    const token = checkAuth();
    if (!token) return;

    const res = await fetch(`${API_BASE_URL}/cart/update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ cartItemId, quantity }),
    });

    if (!res.ok) return alert("Failed to update quantity");

    const data = await res.json();
    setCartItems(data.items);
  };

  // Remove item
  const removeItem = async (cartItemId) => {
    const token = checkAuth();
    if (!token) return;

    const res = await fetch(`${API_BASE_URL}/cart/remove`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ cartItemId }),
    });

    if (!res.ok) return alert("Failed to remove item");

    const data = await res.json();
    setCartItems(data.items);
  };

  const clearCart = async () => {
    const token = checkAuth();
    if (!token) return;

    await fetch(`${API_BASE_URL}/cart/clear`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCartItems([]);
  };

  const formatPrice = (p) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(p || 0);

  const totals = cartItems.reduce(
    (acc, item) => {
      const price = item.product.onSale ? item.product.discountPrice : item.product.price;
      acc.subtotal += price * item.quantity;
      return acc;
    },
    { subtotal: 0 }
  );

  totals.shipping = totals.subtotal > 1000 ? 0 : 50;
  totals.tax = Math.round(totals.subtotal * 0.1);
  totals.total = totals.subtotal + totals.shipping + totals.tax;

  if (loading) return <div className="p-10 text-center text-lg">Loading cart...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />

      <div className="max-w-6xl mx-auto space-y-6">

        {/* Address Selector */}
        <div className="bg-white p-4 rounded-md shadow-sm border">
          <h2 className="font-semibold text-gray-700 mb-3">Select Delivery Address</h2>

          {addresses.length === 0 ? (
            <p className="text-sm text-gray-500 mb-2">No saved addresses yet.</p>
          ) : (
            addresses.map((addr) => (
              <label key={addr._id} className="flex items-start gap-2 p-3 border rounded-md mb-2 cursor-pointer">
                <input
                  type="radio"
                  name="address"
                  onChange={() => setSelectedAddress(addr)}
                  checked={selectedAddress?._id === addr._id}
                />
                <div>
                  <p className="font-medium">{addr.fullName} - {addr.phone}</p>
                  <p className="text-sm text-gray-600">
                    {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                </div>
              </label>
            ))
          )}

          <button
            onClick={() => router.push("/account/address")}
            className="mt-2 text-blue-600 flex items-center text-sm font-medium"
          >
            + Add New Address
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-14 bg-white border rounded-md">
                <p className="text-4xl mb-3">🛒</p>
                <p className="text-gray-600 mb-4">Your cart is empty</p>
                <button
                  onClick={() => router.push('/products')}
                  className="bg-blue-600 text-white px-5 py-2 rounded-md"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item._id} className="bg-white border p-4 rounded-md flex gap-4">
                  <Image
                    src={item.product.images?.[0]?.url || "/placeholder.png"}
                    width={110}
                    height={110}
                    className="rounded-md object-cover"
                    alt={item.product.name}
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.product.name}</h3>

                    {item.selectedVariant && (
                      <p className="text-sm text-gray-600">
                        Size: {item.selectedVariant.size} | Color: {item.selectedVariant.color}
                      </p>
                    )}

                    <p className="font-semibold text-blue-600 mt-2">
                      {formatPrice(item.product.price)}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="p-2 border rounded"
                        disabled={item.quantity <= 1}
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>

                      <span className="font-medium">{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-2 border rounded"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => removeItem(item._id)}
                        className="text-red-600 flex items-center gap-1 ml-auto"
                      >
                        <TrashIcon className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            {cartItems.length > 0 && (
              <button onClick={clearCart} className="text-red-600 text-sm">Clear Cart</button>
            )}
          </div>

          {/* Summary */}
          <div className="bg-white border p-6 rounded-md h-fit sticky top-6">
            <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</span></div>
              <div className="flex justify-between"><span>Tax (10%)</span><span>{formatPrice(totals.tax)}</span></div>

              <hr />

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
            </div>

            <button
              onClick={() => router.push('/components/pages/checkout')}
              className="w-full bg-blue-600 text-white py-3 rounded-md mt-5"
              disabled={!selectedAddress}
            >
              Proceed to Checkout
            </button>

            {!selectedAddress && (
              <p className="text-xs text-red-500 mt-2">Please select an address.</p>
            )}

            <div className="flex items-center gap-2 mt-3 text-gray-600 text-xs">
              <ShieldCheckIcon className="w-5 h-5 text-green-600" />
              100% Secure Payments
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
