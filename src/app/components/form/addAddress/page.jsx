'use client'
import React from 'react';

const statesOfIndia = [
  '',
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar',
  'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Other'
];

export default function AddressForm({ address = {}, onChange, onSave, onCancel, onGeoFill }) {
  return (
    <div className="max-w-2xl mx-auto bg-blue-50 rounded-xl shadow-md p-8 border border-blue-100">
      <h3 className="text-xl font-semibold mb-5">ADD A NEW ADDRESS</h3>
      <button
        type="button"
        className="mb-6 w-60 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded"
        onClick={onGeoFill}
      >
        <svg width={20} height={20} fill="none" className="mr-2">
          <circle cx={10} cy={10} r={9} stroke="#fff" strokeWidth={2} />
          <path d="M10 6v4l3 3" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
        </svg>
        Use my current location
      </button>
      <form className="space-y-0" onSubmit={onSave}>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="name"
            id="address-name"
            placeholder="Name"
            className="border rounded px-3 py-2 bg-white"
            value={address.name}
            autoComplete="name"
            required
            onChange={e => onChange('name', e.target.value)}
          />
          <input
            type="tel"
            name="phone"
            id="address-phone"
            placeholder="10-digit mobile number"
            pattern="[0-9]{10}"
            className="border rounded px-3 py-2 bg-white"
            value={address.phone}
            autoComplete="tel"
            required
            onChange={e => onChange('phone', e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="pincode"
            id="address-pincode"
            placeholder="Pincode"
            className="border rounded px-3 py-2 bg-white"
            value={address.zip}
            autoComplete="postal-code"
            required
            onChange={e => onChange('zip', e.target.value)}
          />
          <input
            type="text"
            name="locality"
            id="address-locality"
            placeholder="Locality"
            className="border rounded px-3 py-2 bg-white"
            value={address.locality || ''}
            autoComplete="address-level2"
            required
            onChange={e => onChange('locality', e.target.value)}
          />
        </div>
        <input
          type="text"
          name="area"
          id="address-area"
          placeholder="Address (Area and Street)"
          className="border rounded px-3 py-2 mb-4 bg-white w-full"
          value={address.street}
          autoComplete="street-address"
          required
          onChange={e => onChange('street', e.target.value)}
        />
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            id="address-city"
            name="city"
            placeholder="City/District/Town"
            className="border rounded px-3 py-2 bg-white"
            value={address.city}
            autoComplete="address-level2"
            required
            onChange={e => onChange('city', e.target.value)}
          />
          <select
            name="state"
            id="address-state"
            className="border rounded px-3 py-2 bg-white"
            value={address.state}
            autoComplete="address-level1"
            required
            onChange={e => onChange('state', e.target.value)}
          >
            <option value="">--Select State--</option>
            {statesOfIndia.map((x, index) => (
              <option key={index} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="landmark"
            id="address-landmark"
            placeholder="Landmark (Optional)"
            className="border rounded px-3 py-2 bg-white"
            value={address.landmark || ''}
            onChange={e => onChange('landmark', e.target.value)}
          />
          <input
            type="tel"
            id="address-alt-phone"
            name="alternatePhone"
            placeholder="Alternate Phone (Optional)"
            className="border rounded px-3 py-2 bg-white"
            value={address.alternatePhone || ''}
            pattern="[0-9]{10}"
            onChange={e => onChange('alternatePhone', e.target.value)}
          />
        </div>
        <fieldset className="mb-6">
          <legend className="block text-sm mb-2">Address Type</legend>
          <label htmlFor="label-home" className="mr-8 cursor-pointer">
            <input
              type="radio"
              name="label"
              id="label-home"
              className="mr-2"
              checked={address.label === 'Home'}
              onChange={() => onChange('label', 'Home')}
              required
            />
            Home
          </label>
          <label htmlFor="label-work" className="cursor-pointer">
            <input
              type="radio"
              name="label"
              id="label-work"
              className="mr-2"
              checked={address.label === 'Work'}
              onChange={() => onChange('label', 'Work')}
              required
            />
            Work
          </label>
        </fieldset>
        <div className="flex items-center gap-4 mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white w-40 py-2 rounded hover:bg-blue-700 font-semibold"
          >
            SAVE
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 text-gray-700 w-32 py-2 rounded hover:bg-gray-300 font-semibold"
          >
            CANCEL
          </button>
        </div>
      </form>
    </div>
  );
}
