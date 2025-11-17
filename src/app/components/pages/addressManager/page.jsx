'use client'
import React, { useState, useEffect } from 'react';
import AddressForm from '../../../components/form/addAddress/page';

const API_URL = 'http://localhost:5000/api';


const defaultAddressData = {
  _id: null,
  firstName: '',
  lastName: '',
  contact: '',
  pinCode: '',
  address: '',
  city: '',
  district: '',
  state: '',
  landmark: '',
  alternateContact: '',
  country: 'India',
  addressType: 'Home',
  isDefault: false,
};

export default function AddressManager() {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await fetch(`${API_URL}/address`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setAddresses(data);

    const defaultAddr = data.find(a => a.isDefault);
    if (defaultAddr) setSelectedAddressId(defaultAddr._id);
  };

  const saveAddressToDB = async (address) => {
    const token = localStorage.getItem("token");
    const method = address._id ? "PUT" : "POST";
    const url = address._id
      ? `${API_URL}/address/${address._id}`
      : `${API_URL}/address`;

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(address),
    });

    return res.json();
  };

  const deleteAddressFromDB = async (id) => {
    const token = localStorage.getItem("token");
    if (!confirm("Delete this address?")) return;

    await fetch(`${API_URL}/address/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchAddresses();
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    console.log("➡ SAVE BUTTON CLICKED"); 
    await saveAddressToDB(editingAddress);
      console.log("➡ Address sent to backend:", editingAddress);
    setEditingAddress(null);
    fetchAddresses();
  };

  const onInputChange = (field, value) => {
    setEditingAddress(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => setEditingAddress({ ...defaultAddressData });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 mt-20">
      <h2 className="text-2xl font-bold">Manage Addresses</h2>

      <div className="space-y-4">
        {addresses.length === 0 && <p>No saved addresses yet.</p>}
        
        {addresses.map((addr) => (
          <div
            key={addr._id}
            className={`p-4 border rounded-md flex justify-between items-center cursor-pointer ${
              selectedAddressId === addr._id ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
            }`}
            onClick={() => setSelectedAddressId(addr._id)}
          >
            <div>
              <p className="font-semibold">
                {addr.firstName} {addr.lastName} ({addr.addressType})
              </p>
              <p>{addr.contact}</p>
              <p>{addr.address}, {addr.city}, {addr.state} {addr.pinCode}, {addr.country}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={(e) => { e.stopPropagation(); setEditingAddress(addr); }}
                className="text-blue-600 hover:underline text-sm"
              >
                Edit
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); deleteAddressFromDB(addr._id); }}
                className="text-red-600 hover:underline text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {!editingAddress && (
        <button
          onClick={resetForm}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Add Address
        </button>
      )}

      {editingAddress && (
        <AddressForm
          address={editingAddress}
          onChange={onInputChange}
          onSave={saveAddress}
          onCancel={() => setEditingAddress(null)}
          onGeoFill={() => alert("Location auto-fill coming soon")}
        />
      )}
    </div>
  );
}
