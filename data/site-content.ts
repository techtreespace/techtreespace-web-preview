/**
 * techtreespace.com — 사이트 콘텐츠 데이터
 *
 * 이 파일 하나가 사이트의 문구·목록을 모두 가진다.
 * 새 프로그램·브랜드·실적은 아래 배열에 항목만 추가하면 페이지 레이아웃을
 * 건드리지 않고 자동으로 반영된다. (/admin 이 이 파일을 그대로 읽어 보여 준다)
 *
 * needsReview: true 항목은 아직 확정되지 않은 정보 표시 — /admin 에서 모아 보여 준다.
 */

export type Track = {
  id: string;
  no: string;
  title: string;
  english: string;
  audience: string;
  sessions: string;
  summary: string;
  topics: string[];
  brand?: string;
  needsReview?: string;
};

export type MiniProgram = {
  name: string;
  time: string;
  audience: string;
  form: string;
  needsReview?: string;
};

export type KitStatus = '판매 중' | '교육용' | '출시 예정' | '준비 중';

export type LineupItem = {
  name: string;
  role: string;
  status: KitStatus;
};

export type Brand = {
  id: string;
  no: string;
  name: string;
  wordmark: string;
  role: string;
  audience: string;
  status: KitStatus;
  href?: string;
  image?: string;
  summary: string;
  lineup: LineupItem[];
  specs: { label: string; value: string }[];
  /** 이 브랜드로 여는 교육 과정 */
  program: { trackId: string; label: string; body: string };
  needsReview?: string;
};

export type CaseKind = 'school' | 'care' | 'org' | 'show' | 'product';

export type CaseEntry = {
  year: string;
  client: string;
  program: string;
  kind: CaseKind;
  note?: string;
  needsReview?: string;
};

export type Lab = {
  no: string;
  name: string;
  href: string;
  tag: string;
  summary: string;
  points: string[];
};

export const site = {
  name: '테크트리스페이스',
  nameEn: 'TechTreeSpace',
  motto: ['MAKE', 'LEARN', 'PLAY', '?'],
  tagline: '기술을 쌓아 배움을 피우고, 결과로 남깁니다.',
  since: '2017',
  email: 'fairway911@techtreespace.com',
  address: '서울 광진구 아차산로 623, 3층 303호',
  addressEn: '3F #303, 623 Achasan-ro, Gwangjin-gu, Seoul',
  hours: '평일 10:00–18:00 (수업일 변동)',
  updatedAt: '2026-12-12',
  external: {
    oscimo: 'https://oscimo.com',
    oscimoStudio: 'https://oscimo.com/studio',
    xlab: 'https://xlab.oscimo.com/',
    retroSynth: 'https://techtreespace.github.io/retro-synth-station/',
    instagram: 'https://www.instagram.com/techtreespace',
    facebook: 'https://www.facebook.com/techtrees/',
  },
} as const;

/** 히어로 배너 슬롯 — 이 객체 하나만 바꾸면 배너가 교체된다. */
export const heroBanner = {
  tag: 'WORKSHOP',
  title: '12월 oscimo tone8 워크숍 — 교사·기관 담당자',
  body: '악기를 만들고 6개 노브로 비트를 만드는 4시간. 학교·기관 단체 신청 가능.',
  href: '/contact?purpose=workshop',
  cta: '워크숍 문의 →',
  note: '배너 슬롯',
};

export const nav = [
  { href: '/programs', label: 'PROGRAMS', ko: '교육' },
  { href: '/brands', label: 'BRANDS', ko: '브랜드' },
  { href: '/labs', label: 'LABS', ko: '웹 랩' },
  { href: '/cases', label: 'CASES', ko: '실적' },
  { href: '/contact', label: 'CONTACT', ko: '문의' },
] as const;

