import Link from 'next/link';
import ClosingBand from '@/components/ClosingBand';
import {
  adminTrust,
  cases,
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
          {'external' in heroBanner && heroBanner.external ? (
            <a className="notice__link" href={heroBanner.href} target="_blank" rel="noreferrer">
              {heroBanner.cta} <span aria-hidden>↗</span>
            </a>
          ) : (
            <Link className="notice__link" href={heroBanner.href}>
              {heroBanner.cta} <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>

      {/* 풀블리드 히어로 — 화면 폭을 채우는 사진 위에 좌측 제목 */}
      <section className="hero-full">
        <img className="hero-full__img" src={asset(heroImage)} alt="스튜디오 테이블에서 신디사이저 보드를 조립하는 손" />
        <div className="hero-full__scrim" aria-hidden />
        <div className="wrap hero-full__inner">
          <h1 className="hero-full__title">
            <span>
              MAKE <i className="x">×</i> LEARN
            </span>
            <span>
              PLAY <i className="x">×</i> ?
            </span>
          </h1>
          <p className="hero-full__lede">{hero.lede}</p>
          <div className="hero-full__actions">
            <Link href={hero.primary.href} className="btn btn--white">
              {hero.primary.label}
            </Link>
            <Link href={hero.secondary.href} className="btn btn--outline-white">
              {hero.secondary.label} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 히어로 아래 얇은 신뢰 한 줄 */}
      <div className="wrap">
        <p className="trustbar">
          {proofLine.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      </div>

      {/* 1. 코스 3장 — 간격 없이 붙인 카드 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <h2 className="h2">직접 만든 교구로 진행하는 세 가지 코스</h2>
            </div>
            <div className="section__head-side">
              <p className="section__note">소리, 로봇, 메이커. 대상과 시간에 맞춰 고릅니다.</p>
              <Link href="/course" className="link">
                코스 전체 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="course-flush">
            {courses.map((c) => (
              <Link className="course-flush__card" href={`/course#${c.id}`} key={c.id}>
                <div className="course-flush__media">
                  <img src={asset(c.image)} alt={`${c.title} 교구`} loading="lazy" />
                </div>
                <div className="course-flush__body">
                  <p className="course-flush__cat">{c.kicker}</p>
                  <h3 className="course-flush__title">{c.title}</h3>
                  <p className="course-flush__desc">{c.short}</p>
                  <div className="course-flush__foot">
                    <span className="course-flush__meta">
                      {c.audience} · {c.sessions} · {c.status}
                    </span>
                    <span className="course-flush__more">
                      자세히 보기 <span className="arw" aria-hidden>→</span>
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
              <h2 className="h2">대상과 차시로 고르는 수업</h2>
            </div>
            <div className="section__head-side">
              <p className="section__note">단발 수업부터 학기 과정까지, 같은 교구로 이어 갑니다.</p>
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
            S2B 학교장터 등록 준비 중 · 전자세금계산서 · 견적서·강의계획서 — 행정 준비는 저희가 합니다.
          </p>

          <ul className="admin-strip">
            {adminTrust.map((t) => (
              <li key={t.label}>
                <strong>{t.label}</strong>
                <span>{t.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. 이달의 출강 일정 + 누적 실적 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <h2 className="h2">
                이달의 출강 일정과 누적 실적{' '}
                <span className="h2__sub">{monthlySchedule.month}</span>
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
            <h3>최근 실적</h3>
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

      {/* 4. 회색 클로징 CTA 밴드 — 양쪽 교구 컷 */}
      <ClosingBand />
    </>
  );
}
