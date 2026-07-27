/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prisma client tidak boleh ikut di-bundle oleh webpack di sisi server.
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;
