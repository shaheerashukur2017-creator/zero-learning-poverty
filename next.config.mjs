/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static frontend only: the whole app runs in the browser, with no server or database.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
