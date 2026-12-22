/**
 * techtreespace.com — 사이트 콘텐츠 데이터 (3차 시안 · Course 중심)
 *
 * 이 파일 하나가 사이트의 문구·목록을 모두 가진다.
 * 새 코스·프로그램·실적은 아래 배열에 항목만 추가하면 페이지 레이아웃을
 * 건드리지 않고 자동으로 반영된다. (/admin 이 이 파일을 그대로 읽어 보여 준다)
 *
 * 문구 원칙(3차): 카드 설명은 두 줄 이내, 섹션마다 문장은 하나.
 *  - Course  = 우리가 만드는 교구로 여는 세 갈래 코스 (구 Brands)
 *  - Programs = 기관·대상별 수업과 차시
 *  - Cases   = 학교·기관 실적
 *  - About   = 세계관·회사·연락처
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
  courseId?: string;
  needsReview?: string;
};

export type MiniProgram = {
  name: string;
  time: string;
  audience: string;
  form: string;
  image?: string;
};

export type KitStatus = '판매 중' | '교육용' | '출시 예정' | '준비 중';

export type CourseLink = {
  label: string;
  href: string;
  external?: boolean;
};

/** 코스 = 교구(브랜드) 하나로 여는 수업 단위. 예전 'Brands' 자리. */
export type Course = {
  id: string;
  no: string;
  kicker: string;
  title: string;
  english: string;
  role: string;
  status: KitStatus;
  audience: string;
  sessions: string;
  image: string;
  /** 카드에 쓰는 두 줄 이내 설명 */
  short: string;
  /** 상세 페이지 본문 두 문장 */
  body: string;
  facts: { label: string; value: string }[];
  links: CourseLink[];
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

export const site = {
  name: '테크트리스페이스',
  nameEn: 'TechTreeSpace',
  logo: '/images/techtree-logo.png',
  motto: ['MAKE', 'LEARN', 'PLAY', '?'],
  tagline: '기술을 쌓아 배움을 피우고, 결과로 남깁니다.',
  since: '2017',
  email: 'fairway911@techtreespace.com',
  address: '서울 광진구 아차산로 623, 3층 303호',
  addressEn: '3F #303, 623 Achasan-ro, Gwangjin-gu, Seoul',
  hours: '평일 10:00–18:00 (수업일 변동)',
  /**
   * 사업자 정보 — 신건 님 결정 후 입력한다.
   * 값이 있는 항목만 푸터에 표시된다(가짜·추정 값 금지).
   */
  business: {
    representative: '신건',
    registrationNumber: '272-81-00623',
    phone: '',
  } as { representative: string; registrationNumber: string; phone: string },
  updatedAt: '2026-12-22',
  external: {
    oscimo: 'https://oscimo.com',
    oscimoStudio: 'https://oscimo.com/studio',
    xlab: 'https://xlab.oscimo.com/',
    retroSynth: 'https://techtreespace.github.io/retro-synth-station/',
    instagram: 'https://www.instagram.com/techtreespace',
    facebook: 'https://www.facebook.com/techtrees/',
  },
} as const;

/** 문의 폼 백엔드 — Web3Forms(무료 250건/월). access_key는 공개 키다. */
export const contactFormConfig = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: 'cf6b074e-56b4-44b1-ab2a-c446c1c00440',
} as const;

/** 홈 상단 얇은 배너 — 이 객체 하나만 바꾸면 배너가 교체된다. */
export const heroBanner = {
  tag: '워크숍',
  title: '다음 회차 소식 받기',
  href: 'https://oscimo.com/workshop',
  cta: '알림 신청',
  external: true,
} as const;

