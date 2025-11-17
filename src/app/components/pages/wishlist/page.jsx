"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FiStar, FiTrash2 } from "react-icons/fi";

export default function WishlistPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/wishlist", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();
      //console.log("==== RAW WISHLIST RESPONSE START ====");
      //console.log(JSON.stringify(data, null, 2));
      //console.log("==== RAW WISHLIST RESPONSE END ====");

      const items = Array.isArray(data?.products) ? data.products : [];
      setProducts(items);
    } catch (err) {
      console.error("Wishlist fetch error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/wishlist/remove", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId: id }),
      });

      const data = await res.json();
      const updated = Array.isArray(data?.products) ? data.products : [];
      setProducts(updated);
    } catch (err) {
      console.error("Remove wishlist error:", err);
    }
  };

  const renderStars = (rating = 0) => {
    const full = Math.floor(rating);
    const empty = 5 - full;
    return (
      <>
        {[...Array(full)].map((_, i) => (
          <FiStar key={i} className="text-yellow-400 fill-current" />
        ))}
        {[...Array(empty)].map((_, i) => (
          <FiStar key={"e" + i} className="text-gray-300" />
        ))}
      </>
    );
  };

  if (loading)
    return <div className="text-center p-6">Loading wishlist…</div>;

  if (!products || products.length === 0) {
    return (
      <div className="pt-40 flex flex-col items-center justify-center text-center px-4">
        <Image
          src="/empty-wishlist.png"
          alt="Empty Wishlist"
          width={260}
          height={260}
          className="mb-6"
        />
        <h2 className="text-2xl font-semibold mb-2">Empty Wishlist</h2>
        <p className="text-gray-500 mb-4">
          You have no items in your wishlist. Start adding!
        </p>
        <button
          onClick={() => router.push("/")}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Wishlist</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((p) => {
          // FIXED: Extract S3 URL correctly
          const imageObj = Array.isArray(p.images) ? p.images[0] : null;
          const imageUrl = imageObj?.url || p.image || "/placeholder.png";

          return (
            <div
              key={p._id}
              className="relative bg-white rounded-lg shadow-sm hover:shadow-lg cursor-pointer"
              onClick={() => router.push(`/product/${p._id}`)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromWishlist(p._id);
                }}
                className="absolute top-2 right-2 bg-white p-1 rounded-full shadow"
              >
                <FiTrash2 className="text-red-500" />
              </button>

              <div className="relative h-40 w-full mt-6">
                <Image
                  src={imageUrl}
                  alt={p.name}
                  fill
                  className="object-contain p-4"
                  unoptimized
                />
              </div>

              <div className="p-3">
                <h3 className="text-sm font-medium line-clamp-2">{p.name}</h3>

                <div className="flex items-baseline mt-1 gap-2">
                  <span className="text-lg font-bold">
                    ₹{p.price?.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center mt-1 text-sm text-gray-500">
                  {renderStars(p.rating ?? p.avg_rating ?? 0)}
                  <span className="ml-1">
                    ({(p.rating ?? p.avg_rating ?? 0).toFixed(1)})
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
