import Link from 'next/link';
import { site } from '@/data/site-content';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <div className="footer__motto">
              MAKE <span className="orange">×</span> LEARN <span className="orange">×</span> PLAY{' '}
              <span className="orange">×</span> <span className="orange">?</span>
            </div>
            <div className="footer__name">{site.name} · {site.nameEn}</div>
            <p className="footer__addr">
              {site.address}
              <br />
              {site.hours}
            </p>
          </div>

          <div>
            <h4>SITEMAP</h4>
            <ul>
              <li><Link href="/programs">PROGRAMS 교육</Link></li>
              <li><Link href="/brands">BRANDS 브랜드</Link></li>
              <li><Link href="/labs">LABS 웹 랩</Link></li>
              <li><Link href="/cases">CASES 실적</Link></li>
              <li><Link href="/contact">CONTACT 문의</Link></li>
            </ul>
          </div>

          <div>
            <h4>BRANDS</h4>
            <ul>
              <li><a href={site.external.oscimo} target="_blank" rel="noreferrer">oscimo ↗</a></li>
              <li><Link href="/brands#xrover">xrover</Link></li>
              <li><Link href="/brands#kitiz">KITIZ</Link></li>
              <li><a href={site.external.oscimoStudio} target="_blank" rel="noreferrer">oscimo Studio ↗</a></li>
            </ul>
          </div>

          <div>
            <h4>CONTACT</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link href="/contact?purpose=school">출강·기관 견적</Link></li>
              <li><Link href="/contact?purpose=kit">교구·S2B 납품</Link></li>
              <li><a href={site.external.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <span>© {new Date().getFullYear()} {site.nameEn}. ALL RIGHTS RESERVED.</span>
          <span>SINCE {site.since} · SEOUL, KR · UPDATED {site.updatedAt}</span>
          <span>
            <Link href="/admin">DATA / ADMIN →</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
