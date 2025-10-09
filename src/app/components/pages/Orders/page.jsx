'use client';

import { useEffect, useState } from 'react';

function OrderCard({ order }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6 flex flex-col md:flex-row items-center">
      <img src={order.product.image} alt={order.product.title} className="w-28 h-28 object-contain border rounded-md mr-6" />
      <div className="flex-1">
        <div className="font-semibold text-lg">{order.product.title}</div>
        <div className="text-gray-500 text-sm">Order ID: {order._id}</div>
        <div className="text-gray-600 mt-2">Price: ₹{order.product.price}</div>
        <div className="text-gray-600">Quantity: {order.quantity}</div>
        <div className="mt-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium
            ${order.status === 'Delivered' ? 'bg-green-200 text-green-800' :
              order.status === 'Shipped' ? 'bg-blue-100 text-blue-600' :
              order.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
            }
          `}>
            {order.status}
          </span>
          <span className="text-xs text-gray-400 ml-4">{new Date(order.updatedAt).toLocaleString()}</span>
        </div>
        <div className="mt-4 flex gap-3">
          {order.status !== 'Cancelled' && (
            <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={() => alert('Cancel API here')}>
              Cancel
            </button>
          )}
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => alert('Track order API here')}>
            Track
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            onClick={() => alert('Order Details')}>
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      try {
        const token = localStorage.getItem("token"); // Auth token from login
        const res = await fetch('http://localhost:5000/api/orders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setOrders(data.orders || []);
      } catch {
        setOrders([]);
      }
      setLoading(false);
    }
    fetchOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto my-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">My Orders</h1>
      {loading ? (
        <div className="text-center py-20 text-xl text-gray-500">Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-lg text-gray-500">
          No orders found. Start shopping now!
        </div>
      ) : (
        orders.map(order => (
          <OrderCard key={order._id} order={order} />
        ))
      )}
    </div>
  );
}
