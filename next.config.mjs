/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets phones on your Wi-Fi load the dev server (ignored in production).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
