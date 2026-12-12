'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { inquiryHref, inquiryLabel, nav, site } from '@/data/site-content';
import { asset } from '@/lib/asset';

export default function SiteHeader() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => pathname === href || pathname === `${href}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="header__inner">
          <Link href="/" className="header__logo" aria-label="테크트리스페이스 홈" onClick={() => setOpen(false)}>
            <img src={asset(site.logo)} alt="TechTreeSpace" />
          </Link>

          <nav className="nav" aria-label="주요 메뉴">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href={inquiryHref} className="btn header__cta">
            {inquiryLabel}
          </Link>

          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            메뉴
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu" data-open={open}>
        <div className="mobile-menu__top">
          <Link href="/" onClick={() => setOpen(false)} aria-label="테크트리스페이스 홈">
            <img src={asset(site.logo)} alt="TechTreeSpace" />
          </Link>
          <button className="mobile-menu__close" onClick={() => setOpen(false)}>
            닫기
          </button>
        </div>

        <nav aria-label="모바일 메뉴">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(item.href)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <Link href={inquiryHref} className="btn" onClick={() => setOpen(false)}>
            {inquiryLabel}
          </Link>
          <p className="mobile-menu__mail">{site.email}</p>
        </div>
      </div>
    </>
  );
}
