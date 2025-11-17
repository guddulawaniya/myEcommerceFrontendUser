'use client'
import React from "react";

const statesOfIndia = [
  "",
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Other"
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
        📍 Use my current location
      </button>

      <form className="space-y-0" onSubmit={onSave}>
        {/* First & Last Name */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="First Name"
            className="border rounded px-3 py-2 bg-white"
            value={address.firstName || ""}
            required
            onChange={(e) => onChange("firstName", e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            className="border rounded px-3 py-2 bg-white"
            value={address.lastName || ""}
            required
            onChange={(e) => onChange("lastName", e.target.value)}
          />
        </div>

        {/* Mobile & Pin Code */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="tel"
            placeholder="10-digit mobile number"
            pattern="[0-9]{10}"
            className="border rounded px-3 py-2 bg-white"
            value={address.contact || ""}
            required
            onChange={(e) => onChange("contact", e.target.value)}
          />
          <input
            type="text"
            placeholder="Pincode"
            className="border rounded px-3 py-2 bg-white"
            value={address.pinCode || ""}
            required
            onChange={(e) => onChange("pinCode", e.target.value)}
          />
        </div>

        {/* Address Text */}
        <input
          type="text"
          placeholder="Full Address (Area, Street, House No.)"
          className="border rounded px-3 py-2 mb-4 bg-white w-full"
          value={address.address || ""}
          required
          onChange={(e) => onChange("address", e.target.value)}
        />

        {/* City & District */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="City/Town"
            className="border rounded px-3 py-2 bg-white"
            value={address.city || ""}
            required
            onChange={(e) => onChange("city", e.target.value)}
          />
          <input
            type="text"
            placeholder="District"
            className="border rounded px-3 py-2 bg-white"
            value={address.district || ""}
            required
            onChange={(e) => onChange("district", e.target.value)}
          />
        </div>

        {/* State Select */}
        <select
          className="border rounded px-3 py-2 bg-white w-full mb-4"
          value={address.state || ""}
          required
          onChange={(e) => onChange("state", e.target.value)}
        >
          <option value="">--Select State--</option>
          {statesOfIndia.map((x, index) => (
            <option key={index} value={x}>
              {x}
            </option>
          ))}
        </select>

        {/* Landmark + Alternate Phone */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="Landmark (Optional)"
            className="border rounded px-3 py-2 bg-white"
            value={address.landmark || ""}
            onChange={(e) => onChange("landmark", e.target.value)}
          />
          <input
            type="tel"
            placeholder="Alternate Phone (Optional)"
            pattern="[0-9]{10}"
            className="border rounded px-3 py-2 bg-white"
            value={address.alternateContact || ""}
            onChange={(e) => onChange("alternateContact", e.target.value)}
          />
        </div>

        {/* Address Type */}
        <fieldset className="mb-6">
          <legend className="block text-sm mb-2">Address Type</legend>
          <label className="mr-8 cursor-pointer">
            <input
              type="radio"
              checked={address.addressType === "Home"}
              onChange={() => onChange("addressType", "Home")}
              className="mr-2"
            />
            Home
          </label>
          <label className="cursor-pointer">
            <input
              type="radio"
              checked={address.addressType === "Work"}
              onChange={() => onChange("addressType", "Work")}
              className="mr-2"
            />
            Work
          </label>
        </fieldset>

        {/* Actions */}
        <div className="flex items-center gap-4 mt-2">
          <button type="submit" className="bg-blue-600 text-white w-40 py-2 rounded hover:bg-blue-700 font-semibold">
            SAVE
          </button>
          <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-700 w-32 py-2 rounded hover:bg-gray-300 font-semibold">
            CANCEL
          </button>
        </div>
      </form>
    </div>
  );
}
