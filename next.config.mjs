/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Ensure that trailing slashes are handled if needed, but not strictly required
  trailingSlash: true,
};

export default nextConfig;
