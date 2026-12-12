import Link from 'next/link';
import { brands, site } from '@/data/site-content';
import { asset } from '@/lib/asset';

export const metadata = { title: 'Brands — 자체 브랜드' };

export default function BrandsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Brands</p>
          <h1 className="page-head__title">직접 만드는 세 가지.</h1>
          <p className="page-head__lede">
            회로를 설계하고 펌웨어를 쓰고, 교안과 함께 학교로 보냅니다.
          </p>
        </div>
      </div>

      <div className="wrap">
        {brands.map((b) => (
          <section className="brand-detail" id={b.id} key={b.id}>
            <div className="brand-detail__media">
              {b.image ? <img src={asset(b.image)} alt={`${b.name} 제품`} loading="lazy" /> : null}
            </div>

            <div className="brand-detail__info">
              <h2 className="brand-detail__name">{b.wordmark}</h2>
              <p className="brand-detail__role">
                {b.role} · {b.audience} · {b.status}
              </p>
              <p className="brand-detail__body">{b.summary}</p>

              <ul className="spec-list">
                {b.lineup.map((l) => (
                  <li key={l.name}>
                    <b>{l.name}</b>
                    <span>{l.status}</span>
                  </li>
                ))}
                {b.specs.map((s) => (
                  <li key={s.label}>
                    <span>{s.label}</span>
                    <b>{s.value}</b>
                  </li>
                ))}
              </ul>

              <div className="brand-detail__actions">
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noreferrer" className="link">
                    사이트 보기 <span className="arw" aria-hidden>↗</span>
                  </a>
                ) : null}
                <Link href="/contact?purpose=kit" className="link">
                  교구·납품 문의 <span className="arw" aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 납품 */}
      <section className="section band">
        <div className="wrap">
          <div className="cta-band__inner">
            <div className="cta-band__text">
              <p className="eyebrow">Supply</p>
              <h2 className="h2 mt-8">학급 단위 납품까지.</h2>
              <p className="cta-band__proof">
                부품 · 무납땜 캐리어 PCB · 교안 · 사용설명서 · 출고 전 검수
              </p>
            </div>
            <div className="cta-band__action">
              <Link href="/contact?purpose=kit" className="btn">
                수량·납기 문의
              </Link>
              <span className="muted">
                oscimo 제품 정보는{' '}
                <a href={site.external.oscimo} target="_blank" rel="noreferrer" className="link">
                  oscimo.com
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
