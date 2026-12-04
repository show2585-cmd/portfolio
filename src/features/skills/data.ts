import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    items: [
      'React · TypeScript 기반 SPA 개발',
      'Next.js 기반 웹 개발',
      'React Native 앱 개발 (useWindowDimensions 기반 해상도 대응)',
      'Electron 기반 데스크톱 앱 개발 (팝업스토어 현장 구동용 인터랙티브 콘텐츠)',
      'face-api.js 표정 인식 및 블루투스 뇌파(EEG) 디바이스 데이터 연동',
      'i18n 기반 다국어 UI 및 콘텐츠 전환',
      '컴포넌트 기반 UI 설계 및 개발',
      '재사용 가능한 컴포넌트 아키텍처 설계',
      'REST API 연동 및 비동기 데이터 처리',
    ],
  },
  {
    title: 'Backend Development',
    items: [
      'PHP 기반 백오피스 API 개발',
      'MySQL · MSSQL 데이터베이스 설계 및 관리',
      'KG이니시스 결제모듈 연동 (결제 요청부터 결과 처리, 상태 반영까지)',
      'PASS 본인인증 연동 및 회원가입 플로우 연계',
    ],
  },
  {
    title: 'State & Form Management',
    items: [
      'Redux를 활용한 전역 상태 관리',
      'React Hook Form을 활용한 폼 상태 관리 및 유효성 검증',
    ],
  },
  {
    title: 'UI / Design System',
    items: [
      'Storybook 기반 컴포넌트 문서화 및 예제 코드 작성',
      'shadcn/ui, Material UI를 활용한 UI 개발',
      'MUI 컴포넌트 구조를 이해한 프로젝트 맞춤 확장',
      'Tailwind CSS 및 SCSS 기반 스타일링',
      '디자인 시스템 기반 컴포넌트 개발',
      'Photoshop 기반 웹디자인 시안 제작',
    ],
  },
  {
    title: 'Web Quality & Optimization',
    items: [
      '반응형 웹 및 크로스 브라우징',
      '미디어 쿼리와 px → vw 변환을 활용한 해상도 대응',
      'jQuery 기반 메뉴 · 슬라이드 · 탭 인터랙션 구현',
      '웹 표준 및 웹 접근성(WA) 준수',
      '웹 접근성 심사 대응 및 통과 경험',
      '시맨틱 마크업 기반 UI 개발',
      '웹 퍼포먼스 개선 및 유지보수성 향상',
      '코드 리팩토링 및 품질 개선',
    ],
  },
  {
    title: 'Collaboration & Workflow',
    items: [
      'Git 기반 협업',
      'Figma 기반 디자이너 협업',
      'Vite · Gulp 기반 빌드 환경 구성',
      '클라이언트 데일리 스크럼 기반 커뮤니케이션',
      '컴포넌트 단위 개발 및 관리',
    ],
  },
  {
    title: 'Legacy & Migration',
    items: [
      'ASP → PHP 시스템 마이그레이션',
      'MSSQL → MySQL 데이터베이스 마이그레이션',
      '레거시 시스템 유지보수 및 기능 개선',
    ],
  },
]
