import Link from 'next/link';
import {
  adminTrust,
  brands,
  miniPrograms,
  recommendTable,
  tracks,
} from '@/data/site-content';

export const metadata = { title: 'PROGRAMS — 교육 과정' };

export default function ProgramsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="page-head__row">
            <div>
              <div className="mono">01 — PROGRAMS / 꽃</div>
              <h1 className="page-title mt-16">
                PROGRAMS
                <small>기술을 쌓아 배움으로 피우는 과정. 대상·차시로 고르고, 견적까지 한 번에.</small>
              </h1>
            </div>
            <div className="page-head__meta">
              <span className="mono">초 · 중 · 고 · 성인</span>
              <span className="mono mono--muted mt-8">2차시 단발 — 8차시 장기</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== B2B 안내 블록 ===== */}
      <section className="b2b">
        <div className="wrap">
          <div className="b2b__head">
            <div>
              <div className="b2b__badge">
                <span
                  style={{ background: 'var(--orange)', width: 6, height: 6, display: 'inline-block' }}
                />
                FOR SCHOOLS &amp; INSTITUTIONS
              </div>
            </div>
            <h2>
              담당자분이 준비할 것은
              <br />
              날짜와 인원뿐입니다.
            </h2>
            <p>
              교구·재료·노트북·강사 서류까지 저희가 준비합니다. 학교 예산 집행에 맞춘 S2B 견적,
              세금계산서, 현장 카드결제 모두 가능합니다.
            </p>
          </div>

          <div className="b2b__grid">
            <div className="b2b__col">
              <h3>대상 · 차시별 추천</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>대상</th>
                    <th>2차시 단발</th>
                    <th>장기 과정</th>
                  </tr>
                </thead>
                <tbody>
                  {recommendTable.map((r) => (
                    <tr key={r.audience}>
                      <td className="strong">{r.audience}</td>
                      <td>{r.single}</td>
                      <td>{r.long}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mono mt-16" style={{ color: '#8f8f87', lineHeight: 1.7 }}>
                * 차시 수·인원에 따라 조정합니다. 예산 범위를 알려 주시면 그에 맞춰 구성합니다.
              </p>
            </div>

            <div className="b2b__col">
              <h3>행정 · 결제</h3>
              <div className="trust">
                {adminTrust.map((t) => (
                  <div key={t.label}>
                    <strong>{t.label}</strong>
                    <span>{t.body}</span>
                  </div>
                ))}
              </div>
              <div className="mt-24">
                <Link className="btn btn--light" href="/contact?purpose=school">
                  출강·견적 문의 →
                </Link>
              </div>
              <p className="mono mt-16" style={{ color: '#8f8f87', lineHeight: 1.7 }}>
                기관명 / 대상 / 인원 / 희망일정 네 가지만 적어 주세요.
              </p>
            </div>
          </div>

          <div className="b2b__cta">
            <span className="mono">교육 문의 → CONTACT (기관용 폼)</span>
            <Link className="btn btn--outline-light" href="/cases">
              최근 실적 보기
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 4트랙 ===== */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">TRACKS</div>
              <div className="ko-label mt-8">정규 · 특강</div>
            </div>
            <h2>네 개의 트랙.</h2>
            <p>각 트랙은 대상과 차시가 정해져 있습니다. 두 트랙을 섞은 구성도 가능합니다.</p>
          </div>

          <div className="rows">
            {tracks.map((t) => (
              <article className="row" key={t.id}>
                <div className="row__no">{t.no}</div>
                <div>
                  <h3 className="row__title">{t.title}</h3>
                  <div className="row__en">{t.english}</div>
                </div>
                <div className="row__body">
                  {t.summary}
                  <div className="row__topics">
                    {t.topics.map((topic) => (
                      <span className="chip" key={topic}>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="row__side">
                  <strong>{t.audience}</strong>
                  <span>{t.sessions}</span>
                  <br />
                  <Link className="row__cta" href="/contact?purpose=school">
                    견적 문의 →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 브랜드 연결 ===== */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">BRAND → PROGRAM</div>
              <div className="ko-label mt-8">교구와 수업</div>
            </div>
            <h2>수업은 우리 브랜드로 돌아옵니다.</h2>
            <p>
              자체 브랜드가 있기에 차시·예산에 맞춰 교구를 바꿀 수 있습니다. 수업에서 나온 문제가
              다시 제품 사양으로 들어갑니다.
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

          <div className="mt-24">
            <Link className="btn btn--ghost" href="/brands">
              브랜드 상세 →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Mini Programs ===== */}
      <section className="section" id="mini">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">MINI PROGRAMS</div>
              <div className="ko-label mt-8">2시간 입문</div>
            </div>
            <h2>8종, 2시간.</h2>
            <p>장비 소개·안전교육·조립·결과 공유까지 짧은 차시에 담은 입문 키트입니다.</p>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>No</th>
                <th>과정</th>
                <th>소요</th>
                <th>대상</th>
                <th>형태</th>
                <th>문의</th>
              </tr>
            </thead>
            <tbody>
              {miniPrograms.map((m, i) => (
                <tr key={m.name}>
                  <td className="num">{String(i + 1).padStart(2, '0')}</td>
                  <td className="strong">{m.name}</td>
                  <td className="num">{m.time}</td>
                  <td className="num">{m.audience}</td>
                  <td>{m.form}</td>
                  <td>
                    <Link className="row__cta" href="/contact?purpose=school">
                      문의 →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note mt-16">
            가격은 인원·차시·재료에 따라 달라지므로 문의로 안내합니다. 2시간 기준 1인 재료비와
            강사료를 나눠 적어 드립니다.
          </p>
        </div>
      </section>
    </>
  );
}
