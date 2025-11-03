'use client'
import { useContext } from 'react';
import { UserContext } from "@/contexts/UserContext";
import { useRouter } from 'next/navigation';

function Sidebar() {
  const { user, setUser } = useContext(UserContext);
  const router = useRouter();


  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
      {/* Profile Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {user?.firstName?.charAt(0).toUpperCase() || '👋'}
            </span>
          </div>
          <div>
            <div className="text-sm text-gray-600">Hello,</div>
            <div className="text-sm font-semibold">
              {user?.firstName || 'User'} {user?.lastName || ''}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="py-4">
        {/* MY ORDERS */}
        <div 
          className="px-4 py-3 flex items-center justify-between hover:bg-gray-50 cursor-pointer"
          onClick={() => router.push('/components/pages/Orders')}
        >
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 text-blue-600">📦</div>
            <span className="text-sm font-medium">MY ORDERS</span>
          </div>
          <div className="text-gray-400">›</div>
        </div>

        {/* ACCOUNT SETTINGS */}
        <div className="mt-4">
          <div className="px-4 py-2 flex items-center space-x-3">
            <div className="w-5 h-5 text-blue-600">👤</div>
            <span className="text-sm font-medium text-gray-700">ACCOUNT SETTINGS</span>
          </div>
          
          {/* Sub-menu items */}
          <div className="ml-8 mt-2 space-y-1">
            <div 
              className="px-4 py-2 text-sm text-blue-600 font-medium bg-blue-50 border-l-2 border-blue-600 cursor-pointer"
              onClick={() => router.push('/components/pages/Profiles')}
            >
              Profile Information
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/components/pages/addressManager')}
            >
              Manage Addresses
            </div>
           {/* <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/pan-card')}
            >
              PAN Card Information
            </div> */}
          </div>
        </div> 

        {/* PAYMENTS */}
        <div className="mt-4">
          <div className="px-4 py-3 flex items-center justify-between hover:bg-gray-50 cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 text-blue-600">💳</div>
              <span className="text-sm font-medium">PAYMENTS</span>
            </div>
            <div className="text-gray-400">›</div>
          </div>
          
          {/* Sub-menu items */}
          <div className="ml-8 mt-2 space-y-1">
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
              onClick={() => router.push('/gift-cards')}
            >
              <span>Gift Cards</span>
              <span className="text-xs">₹{user?.giftCardBalance || 0}</span>
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/saved-upi')}
            >
              Saved UPI
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/saved-cards')}
            >
              Saved Cards
            </div>
          </div>
        </div>

        {/* MY STUFF */}
        <div className="mt-4">
          <div className="px-4 py-2 flex items-center space-x-3">
            <div className="w-5 h-5 text-blue-600">📋</div>
            <span className="text-sm font-medium text-gray-700">MY STUFF</span>
          </div>
          
          {/* Sub-menu items */}
          <div className="ml-8 mt-2 space-y-1">
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/components/pages/Coupons')}
            >
              My Coupons
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/components/pages/reviews')}
            >
              My Reviews & Ratings
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/components/pages/Notifications')}
            >
              All Notifications
            </div>
            <div 
              className="px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push('/components/pages/wishlist')}
            >
              My Wishlist
            </div>
          </div>
        </div>

        {/* LOGOUT */}
        <div 
          className="mt-6 px-4 py-3 flex items-center space-x-3 hover:bg-gray-50 cursor-pointer"
          onClick={() => router.push('/components/pages/logout')}
        >
          <div className="w-5 h-5 text-gray-600">⚡</div>
          <span className="text-sm font-medium text-gray-700">Logout</span>
        </div>
      </div>
    </div> 
  );
}

export default Sidebar;
