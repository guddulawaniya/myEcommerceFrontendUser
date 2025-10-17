'use client'
import React, { useState, useEffect } from 'react';
import AddressForm from '../../../components/form/addAddress/page';



const defaultAddressData = {
  id: null,
  label: '',
  name: '',
  phone: '',
  zip: '',
  locality: '',
  street: '',
  city: '',
  state: '',
  landmark: '',
  alternatePhone: '',
  country: 'India',
  isDefault: false,
};

export default function AddressManager() {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('userAddresses') || '[]');
    setAddresses(saved);
    const defaultAddr = saved.find((a) => a.isDefault);
    if (defaultAddr) setSelectedAddressId(defaultAddr.id);
  }, []);

  useEffect(() => {
    localStorage.setItem('userAddresses', JSON.stringify(addresses));
  }, [addresses]);

  const resetForm = () => setEditingAddress({ ...defaultAddressData, id: Date.now() });

  const saveAddress = (e) => {
    e.preventDefault();
    const { id, isDefault } = editingAddress;
    setAddresses((prev) => {
      let updated;
      if (prev.find((addr) => addr.id === id)) {
        updated = prev.map((addr) => (addr.id === id ? editingAddress : addr));
      } else {
        updated = [...prev, editingAddress];
      }
      if (isDefault) {
        updated = updated.map((addr) =>
          addr.id === id ? { ...addr, isDefault: true } : { ...addr, isDefault: false }
        );
        setSelectedAddressId(id);
      }
      return updated;
    });
    setEditingAddress(null);
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
    if (selectedAddressId === id) setSelectedAddressId(null);
  };

  const markDefault = (id) => {
    setAddresses((prev) =>
      prev.map((addr) =>
        addr.id === id ? { ...addr, isDefault: true } : { ...addr, isDefault: false }
      )
    );
    setSelectedAddressId(id);
  };

  const selectAddress = (id) => setSelectedAddressId(id);

  const geoFill = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setEditingAddress((prev) => ({
          ...prev,
          street: `Lat: ${pos.coords.latitude}`,
          city: `Lon: ${pos.coords.longitude}`,
        }));
      },
      () => alert('Unable to retrieve location.')
    );
  };

  const onInputChange = (field, value) => {
    setEditingAddress((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 mt-20">
      <h2 className="text-2xl font-bold">Manage Addresses</h2>

      <div className="space-y-4">
        {addresses.length === 0 && <p>No saved addresses yet.</p>}
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`p-4 border rounded-md flex justify-between items-center cursor-pointer ${
              selectedAddressId === addr.id ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
            }`}
            onClick={() => selectAddress(addr.id)}
          >
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold">{addr.label || 'No Label'}</span>
                {addr.isDefault && (
                  <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded">
                    Default
                  </span>
                )}
              </div>
              <p>
                {addr.name} | {addr.phone}
              </p>
              <p>
                {addr.street}, {addr.locality && `${addr.locality}, `}
                {addr.city}, {addr.state} {addr.zip}, {addr.country}
              </p>
            </div>
            <div className="space-x-2">
              {!addr.isDefault && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markDefault(addr.id);
                  }}
                  className="text-green-600 hover:underline text-sm"
                >
                  Make Default
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingAddress(addr);
                }}
                className="text-blue-600 hover:underline text-sm"
              >
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Delete this address?')) deleteAddress(addr.id);
                }}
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
          onGeoFill={geoFill}
        />
      )}

      {/* Checkout Selected Address Summary */}
      {selectedAddressId && (
        <div className="border p-4 rounded-md mt-6 bg-white">
          <h3 className="text-xl font-semibold mb-2">Selected Address for Checkout</h3>
          {addresses
            .filter((addr) => addr.id === selectedAddressId)
            .map((addr) => (
              <div key={addr.id}>
                <p>
                  {addr.label} (Default: {addr.isDefault ? 'Yes' : 'No'})
                </p>
                <p>
                  {addr.name}, {addr.phone}
                </p>
                <p>
                  {addr.street}, {addr.locality && `${addr.locality}, `}
                  {addr.city}, {addr.state} {addr.zip}, {addr.country}
                </p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
