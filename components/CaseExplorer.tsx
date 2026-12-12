'use client';

import { useMemo, useState } from 'react';
import { caseKinds, cases, type CaseKind } from '@/data/site-content';

const kindLabel: Record<CaseKind, string> = {
  school: 'SCHOOL',
  care: 'CARE',
  org: 'ORG',
  show: 'SHOW',
  product: 'PRODUCT',
};

export default function CaseExplorer() {
  const [kind, setKind] = useState<CaseKind | 'all'>('all');

  const list = useMemo(
    () => (kind === 'all' ? cases : cases.filter((c) => c.kind === kind)),
    [kind],
  );

  return (
    <>
      <div className="filter" role="tablist" aria-label="실적 유형 필터">
        {caseKinds.map((k) => (
          <button
            key={k.id}
            role="tab"
            aria-selected={kind === k.id}
            data-on={kind === k.id}
            onClick={() => setKind(k.id)}
          >
            {k.label}
          </button>
        ))}
        <span className="filter__count">
          {String(list.length).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
        </span>
      </div>

      <div className="case-list" role="tabpanel">
        {list.map((c) => (
          <div className="case-row" key={`${c.year}-${c.client}-${c.program}`}>
            <div className="case-row__year">{c.year}</div>
            <div className="case-row__client">{c.client}</div>
            <div className="case-row__program">{c.program}</div>
            <div className="case-row__kind">
              {kindLabel[c.kind]}
              {c.note ? ` · ${c.note}` : ''}
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="note mt-24">해당 유형의 실적이 아직 없습니다.</p>}
      </div>
    </>
  );
}
