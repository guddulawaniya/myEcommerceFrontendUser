'use client';

import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserContext } from '@/contexts/UserContext'; // update this import path if needed
import { FiLogOut } from 'react-icons/fi';
//import LoginModal from '../../form/login/page';


export default function LogoutPage() {
  const router = useRouter();
  const { setUser } = useContext(UserContext);
  const [status, setStatus] = useState('Logging out...');

  useEffect(() => {
    async function logout() {
      const token = localStorage.getItem('token');

      if (token) {
        await fetch('http://localhost:5000/api/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      // Clear all local tokens and user info
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null); // Clear context so user is removed from app state

      setStatus('You have been logged out!');
      setTimeout(() => {
        router.replace('/');
      }, 2000);
    }
    logout();
  }, [router, setUser]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gray-50">
      <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center">
        <FiLogOut size={48} className="text-red-600 mb-4" />
        <h1 className="text-2xl font-semibold mb-2 text-gray-800">Logout</h1>
        <p className="mb-2 text-gray-700">{status}</p>
        <span className="text-sm text-gray-400">Redirecting to login...</span>
      </div>
    </div>
  );
}