export const stages = [
  {
    no: '01',
    en: 'TECHTREE',
    ko: '기술을 쌓다',
    body: '게임의 테크트리처럼 기초에서 다음 단계로. 회로·코드·도구를 하나씩 열어 갑니다.',
  },
  {
    no: '02',
    en: 'FLOWER',
    ko: '배움이 피다',
    body: '수업과 실험, 그리고 놀이. 손으로 만지며 배운 것이 저마다의 꽃으로 피어납니다.',
  },
  {
    no: '03',
    en: 'FRUIT',
    ko: '결과가 맺히다',
    body: '교구와 키트, 그리고 자기만의 창작물. 남는 결과로 완성됩니다.',
  },
] as const;

export const metrics = [
  { value: '2017', label: '설립', note: '메이커 교육·교구' },
  { value: '10+', label: '디지털새싹 참여 학교', note: '2024–2026' },
  { value: '3년', label: '서대문장애인종합복지관 연속 운영', note: '2024–2026' },
  { value: '3', label: '자체 브랜드', note: 'oscimo · xrover · KITIZ' },
] as const;

export const metricLine =
  '국내·외 Maker Faire 전시 · 상표·디자인 등록 · S2B 학교장터 등록';

export const entries = [
  {
    no: 'A',
    kicker: 'FOR SCHOOLS',
    title: '학교·기관 출강 견적',
    body: '대상·차시·인원에 맞춰 과정과 견적을 제안합니다.',
    href: '/contact?purpose=school',
  },
  {
    no: 'B',
    kicker: 'FOR BRANDS',
    title: '자체 브랜드·교구',
    body: 'oscimo · xrover · KITIZ. 설계부터 납품까지.',
    href: '/brands',
  },
  {
    no: 'C',
    kicker: 'FOR LABS',
    title: '사운드·로봇 랩',
    body: '설치 없이 브라우저에서 여는 실험실.',
    href: '/labs',
  },
] as const;

export const tracks: Track[] = [
  {
    id: 'digital-sprout',
    no: '01',
    title: 'AI·디지털새싹',
    english: 'DIGITAL SPROUT',
    audience: '초·중',
    sessions: '2–8차시',
    summary:
      'AI를 읽고 다루는 수업. 웨어러블과 로봇팔, 게임과 우주개척까지 주제를 나눠 학급 단위로 운영합니다.',
    topics: ['AI 웨어러블', '로봇팔', 'AI 게임', '우주개척', '드론'],
    needsReview: '학교별 세부 커리큘럼 차시 수 확인',
  },
  {
    id: 'career',
    no: '02',
    title: '진로체험·메이커',
    english: 'CAREER & MAKER',
    audience: '중·고',
    sessions: '2–4차시',
    summary:
      '디지털 장비를 직접 다뤄 결과물을 완성하는 진로체험. 레이저커팅과 드론, 메이커 활동으로 직업의 결을 보여 줍니다.',
    topics: ['레이저커팅', '드론', '메이커', '디자인씽킹'],
  },
  {
    id: 'pro',
    no: '03',
    title: '성인·디자이너',
    english: 'ADULT & DESIGNER',
    audience: '성인',
    sessions: '4–8차시',
    summary:
      '무설치·무료 계정을 기준으로 짜는 실무형 수업. Figma UI/UX와 AIoT를 도구가 아니라 결과 중심으로 다룹니다.',
    topics: ['Figma UI/UX', 'AIoT', '프로토타이핑', '디자인씽킹'],
  },
  {
    id: 'sound',
    no: '04',
    title: '사운드 메이킹',
    english: 'SOUND MAKING',
    audience: '중·고·성인',
    sessions: '2–4차시',
    summary:
      '전자음악의 기초를 악기를 만들며 배웁니다. oscimo tone8을 조립하고 6개 노브로 비트를 만듭니다.',
    topics: ['oscimo tone8', '아두이노', '시퀀서', '합성'],
    brand: 'oscimo',
  },
];