/** 1차 메뉴 4개 + 우측 CTA 버튼 1개 (Contact 메뉴 없음) */
export const nav = [
  { href: '/course', label: 'Course' },
  { href: '/programs', label: 'Programs' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/about', label: 'About' },
] as const;

/** 헤더·히어로·클로징에서 쓰는 단 하나의 문의 진입점 */
export const inquiryHref = '/contact?purpose=school';
export const inquiryLabel = '출강·워크숍 문의';

/** 홈 히어로 — 화면 폭을 채우는 사진 한 장 (좌측에 제목을 얹는다) */
export const heroImage = '/images/hero-lego-style.jpg';

export const hero = {
  titleLine1: 'MAKE × LEARN',
  titleLine2: 'PLAY × ?',
  lede: '학교와 기관의 수업을 설계하고, 수업에 쓰는 교구까지 직접 만듭니다.',
  primary: { label: '출강·기관 문의', href: inquiryHref },
  secondary: { label: '코스 보기', href: '/course' },
} as const;

/** 클로징 밴드 양쪽에 놓는 교구 컷 */
export const closingObjects = {
  left: '/images/cta-left.png',
  right: '/images/cta-right.png',
} as const;

/** 히어로 아래 얇은 신뢰 한 줄 */
export const proofLine = [
  '2017 설립',
  '서울 광진',
  '자체 교구 3종',
  '디지털새싹 10개교 이상',
  '2026 하반기 교육기부 진로체험 인증기관',
];

export const closing = {
  eyebrow: 'For schools',
  title: ['한 학급부터 시작합니다.', '견적과 행정을 함께 챙깁니다.'],
  note: '기관명 · 대상 · 인원 · 희망 일정만 알려 주세요.',
  cta: { label: '출강·워크숍 문의', href: inquiryHref },
} as const;

export const stages = [
  {
    no: '01',
    en: 'TechTree',
    ko: '기술을 쌓다',
    body: '기초 회로부터 코드까지, 다음 단계로 하나씩.',
  },
  {
    no: '02',
    en: 'Flower',
    ko: '배움이 피다',
    body: '손으로 만지며 배운 것이 저마다의 꽃으로.',
  },
  {
    no: '03',
    en: 'Fruit',
    ko: '결과가 맺히다',
    body: '키트와 창작물로 남는 결과.',
  },
] as const;

export const courses: Course[] = [
  {
    id: 'oscimo',
    no: '01',
    kicker: '사운드',
    title: 'oscimo 사운드 코스',
    english: 'SOUND MAKING',
    role: '사운드·신스 브랜드',
    status: '판매 중',
    audience: '중·고·성인',
    sessions: '2–4차시',
    image: '/images/tone8-assembled-angle.jpg',
    short: '부품을 꽂아 악기를 만들고, 6개 노브로 비트를 만듭니다.',
    body: 'tone8을 조립해 16스텝 시퀀서로 연주합니다. 회로·소리·리듬을 한 수업에서 다룹니다.',
    facts: [
      { label: '대상', value: '중·고·성인' },
      { label: '차시', value: '2–4차시' },
      { label: '교구', value: 'oscimo tone8' },
      { label: '수업 형태', value: '무납땜 조립 + 연주' },
    ],
    links: [
      { label: 'oscimo.com', href: 'https://oscimo.com', external: true },
      { label: 'oscimo Studio', href: 'https://oscimo.com/studio', external: true },
      { label: 'X-Lab', href: 'https://xlab.oscimo.com/', external: true },
    ],
    needsReview: 'cube 출시 일정 확인',
  },
  {
    id: 'xrover',
    no: '02',
    kicker: '로봇·AI',
    title: 'xrover 로봇·AI 코스',
    english: 'ROBOT & MOBILITY',
    role: '로봇·모빌리티 브랜드',
    status: '출시 예정',
    audience: '중·고',
    sessions: '2–8차시',
    image: '/images/course-xrover.jpg',
    short: '궤도형 로봇을 조립하고, 주행과 센서 제어까지.',
    body: '모터와 보드를 직접 얹고 코드로 움직입니다. 조립에서 끝나지 않고 주행 시험까지 갑니다.',
    facts: [
      { label: '대상', value: '중·고' },
      { label: '차시', value: '2–8차시' },
      { label: '보드', value: 'ESP32-S3' },
      { label: '구동', value: 'N20 엔코더 모터' },
    ],
    links: [
      { label: '과정 문의', href: '/contact?purpose=school' },
      { label: '교구·납품 문의', href: '/contact?purpose=kit' },
    ],
    needsReview: '출시 일정·최종 사양 확인',
  },
  {
    id: 'kitiz',
    no: '03',
    kicker: '메이커·2시간',
    title: 'KITIZ 메이커 2시간 코스',
    english: 'MAKER IN 2 HOURS',
    role: '메이커 입문 키트 브랜드',
    status: '판매 중',
    audience: '초·중·고',
    sessions: '2시간 단발',
    image: '/images/course-kitiz.jpg',
    short: '2시간에 완성하는 입문 키트. 오토마타·전자놀이·아크릴 램프.',
    body: '장비 소개와 안전교육, 조립, 결과 공유까지 2시간. 학급 단위로 같은 날 끝납니다.',
    facts: [
      { label: '대상', value: '초·중·고' },
      { label: '차시', value: '2시간 단발' },
      { label: '라인업', value: '15종' },
      { label: '대표 과정', value: '오토마타 버드모빌' },
    ],
    links: [
      { label: '2시간 프로그램 보기', href: '/programs#mini' },
      { label: '교구·S2B 납품', href: '/contact?purpose=kit' },
    ],
    needsReview: '현행 15종 목록·단가 확인',
  },
];

/**
 * tone8 실물 컷 — oscimo.com /products/tone8 에 올라간 사진 그대로.
 * (2026-12-17 갱신본: 45° 완성 컷 · 탑뷰 · 키트 구성품 · 동작 컷)
 * 칸의 비율은 3:2 하나로 고정하고 사진만 갈아 끼운다 — 높이가 흔들리지 않는다.
 * meta 문구는 oscimo.com 사진 캡션과 같은 값이다.
 */
export type ProductShot = {
  src: string;
  label: string;
  meta: string;
  alt: string;
  width: number;
  height: number;
};

export const tone8Shots: ProductShot[] = [
  {
    src: '/images/tone8-playing.jpg',
    label: '동작',
    meta: '16 steps · 5 voices',
    alt: '손으로 노브를 돌려 tone8을 연주하는 모습 — 브레드보드 위의 나노와 택트·노브·점퍼',
    width: 1080,
    height: 720,
  },
  {
    src: '/images/tone8-assembled-top.jpg',
    label: '위에서',
    meta: '5 tacts · 6 knobs · D9 out',
    alt: '완성한 tone8 보드를 위에서 내려다본 모습 — 택트 5, 노브 6, 나노, 점퍼',
    width: 900,
    height: 600,
  },
  {
    src: '/images/tone8-kit.jpg',
    label: '키트 구성',
    meta: '9 items · 176 × 46 mm',
    alt: '키트 구성품을 펼쳐 놓은 모습 — 브레드보드, 점퍼, 나노, 택트, 가변저항, LED, 저항, 잭, USB 케이블',
    width: 1134,
    height: 756,
  },
];

export const tracks: Track[] = [
  {
    id: 'digital-sprout',
    no: '01',
    title: 'AI·디지털새싹',
    english: 'Digital Sprout',
    audience: '초·중',
    sessions: '2–8차시',
    summary: 'AI를 읽고 다루는 수업. 웨어러블·로봇팔·게임·우주개척을 학급 단위로.',
    topics: ['AI 웨어러블', '로봇팔', 'AI 게임', '우주개척', '드론'],
    needsReview: '학교별 세부 커리큘럼 차시 수 확인',
  },
  {
    id: 'career',
    no: '02',
    title: '진로체험·메이커',
    english: 'Career & Maker',
    audience: '중·고',
    sessions: '2–4차시',
    summary: '레이저커팅·드론·메이커로 직업의 결을 직접 보여 줍니다.',
    topics: ['레이저커팅', '드론', '메이커', '디자인씽킹'],
    courseId: 'kitiz',
  },
  {
    id: 'pro',
    no: '03',
    title: '성인·디자이너',
    english: 'Adult & Designer',
    audience: '성인',
    sessions: '4–8차시',
    summary: '무설치·무료 계정 기준의 실무형 수업. Figma UI/UX와 AIoT.',
    topics: ['Figma UI/UX', 'AIoT', '프로토타이핑', '디자인씽킹'],
  },
  {
    id: 'sound',
    no: '04',
    title: '사운드 메이킹',
    english: 'Sound Making',
    audience: '중·고·성인',
    sessions: '2–4차시',
    summary: '악기를 만들며 배우는 전자음악. tone8을 조립하고 비트를 만듭니다.',
    topics: ['oscimo tone8', '아두이노', '시퀀서', '합성'],
    courseId: 'oscimo',
  },
];

export const miniPrograms: MiniProgram[] = [
  { name: '오토마타 버드모빌', time: '2시간', audience: '초·중', form: 'MDF 조립·레이저 각인', image: '/images/kit-automata.jpg' },
  { name: '4연발 고무줄총', time: '2시간', audience: '초·중', form: '목공 조립', image: '/images/kit-rubbergun.jpg' },
  { name: '미니카트', time: '2시간', audience: '초등', form: '바퀴·축 조립', image: '/images/kit-minikart.jpg' },
  { name: '유니맷 커트러리', time: '3시간', audience: '성인', form: '금속 가공', image: '/images/kit-cutlery.jpg' },
  { name: '아크릴 램프', time: '2시간', audience: '초·중', form: 'LED·아크릴', image: '/images/kit-lamp.jpg' },
  { name: '전자놀이 우주선', time: '2시간', audience: '초등', form: '전자 회로', image: '/images/kit-spaceship.jpg' },
  { name: '사운드토이', time: '2시간', audience: '초·중', form: '간단 합성 회로', image: '/images/kit-soundtoy.jpg' },
  { name: '아두이노 등대', time: '2시간', audience: '중·고', form: '아두이노·센서', image: '/images/kit-lighthouse.jpg' },
];

/** 대상·차시별 추천 표 */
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
    body: '학교장터 등록 준비 중. 학교 예산에 맞춰 견적합니다.',
  },
  {
    label: '증빙·결제',
    body: '전자세금계산서, 현장 카드결제, 견적서·강의계획서',
  },
  {
    label: '강사 서류',
    body: '이력서·개인정보동의서·성범죄경력조회 동의서 등 요청 서류 제출',
  },
  {
    label: '수업 준비',
    body: '노트북·재료·교구까지 저희가 준비합니다.',
  },
] as const;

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
    note: '강사 평가 4.52 / 5',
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

