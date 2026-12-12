import type { NextConfig } from 'next';

/**
 * 정적 배포(output: 'export')용 설정.
 * GitHub Pages 처럼 하위 경로(/techtreespace-web-preview)에 올릴 때는
 * 빌드 시 NEXT_PUBLIC_BASE_PATH=/techtreespace-web-preview 를 준다.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
};

export default nextConfig;
