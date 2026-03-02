import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const externals = isProd
  ? {
      react: "React",
      "react-dom": "ReactDOM",
      three: "THREE",
      "@react-three/fiber": "ReactThreeFiber",
      "@react-three/drei": "Drei",
      zustand: "zustand",
      i18next: "i18next",
      "react-i18next": "ReactI18next",
    }
  : {};

const nextConfig: NextConfig = {
  output: "export",
  reactCompiler: true,
  turbopack: {},
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    if (isProd && !isServer) {
      config.externals = {
        ...config.externals,
        ...externals,
      };
    }
    return config;
  },
};

export default nextConfig;
