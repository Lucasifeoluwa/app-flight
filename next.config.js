/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  turbopack: {
    root: __dirname,
    rules: {
      '*.svg?url': {
        loaders: ['file'],
      },
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              dimensions: false,
              titleProp: true,
              icon: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },

  images: {
    qualities: [25, 50, 75, 90, 100],
  },
};

module.exports = nextConfig;