export const miniPrograms: MiniProgram[] = [
  { name: '오토마타 버드모빌', time: '2시간', audience: '초·중', form: 'MDF 조립·레이저 각인' },
  { name: '4연발 고무줄총', time: '2시간', audience: '초·중', form: '목공 조립' },
  { name: '미니카트', time: '2시간', audience: '초등', form: '바퀴·축 조립' },
  { name: '유니맷 커트러리', time: '3시간', audience: '성인', form: '금속 가공' },
  { name: '아크릴 램프', time: '2시간', audience: '초·중', form: 'LED·아크릴' },
  { name: '전자놀이 우주선', time: '2시간', audience: '초등', form: '전자 회로' },
  { name: '사운드토이', time: '2시간', audience: '초·중', form: '간단 합성 회로' },
  { name: '아두이노 등대', time: '2시간', audience: '중·고', form: '아두이노·센서' },
];

/** B2B 안내 — 대상·차시별 추천 */
export const recommendTable = [
  {
    audience: '초등',
    single: 'KITIZ 2시간 키트 (오토마타·전자놀이 우주선·아크릴 램프)',
    long: '디지털새싹 AI·웨어러블 (4–8차시)',
  },
  {
    audience: '중등',
    single: '진로체험 레이저커팅·오토마타 (2–4차시)',
    long: 'oscimo tone8 사운드 메이킹 (4차시+)',
  },
  {
    audience: '고등',
    single: 'xrover 로봇·모빌리티 입문 (2–4차시)',
    long: 'xrover 조립·주행 프로젝트 (6차시+)',
  },
  {
    audience: '성인·교사',
    single: 'Figma UI/UX 워크숍 (2시간)',
    long: 'AIoT·프로토타이핑 (4–8차시)',
  },
] as const;

export const adminTrust = [
  {
    label: 'S2B 학교장터',
    body: '학교장터(S2B) 등록·견적 대응. 나라장터 절차 없이 학교 예산으로 진행합니다.',
  },
  {
    label: '증빙·결제',
    body: '전자세금계산서 발행, 현장 카드결제, 견적서·강의계획서 제공.',
  },
  {
    label: '강사 서류',
    body: '이력서·개인정보동의서·성범죄경력조회 동의서 등 행정 서류 완비.',
  },
  {
    label: '수업 준비',
    body: '노트북·재료·교구를 직접 준비. 기관은 장소와 인원만 알려 주시면 됩니다.',
  },
] as const;

