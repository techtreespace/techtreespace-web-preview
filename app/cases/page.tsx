import Link from 'next/link';
import CaseExplorer from '@/components/CaseExplorer';
import { designThinking, partners, site } from '@/data/site-content';

export const metadata = { title: 'Cases — 실적·소개' };

export default function CasesPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Cases</p>
          <h1 className="page-head__title">수업은 현장에서 검증됩니다.</h1>
          <p className="page-head__lede">
            2017년부터 지금까지. 학교·도서관·복지관·협회에서 진행한 수업과 만든 것.
          </p>
        </div>
      </div>

      <section className="section section--tight">
        <div className="wrap">
          <CaseExplorer />
        </div>
      </section>

      {/* 방식 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Method</p>
              <h2 className="h2 mt-8">디자인씽킹 5단계.</h2>
            </div>
          </div>

          <div className="dt-list">
            {designThinking.map((d) => (
              <div className="dt" key={d.no}>
                <div className="dt__no">{d.no}</div>
                <div className="dt__name">{d.name}</div>
                <p className="dt__body">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 소개 */}
      <section className="section">
        <div className="wrap">
          <div className="info-grid">
            <div className="info-block">
              <p className="eyebrow">Partners</p>
              <h3 className="mt-8">함께한 곳</h3>
              <ul className="partner-list">
                {partners.map((p) => (
                  <li key={p.name}>
                    <b style={{ fontWeight: 500 }}>{p.name}</b>
                    <span>{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <p className="eyebrow">About</p>
              <h3 className="mt-8">{site.name}</h3>
              <ul className="partner-list">
                <li>
                  <span>설립</span>
                  <b style={{ fontWeight: 400 }}>{site.since}</b>
                </li>
                <li>
                  <span>소재</span>
                  <b style={{ fontWeight: 400 }}>{site.address}</b>
                </li>
                <li>
                  <span>하는 일</span>
                  <b style={{ fontWeight: 400 }}>메이커·AI·UI/UX 교육 / 교구·브랜드 설계</b>
                </li>
                <li>
                  <span>브랜드</span>
                  <Link href="/brands" className="link" style={{ borderBottom: 0, paddingBottom: 0 }}>
                    oscimo · xrover · KITIZ <span className="arw" aria-hidden>→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
