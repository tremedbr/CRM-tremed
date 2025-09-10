/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/macros/macros',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;