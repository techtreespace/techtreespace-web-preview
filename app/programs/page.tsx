import Link from 'next/link';
import {
  adminTrust,
  closing,
  courses,
  miniPrograms,
  recommendTable,
  tracks,
} from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'Programs — 기관·대상별 수업' };

export default function ProgramsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Programs</p>
          <h1 className="page-head__title">
            대상과 차시로
            <br />
            고르는 수업.
          </h1>
          <p className="page-head__lede">
            2차시 단발부터 8차시 장기까지. 견적과 행정 준비도 함께합니다.
          </p>
        </div>
      </div>

      {/* 표 */}
      <section className="section section--tight">
        <div className="wrap">
          <table className="matrix">
            <thead>
              <tr>
                <th>대상</th>
                <th>2차시 · 단발</th>
                <th>4–8차시 · 장기</th>
              </tr>
            </thead>
            <tbody>
              {recommendTable.map((r) => (
                <tr key={r.audience}>
                  <td>{r.audience}</td>
                  <td>{r.single}</td>
                  <td>{r.long}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="matrix__foot">
            차시 수·인원에 따라 조정합니다. 예산 범위를 알려 주시면 그에 맞춰 구성합니다.
          </p>
        </div>
      </section>

      {/* 트랙 */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Tracks</p>
              <h2 className="h2">네 갈래의 수업.</h2>
            </div>
          </div>

          <div className="track-list">
            {tracks.map((t) => {
              const course = t.courseId ? courses.find((c) => c.id === t.courseId) : undefined;
              return (
                <article className="track-row" key={t.id}>
                  <div className="track-row__head">
                    <h3 className="track-row__name">{t.title}</h3>
                    <span className="track-row__en">{t.english}</span>
                  </div>
                  <div>
                    <p className="track-row__body">{t.summary}</p>
                    <div className="tags">
                      {t.topics.map((topic) => (
                        <span className="tag" key={topic}>
                          {topic}
                        </span>
                      ))}
                      {course ? (
                        <Link className="tag" href={`/course#${course.id}`}>
                          {course.kicker} 코스 →
                        </Link>
                      ) : null}
                    </div>
                  </div>
                  <div className="track-row__meta">
                    <strong>{t.audience}</strong>
                    {t.sessions}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2시간 프로그램 */}
      <section className="section band" id="mini">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Mini programs</p>
              <h2 className="h2">2시간에 끝나는 8종.</h2>
            </div>
            <div className="section__head-side">
              <Link href="/contact?purpose=school" className="link">
                일정 문의 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="mini-grid">
            {miniPrograms.map((m) => (
              <article className="mini-card" key={m.name}>
                <div className="mini-card__media">
                  {m.image ? <img src={asset(m.image)} alt={m.name} loading="lazy" /> : null}
                </div>
                <h3 className="mini-card__name">{m.name}</h3>
                <p className="mini-card__meta">
                  {m.time} · {m.audience} · {m.form}
                </p>
              </article>
            ))}
          </div>

          <p className="muted mt-32" style={{ fontSize: 13 }}>
            가격은 인원·차시·재료에 따라 달라 문의로 안내합니다.
          </p>
        </div>
      </section>

      {/* 행정 */}
      <section className="section">
        <div className="wrap">
          <div className="info-grid">
            <div className="info-block">
              <p className="eyebrow">Administration</p>
              <h2 className="h2 mt-16">담당자분이 준비할 것은 날짜와 인원뿐입니다.</h2>
              <div className="mt-24">
                <Link href="/contact?purpose=school" className="btn">
                  출강·견적 문의
                </Link>
              </div>
            </div>

            <div className="info-block">
              <ul className="partner-list" style={{ marginTop: 0 }}>
                {adminTrust.map((t) => (
                  <li key={t.label}>
                    <b style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{t.label}</b>
                    <span>{t.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="closing__panel">
          <h2 className="closing__title">
            {closing.title[0]}
            <br />
            {closing.title[1]}
          </h2>
          <p className="closing__note">{closing.note}</p>
          <div className="closing__action">
            <Link href={closing.cta.href} className="btn">
              {closing.cta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