/** 홈에서 보여 줄 최근 실적 행 수 */
export const recentCaseCount = 3;

/* ---------- 이달의 출강 일정 ---------- */

export type ScheduleEntry = {
  /** 화면에 그대로 쓰는 날짜 */
  date: string;
  weekday: string;
  place: string;
  program: string;
  org?: string;
  tag?: string;
};

/**
 * 공개 가능한 학교·기관 출강 일정만 넣는다.
 * 개인 일정(병원·모임·가족)은 절대 넣지 않는다.
 */
export const monthlySchedule = {
  month: '2026.12',
  title: '이달의 출강 일정',
  entries: [
    {
      date: '12.14',
      weekday: '월',
      place: '창덕여중',
      program: '레이저커팅 오토마타 버드모빌',
      org: '중구진로센터',
    },
    {
      date: '12.15',
      weekday: '화',
      place: '장원중',
      program: '레이저커팅 오토마타 버드모빌',
      org: '중구진로센터',
    },
    {
      date: '12.16',
      weekday: '수',
      place: '강일중',
      program: '방문 수업',
    },
    {
      date: '12.17',
      weekday: '목',
      place: '김포과기고',
      program: 'AI·메이커 출강',
    },
    {
      date: '12.19',
      weekday: '토',
      place: '광동중',
      program: '디지털새싹 AI 수업',
      org: '가톨릭대 디지털새싹',
    },
    {
      date: '12.20',
      weekday: '일',
      place: '테크트리스페이스',
      program: '12월 oscimo tone8 워크숍',
      tag: '워크숍',
    },
  ] as ScheduleEntry[],
  note: '공개 가능한 기관 일정만 표시합니다. 빈 날짜는 협의로 정합니다.',
  cta: {
    label: '이달의 빈 일정 문의하기',
    href: '/contact?purpose=school',
  },
  historyTitle: 'History',
  historySub: '누적 실적',
} as const;

