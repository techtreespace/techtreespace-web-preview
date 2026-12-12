'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { nav } from '@/data/site-content';

export default function SiteHeader() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname === `${href}/`;

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="테크트리스페이스 홈">
          <span className="brand__mark">
            TECHTREE<span>·</span>SPACE
          </span>
          <span className="brand__sub">MAKE × LEARN × PLAY × ?</span>
        </Link>

        <nav className="nav" aria-label="주요 메뉴">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav__item"
              data-active={isActive(item.href)}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              <span className="nav__no">{String(i + 1).padStart(2, '0')}</span>
              <span>{item.label}</span>
              <span className="nav__ko">{item.ko}</span>
            </Link>
          ))}
        </nav>

        <div className="topbar__cta">
          <Link href="/contact?purpose=school">출강 문의 →</Link>
        </div>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'CLOSE' : 'MENU'} <span className="orange">{open ? '×' : '+'}</span>
        </button>
      </div>

      <div className="mobile-nav" id="mobile-nav" data-open={open}>
        <ul>
          {nav.map((item, i) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)}>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <span className="en">{item.label}</span>
                <span className="ko">{item.ko}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
