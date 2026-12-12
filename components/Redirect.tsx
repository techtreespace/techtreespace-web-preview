'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { basePath } from '@/lib/asset';

/**
 * 정적 내보내기(GitHub Pages)에서 서버 리다이렉트를 쓸 수 없으므로
 * 옛 경로로 들어온 방문자를 새 경로로 옮긴다.
 */
export default function Redirect({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.replace(`${basePath}${to}`);
    }, 40);
    return () => clearTimeout(timer);
  }, [to]);

  return (
    <div className="page-head">
      <div className="wrap">
        <p className="eyebrow">Moved</p>
        <h1 className="page-head__title">페이지가 옮겨졌습니다.</h1>
        <p className="page-head__lede">
          잠시 후 {label} 페이지로 이동합니다.{' '}
          <Link href={to} className="link">
            {label}로 바로 가기 <span className="arw" aria-hidden>→</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
