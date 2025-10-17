'use client'
import { useContext, useState, useEffect } from "react";
import { UserContext } from "@/contexts/UserContext";
import Sidebar from '../../../components/layout/profile_sidebar/page';
import AccountActions from '../../../components/pages/accountActions/page'

export default function ProfileForm() {
  const { user, setUser } = useContext(UserContext);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: ""
  });
  const [status, setStatus] = useState("");
  const [isEditing, setIsEditing] = useState({
    personal: false,
    email: false,
    contact: false
  });

  // Update form when user data loads
  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        contact: user.contact || "",
        gender: user.gender || ""
      });
    }
  }, [user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e, section) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    
    if (!token) {
      setStatus("Please login first");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/user/profile/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      
      const data = await res.json();
      
      if (data.success) {
        setStatus("Profile updated successfully!");
        setUser(data.user);
        setIsEditing({ ...isEditing, [section]: false });
        setTimeout(() => setStatus(""), 3000);
      } else {
        setStatus(data.error || "Failed to update profile");
      }
    } catch (error) {
      setStatus("An error occurred. Please try again.");
    }
  };

  const toggleEdit = (section) => {
    setIsEditing({ ...isEditing, [section]: !isEditing[section] });
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 gap-8 p-8 mt-20">
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
      </div>
      
      <div className="max-w-2xl w-full">
        {/* Personal Information Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Personal Information</h2>
            <button 
              className="text-blue-600 text-sm hover:underline"
              onClick={() => toggleEdit('personal')}
            >
              {isEditing.personal ? 'Cancel' : 'Edit'}
            </button>
          </div>
          
          <form onSubmit={(e) => handleSubmit(e, 'personal')} className="p-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  disabled={!isEditing.personal}
                  className={`w-full p-3 border border-gray-300 rounded focus:border-blue-500 focus:outline-none ${
                    !isEditing.personal ? 'bg-gray-50' : ''
                  }`}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  disabled={!isEditing.personal}
                  className={`w-full p-3 border border-gray-300 rounded focus:border-blue-500 focus:outline-none ${
                    !isEditing.personal ? 'bg-gray-50' : ''
                  }`}
                  required
                />
              </div>
            </div>

            {/* Gender Selection */}
            <div className="mb-4">
              <span className="block text-sm font-medium text-gray-700 mb-2">Your Gender</span>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={form.gender === 'male'}
                    onChange={handleChange}
                    disabled={!isEditing.personal}
                    className="mr-2"
                  />
                  <span className="text-sm">Male</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={form.gender === 'female'}
                    onChange={handleChange}
                    disabled={!isEditing.personal}
                    className="mr-2"
                  />
                  <span className="text-sm">Female</span>
                </label>
              </div>
            </div>

            {isEditing.personal && (
              <button 
                type="submit" 
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            )}
          </form>
        </div>

        {/* Email Address Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Email Address</h2>
            <button 
              className="text-blue-600 text-sm hover:underline"
              onClick={() => toggleEdit('email')}
            >
              {isEditing.email ? 'Cancel' : 'Edit'}
            </button>
          </div>
          <div className="p-6">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              disabled={!isEditing.email}
              className={`w-full p-3 border border-gray-300 rounded focus:border-blue-500 focus:outline-none ${
                !isEditing.email ? 'bg-gray-50' : ''
              }`}
            />
            {isEditing.email && (
              <button 
                onClick={(e) => handleSubmit(e, 'email')}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            )}
          </div>
        </div>

        {/* Mobile Number Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Mobile Number</h2>
            <button 
              className="text-blue-600 text-sm hover:underline"
              onClick={() => toggleEdit('contact')}
            >
              {isEditing.contact? 'Cancel' : 'Edit'}
            </button>
          </div>
          <div className="p-6">
            <input
              type="tel"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              placeholder="Mobile Number"
              disabled={!isEditing.contact}
              className={`w-full p-3 border border-gray-300 rounded focus:border-blue-500 focus:outline-none ${
                !isEditing.contact ? 'bg-gray-50' : ''
              }`}
            />
            {isEditing.contact && (
              <button 
                onClick={(e) => handleSubmit(e, 'contact')}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            )}
          </div>
        </div>

        {/* FAQs Section */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">FAQs</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">What happens when I update my email address (or mobile number)?</h3>
              <p className="text-sm text-gray-600">Your login email id (or mobile number) changes, likewise. You'll receive all account related communication on your updated email address (or mobile number).</p>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">When will my account be updated with the new email address (or mobile number)?</h3>
              <p className="text-sm text-gray-600">It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</p>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">What happens to my existing account when I update my email address (or mobile number)?</h3>
              <p className="text-sm text-gray-600">Updating your email address (or mobile number) doesn't invalidate your account. Your account remains fully functional. You'll continue seeing your Order history, saved information and personal details.</p>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Does my Seller account get affected when I update my email address?</h3>
              <p className="text-sm text-gray-600">Your platform has a 'single sign-on' policy. Any changes will reflect in your Seller account also.</p>
            </div>
          </div>
          
          {/*<div className="p-6 border-t border-gray-200">
            <div className="flex space-x-4">
              <button className="text-blue-600 text-sm hover:underline">Deactivate Account</button>
              <button className="text-red-600 text-sm hover:underline">Delete Account</button>
            </div>
          </div>*/}
           <AccountActions/>
        </div>
       

        {status && (
          <div className={`mt-4 p-4 rounded ${
            status.includes('success') ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
