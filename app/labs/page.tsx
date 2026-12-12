import { labs } from '@/data/site-content';

export const metadata = { title: 'LABS — 웹 랩' };

export default function LabsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="page-head__row">
            <div>
              <div className="mono">03 — LABS / 실험실</div>
              <h1 className="page-title mt-16">
                LABS
                <small>설치 없이 브라우저에서 여는 실험실. 수업 중에도, 집에서도 같은 화면.</small>
              </h1>
            </div>
            <div className="page-head__meta">
              <span className="mono">3 LABS</span>
              <span className="mono mono--muted mt-8">NO INSTALL · FREE</span>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="lab-list">
            {labs.map((l) => (
              <a className="lab" href={l.href} target="_blank" rel="noreferrer" key={l.name}>
                <div className="row__no">{l.no}</div>
                <div>
                  <div className="lab__tag">{l.tag}</div>
                  <div className="lab__name">{l.name}</div>
                </div>
                <div>
                  <p className="lab__body">{l.summary}</p>
                  <div className="row__topics">
                    {l.points.map((p) => (
                      <span className="chip" key={p}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lab__go">OPEN ↗</div>
              </a>
            ))}
          </div>
          <p className="note mt-24">
            랩은 모두 외부 도메인에서 열립니다. 수업에서는 계정 없이 링크만 배포합니다.
          </p>
        </div>
      </section>
    </>
  );
}
