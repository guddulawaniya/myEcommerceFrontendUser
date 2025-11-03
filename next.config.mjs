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
    remotePatterns: [
      // Allow local images during development
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/**',
      },
      // Allow AWS S3 bucket images
      {
        protocol: 'https',
        hostname: 'aws-mrigks.s3.ap-south-1.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig