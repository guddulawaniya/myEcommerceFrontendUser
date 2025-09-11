/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        //destination: 'https://sheduled-8umy.onrender.com/api/:path*',
        destination: 'http://localhost:5000/api/uploads/:path*', 
      },
    ]
  },
}

export default nextConfig