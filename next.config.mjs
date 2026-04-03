

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-**',
      },
    ],
    // [TODO: set quality globally if needed — currently using per-image quality prop]
  },
}

export default nextConfig
