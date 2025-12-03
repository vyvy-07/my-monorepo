// export default nextConfig;
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '*.ngn.vn',
    '*.dcs.vn',
    // 'http://localhost:3000',
    'localhost',
  ],
  compiler: {
    styledComponents: true,
  },
  reactStrictMode: true,
  images: {
    minimumCacheTTL: 86400,
    loader: 'default',
    path: 'https://cdn.vinhlong.dcs.vn/_next/image',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.vinhlong.dcs.vn',
      },
      {
        protocol: 'https',
        hostname: 'cms-media-vinhlong.ngn.vn',
      },
      {
        protocol: 'https',
        hostname: 'cms-api-vinhlong.ngn.vn',
      },
      {
        protocol: 'https',
        hostname: 'cms-api-media-vinhlong.ngn.vn',
      },
      {
        protocol: 'https',
        hostname: 'cmsapi.vinhlong.dcs.vn',
      },
      {
        protocol: 'https',
        hostname: 'mediacdn.vinhlong.dcs.vn',
      },
    ],
  },

  async headers() {
    return [
      {
        // áp dụng cho tất cả ảnh trong /public có đuôi png, jpg, jpeg, webp, gif, svg
        source: '/:all*(svg|jpg|jpeg|png|webp|gif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
            // ✅ cache 1 năm, không revalidate trừ khi đổi tên file
          },
        ],
      },
    ];
  },
};

export default nextConfig;
