// Atmos 사업계획서 — 공통 슬라이드 데이터
window.ATMOS_DATA = {
  productName: "소리블록",
  companyName: "Atmos",
  tagline: "시각장애인 실내 이동성을 0에서 1로",
  englishTagline: "From Zero to One — AI-powered Indoor Navigation for the Visually Impaired",

  // 문제 인식
  problemStats: [
    { value: "78%", label: '"실내 진입 후 매장을 혼자 찾는 것은 불가능"' },
    { value: "62%", label: '"의존하기 싫어 포기하고 귀가한 경험 있음"' },
    { value: "84%", label: '"솔루션이 있다면 낯선 매장 주 1회 이상 추가 방문"' },
    { value: "91%", label: '"3D 오디오 길안내 솔루션 사용 의향 있음"' },
  ],
  marketSizes: {
    blind: "43M",
    msvi: "295M",
    total: "338M",
    korea: "24.7만",
  },

  // POC 결과
  pocResults: {
    successBefore: 26.6,
    successAfter: 93.3,
    timeBefore: "14:30",
    timeAfter: "5:45",
    participants: 23,
  },

  // 시장 규모
  marketTAM: {
    y2026: "$15-20B",
    y2032: "$50-80B",
    cagr: "21-23%",
  },

  // 경쟁사
  competitors: [
    { name: "GoodMaps",   country: "🇺🇸", tech: "LiDAR + Camera", weakness: "사전 LiDAR 매핑 비용·시간 大", deploy: "Walmart MX, DC도서관" },
    { name: "Waymap",     country: "🇬🇧", tech: "관성센서 (IMU)",  weakness: "장거리 누적 드리프트",       deploy: "Loyola Marymount" },
    { name: "Evelity",    country: "🇫🇷", tech: "LiDAR + 음성",   weakness: "3D 음향 X · iPhone LiDAR 의존", deploy: "마르세유 메트로" },
    { name: "NaviLens",   country: "🇪🇸", tech: "QR 컬러코드",     weakness: "EAA QR 의존 금지 조항 취약", deploy: "NYC MTA, 박물관" },
    { name: "RightHear",  country: "🇮🇱", tech: "BLE 비콘",       weakness: "비콘 인프라 필수",          deploy: "Costa, McDonald's" },
  ],

  // 차별점
  wedges: [
    { title: "동적 객체 감지", desc: "IEEE 802.11bf 정합. 사람·카트 RF 산란 학습 — 카메라 없이." },
    { title: "사전 LiDAR 불필요", desc: "venue 온보딩 비용·시간 GoodMaps 대비 1/10 수준." },
    { title: "RF 앵커링", desc: "Waymap 순수 관성 방식의 누적 드리프트 문제 해결." },
    { title: "Turn-by-turn", desc: "NaviLens 정적 라벨링과 차원이 다른 실시간 경로 재계산." },
    { title: "3D 공간 음향", desc: "Evelity 단순 음성과 달리 머리 회전만으로 방향 파악." },
  ],

  // 비즈니스 모델
  businessTracks: [
    {
      name: "SW only 무료 트랙 · 플랫폼 선점",
      target: "일반 상점·중소 건물",
      revenue: "지도앱형 상단 노출 광고",
      strategy: "플랫폼 베이스(공간 데이터+사용자) 확보",
    },
    {
      name: "HW 유료 트랙 · 규제 매출",
      target: "중견·대형 시설 및 공공기관 (EAA·ADA 의무)",
      revenue: "공유기당 30만원 + 연 유지보수비",
      strategy: "규제 강제 수요 직접 매출화",
    },
  ],

  // 단일 거점 손익
  unitEcon: {
    revenue: 4_000_000,
    cost: 1_021_000,
    profit: 2_979_000,
    margin: 74.5,
  },

  // 로드맵
  roadmap: [
    { period: "2026.05–08", title: "시제품 설계·제작",        detail: "MVP + 엣지보드 양산" },
    { period: "2026.09–12", title: "PoC 검증 + 정식 출시",     detail: "공공기관 5개소 인프라 연동" },
    { period: "2027.01–06", title: "B2B 거점 50개 + Pre-A",    detail: "비장애인 시각 UI 추가" },
    { period: "2027.07–12", title: "데이터 수익화 + 글로벌",   detail: "ADA·일본·EU MOU" },
  ],

  // 정부지원금 집행 계획 (1단계 2,000만원 기준)
  budget: [
    { category: "재료비",        item: "엣지보드 시제품·PCB·부품·안테나",      amount: 800,  unit: "만원" },
    { category: "외주용역비",     item: "UI/UX 스튜디오 외주 (앱 프론트엔드)",  amount: 500,  unit: "만원" },
    { category: "지급수수료",     item: "특허 출원 2건 + 인증 비용",            amount: 250,  unit: "만원" },
    { category: "여비",           item: "PoC venue 출장 · 사용자 인터뷰",       amount: 150,  unit: "만원" },
    { category: "교육훈련비",     item: "On-Device AI 최적화 교육",             amount: 100,  unit: "만원" },
    { category: "광고선전비",     item: "B2B 영업자료 · 베타 모집",            amount: 100,  unit: "만원" },
    { category: "사무관리비",     item: "클라우드 · 협업툴 · 운영비",          amount: 100,  unit: "만원" },
  ],

  // SaaS 단위 경제
  saas: {
    cac: "₩6M",
    arpu: "₩48M",
    ltv: "₩200M",
    ratio: "33×",
    payback: "1.5개월",
    margin: "85%",
  },

  // Hult Prize 진행 단계
  hult: [
    { stage: "Campus", status: "🥇 1위", note: "한양대 대표" },
    { stage: "Korea National", status: "🥇 1위", note: "대한민국 국가 대표" },
    { stage: "Digital Incubator", status: "진행 중", note: "글로벌 60팀, 2026.05–06" },
    { stage: "Global Accelerator", status: "예정", note: "런던 Ashridge House, 2026.08" },
    { stage: "Global Finals", status: "예정", note: "런던, 2026.09.04, $1M USD" },
  ],

  // 팀
  team: {
    awards: [
      "서울대학교 캠퍼스타운 입주",
      "예비창업패키지 선정",
      "🏆 Hult Prize 2026 Local 1위 + Korea National 1위 (대한민국 대표)",
      "수상 多",
      "인큐베이팅 프로그램 多"
    ],
    ceo: {
      role: "CEO · 대표자",
      mask: "권혁준",
      edu: "서울대학교 전기정보공학부 석박통합과정",
      research: "자율주행·로보틱스 / 실내 자율 항법",
      career: [
        "이전 스타트업 Wavelab(웨이브랩) 공동창업·CTO — 시각장애인용 배리어프리 키오스크 보조기기, M&A 엑싯 (2025.12)",
        "NVIDIA RTX Top-Talent Researcher 선정",
        "한국공학한림원 차세대공학리더 정회원",
      ],
    },
    cto: {
      role: "CTO",
      mask: "이승준",
      edu: "한양대학교 융합전자공학부",
      research: "차세대 멀티미디어 모바일 연구원",
      career: [
        "임베디드 시스템 · IoT 제품 기획~양산화 1년",
        "본 사업의 핵심인 대당 5,000원 엣지보드 직접 설계",
        "통신 인프라 데이터 맵핑 총괄",
      ],
    },
  },
};
