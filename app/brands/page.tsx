import Link from 'next/link';
import { adminTrust, brands, site } from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'BRANDS — 자체 브랜드' };

export default function BrandsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="page-head__row">
            <div>
              <div className="mono">02 — BRANDS / 열매</div>
              <h1 className="page-title mt-16">
                BRANDS
                <small>
                  직접 설계하고 만드는 세 개의 브랜드. 회로·펌웨어·교안을 우리 손으로 만들고, 학교
                  현장까지 가져갑니다.
                </small>
              </h1>
            </div>
            <div className="page-head__meta">
              <span className="mono">3 BRANDS</span>
              <span className="mono mono--muted mt-8">DESIGNED BY TECHTREESPACE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3대 브랜드 — 동등 배치 */}
      <div className="wrap" style={{ padding: 0 }}>
        <div className="brand-grid">
          {brands.map((b) => (
            <article className="brand-card" id={b.id} key={b.id}>
              <div className="brand-card__top">
                <span className="brand-card__name">{b.wordmark}</span>
                <span className="mono mono--muted">{b.status}</span>
              </div>
              <div className="brand-card__role">
                {b.no} · {b.role} · {b.audience}
              </div>

              <div className="brand-card__media">
                {b.image ? (
                  <img src={asset(b.image)} alt={`${b.name} 제품 사진`} loading="lazy" />
                ) : (
                  <span>{b.name.toUpperCase()} — IMAGE SLOT</span>
                )}
              </div>

              <p className="brand-card__body">{b.summary}</p>

              <ul className="lineup">
                {b.lineup.map((l) => (
                  <li key={l.name}>
                    <b>{l.name}</b>
                    <span>{l.status}</span>
                  </li>
                ))}
              </ul>

              <ul className="lineup">
                {b.specs.map((s) => (
                  <li key={s.label}>
                    <b style={{ color: 'var(--muted)', fontWeight: 400 }}>{s.label}</b>
                    <span style={{ color: 'var(--ink-2)' }}>{s.value}</span>
                  </li>
                ))}
              </ul>

              <div className="brand-card__link">
                <span>{b.program.label}</span>
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noreferrer">
                    SITE ↗
                  </a>
                ) : (
                  <Link href="/contact?purpose=kit">문의 →</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 브랜드 → 교육 연결 */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">BRAND → PROGRAM</div>
              <div className="ko-label mt-8">교육과의 연결</div>
            </div>
            <h2>브랜드마다 여는 수업이 있습니다.</h2>
            <p>
              교구를 따로 사서 수업만 하는 구조가 아닙니다. 브랜드의 개발 방향과 교육 과정이 같은
              곳에서 나옵니다.
            </p>
          </div>

          {brands.map((b) => (
            <div className="brand-links" key={b.id}>
              <div className="brand-links__brand">{b.wordmark}</div>
              <div className="brand-links__arrow">→</div>
              <div className="brand-links__track">
                <strong style={{ fontWeight: 600 }}>{b.program.label}</strong>
              </div>
              <div className="brand-links__track">{b.program.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 납품·S2B */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">SUPPLY</div>
              <div className="ko-label mt-8">학교 납품</div>
            </div>
            <h2>학급 단위 납품까지.</h2>
            <p>부품·교안·검사 기준을 학급 수업에 맞춘 S2B 키트로 공급합니다.</p>
          </div>

          <div className="two-col">
            <div>
              <table className="table">
                <tbody>
                  <tr>
                    <th>납품 형태</th>
                    <td>S2B 학교장터 견적 · 기관 직접 계약</td>
                  </tr>
                  <tr>
                    <th>구성</th>
                    <td>부품 · 무납땜 캐리어 PCB · 교안 · 사용설명서</td>
                  </tr>
                  <tr>
                    <th>검사</th>
                    <td>출고 전 수량·부품 검수</td>
                  </tr>
                  <tr>
                    <th>문의</th>
                    <td>
                      <Link className="row__cta" href="/contact?purpose=kit">
                        수량·납기 문의 →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <div className="trust" style={{ background: 'var(--line)', borderColor: 'var(--line)' }}>
                {adminTrust.slice(0, 2).map((t) => (
                  <div key={t.label} style={{ background: 'var(--paper)' }}>
                    <strong style={{ color: 'var(--ink)' }}>{t.label}</strong>
                    <span style={{ color: 'var(--muted)' }}>{t.body}</span>
                  </div>
                ))}
              </div>
              <p className="note mt-16">
                oscimo 제품 정보는 <a href={site.external.oscimo} target="_blank" rel="noreferrer">oscimo.com</a>
                에서 더 자세히 볼 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