export const brands: Brand[] = [
  {
    id: 'oscimo',
    no: '01',
    name: 'oscimo',
    wordmark: 'oscimo',
    role: '사운드·신스 브랜드',
    audience: '중·고·성인',
    status: '판매 중',
    href: 'https://oscimo.com',
    image: '/images/oscimo-pocket-assembled-top.png',
    summary:
      '직접 만지고 조립하는 악기. pocket은 손바닥 비트메이커, tone8은 수업용 8스텝 시퀀서, cube는 45×45mm 아날로그 모듈러입니다.',
    lineup: [
      { name: 'oscimo pocket', role: '포켓 그루브박스', status: '판매 중' },
      { name: 'oscimo tone8', role: '라이브 시퀀서·교육 표준', status: '교육용' },
      { name: 'oscimo cube', role: '아날로그 모듈러', status: '준비 중' },
    ],
    specs: [
      { label: '설계', value: '자체 PCB·펌웨어' },
      { label: '수업', value: '사운드 메이킹 2–4차시' },
      { label: '스튜디오', value: 'oscimo.com/studio' },
    ],
    program: {
      trackId: 'sound',
      label: '사운드·전자음악 진로체험',
      body: '부품을 꽂아 악기를 만들고, 6개 노브로 비트를 만듭니다. 전자음악 기초를 악기 제작으로 배웁니다.',
    },
    needsReview: 'cube 출시 일정 확인',
  },
  {
    id: 'xrover',
    no: '02',
    name: 'xrover',
    wordmark: 'xrover',
    role: '로봇·모빌리티 브랜드',
    audience: '중·고',
    status: '출시 예정',
    summary:
      '궤도로 움직이는 교육용 소형 로봇. 모터와 보드를 직접 얹고 쉴드 PCB로 센서를 확장하며 주행을 완성합니다.',
    lineup: [
      { name: 'xrover', role: '궤도형 모빌리티 로봇', status: '출시 예정' },
      { name: 'xrover shield', role: '확장 쉴드 PCB', status: '준비 중' },
    ],
    specs: [
      { label: '구동', value: 'N20 엔코더 모터' },
      { label: '보드', value: 'ESP32-S3' },
      { label: '수업', value: '로봇·AI 메이커 4–8차시' },
    ],
    program: {
      trackId: 'career',
      label: '로봇·AI 모빌리티 메이커교육',
      body: '조립에서 끝나지 않고 주행과 센서 제어까지. 코드가 로봇의 움직임으로 확인되는 수업입니다.',
    },
    needsReview: '출시 일정·최종 사양 확인',
  },
  {
    id: 'kitiz',
    no: '03',
    name: 'KITIZ',
    wordmark: 'KITIZ',
    role: '메이커 입문 키트 브랜드',
    audience: '초·중·고',
    status: '판매 중',
    summary:
      '2시간 안에 완성하는 15종 입문 키트. 레이저커팅·3D·전자 회로를 짧은 차시에 맞춰 골라 씁니다. 오토마타 버드모빌이 대표 과정입니다.',
    lineup: [
      { name: 'KITIZ 15종', role: '차시별 입문 키트', status: '판매 중' },
      { name: '오토마타 버드모빌', role: 'MDF 조립·레이저 각인', status: '판매 중' },
      { name: 'tone8 S2B 키트', role: '학교 납품 규격', status: '교육용' },
    ],
    specs: [
      { label: '구성', value: '15종 라인업' },
      { label: '기준', value: '2시간·비지도형' },
      { label: '납품', value: 'S2B·기관 견적' },
    ],
    program: {
      trackId: 'career',
      label: '2시간 메이커·레이저·3D 입문',
      body: '장비 소개와 안전교육, 각인, 조립, 결과 공유까지 2시간에 담습니다. 중구진로센터 레이저커팅 체험이 이 구성입니다.',
    },
    needsReview: '현행 15종 목록·단가 확인',
  },
];

export const caseKinds: { id: CaseKind | 'all'; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'school', label: '학교' },
  { id: 'care', label: '도서관·복지관' },
  { id: 'org', label: '협회·기업' },
  { id: 'show', label: '전시·특허' },
  { id: 'product', label: '제품·개발' },
];

export const cases: CaseEntry[] = [
  {
    year: '2026',
    client: '가톨릭대 디지털새싹',
    program: '광동중 AI 수업 강사 파견',
    kind: 'school',
    note: '12/19 시작',
  },
  {
    year: '2026',
    client: '중구진로직업체험지원센터',
    program: '레이저커팅 오토마타 버드모빌',
    kind: 'school',
    note: '창덕여중·장원중',
  },
  {
    year: '2026',
    client: '서대문장애인종합복지관',
    program: '3D펜 「우리들의 빛나는 도시」',
    kind: 'care',
    note: '3년 연속',
  },
  {
    year: '2026',
    client: '김포 풍무도서관',
    program: '2시간 단발 메이커 출강',
    kind: 'care',
  },
  {
    year: '2026',
    client: 'KAIoT협회',
    program: 'Figma UI/UX 강의',
    kind: 'org',
    note: '만족도 4.52 / 5',
    needsReview: '협회 정식 명칭 표기 확인',
  },
  {
    year: '2026',
    client: '아이고고',
    program: '광진 스튜디오 메이커 튜터',
    kind: 'org',
  },
  {
    year: '2024–2026',
    client: '디지털새싹',
    program: 'AI 웨어러블·드론·AI 게임',
    kind: 'school',
    note: '10개교 이상',
    needsReview: '학교 목록·연도 정리',
  },
  {
    year: '2026',
    client: 'oscimo',
    program: 'oscimo.com 개설 · tone8 교안 8종',
    kind: 'product',
  },
  {
    year: '2021',
    client: 'ThingPost',
    program: 'IoT 스마트팜 센서',
    kind: 'product',
  },
  {
    year: '2017',
    client: '테크트리스페이스',
    program: '법인 설립 · 메이커 교육 시작',
    kind: 'product',
  },
];

