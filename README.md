# 테크트리스페이스 리뉴얼 프로토타입 (Next.js)

`techtreespace.com` 리뉴얼 프리뷰. 기존 크리에이터링크 사이트와 `oscimo_homepage`는 건드리지 않는다.

## 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 히어로(모토 + **배너 슬롯**) · 3단계 세계관 · 진입 카드 3 · 지표 · 과정 요약 · 브랜드 3 · 랩 · 최근 실적 · B2B CTA |
| `/programs` | **B2B 안내 블록(추천 표·행정/결제·기관 문의 CTA)** + 4트랙 + 브랜드↔과정 연결 + Mini Programs 8종 |
| `/brands` | oscimo · xrover · KITIZ 동등 배치, 라인업·사양, 브랜드→교육 과정, S2B 납품 |
| `/labs` | oscimo Studio · Oscimo X-Lab · RetroSynth |
| `/cases` | 연혁 + 유형 필터(학교/도서관·복지관/협회·기업/전시·특허/제품·개발) + 디자인씽킹 5단계 + 파트너 |
| `/contact` | 목적별 문의 폼(출강 / 교구·S2B / 워크숍) → mailto 생성, 오피스 정보 |
| `/admin` | 데이터 관리 미리보기: 배열별 건수·필드·추가 예시·확인 필요 항목 |

## 데이터 한 곳

모든 목록은 `data/site-content.ts` 하나에 있다. 항목만 추가하면 페이지 수정 없이 목록·필터·홈에 반영된다.

```ts
export const cases: CaseEntry[] = [
  ...,
  { year: '2027', client: '○○고', program: 'xrover 주행', kind: 'school', note: '6차시' },
];
```

- `tracks` / `miniPrograms` / `brands` / `recommendTable` / `cases` / `labs`
- 히어로 배너: `heroBanner` 객체 하나 교체
- 확정 전 정보: `needsReview` 문자열을 남기면 `/admin` 3번 섹션에 모인다

## 실행

```bash
export PATH=/workspace/tools/node/node-v22.14.0-linux-x64/bin:$PATH
npm install
npm run dev      # http://localhost:3000
npm run build    # 정적 export → out/
```

## 배포 (GitHub Pages)

```bash
bash scripts/deploy.sh techtreespace/techtreespace-web-preview /techtreespace-web-preview
```

- 저장소는 **새 저장소**만 사용한다(`techtreespace.github.io`·`oscimo_homepage` 금지).
- `output: 'export'` + `NEXT_PUBLIC_BASE_PATH` 로 하위 경로 배포, `.nojekyll` 포함.
- Pages 소스: `gh-pages` 브랜치(스크립트가 활성화까지 처리).

## 검증

```bash
LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/verify.py
```

1440/390 캡처와 함께 콘솔 에러·가로 스크롤·내부 링크·필터·모바일 메뉴·문의 폼을 확인하고 `screenshots/`에 저장한다.
