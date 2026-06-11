/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },

  async redirects() {
    return [
      {
        source: "/HOME/:path*",
        destination: "/home/:path*",
        permanent: false,
      },
      {
        source: "/HOME",
        destination: "/home/",
        permanent: false,
      },
      {
        source: "/home",
        destination: "/home/",
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/home/:path*",
          destination: "https://flux-cuts.vercel.app/home/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
