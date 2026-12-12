import type { Metadata, Viewport } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: {
    default: '테크트리스페이스 — MAKE × LEARN × PLAY × ?',
    template: '%s · 테크트리스페이스',
  },
  description:
    '기술을 쌓아 배움을 피우고, 결과로 남깁니다. 학교·기관 메이커 교육, 자체 브랜드 oscimo · xrover · KITIZ.',
  metadataBase: new URL('https://techtreespace.com'),
  openGraph: {
    title: '테크트리스페이스 — MAKE × LEARN × PLAY × ?',
    description: '학교·기관 메이커 교육과 자체 브랜드 oscimo · xrover · KITIZ.',
    type: 'website',
    locale: 'ko_KR',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
    />
  </head>
  <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
