/** @type {import('next').NextConfig} */
const nextConfig = {
  rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        // eslint-disable-next-line no-undef
        destination: `${process.env.API_URL}/api/:path*`,
      },
      {
        source: "/api/:path*",
        // eslint-disable-next-line no-undef
        destination: `${process.env.API_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
