'use client';
import { useRouter } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import LoginModal from '../../components/form/login/page';

export default function ProductDetail({ params }) {
  const router = useRouter();
  //const [id, setId] = useState(null);
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  // Extract ID from params
  const { id } = use(params);

  // Fetch product when ID is available
  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      try {
        console.log('Fetching product with ID:', id);
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        
        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }
        
        const response = await res.json();
        console.log('API Response:', response);
        
        // Extract the actual product data from the response
        const data = response.data || response;
        console.log('Product data:', data);
        
        setProd(data);
        
        if (data.images && data.images.length > 0) {
          setSelectedImage(data.images[0]?.url || null);
        }
        
        if (data.variants && data.variants.length > 0) {
          setSelectedColor(data.variants[0]?.color || null);
          setSelectedSize(data.variants[0]?.size || null);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        router.replace('/products');
      } finally {
        setLoading(false);
      }
    }
    
    fetchProduct();
  }, [id, router]);

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (!prod) return null;

  // Calculate discount percentage
  const discount = prod.onSale && prod.price && prod.discountPrice
    ? Math.round(((prod.price - prod.discountPrice) / prod.price) * 100)
    : 0;

  // Get unique sizes from variants
  const getAvailableSizes = () => {
    if (prod.variants && Array.isArray(prod.variants) && prod.variants.length > 0) {
      const sizes = [...new Set(prod.variants.map(v => v?.size).filter(Boolean))];
      return sizes;
    }
    return [];
  };

  // Get unique colors from variants
  const getColorVariants = () => {
    if (prod.variants && Array.isArray(prod.variants) && prod.variants.length > 0) {
      const colors = [...new Set(prod.variants.map(v => v?.color).filter(Boolean))];
      return colors.map(color => ({
        name: color,
        image: prod.images?.[0]?.url,
      }));
    }
    return [];
  };

  // Check if specific size is in stock
  const isSizeInStock = (size) => {
    const variant = prod.variants?.find(v => v?.size === size && v?.color === selectedColor);
    return variant && variant.stock > 0;
  };

  // Get stock for selected size and color
  const getSelectedVariantStock = () => {
    const variant = prod.variants?.find(v => v?.size === selectedSize && v?.color === selectedColor);
    return variant?.stock || 0;
  };

  const colorVariants = getColorVariants();
  const availableSizes = getAvailableSizes();

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  async function handleAddToCart(product) {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoginOpen(true);
      return;
    }

    if (availableSizes.length > 0 && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (colorVariants.length > 0 && !selectedColor) {
      alert('Please select a color');
      return;
    }

    if (!isSizeInStock(selectedSize)) {
      alert('Selected size is out of stock');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1,
          size: selectedSize,
          color: selectedColor,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          setLoginOpen(true);
          return;
        }
        throw new Error('Failed to add to cart');
      }

      alert(`${product.name} added to cart!`);
    } catch (error) {
      alert('Error adding to cart: ' + error.message);
    }
  }

  return (
    <div className="bg-gray-50 min-h-screen mt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            {/*<span className="text-gray-900">{prod.brand || 'MRIGKS'}</span> */}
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
                {prod.images && prod.images.length > 0 && prod.images.slice(0, 4).map((img, index) => (
                  <button
                    key={img._id?.$oid || index}
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-16 h-16 border-2 rounded ${
                      selectedImage === img.url ? 'border-blue-500' : 'border-gray-200'
                    } overflow-hidden hover:border-blue-400`}
                  >
                    <Image
                      src={img.url || ''}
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
              <div className="flex-1 w-full h-auto">
                <div className="relative w-full h-64 md:h-96 lg:h-[600px] rounded-lg overflow-hidden">
                  {selectedImage ? (
                    <Image
                      src={selectedImage}
                      alt={prod.name || 'Product'}
                      fill
                      className="object-cover"
                      unoptimized
                      priority
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No image available
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => handleAddToCart(prod)}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded font-medium transition-colors"
              >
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
              <p className="text-gray-600 text-sm font-medium">{prod.brand || 'MRIGKS'}</p>
              <h1 className="text-lg font-normal text-gray-800 mt-1">{prod.name || 'Product'}</h1>
            </div>

            {/* Special Price Label - Only if on sale */}
            {prod.onSale && discount > 0 && (
              <div className="inline-block bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">
                Special price
              </div>
            )}

            {/* Price Section */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-medium text-gray-900">
                ₹{(prod.discountPrice || prod.price) ? (prod.discountPrice || prod.price).toLocaleString('en-IN') : '—'}
              </span>
              {discount > 0 && prod.price ? (
                <>
                  <span className="text-base text-gray-500 line-through">
                    ₹{prod.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-green-600 font-medium">{discount}% off</span>
                </>
              ) : null}
            </div>

            {/* Rating and Reviews */}
            {(prod.averageRating >= 0 || prod.reviewCount >= 0) && (
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm">
                  <span className="font-semibold">
                    {prod.averageRating ? prod.averageRating.toFixed(1) : '0.0'}
                  </span>
                  <svg className="w-3 h-3 ml-1 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                </div>
                <span className="text-blue-600 text-sm underline cursor-pointer">
                  {(prod.reviewCount || 0).toLocaleString()} reviews
                </span>
              </div>
            )}

            {/* Color Selection - Only if color variants exist */}
            {colorVariants.length > 1 && (
              <div>
                <h3 className="font-medium text-gray-800 mb-3">
                  Color {selectedColor && <span className="text-gray-600 font-normal text-sm ml-2">({selectedColor})</span>}
                </h3>
                <div className="grid grid-cols-6 gap-2 max-w-xs">
                  {colorVariants.map((variant, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(variant.name)}
                      className={`relative w-12 h-16 border-2 rounded overflow-hidden ${
                        selectedColor === variant.name ? 'border-blue-500' : 'border-gray-200'
                      } hover:border-blue-400 transition-all`}
                      title={variant.name}
                    >
                      {variant.image ? (
                        <Image
                          src={variant.image}
                          alt={variant.name || 'Color variant'}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                          {variant.name}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection - Only if size variants exist */}
            {availableSizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-800">
                    Size {selectedSize && <span className="text-gray-600 font-normal text-sm ml-2">({selectedSize})</span>}
                  </h3>
                  <button className="text-pink-600 text-sm font-medium hover:underline">
                    Size Chart
                  </button>
                </div>

                <div className="flex gap-2 flex-wrap">
                  {availableSizes.map((size) => {
                    const inStock = prod.variants?.some(v => v?.size === size && v?.stock > 0);

                    return (
                      <button
                        key={size}
                        onClick={() => inStock && setSelectedSize(size)}
                        disabled={!inStock}
                        className={`
                          w-12 h-10 border rounded text-sm font-medium transition-all relative
                          ${
                            selectedSize === size && inStock
                              ? 'border-pink-600 text-pink-600 bg-pink-50'
                              : inStock
                              ? 'border-gray-300 text-gray-700 hover:border-gray-400'
                              : 'border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed'
                          }
                        `}
                      >
                        <span className={!inStock ? 'line-through' : ''}>{size}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {availableSizes.length} size{availableSizes.length !== 1 ? 's' : ''} available
                </p>
              </div>
            )}

            {/* Stock Status */}
            {selectedSize && selectedColor && getSelectedVariantStock() > 0 && (
              <div className="text-sm text-green-600 font-medium">
                ✓ {getSelectedVariantStock()} in stock
              </div>
            )}

            {/* Delivery Info */}
            <div className="bg-white border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Delivery</p>
                  <p className="text-sm text-gray-600">Enter pincode to check delivery</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline">
                  Check
                </button>
              </div>
              <div className="text-sm text-gray-700 space-y-1">
                <p>✓ Cash on Delivery available</p>
                <p>✓ Free delivery on orders above ₹500</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
