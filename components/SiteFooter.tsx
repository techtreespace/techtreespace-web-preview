import Link from 'next/link';
import { courses, inquiryHref, nav, site } from '@/data/site-content';
import { asset } from '@/lib/asset';

export default function SiteFooter() {
  // 사업자 정보는 신건 님 결정 후 `site.business`에 입력한다.
  // 비어 있는 항목은 줄 자체를 그리지 않는다(가짜 값 금지).
  const businessLine = [
    site.business.representative && `대표 ${site.business.representative}`,
    site.business.registrationNumber && `사업자등록번호 ${site.business.registrationNumber}`,
    site.business.phone && `전화 ${site.business.phone}`,
  ]
    .filter(Boolean)
    .join(' · ');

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
              {businessLine ? (
                <>
                  {businessLine}
                  <br />
                </>
              ) : null}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="footer__motto">MAKE × LEARN × PLAY × ?</p>
          </div>

          <div>
            <h4>메뉴</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href={inquiryHref}>출강·워크숍 문의</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>코스</h4>
            <ul>
              {courses.map((c) => (
                <li key={c.id}>
                  <Link href={`/course#${c.id}`}>{c.title}</Link>
                </li>
              ))}
              <li>
                <a href={site.external.oscimo} target="_blank" rel="noreferrer">
                  oscimo.com ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>더 보기</h4>
            <ul>
              <li>
                <Link href="/contact?purpose=kit">교구·S2B 납품</Link>
              </li>
              <li>
                <a href={site.external.instagram} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href={site.external.oscimoStudio} target="_blank" rel="noreferrer">
                  oscimo Studio ↗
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
          <span>© {new Date().getFullYear()} TechTreeSpace. All rights reserved.</span>
          <span>
            {site.since}년 설립 · 서울 광진 · {site.updatedAt} 갱신
          </span>
        </div>
      </div>
    </footer>
  );
}
