const nextConfig = {
  allowedDevOrigins: ["192.168.68.*"],
  images: {
    remotePatterns: [{ hostname: "api.new.skino.skin" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
