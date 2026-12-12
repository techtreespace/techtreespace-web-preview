import Link from 'next/link';
import CaseExplorer from '@/components/CaseExplorer';
import { cases, closing, designThinking, monthlySchedule } from '@/data/site-content';

export const metadata = { title: 'Schedule — 이달의 출강 · 누적 실적' };

export default function SchedulePage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Schedule</p>
          <h1 className="page-head__title">
            이달의 출강과
            <br />
            쌓여온 기록.
          </h1>
          <p className="page-head__lede">
            지금 달에 잡힌 수업과, 2017년부터 이어온 실적을 한 흐름으로 봅니다.
          </p>
        </div>
      </div>

      {/* 이달의 일정 */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">{monthlySchedule.eyebrow}</p>
              <h2 className="h2 mt-8">
                {monthlySchedule.title}{' '}
                <span className="muted" style={{ fontSize: '0.5em', fontWeight: 400, letterSpacing: 0 }}>
                  {monthlySchedule.month}
                </span>
              </h2>
            </div>
            <div className="section__head-side">
              <span className="section__note">현장 일정은 기관 사정으로 조정될 수 있습니다.</span>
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
            <Link href={monthlySchedule.cta.href} className="btn">
              {monthlySchedule.cta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 누적 실적 */}
      <section className="section band" id="history">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">History</p>
              <h2 className="h2 mt-8">누적 실적.</h2>
            </div>
            <div className="section__head-side">
              <span className="section__note">
                {cases.length}건 · 유형으로 걸러 봅니다.
              </span>
            </div>
          </div>

          <CaseExplorer />
        </div>
      </section>

      {/* 방식 */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div className="section__head-main">
              <p className="eyebrow">Method</p>
              <h2 className="h2 mt-8">수업은 디자인씽킹 5단계로.</h2>
            </div>
          </div>

          <div className="dt-list">
            {designThinking.map((d) => (
              <div className="dt" key={d.no}>
                <div className="dt__no">{d.no}</div>
                <div className="dt__name">{d.name}</div>
                <p className="dt__body">{d.body}</p>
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
