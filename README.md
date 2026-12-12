# 테크트리스페이스 리뉴얼 — 4차 시안 (Next.js)

`techtreespace.com` 리뉴얼 프리뷰. 기존 크리에이터링크 사이트와 `oscimo_homepage`는 건드리지 않는다.

- 프리뷰: <https://techtreespace.github.io/techtreespace-web-preview/>
- 저장소: `techtreespace/techtreespace-web-preview` (새 저장소만 사용)

## 4차 시안 방향

레고에듀케이션(`education.lego.com/en-us/`)의 실제 화면 비율·밀도·신뢰감을 기준으로 잡았다.

| 3차 시안 | 4차 시안 |
| --- | --- |
| 제목 → 사진이 위아래로 나뉜 히어로 | **화면 폭을 채우는 풀블리드 사진** 위에 좌측 흰 제목 2줄 + 버튼 2개, 좌측 다크 그라데이션 |
| 여백을 둔 3열 카드 | **간격 0 · 1px 구분선으로 붙인 3열 코스 카드** (이미지 4:3, 카테고리 → 코스명 → 2줄 → 자세히 보기) |
| 사진 없는 회색 CTA 패널 | **양쪽에 교구 컷이 붙은 `#f5f5f7` 클로징 밴드** + 중앙 2줄 헤드라인 + 검정 버튼 1개 |
| 실사 사진이 브랜드마다 제각각 | **직접 만든 전용 컷 6장**(히어로·코스 3·클로징 2)으로 톤 통일 |

## 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 공지 배너 · 풀블리드 히어로 · 신뢰 한 줄 · 코스 3 · 대상·차시 표 + 행정 4칸 · 이달의 출강 일정 + 최근 실적 · 클로징 밴드 |
| `/course` | 코스 3종 교차 배치(사진·사양·링크) + 납품·행정 + 클로징 밴드 |
| `/programs` | 대상·차시 표 · 4트랙 · 2시간 프로그램 8종 · 행정 + 클로징 밴드 |
| `/schedule` | 이달의 출강 6건 · 유형 필터가 붙은 누적 실적 · 디자인씽킹 5단계 + 클로징 밴드 |
| `/about` | 세계관 3단 · 회사 소개 · 함께한 곳 · 연락처 + 클로징 밴드 |
| `/contact` | 목적별 문의 폼(출강 / 교구·S2B / 워크숍) → mailto 생성, 오피스 정보 |
| `/admin` | 데이터 미리보기: 배열별 건수·필드·추가 예시·확인 필요 항목 |

옛 경로 `/brands` · `/labs` → `/course`, `/cases` → `/schedule` 로 리다이렉트한다.

## 데이터 한 곳

모든 목록과 문구는 `data/site-content.ts` 하나에 있다. 항목만 추가하면 페이지 수정 없이 목록·필터·홈에 반영된다.
확정 전 정보는 `needsReview` 문자열로 남기면 `/admin` 3번 섹션에 모인다.

- 홈 관련: `heroBanner` / `heroImage` / `hero` / `proofLine` / `courses` / `recommendTable` / `adminTrust` / `monthlySchedule` / `cases` / `closing` / `closingObjects`
- 그 밖: `tracks` / `miniPrograms` / `stages` / `about` / `partners` / `designThinking`

## 이미지

`public/images/` — 4차에서 새로 만든 컷(모두 같은 톤: 따뜻한 우드 + 스튜디오 조명).

| 파일 | 쓰는 곳 |
| --- | --- |
| `hero-lego-style.jpg` | 홈 풀블리드 히어로 (1344×756, 16:9) |
| `course-oscimo.jpg` · `course-xrover.jpg` · `course-kitiz.jpg` | 코스 카드 3장 (1152×864, 4:3, 같은 배경·조명) |
| `cta-left.png` · `cta-right.png` | 클로징 밴드 양쪽 교구 컷 (배경을 밴드 색 `#f5f5f7`에 정확히 맞춤) |

남은 사진(`kit-*.jpg`)은 2시간 프로그램 카드용 실사다.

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

- `output: 'export'` + `NEXT_PUBLIC_BASE_PATH` 로 하위 경로 배포, `.nojekyll` 포함.
- Pages 소스: `gh-pages` 브랜치.
- 마지막 단계의 `gh api .../pages` 호출은 연결 권한에 따라 403이 날 수 있다. 이미 Pages가 켜져 있으면 `gh-pages` 푸시만으로 다시 빌드된다.

## 검증

```bash
LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/verify4.py
BASE_URL=https://techtreespace.github.io/techtreespace-web-preview \
  LD_LIBRARY_PATH=/workspace/.cache/chromium-libs/x86_64-linux-gnu python3 scripts/verify4.py
```

1440/390/320 캡처(`screenshots/live_v4_*`), 콘솔 에러·가로 스크롤·깨진 이미지·내부 링크·리다이렉트·필터·모바일 메뉴·문의 폼을 확인한다.
