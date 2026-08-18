/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "files.cdn.printful.com" },
      { protocol: "https", hostname: "printful-upload.s3-accelerate.amazonaws.com" },
      { protocol: "https", hostname: "images.printify.com" },
      { protocol: "https", hostname: "*.printify.com" },
    ],
  },
};

module.exports = nextConfig;
