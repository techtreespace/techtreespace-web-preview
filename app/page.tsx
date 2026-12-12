import Link from 'next/link';
import {
  cases,
  closing,
  courses,
  hero,
  heroBanner,
  heroImage,
  monthlySchedule,
  proofLine,
  recommendTable,
  recentCaseCount,
} from '@/data/site-content';
import { asset } from '@/lib/asset';

export default function HomePage() {
  const recent = cases.slice(0, recentCaseCount);

  return (
    <>
      {/* 얇은 공지 배너 */}
      <div className="notice">
        <div className="notice__inner">
          <span className="notice__tag">{heroBanner.tag}</span>
          <span className="notice__text">{heroBanner.title}</span>
          <Link className="notice__link" href={heroBanner.href}>
            {heroBanner.cta} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* 히어로 — 큰 사진 */}
      <section className="hero">
        <div className="wrap hero__inner">
          <h1 className="hero__title">
            <span>
              MAKE <i className="x">×</i> LEARN
            </span>
            <span>
              PLAY <i className="x">×</i> ?
            </span>
          </h1>

          <div className="hero__aside">
            <p className="hero__lede">{hero.lede}</p>
            <div className="hero__actions">
              <Link href={hero.primary.href} className="btn">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn--line">
                {hero.secondary.label} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>

        <figure className="hero__photo">
          <img src={asset(heroImage)} alt="수업에 쓰는 전자 부품과 보드" />
        </figure>

        <div className="wrap hero__trust-wrap">
          <p className="hero__trust">
            {proofLine.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>
      </section>

      {/* 1. 코스 3장 카드 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Course</p>
              <h2 className="h2">직접 만든 교구로 여는 세 갈래 코스.</h2>
            </div>
            <div className="section__head-side">
              <p className="section__note">소리 · 로봇 · 메이커. 대상과 시간에 맞춰 고릅니다.</p>
              <Link href="/course" className="link">
                코스 전체 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="course-grid">
            {courses.map((c) => (
              <Link className="course-card" href={`/course#${c.id}`} key={c.id}>
                <div className="course-card__media">
                  <img src={asset(c.image)} alt={`${c.title} 교구`} loading="lazy" />
                </div>
                <div className="course-card__body">
                  <p className="course-card__kicker">
                    <em>{c.no}</em>
                    {c.kicker}
                  </p>
                  <h3 className="course-card__title">{c.title}</h3>
                  <p className="course-card__desc">{c.short}</p>
                  <div className="course-card__foot">
                    <span>
                      {c.audience} · {c.sessions}
                    </span>
                    <span className="course-card__more">
                      코스 보기 <span aria-hidden>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 기관·대상별 표 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Programs</p>
              <h2 className="h2">대상과 차시로 고르는 표.</h2>
            </div>
            <div className="section__head-side">
              <Link href="/programs" className="link">
                프로그램 전체 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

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
            S2B 학교장터 · 전자세금계산서 · 견적서·강의계획서 — 행정 준비는 저희가 합니다.
          </p>
        </div>
      </section>

      {/* 3. 이달의 출강 일정 + 최근 실적 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Schedule</p>
              <h2 className="h2">
                이달의 출강 일정 <span className="muted" style={{ fontSize: '0.55em', fontWeight: 400, letterSpacing: 0 }}>
                  {monthlySchedule.month}
                </span>
              </h2>
            </div>
            <div className="section__head-side">
              <Link href="/schedule" className="link">
                전체 일정·기록 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <ol className="sched-list">
            {monthlySchedule.entries.map((e) => (
              <li className="sched-list__row" key={`${e.date}-${e.place}`}>
                <span className="sched-list__date">
                  {e.date} <em>({e.weekday})</em>
                </span>
                <span className="sched-list__place">
                  {e.place}
                  {e.tag ? <span className="sched-tag">{e.tag}</span> : null}
                </span>
                <span className="sched-list__program">{e.program}</span>
                <span className="sched-list__org">{e.org ?? ''}</span>
              </li>
            ))}
          </ol>

          <div className="sched-list__foot">
            <p className="sched-list__note">{monthlySchedule.note}</p>
            <Link href={monthlySchedule.cta.href} className="btn btn--line">
              {monthlySchedule.cta.label}
            </Link>
          </div>

          <div className="sub-head">
            <h3>
              최근 실적 <span>History</span>
            </h3>
            <Link href="/schedule#history" className="link">
              전체 기록 <span className="arw" aria-hidden>→</span>
            </Link>
          </div>

          <ul className="case-strip">
            {recent.map((c) => (
              <li className="case-strip__row" key={`${c.year}-${c.client}-${c.program}`}>
                <span className="case-strip__year">{c.year}</span>
                <span className="case-strip__client">{c.client}</span>
                <span className="case-strip__program">{c.program}</span>
                <span className="case-strip__note">{c.note ?? ''}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. 회색 밴드 클로징 CTA */}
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
