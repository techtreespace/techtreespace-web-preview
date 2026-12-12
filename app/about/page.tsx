import Link from 'next/link';
import { about, closing, partners, site, stages } from '@/data/site-content';

export const metadata = { title: 'About — 회사·세계관' };

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1 className="page-head__title">
            기술을 쌓아 꽃을 피우고,
            <br />
            열매를 맺습니다.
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
                <div className="stage__no">{s.no}</div>
                <div className="stage__en">{s.en}</div>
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
              <p className="eyebrow">Company</p>
              <h2 className="h2 mt-16" style={{ marginBottom: 22 }}>
                {site.name}
              </h2>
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
              <p className="eyebrow">Partners</p>
              <h3 className="mt-8">함께한 곳</h3>
              <ul className="partner-list">
                {partners.map((p) => (
                  <li key={p.name}>
                    <b style={{ fontWeight: 500 }}>{p.name}</b>
                    <span>{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <p className="eyebrow">Contact</p>
              <h3 className="mt-8">연락처</h3>
              <ul className="partner-list">
                <li>
                  <span>주소</span>
                  <b style={{ fontWeight: 400, textAlign: 'right' }}>{site.address}</b>
                </li>
                <li>
                  <span>메일</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <span>운영 시간</span>
                  <b style={{ fontWeight: 400 }}>{site.hours}</b>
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
