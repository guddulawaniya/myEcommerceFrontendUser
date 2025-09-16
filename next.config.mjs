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
  images: {
    domains: ['localhost'], // allow next/image to load images from localhost
  },
}

export default nextConfig