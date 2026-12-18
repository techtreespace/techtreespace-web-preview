import Link from 'next/link';
import ClosingBand from '@/components/ClosingBand';
import ShotStrip from '@/components/ShotStrip';
import { adminTrust, courses, tone8Shots } from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'Course — 코스' };

export default function CoursePage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1 className="page-head__title">
            직접 만든 교구로
            <br />
            진행하는 세 가지 코스
          </h1>
          <p className="page-head__lede">
            소리, 로봇, 메이커. 코스마다 쓰는 교구와 차시가 다릅니다. 학교와 기관 일정에 맞춰 조정합니다.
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

      {/* tone8 실물 컷 — oscimo.com 에 올린 사진 그대로 */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <h2 className="h2">
                수업에 쓰는 tone8 한 벌 <span className="h2__sub">oscimo</span>
              </h2>
            </div>
            <div className="section__head-side">
              <p className="section__note">
                브레드보드에 나노와 택트 다섯, 노브 여섯. 납땜 없이 꽂아 첫 소리까지 갑니다.
              </p>
              <a
                className="link"
                href="https://oscimo.com/products/tone8"
                target="_blank"
                rel="noreferrer"
              >
                oscimo.com에서 보기 <span className="arw" aria-hidden>↗</span>
              </a>
            </div>
          </div>

          <ShotStrip shots={tone8Shots} />
        </div>
      </section>

      {/* 납품·행정 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <h2 className="h2">학급 단위로 납품합니다</h2>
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

      <ClosingBand />
    </>
  );
}
