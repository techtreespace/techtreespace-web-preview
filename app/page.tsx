import Link from 'next/link';
import {
  brands,
  heroBanner,
  heroImage,
  proofLine,
  stages,
  tracks,
} from '@/data/site-content';
import { asset } from '@/lib/asset';

export default function HomePage() {
  return (
    <>
      {/* 얇은 배너 */}
      <div className="notice">
        <div className="notice__inner">
          <span className="notice__tag">{heroBanner.tag}</span>
          <span className="notice__text">{heroBanner.title}</span>
          <Link className="notice__link" href={heroBanner.href}>
            {heroBanner.cta} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* 히어로 */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__grid">
            <div className="hero__copy">
              <h1 className="hero__motto">
                <span className="hero__pair">
                  MAKE <i className="x">×</i>
                </span>{' '}
                <span className="hero__pair">
                  LEARN <i className="x">×</i>
                </span>{' '}
                <span className="hero__pair">
                  PLAY <i className="x">×</i> <span className="q">?</span>
                </span>
              </h1>
              <p className="hero__lede">
                기술을 쌓아 배움을 피우고, 결과로 남깁니다.
                <br />
                학교와 기관의 수업을 설계하고, 그 수업에 쓰는 교구를 직접 만듭니다.
              </p>
              <div className="hero__actions">
                <Link href="/contact?purpose=school" className="btn">
                  출강·기관 문의
                </Link>
                <Link href="/programs" className="link">
                  과정 보기 <span className="arw" aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="hero__media">
              <img src={asset(heroImage)} alt="테크트리스페이스 수업에 쓰는 전자 부품" />
            </div>
          </div>

          <p className="hero__proof">{proofLine}</p>
        </div>
      </section>

      {/* 세계관 */}
      <section className="section section--tight band">
        <div className="wrap">
          <div className="stages">
            {stages.map((s) => (
              <article className="stage" key={s.en}>
                <div className="stage__en">{s.en}</div>
                <h2 className="stage__title">{s.ko}</h2>
                <p className="stage__body">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 브랜드 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Brands</p>
              <h2 className="h2 mt-8">직접 만드는 세 가지.</h2>
            </div>
            <Link href="/brands" className="link">
              브랜드 자세히 <span className="arw" aria-hidden>→</span>
            </Link>
          </div>

          <div className="brand-grid">
            {brands.map((b) => (
              <Link className="brand-card" href={`/brands#${b.id}`} key={b.id}>
                <div className="brand-card__media">
                  {b.image ? <img src={asset(b.image)} alt={`${b.name} 제품`} loading="lazy" /> : null}
                </div>
                <div className="brand-card__name">
                  {b.wordmark}
                  <span className="brand-card__status">{b.status}</span>
                </div>
                <p className="brand-card__body">{b.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 트랙 */}
      <section className="section band">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Programs</p>
              <h2 className="h2 mt-8">네 갈래의 수업.</h2>
            </div>
            <Link href="/programs" className="link">
              프로그램 전체 <span className="arw" aria-hidden>→</span>
            </Link>
          </div>

          <div className="track-list">
            {tracks.map((t) => (
              <Link className="track-row" href="/programs" key={t.id}>
                <div>
                  <div className="track-row__name">{t.title}</div>
                  <span className="track-row__en">{t.english}</span>
                </div>
                <p className="track-row__body">{t.summary}</p>
                <div className="track-row__meta">
                  <strong>{t.audience}</strong>
                  {t.sessions}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* B2B 문의 */}
      <section className="cta-band">
        <div className="wrap">
          <div className="cta-band__inner">
            <div className="cta-band__text">
              <h2 className="h2">
                학급 하나부터 시작합니다.
                <br />
                견적서까지 하루면 됩니다.
              </h2>
              <p className="cta-band__proof">
                가톨릭대 디지털새싹 · 중구진로직업체험지원센터 · 서대문장애인종합복지관 · KAIoT협회
              </p>
            </div>
            <div className="cta-band__action">
              <Link href="/contact?purpose=school" className="btn">
                문의하기
              </Link>
              <span className="muted">기관명 · 대상 · 인원 · 희망 일정</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
