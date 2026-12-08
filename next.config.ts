import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/favicon.ico",
        destination: "/favicon.svg",
        permanent: false,
      },
    ];
  },
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.plugins.push(
        new webpack.DefinePlugin({
          "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(
            process.env.VITE_SUPABASE_URL ?? ""
          ),
          "import.meta.env.VITE_SUPABASE_ANON_KEY": JSON.stringify(
            process.env.VITE_SUPABASE_ANON_KEY ?? ""
          ),
          "import.meta.env.VITE_LINKEDIN_URL": JSON.stringify(
            process.env.VITE_LINKEDIN_URL ?? ""
          ),
          "import.meta.env.VITE_X_URL": JSON.stringify(
            process.env.VITE_X_URL ?? ""
          ),
          "import.meta.env.VITE_FORMSUBMIT_ID": JSON.stringify(
            process.env.VITE_FORMSUBMIT_ID ?? ""
          ),
          "import.meta.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY": JSON.stringify(
            process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
          ),
        })
      );
    }
    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;