import Link from 'next/link';
import { nav, site } from '@/data/site-content';
import { asset } from '@/lib/asset';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href="/" className="footer__logo" aria-label="테크트리스페이스 홈">
              <img src={asset(site.logo)} alt="TechTreeSpace" />
            </Link>
            <p className="footer__addr">
              주식회사 테크트리스페이스
              <br />
              {site.address}
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="footer__motto">MAKE × LEARN × PLAY × ?</p>
          </div>

          <div>
            <h4>Menu</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Brands</h4>
            <ul>
              <li>
                <a href={site.external.oscimo} target="_blank" rel="noreferrer">
                  oscimo ↗
                </a>
              </li>
              <li>
                <Link href="/brands#xrover">xrover</Link>
              </li>
              <li>
                <Link href="/brands#kitiz">KITIZ</Link>
              </li>
              <li>
                <a href={site.external.oscimoStudio} target="_blank" rel="noreferrer">
                  Studio ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <Link href="/contact?purpose=school">출강·기관 견적</Link>
              </li>
              <li>
                <Link href="/contact?purpose=kit">교구·S2B 납품</Link>
              </li>
              <li>
                <a href={site.external.instagram} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <Link href="/admin" className="muted">
                  데이터 관리
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <span>
            © {new Date().getFullYear()} TechTreeSpace. All rights reserved.
          </span>
          <span>
            SINCE {site.since} · SEOUL, KR · UPDATED {site.updatedAt}
          </span>
        </div>
      </div>
    </footer>
  );
}
