'use client'
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function RecentlyViewed({ userId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!userId) return;

    axios.get(`/api/recently-viewed/${userId}`)
      .then(res => {
        setProducts(res.data);
      })
      .catch(console.error);
  }, [userId]);

  if (products.length === 0) return <p>No recently viewed items.</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Recently Viewed</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(prod => (
          <div key={prod._id} className="border rounded p-3 shadow-sm hover:shadow-md transition cursor-pointer">
            <img src={prod.image} alt={prod.name} className="h-32 w-full object-contain mb-2" />
            <div className="text-sm font-medium">{prod.name}</div>
            <div className="text-blue-700 font-bold">₹{prod.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
