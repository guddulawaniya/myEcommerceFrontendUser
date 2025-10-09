'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FiLogOut } from 'react-icons/fi'

export default function LogoutPage() {
  const router = useRouter()
  const [status, setStatus] = useState('Logging out...')

  useEffect(() => {
    async function logout() {
      // Remove token/client session (localStorage/cookies)
      localStorage.removeItem('authToken')
      // Optionally call backend to log out (invalidate session/JWT blacklist)
      try {
        await fetch('http://localhost:5000/api/logout', { method: 'POST', credentials: 'include' })
      } catch {} // ignore errors

      setStatus('You have been logged out!')
      setTimeout(() => {
        router.replace('/login')
      }, 2000)
    }
    logout()
  }, [router])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gray-50">
      <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center">
        <FiLogOut size={48} className="text-red-600 mb-4" />
        <h1 className="text-2xl font-semibold mb-2 text-gray-800">Logout</h1>
        <p className="mb-2 text-gray-700">{status}</p>
        <span className="text-sm text-gray-400">Redirecting to login...</span>
      </div>
    </div>
  )
}
