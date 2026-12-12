import { labs } from '@/data/site-content';

export const metadata = { title: 'Labs — 웹 랩' };

export default function LabsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Labs</p>
          <h1 className="page-head__title">설치 없이 여는 실험실.</h1>
          <p className="page-head__lede">
            브라우저에서 바로 열리는 세 개의 랩. 수업에서는 계정 없이 링크만 나눕니다.
          </p>
        </div>
      </div>

      <section className="section section--tight">
        <div className="wrap">
          <div className="lab-grid">
            {labs.map((l) => (
              <a className="lab-card" href={l.href} target="_blank" rel="noreferrer" key={l.name}>
                <div>
                  <p className="lab-card__tag">{l.tag}</p>
                  <h2 className="lab-card__name">{l.name}</h2>
                  <p className="lab-card__body">{l.summary}</p>
                </div>
                <div className="lab-card__foot">
                  <span>{l.points.join(' · ')}</span>
                  <span className="lab-card__open">열기 ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
