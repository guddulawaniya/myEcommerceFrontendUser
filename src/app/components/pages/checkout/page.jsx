'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import AddressForm from '../../../components/form/addAddress/page'; // adjust path if needed
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    fetchCart();
    fetchAddresses();
  }, []);

  const fetchCart = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setCartItems(data.items || []);
  };

  const fetchAddresses = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/address`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setAddresses(data);

    const defaultAddr = data.find(addr => addr.isDefault);
    if (defaultAddr) setSelectedAddress(defaultAddr._id);
  };

  const saveAddressToDB = async (address) => {
    const token = localStorage.getItem("token");
    const method = address._id ? "PUT" : "POST";
    const url = address._id ? `${API_URL}/address/${address._id}` : `${API_URL}/address`;

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(address),
    });

    setEditingAddress(null);
    fetchAddresses();
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const discount = subtotal * 0;
    const delivery = subtotal > 1000 ? 0 : 50;
    const total = subtotal - discount + delivery;
    return { subtotal, discount, delivery, total };
  };

  const totals = calculateTotals();

  const proceedToPayment = () => {
    if (!selectedAddress) return alert("Please select a delivery address");
    router.push(`/payment?address=${selectedAddress}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* ADDRESS MODAL */}
      {editingAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-xl w-full p-5">
            <AddressForm
              address={editingAddress}
              onChange={(field, value) => setEditingAddress(prev => ({ ...prev, [field]: value }))}
              onSave={saveAddressToDB}
              onCancel={() => setEditingAddress(null)}
              onGeoFill={() => alert("Geo Location Coming Soon")}
            />
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* LEFT SIDE - ADDRESS + ITEMS */}
        <div className="lg:col-span-2 space-y-4">

          {/* ADDRESS SELECTION */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-3">Select Delivery Address</h2>

            {addresses.length === 0 && (
              <p className="text-gray-600 mb-2">No saved addresses.</p>
            )}

            {addresses.map(addr => (
              <label
                key={addr._id}
                className={`block border rounded p-3 mb-2 cursor-pointer ${
                  selectedAddress === addr._id ? "border-blue-600 bg-blue-50" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="address"
                  className="mr-2"
                  checked={selectedAddress === addr._id}
                  onChange={() => setSelectedAddress(addr._id)}
                />
                <span className="font-medium">
                  {addr.firstName} {addr.lastName} ({addr.addressType})
                </span>
                <p className="text-sm text-gray-600">{addr.contact}</p>
                <p className="text-sm text-gray-600">
                  {addr.address}, {addr.city}, {addr.state} - {addr.pinCode}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingAddress(addr);
                  }}
                  className="text-blue-600 text-sm mt-1 hover:underline"
                >
                  Edit
                </button>
              </label>
            ))}

            <button
              onClick={() => setEditingAddress({
                _id: null,
                firstName: "", lastName: "", contact: "",
                pinCode: "", address: "", city: "", district: "",
                state: "", landmark: "", alternateContact: "",
                country: "India", addressType: "Home", isDefault: false,
              })}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
            >
              + Add New Address
            </button>
          </div>

          {/* ORDER ITEMS */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-3">Order Summary</h2>

            {cartItems.map(item => (
              <div key={item._id} className="flex justify-between items-center border-b py-3">
                <div className="flex gap-3">
                  <Image
                    src={item.product.images?.[0]?.url || "/placeholder.png"}
                    alt="Product"
                    width={60}
                    height={60}
                    className="rounded"
                  />
                  <div>
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">₹{item.product.price * item.quantity}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - PRICE DETAILS */}
        <div className="bg-white p-4 rounded shadow h-fit">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Price Details</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totals.subtotal}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₹{totals.discount}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charges</span>
              <span>{totals.delivery === 0 ? "Free" : `₹${totals.delivery}`}</span>
            </div>
          </div>

          <div className="border-t mt-3 pt-3 flex justify-between font-semibold text-lg">
            <span>Total Amount</span>
            <span>₹{totals.total}</span>
          </div>

          <button
            onClick={proceedToPayment}
            className="bg-orange-600 w-full mt-4 py-3 text-white font-semibold rounded hover:bg-orange-700"
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
