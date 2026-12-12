import Link from 'next/link';
import {
  cases,
  courses,
  dataSchema,
  miniPrograms,
  monthlySchedule,
  recommendTable,
  site,
  tracks,
} from '@/data/site-content';

export const metadata = { title: 'Data — 콘텐츠 관리' };

type Review = { where: string; item: string; note: string };

function collectReview(): Review[] {
  const out: Review[] = [];
  courses.forEach((c) => c.needsReview && out.push({ where: 'courses', item: c.title, note: c.needsReview }));
  tracks.forEach((t) => t.needsReview && out.push({ where: 'tracks', item: t.title, note: t.needsReview }));
  cases.forEach((c) => c.needsReview && out.push({ where: 'cases', item: c.client, note: c.needsReview }));
  return out;
}

const snippet = `// data/site-content.ts — 이달의 출강 일정 한 건 추가
export const monthlySchedule = {
  ...
  entries: [
    ...기존 항목,
    {
      date: '12.23', weekday: '수',
      place: '○○중학교',
      program: 'AI·메이커 출강',
      org: '○○교육지원청',
    },
  ],
};
// 저장 → 배포. 홈과 /schedule 목록에 자동 반영.`;

export default function AdminPage() {
  const review = collectReview();
  const counts = [
    { n: courses.length, l: '코스', f: 'courses' },
    { n: tracks.length, l: '교육 트랙', f: 'tracks' },
    { n: miniPrograms.length, l: 'Mini Programs', f: 'miniPrograms' },
    { n: monthlySchedule.entries.length, l: '이달 일정', f: 'monthlySchedule' },
    { n: cases.length, l: '누적 실적', f: 'cases' },
  ];

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Data</p>
          <h1 className="page-head__title">콘텐츠 관리</h1>
          <p className="page-head__lede">
            모든 목록은 data/site-content.ts 한 파일에서 나옵니다. 항목을 추가하면 페이지를 고치지
            않아도 홈과 목록에 반영됩니다.
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="admin-stats">
          {counts.map((c) => (
            <div className="admin-stat" key={c.f}>
              <div className="admin-stat__n">{String(c.n).padStart(2, '0')}</div>
              <div className="admin-stat__l">{c.l}</div>
              <div className="admin-stat__f">{c.f}</div>
            </div>
          ))}
        </div>

        <div className="admin-block">
          <div className="admin-block__head">
            <h3>1. 데이터 구조</h3>
            <span className="muted">배열 하나 = 목록 하나</span>
          </div>
          <table className="table matrix" style={{ fontSize: 13.5 }}>
            <thead>
              <tr>
                <th>배열</th>
                <th>화면</th>
                <th>필드</th>
              </tr>
            </thead>
            <tbody>
              {dataSchema.map((d) => (
                <tr key={d.array}>
                  <td style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12.5 }}>{d.array}</td>
                  <td>{d.label}</td>
                  <td style={{ color: 'var(--muted)' }}>{d.fields}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-block">
          <div className="admin-block__head">
            <h3>2. 항목 추가 방법</h3>
            <span className="muted">{snippet.split('\n').length} lines</span>
          </div>
          <pre className="code">{snippet}</pre>
        </div>

        <div className="admin-block">
          <div className="admin-block__head">
            <h3>3. 확인 필요 항목</h3>
            <span className="muted">{review.length} items · needsReview</span>
          </div>
          {review.length === 0 ? (
            <p className="muted">확인 대기 항목이 없습니다.</p>
          ) : (
            review.map((r) => (
              <div className="review" key={`${r.where}-${r.item}`}>
                <b>{r.where}</b>
                <div>
                  <strong style={{ fontWeight: 500 }}>{r.item}</strong>
                  <div className="muted" style={{ fontSize: 13 }}>
                    {r.note}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="admin-block">
          <div className="admin-block__head">
            <h3>4. 등록된 코스</h3>
            <Link className="link" href="/course">
              /course <span className="arw" aria-hidden>→</span>
            </Link>
          </div>
          <table className="matrix" style={{ fontSize: 13.5 }}>
            <thead>
              <tr>
                <th>코스</th>
                <th>교구</th>
                <th>대상</th>
                <th>차시</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.title}</td>
                  <td>{c.role}</td>
                  <td>{c.audience}</td>
                  <td>{c.sessions}</td>
                  <td style={{ color: 'var(--muted)' }}>{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-block" style={{ borderBottom: 'none' }}>
          <div className="admin-block__head">
            <h3>5. 누적 실적 (원본)</h3>
            <Link className="link" href="/schedule#history">
              /schedule#history <span className="arw" aria-hidden>→</span>
            </Link>
          </div>
          <table className="matrix" style={{ fontSize: 13.5 }}>
            <thead>
              <tr>
                <th>연도</th>
                <th>기관</th>
                <th>과정</th>
                <th>유형</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={`${c.year}-${c.client}-${c.program}`}>
                  <td style={{ color: 'var(--muted)' }}>{c.year}</td>
                  <td>{c.client}</td>
                  <td>{c.program}</td>
                  <td style={{ color: 'var(--muted)' }}>{c.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted mt-24" style={{ fontSize: 12.5 }}>
            UPDATED {site.updatedAt} · 정적 내보내기(output: export)
          </p>
        </div>
      </div>
    </>
  );
}
