import Link from 'next/link';
import {
  adminTrust,
  miniPrograms,
  recommendTable,
  tracks,
} from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'Programs — 배움의 과정' };

export default function ProgramsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Programs</p>
          <h1 className="page-head__title">배움의 과정</h1>
          <p className="page-head__lede">
            대상과 차시로 고르는 수업. 2차시 단발부터 8차시 장기까지,
            견적과 행정 준비도 함께합니다.
          </p>
        </div>
      </div>

      {/* 트랙 */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="track-list">
            {tracks.map((t) => (
              <article className="track-row" key={t.id}>
                <div>
                  <h2 className="track-row__name">{t.title}</h2>
                  <span className="track-row__en">{t.english}</span>
                </div>
                <div className="track-row__detail">
                  <p className="track-row__body">{t.summary}</p>
                  <div className="tags" style={{ marginTop: 12 }}>
                    {t.topics.map((topic) => (
                      <span className="tag" key={topic}>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="track-row__meta">
                  <strong>{t.audience}</strong>
                  {t.sessions}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* B2B 안내 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">For schools</p>
              <h2 className="h2 mt-8">담당자분이 준비할 것은 날짜와 인원뿐입니다.</h2>
            </div>
          </div>

          <div className="info-grid">
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 500 }}>대상 · 차시별 추천</h3>
              <table className="table table--recommend mt-16">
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
              <p className="muted mt-16" style={{ fontSize: 13 }}>
                차시 수·인원에 따라 조정합니다. 예산 범위를 알려 주시면 그에 맞춰 구성합니다.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 15, fontWeight: 500 }}>행정 · 결제</h3>
              <div className="partner-list mt-16">
                {adminTrust.map((t) => (
                  <div key={t.label} style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <div style={{ fontSize: 14.5, fontWeight: 500 }}>{t.label}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--body)', marginTop: 2 }}>{t.body}</div>
                  </div>
                ))}
              </div>
              <div className="mt-24">
                <Link href="/contact?purpose=school" className="btn">
                  출강·견적 문의
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 미니 프로그램 */}
      <section className="section" id="mini">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Mini programs</p>
              <h2 className="h2 mt-8">2시간에 끝나는 8종.</h2>
            </div>
            <Link href="/contact?purpose=school" className="link">
              일정 문의 <span className="arw" aria-hidden>→</span>
            </Link>
          </div>

          <div className="mini-grid">
            {miniPrograms.map((m) => (
              <article className="mini-card" key={m.name}>
                <div className="mini-card__media">
                  {m.image ? <img src={asset(m.image)} alt={m.name} loading="lazy" /> : null}
                </div>
                <h3 className="mini-card__name">{m.name}</h3>
                <p className="mini-card__meta">
                  {m.time} · {m.audience}
                </p>
              </article>
            ))}
          </div>

          <p className="muted mt-32" style={{ fontSize: 13 }}>
            가격은 인원·차시·재료에 따라 달라 문의로 안내합니다.
          </p>
        </div>
      </section>
    </>
  );
}
