import Link from 'next/link';
import { adminTrust, closing, courses } from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'Course — 코스' };

export default function CoursePage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Course</p>
          <h1 className="page-head__title">
            직접 만든 교구로
            <br />
            여는 세 갈래 코스.
          </h1>
          <p className="page-head__lede">
            소리, 로봇, 메이커. 코스마다 쓰는 교구와 차시가 다릅니다. 학교·기관 일정에 맞춰 조정합니다.
          </p>
        </div>
      </div>

      <div className="wrap">
        {courses.map((c) => (
          <section className="course-block" id={c.id} key={c.id}>
            <div className="course-block__media">
              <img src={asset(c.image)} alt={`${c.title} 교구`} loading="lazy" />
            </div>

            <div>
              <p className="course-block__kicker">
                <em>{c.no}</em>
                {c.kicker}
                <span className="course-status">{c.status}</span>
              </p>
              <h2 className="course-block__title">{c.title}</h2>
              <p className="course-block__body">{c.body}</p>

              <ul className="facts">
                {c.facts.map((f) => (
                  <li key={f.label}>
                    <span>{f.label}</span>
                    <b>{f.value}</b>
                  </li>
                ))}
              </ul>

              <div className="course-links">
                {c.links.map((l) =>
                  l.external ? (
                    <a className="link" key={l.label} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <span className="arw" aria-hidden>↗</span>
                    </a>
                  ) : (
                    <Link className="link" key={l.label} href={l.href}>
                      {l.label} <span className="arw" aria-hidden>→</span>
                    </Link>
                  ),
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 납품·행정 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Supply</p>
              <h2 className="h2">학급 단위 납품까지.</h2>
            </div>
            <div className="section__head-side">
              <Link href="/contact?purpose=kit" className="link">
                교구·S2B 문의 <span className="arw" aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="trust-grid">
            {adminTrust.map((t) => (
              <div key={t.label}>
                <h3>{t.label}</h3>
                <p>{t.body}</p>
              </div>
            ))}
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
