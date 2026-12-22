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
| `/contact` | 목적별 문의 폼(출강 / 교구·S2B / 워크숍) → Web3Forms 직송, 오피스 정보 |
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
| `tone8-assembled-angle.jpg` | oscimo 코스 카드·코스 블록 — tone8 실물 45° (1200×900, 4:3, `#f7f7f7` 스튜디오 톤) |
| `tone8-playing.jpg` · `tone8-assembled-top.jpg` · `tone8-kit.jpg` | /course 「수업에 쓰는 tone8 키트」 3컷 (3:2, oscimo.com 사진 그대로) |
| `course-xrover.jpg` · `course-kitiz.jpg` | 남은 코스 카드 2장 (1152×864, 4:3, 같은 배경·조명) |
| `cta-left.png` · `cta-right.png` | 클로징 밴드 양쪽 교구 컷 (배경을 밴드 색 `#f5f5f7`에 정확히 맞춤) |

남은 사진(`kit-*.jpg`)은 2시간 프로그램 카드용 실사다.

tone8 컷은 oscimo.com `lib/product-shots.ts` 의 슬롯 사진(2026-12-17 갱신)을 그대로 가져왔다. 45° 컷만 4:3 칸에 맞춰 위아래 여백을 배경으로 이어 붙였고, `tone8-playing.jpg` 는 히어로 루프 포스터(1280×720)에서 3:2로 잘랐다. 사진을 갈아 끼우려면 oscimo 저장소의 같은 파일을 다시 복사하면 된다.

## unslop 다듬기 (2026-12-15)

`heydamir/unslop` 기준(라이트 슬롭 → Polish 모드)으로 AI·템플릿 티만 걷어냈다. 브랜드·구조·자산은 그대로다.

- **중복 라벨 제거**: 섹션 제목 위 `Course` / `Programs` / `Schedule` / `Tracks` / `Supply` / `History` / `Method` / `About` 등 영문 eyebrow와 코스 카드 3장에 반복되던 `TechTreeSpace Course`를 없앴다. 제목에 없는 정보를 주던 `회사 소개`·`행정`만 남겼다.
- **대문자 트래킹 정리**: `WORKSHOP` 배지 → `워크숍`(오렌지 텍스트), 표 머리·푸터 컬럼·푸터 메타·연락처 라벨을 문장형으로. 코스 kicker·트랙 영문명도 한글/문장형으로 바꿔 `사운드 코스 →`처럼 읽히게 했다.
- **한국어 타이포(cjk.md)**: 본문 자간 0, 제목 자간 -0.02em, 본문 line-height 1.65, `word-break: keep-all` + `overflow-wrap: anywhere`, 짧은 제목·카드 제목에 `text-wrap: balance`. 히어로 `×` 기호의 기울임을 바로 세웠고 텍스트 그림자를 뺐다.
- **문장부호**: 명사구로 끝나는 목록(증빙·결제, 강사 서류)의 마침표를 걷고 서술문은 유지.
- **간격·모션**: 4px 배수로 정리(17/18/22px → 16/24px 등), `transition-all`·이미지 `hover:scale` 제거, 전환은 색·표면만 이름 붙여 지정, `:focus-visible` 링 추가.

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

## 문의 폼 (Web3Forms)

`components/ContactForm.tsx`는 `https://api.web3forms.com/submit`으로 JSON POST한다. `access_key`(`data/site-content.ts`의 `contactFormConfig.accessKey`)는 공개 키(메일 주소 별칭)이고, 무료 250건/월입니다. 스팸 방지는 `botcheck` 허니팟이다.

전송 성공/실패는 폼 아래 인라인 메시지로 보여 주고, 실패 시에만 `mailto:` 링크를 대체 수단으로 띄운다. 접수 메일은 `fairway911@techtreespace.com`으로 온다.

(2026-12-22 처음에는 FormSubmit.co를 붙였으나, 같은 날 FormSubmit 서버가 522/524 타임아웃을 반복해 Web3Forms로 바꿨다.)

## 사업자 정보

`data/site-content.ts`의 `site.business`(`representative` · `registrationNumber` · `phone`)는 비어 있고, 값이 있는 항목만 푸터에 그린다. 대표자·사업자등록번호·전화는 신건 님 결정 후 입력한다.

## 이달의 출강 일정 갱신

`monthlySchedule`(`month` · `entries`)만 고친다. 매월 1일 오전 뿅이 네이버웍스 캘린더에서 공개 가능한 기관 일정만 뽑아 갱신·배포한다(개인 일정 제외).
