import Link from 'next/link';
import {
  brands,
  cases,
  entries,
  heroBanner,
  labs,
  metricLine,
  metrics,
  miniPrograms,
  site,
  stages,
  tracks,
} from '@/data/site-content';
import { asset } from '@/lib/asset';

const kindLabel: Record<string, string> = {
  school: 'SCHOOL',
  care: 'CARE',
  org: 'ORG',
  show: 'SHOW',
  product: 'PRODUCT',
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__top">
            <span className="mono">SEOUL, KR · SINCE {site.since}</span>
            <span className="mono mono--muted">SCHOOLS &amp; INSTITUTIONS — B2B</span>
          </div>

          {/* 배너 슬롯 — data 의 heroBanner 로 교체 */}
          <div className="banner">
            <span className="banner__tag">{heroBanner.tag}</span>
            <span className="banner__title">{heroBanner.title}</span>
            <span className="banner__body">{heroBanner.body}</span>
            <Link className="banner__cta" href={heroBanner.href}>
              {heroBanner.cta}
            </Link>
          </div>

          <h1 className="hero__motto">
            MAKE <span className="x">×</span> LEARN <span className="x">×</span> PLAY{' '}
            <span className="x">×</span> <span className="q">?</span>
          </h1>

          <div className="hero__bottom">
            <p className="hero__lede">
              테크트리스페이스는 기술을 하나씩 쌓아 배움으로 피우고, 결과로 남기는 교육·제작
              스튜디오입니다. 학교와 기관의 수업을 설계하고, 그 수업에 쓰는 교구를 직접 만듭니다.
              <br />
              <strong>남의 교구로 수업만 하는 곳이 아니라, 자체 브랜드를 연구·설계해 학교 현장까지
              가져갑니다.</strong>
            </p>

            <dl className="hero__meta">
              <div>
                <dt>설립</dt>
                <dd>{site.since} · 서울 광진</dd>
              </div>
              <div>
                <dt>자체 브랜드</dt>
                <dd>oscimo · xrover · KITIZ</dd>
              </div>
              <div>
                <dt>수업 대상</dt>
                <dd>초 · 중 · 고 · 성인</dd>
              </div>
              <div>
                <dt>문의</dt>
                <dd>{site.email}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 3단계 세계관 */}
        <div className="wrap" style={{ padding: 0 }}>
          <div className="stages">
            {stages.map((s) => (
              <article className="stage" key={s.no}>
                <div className="stage__no">
                  <span>{s.no}</span>
                  <span>{s.en}</span>
                </div>
                <div className="stage__ko">{s.ko}</div>
                <p className="stage__body">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 빠른 진입 */}
      <section className="wrap" style={{ padding: 0 }}>
        <div className="entries">
          {entries.map((e) => (
            <Link className="entry" href={e.href} key={e.no}>
              <span className="entry__arrow">↗</span>
              <span className="entry__no">{e.no}</span>
              <span className="entry__kick">{e.kicker}</span>
              <span className="entry__title">{e.title}</span>
              <span className="entry__body">{e.body}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 지표 */}
      <section className="wrap" style={{ padding: 0 }}>
        <div className="metrics">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="metric__value">{m.value}</div>
              <div className="metric__label">{m.label}</div>
              <div className="metric__note">{m.note}</div>
            </div>
          ))}
        </div>
        <div className="metric-line">
          <span className="mono mono--muted">{metricLine}</span>
          <Link href="/cases" className="mono">
            실적 전체 보기 →
          </Link>
        </div>
      </section>

      {/* PROGRAM PREVIEW */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">01 — PROGRAMS</div>
              <div className="ko-label mt-8">배움의 과정</div>
            </div>
            <h2>학교와 기관의 차시에 맞춰 설계합니다.</h2>
            <p>
              대상과 차시, 인원을 기준으로 과정을 고릅니다. 2차시 단발 체험부터 8차시 장기
              과정까지, 행정 서류와 결제까지 한 번에 준비합니다.
            </p>
          </div>

          <div className="rows">
            {tracks.map((t) => (
              <div className="row" key={t.id}>
                <div className="row__no">{t.no}</div>
                <div>
                  <div className="row__title">{t.title}</div>
                  <div className="row__en">{t.english}</div>
                </div>
                <div className="row__body">
                  {t.summary}
                  <div className="row__topics">
                    {t.topics.slice(0, 4).map((topic) => (
                      <span className="chip" key={topic}>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="row__side">
                  <strong>{t.audience}</strong>
                  {t.sessions}
                  <Link className="row__cta" href="/programs">
                    자세히 →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND PREVIEW — 3대 주력 동등 배치 */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">02 — BRANDS</div>
              <div className="ko-label mt-8">우리가 만드는 것</div>
            </div>
            <h2>세 개의 브랜드, 같은 방식.</h2>
            <p>
              회로를 설계하고 펌웨어를 쓰고, 교안과 함께 학교에 보냅니다. 수업에서 나온 문제가
              다음 제품의 사양이 됩니다.
            </p>
          </div>
        </div>

        <div className="wrap" style={{ padding: 0 }}>
          <div className="brand-grid">
            {brands.map((b) => (
              <Link className="brand-card" href={`/brands#${b.id}`} key={b.id}>
                <div className="brand-card__top">
                  <span className="brand-card__name">{b.wordmark}</span>
                  <span className="mono mono--muted">{b.status}</span>
                </div>
                <div className="brand-card__role">{b.role}</div>
                <div className="brand-card__media">
                  {b.image ? (
                    <img src={asset(b.image)} alt={`${b.name} 제품 사진`} loading="lazy" />
                  ) : (
                    <span>{b.name.toUpperCase()}</span>
                  )}
                </div>
                <p className="brand-card__body">{b.summary}</p>
                <div className="brand-card__link">
                  <span>{b.program.label}</span>
                  <span>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LABS + MINI + CASES 요약 */}
      <section className="section">
        <div className="wrap">
          <div className="two-col two-col--wide">
            <div>
              <div className="sec-head" style={{ gridTemplateColumns: '1fr', borderBottom: 'none', paddingBottom: 0 }}>
                <div>
                  <div className="mono">03 — LABS</div>
                  <h2 className="mt-8">설치 없이 여는 실험실.</h2>
                </div>
              </div>
              <div className="lab-list mt-16">
                {labs.map((l) => (
                  <a
                    className="lab"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    key={l.name}
                    style={{ gridTemplateColumns: '46px minmax(0,1fr) 90px' }}
                  >
                    <div className="row__no">{l.no}</div>
                    <div>
                      <div className="lab__name">{l.name}</div>
                      <div className="lab__body">{l.summary}</div>
                    </div>
                    <div className="lab__go">OPEN ↗</div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="sec-head" style={{ gridTemplateColumns: '1fr', borderBottom: 'none', paddingBottom: 0 }}>
                <div>
                  <div className="mono">04 — MINI PROGRAMS</div>
                  <h2 className="mt-8">2시간에 끝나는 8종.</h2>
                  <p className="mt-8 note">
                    장비 소개·안전교육·조립·공유까지 2시간. {miniPrograms.length}종의 입문 키트로
                    시작합니다.
                  </p>
                </div>
              </div>
              <table className="table mt-16">
                <tbody>
                  {miniPrograms.slice(0, 5).map((m) => (
                    <tr key={m.name}>
                      <td className="strong">{m.name}</td>
                      <td className="num">{m.time}</td>
                      <td className="num">{m.audience}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3}>
                      <Link className="mono" href="/programs#mini">
                        + 나머지 {miniPrograms.length - 5}종 보기 →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 최근 실적 */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-label">
              <div className="mono">05 — RECENT</div>
              <div className="ko-label mt-8">최근 실적</div>
            </div>
            <h2>수업은 현장에서 검증됩니다.</h2>
            <p>2026년 진행·예정된 과정 중 최근 다섯 건.</p>
          </div>
          <div className="case-list">
            {cases.slice(0, 5).map((c) => (
              <div className="case-row" key={`${c.year}-${c.client}`}>
                <div className="case-row__year">{c.year}</div>
                <div className="case-row__client">{c.client}</div>
                <div className="case-row__program">{c.program}</div>
                <div className="case-row__kind">{kindLabel[c.kind]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="b2b">
        <div className="wrap">
          <div className="b2b__head" style={{ borderBottom: 'none' }}>
            <div>
              <div className="b2b__badge">
                <span className="dot" style={{ background: 'var(--orange)', width: 6, height: 6, display: 'inline-block' }} />
                FOR SCHOOLS
              </div>
            </div>
            <h2>
              학급 하나부터 시작합니다.
              <br />
              견적서까지 하루면 됩니다.
            </h2>
            <p>
              기관명·대상·인원·희망 일정만 알려 주세요. S2B 학교장터 대응, 전자세금계산서,
              강사 행정 서류까지 준비되어 있습니다.
            </p>
          </div>
          <div className="b2b__cta">
            <span className="mono">PROGRAMS → CONTACT</span>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="btn btn--light" href="/contact?purpose=school">
                출강·견적 문의 →
              </Link>
              <Link className="btn btn--outline-light" href="/programs">
                과정 보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