export const designThinking = [
  { no: '01', name: '공감', en: 'EMPATHIZE', body: '쓰는 사람을 먼저 봅니다.' },
  { no: '02', name: '정의', en: 'DEFINE', body: '풀 문제를 한 문장으로.' },
  { no: '03', name: '발상', en: 'IDEATE', body: '될 수 있는 것을 넓게.' },
  { no: '04', name: '제작', en: 'PROTOTYPE', body: '손으로 빠르게.' },
  { no: '05', name: '검증', en: 'TEST', body: '써 보고 고칩니다.' },
] as const;

export const partners = [
  { name: 'codezoo', role: '교육 콘텐츠 협업' },
  { name: '디지털새싹', role: '학교 AI·SW 교육' },
  { name: 'KAIoT협회', role: '디자인·AIoT 강의' },
] as const;

/** /about — 회사 소개 문단 */
export const about = {
  lede: '2017년부터 학교·기관에서 메이커·AI 수업을 해 왔고, 그 수업에 쓰는 교구를 직접 설계합니다.',
  paragraphs: [
    '테크트리스페이스는 2017년에 문을 연 메이커·AI 교육 회사입니다. 학교와 기관의 수업을 설계하고, 그 수업에 쓰는 교구를 직접 설계해 만듭니다.',
    '회로를 설계하고 펌웨어를 쓰고, 교안을 씁니다. 강사가 만든 교구로 강사가 가르치기 때문에 수업에서 막히는 지점을 먼저 압니다.',
    '이름은 나무에서 왔습니다. 기술을 쌓고(TechTree), 배움으로 꽃을 피우고(Flower), 결과를 열매로 맺습니다(Fruit).',
  ],
  facts: [
    { label: '설립', value: '2017' },
    { label: '소재', value: '서울 광진구 아차산로 623, 3층 303호' },
    { label: '하는 일', value: '메이커·AI·UI/UX 교육 / 교구 설계' },
    { label: '인증', value: '2026년 하반기 교육기부 진로체험 인증기관' },
    { label: '코스', value: 'oscimo · xrover · KITIZ' },
    { label: '메일', value: 'fairway911@techtreespace.com' },
    { label: '운영 시간', value: '평일 10:00–18:00 (수업일 변동)' },
  ],
} as const;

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
  { array: 'courses', label: '코스', fields: 'no · title · audience · sessions · facts' },
  { array: 'tracks', label: '교육 트랙', fields: 'no · title · audience · sessions · topics' },
  { array: 'miniPrograms', label: 'Mini Programs', fields: 'name · time · audience · form · image' },
  { array: 'recommendTable', label: '대상·차시 표', fields: 'audience · single · long' },
  { array: 'cases', label: '실적', fields: 'year · client · program · kind' },
] as const;
