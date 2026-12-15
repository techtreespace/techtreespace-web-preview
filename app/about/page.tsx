import Link from 'next/link';
import ClosingBand from '@/components/ClosingBand';
import { about, closing, partners, site, stages } from '@/data/site-content';

export const metadata = { title: 'About — 회사·세계관' };

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1 className="page-head__title">
            기술을 쌓아 꽃을 피우고,
            <br />
            열매를 맺습니다
          </h1>
          <p className="page-head__lede">{about.lede}</p>
        </div>
      </div>

      {/* 세계관 */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="stages">
            {stages.map((s) => (
              <article className="stage" key={s.en}>
                <div className="stage__meta">
                  <span className="stage__no">{s.no}</span>
                  <span className="stage__en">{s.en}</span>
                </div>
                <h2 className="stage__title">{s.ko}</h2>
                <p className="stage__body">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 소개 */}
      <section className="section">
        <div className="wrap">
          <div className="info-grid">
            <div className="prose">
              <p className="eyebrow">회사 소개</p>
              <h2 className="h2 mt-8">{site.name}</h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 12)}>{p}</p>
              ))}
            </div>

            <div>
              <ul className="about-facts">
                {about.facts.map((f) => (
                  <li key={f.label}>
                    <span className="k">{f.label}</span>
                    <span className="v">{f.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 함께한 곳 */}
      <section className="section section--tight band">
        <div className="wrap">
          <div className="info-grid">
            <div className="info-block">
              <h3>함께한 곳</h3>
              <ul className="partner-list">
                {partners.map((p) => (
                  <li key={p.name}>
                    <b className="partner-list__k">{p.name}</b>
                    <span>{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <h3>연락처</h3>
              <ul className="partner-list">
                <li>
                  <span>주소</span>
                  <b className="partner-list__k partner-list__k--plain">{site.address}</b>
                </li>
                <li>
                  <span>메일</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <span>운영 시간</span>
                  <b className="partner-list__k partner-list__k--plain">{site.hours}</b>
                </li>
                <li>
                  <span>문의</span>
                  <Link href={closing.cta.href}>{closing.cta.label} →</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
