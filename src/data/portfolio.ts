export interface Career {
  period: string;
  company: string;
  rank?: string;
  role?: string;
  projects?: Project[];
}

export interface Education {
  period: string;
  name: string;
  organizer?: string;
  content: string[];
}

export interface SkillCategory {
  category: string;
  color: string;
  items: string[];
}

export interface Project {
  id: string;
  organization: string;
  name: string;
  period: string;
  overview: string;
  role: string;
  scope: string;
  stack: string[];
  outcomes?: {
    title: string;
    result?: string;
    description: string;
  }[];
}

export const profile = {
  name: '전민혁',
  title: 'Backend Developer',
  bio: [
    'Java와 Spring Boot를 중심으로 공공기관 상담 시스템을 개발하고 운영합니다.',
    '현재 한국관광공사의 1330 전화 상담과 1330 문자상담 시스템, 고용노동부 AI 챗봇을 유지보수합니다.',
    '서비스 요청(SR)을 받아 오류의 원인을 분석하고 필요한 기능을 개선합니다.',
  ],
};

export const contact = {
  email: 'manggu94@gmail.com',
  github: 'https://github.com/zmgu',
  blog: 'https://zmgu.tistory.com/',
};

export const skills: SkillCategory[] = [
  { category: '언어',        color: '#4EFFEA', items: ['Java', 'SQL', 'Python', 'JavaScript', 'TypeScript'] },
  { category: '백엔드',      color: '#79B8FF', items: ['Spring Boot', 'MyBatis', 'JPA', 'Node.js'] },
  { category: 'AI·검색',     color: '#FDAAA9', items: ['RAG', 'OpenAI API'] },
  { category: '실시간 통신', color: '#CCB4FF', items: ['SSE', 'WebSocket', 'Socket.IO'] },
  { category: '데이터베이스', color: '#85E89D', items: ['Oracle', 'MySQL', 'Tibero', 'MariaDB', 'Redis'] },
  { category: '운영',        color: '#FFA657', items: ['Docker', 'Nginx'] },
];

export const certifications: string[] = [
  '정보처리기사',
  'SQLD',
  '리눅스 마스터 2급',
];

export const education: Education[] = [
  {
    period: '2023.07 - 2023.10',
    name: 'TABA',
    organizer: '캠퍼스SW아카데미 사업 티맥스 아카데미',
    content: ['운영체제 이론 & Linux 실습',
              'DB 기초, 설계 및 MySQL, Tibero 실습',
              '인공지능 딥러닝 및 알고리즘 이해와 Python을 통한 실습'
            ],
  },
  {
    period: '2022.11 - 2023.04',
    name: '(디지털컨버전스)자바(JAVA)스프링프레임워크',
    organizer: '이젠컴퓨터아카데미',
    content: ['JAVA & Oracle을 Mybatis로 연동하는 기술',
              'Maven 기반으로 Spring Framework 이해',
              'Network & Linux shell 실습'
            ],
  },
];

export const skillColorMap: Record<string, string> = {
  ...Object.fromEntries(skills.flatMap((cat) => cat.items.map((item) => [item, cat.color]))),
  MyBatis: '#CCB4FF',
  JPA: '#CCB4FF',
  Vue: '#79B8FF',
};

export const navigation = [
  { id: 'hero',     label: 'About' },
  { id: 'projects', label: 'Projects' },
] as const;

const maintenanceRole = '운영·유지보수 개발자 (SR 대응)';

export const projects: Project[] = [
  {
    id: 'kotis',
    organization: '한국관광공사',
    name: '1330 관광통역안내 상담시스템 (KOTIS)',
    period: '2026.05 - 현재',
    overview: '국내외 관광객 대상 전화 상담·통역',
    role: maintenanceRole,
    scope: '상담 CRM, 교환기 연동, 국내외 문자 발송',
    stack: ['Java', 'Spring Boot', 'MyBatis', 'SSE'],
    outcomes: [
      {
        title: '교환기 중복 조회 감소',
        description: '상담사별 교환기 상태 조회를 서버 캐시로 통합하고, 통화 이벤트는 API 게이트웨이에서 SSE로 전달했습니다.',
      },
      {
        title: '캐시 적중 시 안내소명 조회',
        result: '초 단위 → 밀리초 단위',
        description: '상담 이력 전체를 반복 조회하던 방식을 캐시로 대체하고 매일 추가분만 반영했습니다.',
      },
      {
        title: '상담 기록 유실 방지',
        description: '통화 종료 신호가 누락되면 통화 상태를 다시 확인해 작성 중인 내용을 유지하고 저장 기능을 복구했습니다.',
      },
    ],
  },
  {
    id: 'tourism-chat',
    organization: '한국관광공사',
    name: '1330 문자상담 시스템',
    period: '2026년 - 현재',
    overview: '웹 채팅·메신저 기반 다국어 관광 상담',
    role: maintenanceRole,
    scope: '실시간 채팅, 대화 이력, 외부 메신저 연동',
    stack: ['Spring Boot', 'Vue', 'MySQL', 'Redis'],
    outcomes: [
      {
        title: '마지막 안내 메시지 누락 방지',
        description: '채팅방 전환 시 대화 상태 갱신을 다음 메시지 전송 시점으로 늦추고, 종료된 상담도 이력 조회에 포함했습니다.',
      },
    ],
  },
  {
    id: 'moel-chatbot',
    organization: '고용노동부',
    name: '고객상담센터 LLM 기반 AI 챗봇',
    period: '2026년 - 현재',
    overview: '고용·노동 상담 자료 기반 질의응답',
    role: maintenanceRole,
    scope: '챗봇 검색·응답, 관리자 시스템',
    stack: ['Python', 'RAG', 'OpenAI API'],
    outcomes: [
      {
        title: '현행 법령 덮어쓰기 방지',
        description: '시행 전 개정 법령이 현행 법령을 대체하지 않도록 근거 법령 재수집 로직을 수정했습니다.',
      },
      {
        title: 'RAG 질의 생성 모델 교체',
        description: '기존 모델의 서비스 종료에 맞춰 사용자 질문을 검색용 질의로 변환하는 단계에 새 모델을 적용했습니다.',
      },
    ],
  },
  {
    id: 'consular-call-center',
    organization: '외교부',
    name: '영사안전콜센터',
    period: '2024.01 - 2026.04',
    overview: '해외 긴급 영사 상담 및 안전 안내',
    role: '백엔드 개발자',
    scope: '상담 이력 조회, 해외 로밍 안전문자 관리',
    stack: ['Java', 'Spring Boot', 'Oracle'],
    outcomes: [
      {
        title: '문자 발송 이력 조회 시간 단축',
        description: 'APM으로 병목 쿼리를 찾아 조건절의 컬럼 변환을 제거하고 조인 컬럼에 인덱스를 추가했습니다.',
      },
      {
        title: '안전문자 변경 이력 보존',
        description: '수정 시점별로 스냅샷을 저장하고 변경 전후를 비교하는 기능을 구현했습니다.',
      },
    ],
  },
];

export const career: Career[] = [
  {
    period: '2024.01 - 현재',
    company: '에이아이커넥트',
    rank: '대리',
    role: '공공기관 상담 시스템과 AI 챗봇 유지보수 및 SR 대응',
    projects,
  },
];
