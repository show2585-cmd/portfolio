import type { SkillCategory, TechGroup } from '@/types'

// About 상단에 한눈에 보이는 기술 스택 (프로젝트에서 실제 사용한 것만)
export const techStack: TechGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'React Native', 'Electron', 'jQuery'],
  },
  {
    title: 'UI · Styling',
    items: ['Tailwind CSS', 'SCSS', 'MUI', 'shadcn/ui', 'Storybook', 'HTML · CSS'],
  },
  { title: 'State · Form', items: ['Redux', 'TanStack Query', 'React Hook Form'] },
  { title: 'Backend', items: ['PHP', 'MySQL', 'MSSQL'] },
  { title: 'Etc', items: ['i18n', 'face-api.js', 'KG이니시스', 'PASS 본인인증', 'WordPress'] },
  { title: 'Tools', items: ['Git', 'Figma', 'Vite', 'Gulp'] },
]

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
      'TanStack Query를 활용한 서버 상태 관리 및 캐싱',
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
    ],
  },
  {
    title: 'Web Quality & Optimization',
    items: [
      '반응형 웹 및 크로스 브라우징',
      '미디어 쿼리와 px → vw 변환을 활용한 해상도 대응',
      'jQuery 기반 메뉴 · 슬라이드 · 탭 인터랙션 구현',
      '웹 표준 · 웹 접근성(WA) 준수 및 접근성 심사 통과 경험',
      '시맨틱 마크업 기반 UI 개발',
      '중복 스타일 정리 · 리팩토링으로 UI 최적화와 유지보수성 향상',
    ],
  },
  {
    title: 'Collaboration & Workflow',
    items: [
      'Git 기반 협업',
      'Figma 기반 디자이너 협업',
      'Vite · Gulp 기반 빌드 환경 구성',
      '클라이언트 데일리 스크럼 기반 커뮤니케이션',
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
