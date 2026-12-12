import Link from 'next/link';
import CaseExplorer from '@/components/CaseExplorer';
import { designThinking, partners, site } from '@/data/site-content';

export const metadata = { title: 'CASES — 실적·소개' };

export default function CasesPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="page-head__row">
            <div>
              <div className="mono">04 — CASES / 실적</div>
              <h1 className="page-title mt-16">
                CASES
                <small>2017년부터 지금까지. 학교·도서관·복지관·협회에서 진행한 수업과 만든 것.</small>
              </h1>
            </div>
            <div className="page-head__meta">
              <span className="mono">SINCE {site.since}</span>
              <span className="mono mono--muted mt-8">SEOUL, KR</span>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <CaseExplorer />
      </section>

      {/* 디자인씽킹 5단계 */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">METHOD</div>
              <div className="ko-label mt-8">수업의 방식</div>
            </div>
            <h2>디자인씽킹 5단계.</h2>
            <p>
              만들기 전에 쓰는 사람을 봅니다. 문제를 좁히고, 손으로 만들고, 써 보고 고칩니다. 모든
              트랙이 이 순서를 따릅니다.
            </p>
          </div>

          <div className="dt-grid">
            {designThinking.map((d) => (
              <div className="dt" key={d.no}>
                <div className="dt__no">{d.no}</div>
                <div className="dt__name">{d.name}</div>
                <div className="dt__en">{d.en}</div>
                <p className="dt__body">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 파트너 + 소개 */}
      <section className="section">
        <div className="wrap">
          <div className="two-col">
            <div>
              <div className="mono">PARTNERS</div>
              <h2 className="mt-8" style={{ fontSize: 22, letterSpacing: '-0.03em' }}>
                함께한 곳
              </h2>
              <ul className="partners mt-16">
                {partners.map((p) => (
                  <li key={p.name}>
                    <b>{p.name}</b>
                    <span>{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mono">ABOUT</div>
              <h2 className="mt-8" style={{ fontSize: 22, letterSpacing: '-0.03em' }}>
                {site.name}
              </h2>
              <table className="table mt-16">
                <tbody>
                  <tr>
                    <th>설립</th>
                    <td>{site.since}</td>
                  </tr>
                  <tr>
                    <th>소재</th>
                    <td>{site.address}</td>
                  </tr>
                  <tr>
                    <th>하는 일</th>
                    <td>메이커·AI·UI/UX 교육 / 교구·브랜드 설계</td>
                  </tr>
                  <tr>
                    <th>브랜드</th>
                    <td>
                      <Link className="row__cta" href="/brands">
                        oscimo · xrover · KITIZ →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
