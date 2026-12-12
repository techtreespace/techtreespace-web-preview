# 테크트리스페이스 리뉴얼 — 2차 시안 (Next.js)

`techtreespace.com` 리뉴얼 프리뷰. 기존 크리에이터링크 사이트와 `oscimo_homepage`는 건드리지 않는다.

## 2차 시안 방향 (신건 님 피드백 반영)

| 1차 시안 | 2차 시안 |
| --- | --- |
| 미색 바탕 · 1px 검은 격자 · 모노 번호 · 검은 풀폭 블록 (oscimo.com 톤) | **순백(#FFFFFF) 바탕 · 넉넉한 여백 · 연한 구분선(#EFEFEF)** · 오렌지 포인트(#F37321) 하나 |
| 메뉴 `01 PROGRAMS 교육` 처럼 번호 + 한글 병기 | 메뉴 한 단어 5개 `Programs · Brands · Labs · Cases · Contact` + 오렌지 `문의하기` |
| 섹션마다 긴 문단 설명 | 한 줄 요약 + 실물 사진. 설명은 절반 이하로 |
| 홈에 지표 표·진입 카드·실적 행까지 | 홈은 배너 · 히어로 · 세계관 3 · 브랜드 3 · 트랙 4 · B2B 한 블록 |

## 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 얇은 배너 · 히어로(모토 + 1문장 + 실물 사진) · 세계관 3 · 브랜드 3 · 트랙 4 · B2B 문의 |
| `/programs` | 4트랙 + B2B 추천표·행정 안내 + 미니 프로그램 8종(사진) |
| `/brands` | oscimo · xrover · KITIZ 큰 사진 + 라인업·사양 + 납품 |
| `/labs` | oscimo Studio · Oscimo X-Lab · RetroSynth |
| `/cases` | 유형 필터 + 디자인씽킹 5단계 + 파트너·소개 |
| `/contact` | 목적별 문의 폼(출강 / 교구·S2B / 워크숍) → mailto 생성, 오피스 정보 |
| `/admin` | 데이터 미리보기: 배열별 건수·필드·추가 예시·확인 필요 항목 |

## 데이터 한 곳

모든 목록은 `data/site-content.ts` 하나에 있다. 항목만 추가하면 페이지 수정 없이 목록·필터·홈에 반영된다.
확정 전 정보는 `needsReview` 문자열로 남기면 `/admin` 3번 섹션에 모인다.

- `heroBanner` / `heroImage` / `proofLine` / `stages` / `tracks` / `miniPrograms` / `brands` / `recommendTable` / `cases` / `labs`
- 이미지: `public/images/` (테크트리스페이스 실사이트·oscimo 렌더·xrover 기판 렌더)

## 실행

```bash
export PATH=/workspace/tools/node/node-v22.14.0-linux-x64/bin:$PATH
npm install
npm run dev      # http://localhost:3000
NEXT_PUBLIC_BASE_PATH=/techtreespace-web-preview npm run build   # 정적 export → out/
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
BASE_URL=https://techtreespace.github.io/techtreespace-web-preview \
  LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/verify.py
```

1440/390 캡처(`screenshots/live_v2_*`), 콘솔 에러·가로 스크롤·내부 링크·필터·모바일 메뉴·문의 폼을 확인한다.