export const designThinking = [
  { no: '01', name: '공감', en: 'EMPATHIZE', body: '쓰는 사람을 먼저 봅니다.' },
  { no: '02', name: '정의', en: 'DEFINE', body: '풀 문제를 한 문장으로 좁힙니다.' },
  { no: '03', name: '발상', en: 'IDEATE', body: '될 수 있는 것을 넓게 펼칩니다.' },
  { no: '04', name: '제작', en: 'PROTOTYPE', body: '손으로 빠르게 만듭니다.' },
  { no: '05', name: '검증', en: 'TEST', body: '써 보고 고칩니다.' },
] as const;

export const partners = [
  { name: 'codezoo', role: '교육 콘텐츠 협업' },
  { name: '디지털새싹', role: '학교 AI·SW 교육' },
  { name: 'KAIoT협회', role: '디자인·AIoT 강의' },
] as const;

export const labs: Lab[] = [
  {
    no: '01',
    name: 'oscimo Studio',
    href: 'https://oscimo.com/studio',
    tag: 'WEB AUDIO',
    summary:
      '설치 없이 브라우저에서 여는 신스 스튜디오. pocket·tone8·cube의 소리를 바로 들어 봅니다.',
    points: ['무설치', '프리셋 저장', 'tone8 16스텝'],
  },
  {
    no: '02',
    name: 'Oscimo X-Lab',
    href: 'https://xlab.oscimo.com/',
    tag: 'EXPERIMENT',
    summary:
      '만드는 과정에서 나온 실험을 모아 두는 작업실. 회로와 소리를 시험한 기록이 쌓입니다.',
    points: ['실험 기록', '회로 시험', '사운드'],
  },
  {
    no: '03',
    name: 'RetroSynth',
    href: 'https://techtreespace.github.io/retro-synth-station/',
    tag: 'OPEN SOURCE',
    summary:
      '옛 신스를 웹으로 옮긴 오픈소스 스테이션. 수업에서 바로 쓰는 신스 놀이터입니다.',
    points: ['오픈소스', '무료', '수업용'],
  },
];

export const contactPurposes = [
  {
    id: 'school',
    label: '출강·기관 견적',
    body: '기관명·대상·인원·희망 일정을 적어 주시면 제안서와 견적을 보내 드립니다.',
  },
  {
    id: 'kit',
    label: '교구·S2B 납품',
    body: '수량과 납기, 학급 구성을 알려 주세요. S2B 견적도 함께 드립니다.',
  },
  {
    id: 'workshop',
    label: '워크숍·기타',
    body: '일정과 장소, 인원을 적어 주세요.',
  },
] as const;

/** /admin 에서 보여 줄 데이터 구조 요약 */
export const dataSchema = [
  { array: 'tracks', label: '교육 트랙', fields: 'no · title · audience · sessions · topics' },
  { array: 'miniPrograms', label: 'Mini Programs', fields: 'name · time · audience · form' },
  { array: 'brands', label: '브랜드', fields: 'name · role · status · lineup · program' },
  { array: 'recommendTable', label: 'B2B 추천 표', fields: 'audience · single · long' },
  { array: 'cases', label: '실적', fields: 'year · client · program · kind' },
  { array: 'labs', label: '웹 랩', fields: 'name · href · summary · points' },
] as const;
