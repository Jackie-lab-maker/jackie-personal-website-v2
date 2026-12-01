/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: "/v2", destination: "/v2/index.html" }];
  },
};

export default nextConfig;
