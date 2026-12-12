import Link from 'next/link';
import {
  brands,
  cases,
  dataSchema,
  labs,
  miniPrograms,
  recommendTable,
  site,
  tracks,
} from '@/data/site-content';

export const metadata = { title: 'Data — 콘텐츠 관리' };

type Review = { where: string; item: string; note: string };

function collectReview(): Review[] {
  const out: Review[] = [];
  tracks.forEach((t) => t.needsReview && out.push({ where: 'tracks', item: t.title, note: t.needsReview }));
  brands.forEach((b) => b.needsReview && out.push({ where: 'brands', item: b.name, note: b.needsReview }));
  cases.forEach((c) => c.needsReview && out.push({ where: 'cases', item: c.client, note: c.needsReview }));
  return out;
}

const snippet = `// data/site-content.ts — 실적 한 건 추가
export const cases: CaseEntry[] = [
  ...기존 항목,
  {
    year: '2027',
    client: '○○고등학교',
    program: 'xrover 로봇 주행 프로젝트',
    kind: 'school',        // school | care | org | show | product
    note: '2학년 6차시',
  },
];
// 저장 → 배포. /cases 목록과 필터 카운트에 자동 반영.`;

export default function AdminPage() {
  const review = collectReview();
  const counts = [
    { n: tracks.length, l: '교육 트랙', f: 'tracks' },
    { n: miniPrograms.length, l: 'Mini Programs', f: 'miniPrograms' },
    { n: brands.length, l: '브랜드', f: 'brands' },
    { n: cases.length, l: '실적', f: 'cases' },
    { n: labs.length, l: '웹 랩', f: 'labs' },
    { n: recommendTable.length, l: 'B2B 추천', f: 'recommendTable' },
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
          <table className="table">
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
                  <td className="num">{d.array}</td>
                  <td className="strong">{d.label}</td>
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
            <h3>4. 등록된 브랜드</h3>
            <Link className="link" href="/brands">
              /brands <span className="arw" aria-hidden>→</span>
            </Link>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>브랜드</th>
                <th>역할</th>
                <th>상태</th>
                <th>연결 과정</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((b) => (
                <tr key={b.id}>
                  <td className="strong">{b.wordmark}</td>
                  <td>{b.role}</td>
                  <td className="num">{b.status}</td>
                  <td>{b.program.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-block" style={{ borderBottom: 'none' }}>
          <div className="admin-block__head">
            <h3>5. 실적 (원본)</h3>
            <Link className="link" href="/cases">
              /cases <span className="arw" aria-hidden>→</span>
            </Link>
          </div>
          <table className="table">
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
                  <td className="num">{c.year}</td>
                  <td>{c.client}</td>
                  <td>{c.program}</td>
                  <td className="num">{c.kind}</td>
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
