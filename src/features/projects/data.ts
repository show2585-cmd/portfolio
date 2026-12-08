import type { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    company: '프리랜서',
    period: '2026.09 ~ 2026.12',
    summary: 'BC카드 EOS 반응형 UI · 공통 컴포넌트 퍼블리싱',
    projects: [
      {
        title: '비씨카드 EOS 프로젝트',
        type: 'WEB',
        client: 'BC카드',
        contribution: '40%',
        description:
          'BC카드 EOS 프로젝트에서 반응형 UI와 공통 컴포넌트 퍼블리싱을 담당했습니다.',
        responsibilities: [
          '미디어 쿼리와 px → vw 변환 기반 반응형 UI 구현',
          '공통 컴포넌트 개발',
          '크로스 브라우징 대응',
          '중복 스타일 정리 등 UI 최적화',
          '기획·디자인 요구사항 반영 및 UI 이슈 해결',
        ],
        stack: ['Thymeleaf', 'CSS', 'JavaScript'],
      },
    ],
  },
  {
    company: '㈜브라이트벨',
    period: '2023.11 ~ 2026.06',
    summary: 'React · React Native 프론트엔드, 체험형 키오스크, 디자인 시스템, PHP 백오피스',
    projects: [
      {
        title: '화담숲 모바일 애플리케이션',
        type: 'APP',
        client: 'HSAD',
        contribution: '100%',
        description: 'React Native 기반 화담숲 모바일 애플리케이션 UI를 개발했습니다.',
        responsibilities: [
          '디자인 시안 기반 React Native 화면 UI 퍼블리싱',
          '공통 UI 컴포넌트와 스타일 구조화로 화면 간 일관성 유지',
          'useWindowDimensions로 디바이스별 해상도·화면 비율 대응',
        ],
        stack: ['React Native', 'TypeScript', 'SCSS'],
      },
      {
        title: '발로란트 팝업스토어',
        type: 'KIOSK',
        client: '발로란트',
        contribution: '100%',
        description:
          '팝업스토어 현장의 체험형 콘텐츠(스크린 사격 · 랭킹보드, 밴딩머신, 드로잉 태블릿)와 팝업스토어 웹페이지, 이를 관리하는 PHP 백오피스를 개발했습니다.',
        responsibilities: [
          '발로란트 튜토리얼 맵 기반 스크린 사격 게임 개발',
          '랜덤 위치 타겟 등장 및 헤드샷 3점 / 바디샷 2점 점수 산정 로직',
          '60초 제한 시간 동안 실시간 점수 계산과 게임 상태·이벤트 관리',
          '사격 결과를 저장해 순위를 보여주는 랭킹보드 구현',
          'React Native 기반 밴딩머신 체험 콘텐츠 개발',
          '태블릿 드로잉 콘텐츠 개발, 완성된 그림을 Base64 이미지로 변환해 DB 저장',
          'Electron으로 현장에서 안정적으로 구동되는 데스크톱 콘텐츠 구현',
          'PHP · MySQL 백오피스 API로 참여자 수와 체험 결과 데이터 저장·관리',
        ],
        stack: ['React', 'React Native', 'Electron', 'TypeScript', 'PHP', 'MySQL'],
        video: {
          url: 'https://youtu.be/suxXEw4vF6E?t=165',
          note: '관람객 체험 영상 중 2:45~4:38 구간이 제가 만든 사격 게임입니다.',
        },
      },
      {
        title: '사노피',
        type: 'KIOSK',
        client: '사노피',
        contribution: '100%',
        description:
          '바람개비 회전수 센서 데이터와 연령대·성별 평균에 맞춘 게임 로직으로 동작하는 체험형 게임 키오스크와, 결과 데이터를 관리하는 어드민을 개발했습니다.',
        responsibilities: [
          'TCP 통신으로 센서 장치의 바람개비 회전수 데이터를 실시간 수신하고 게임 데이터로 활용',
          '참여자의 연령대·성별 정보를 받아 해당 그룹의 평균 수치에 맞춰 게임 로직 설계',
          'PHP · MySQL 기반 참여 결과 저장 API 구축',
          '어드민에서 연령대·성별 등 조건별 필터 조회 기능 구현',
          '조회 결과 Excel 다운로드 기능 구현',
        ],
        stack: ['React', 'TypeScript', 'PHP', 'MySQL'],
        video: {
          url: 'https://www.youtube.com/watch?v=-QP8K-MGILc&t=467s',
          note: '영상 중 7:47~10:40 구간이 제가 개발한 체험형 게임 키오스크입니다.',
        },
      },
      {
        title: '필라코리아 세계우표전시회',
        type: 'KIOSK',
        client: '한국우편사업진흥원',
        contribution: '100%',
        description:
          '감정 분석과 EEG(뇌파) 데이터를 활용한 체험형 키오스크를 개발했습니다.',
        responsibilities: [
          '블루투스 뇌파 측정 디바이스 연동 및 실시간 집중도 분석',
          '집중도에 따라 AI 생성 영상의 재생 속도를 실시간 조절해 우표 이동 속도에 반영',
          '우표 총 이동 거리와 측정 시간 동안의 평균 집중도 산출',
          'face-api.js로 얼굴 인식 후 행복·슬픔·화남·놀람 등 표정 분석',
          '감정 결과에 따라 노출 콘텐츠와 결과 화면이 달라지는 분기 로직',
          'i18n 다국어 지원 및 언어 설정에 따른 동적 UI 전환',
          '태블릿 기준 촬영부터 결과 노출까지 전체 사용자 플로우 구현',
          'PHP · MySQL 기반 백오피스 API와 데이터 구조 구축',
        ],
        stack: ['React', 'React Native', 'TypeScript', 'i18n', 'face-api.js', 'PHP', 'MySQL'],
      },
      {
        title: '코리아그랜드세일',
        type: 'KIOSK',
        client: '코리아그랜드세일',
        contribution: '100%',
        description: '감정 분석 기능을 활용한 이벤트 키오스크를 개발했습니다.',
        responsibilities: [
          '태블릿 촬영 사진을 Base64로 변환해 백오피스 API로 전송',
          'face-api.js로 얼굴 인식 후 행복·슬픔·화남·놀람 등 표정 분석',
          '감정 결과에 따라 노출 콘텐츠와 결과 화면이 달라지는 분기 로직',
          'i18n 다국어 지원 및 언어 설정에 따른 동적 UI 전환',
          '태블릿 기준 촬영부터 결과 노출까지 전체 사용자 플로우 구현',
          'PHP · MySQL 기반 감정 분석 결과 관리 API 구축',
        ],
        stack: ['React Native', 'TypeScript', 'i18n', 'face-api.js', 'PHP', 'MySQL'],
        video: {
          url: 'https://www.youtube.com/watch?v=-QP8K-MGILc&t=614s',
          note: '영상 중 10:14~10:40 구간이 제가 만든 감정 분석 키오스크입니다.',
        },
      },
      {
        title: '현대자동차그룹 로보틱스랩 A+A2025',
        type: 'KIOSK / WEB',
        contribution: '100%',
        description:
          '독일 A+A 2025 전시를 위한 엑서블숄더(Exoskeleton) 홍보 키오스크와 웹페이지를 개발했습니다.',
        responsibilities: [
          '드로잉 키오스크 개발',
          'React 기반 UI 및 인터랙션 구현',
          'PHP API 연동',
          '관리자 기능 개발',
          '전시용 웹페이지 개발',
        ],
        stack: ['React', 'TypeScript', 'PHP', 'MySQL'],
        video: {
          url: 'https://www.youtube.com/watch?v=FoQ6hzMS4fs&t=23s',
          note: '영상 0:23부터 제가 개발한 키오스크를 볼 수 있습니다.',
        },
      },
      {
        title: '제네시스 CMS',
        type: 'WEB',
        client: '현대오토에버',
        contribution: '100%',
        description:
          '제네시스 CMS의 초기 디자인 시스템을 구축하고, 이후 설계와 유지보수를 전담하며 Storybook으로 문서화했습니다.',
        responsibilities: [
          '디자인 시스템 구축 및 유지보수',
          'Storybook 문서화 및 컴포넌트 예제 코드 작성',
          'MUI 기반 컴포넌트 설계 및 확장',
          '클라이언트와 데일리 스크럼 진행',
        ],
        stack: ['React', 'TypeScript', 'MUI', 'Storybook'],
      },
      {
        title: '광고자율심의기구 시스템 마이그레이션',
        type: 'WEB',
        contribution: '100%',
        description:
          '기존 ASP 기반 광고자율심의기구 시스템을 PHP로, 데이터베이스를 MSSQL에서 MySQL로 이전하고 결제·본인인증 모듈을 연동한 프로젝트입니다.',
        responsibilities: [
          '기존 ASP 소스와 MSSQL 구조를 분석해 기능·데이터 흐름 파악',
          '업무 흐름을 유지하며 ASP → PHP 마이그레이션',
          'MSSQL → MySQL 데이터 이전 및 서비스 로직 적용',
          '기존 기능 정상 동작 검증으로 안정적인 시스템 전환',
          'KG이니시스 결제모듈 연동 (결제 요청, 결과 처리, 상태 반영)',
          'PASS 본인인증 연동 및 회원가입·주요 업무 프로세스 연계',
          '레거시 기능 유지보수와 요구사항 기반 기능·UI 개선',
        ],
        stack: ['PHP', 'MySQL', 'MSSQL', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'KG이니시스', 'PASS 본인인증'],
      },
      {
        title: '현대 모터스튜디오 퍼블리싱',
        type: 'WEB',
        client: '아스템즈',
        contribution: '100%',
        description: '현대 모터스튜디오 홈페이지 퍼블리싱 프로젝트를 진행했습니다.',
        responsibilities: ['홈페이지 퍼블리싱', '반응형 웹 구현', '크로스 브라우징'],
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        title: '알보젠코리아 퍼블리싱',
        type: 'WEB',
        client: '알보젠코리아',
        contribution: '100%',
        description: '알보젠코리아 홈페이지 퍼블리싱 프로젝트를 진행했습니다.',
        responsibilities: ['홈페이지 퍼블리싱', '반응형 웹 구현', '크로스 브라우징'],
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
    ],
  },
  {
    company: '㈜비스톤스',
    period: '2022.08 ~ 2023.09',
    summary: '삼성닷컴 운영 · 언팩 이벤트와 기획전 퍼블리싱',
    projects: [
      {
        title: '삼성닷컴 운영 (Samsung.com)',
        type: 'WEB',
        client: '삼성전자 / 제일기획',
        contribution: '100%',
        description:
          '삼성전자 공식 홈페이지 운영 프로젝트로 삼성 언팩(Unpacked) 이벤트와 다양한 기획전 페이지를 제작했습니다.',
        responsibilities: [
          '삼성 언팩 이벤트 및 기획전 페이지 퍼블리싱',
          '미디어 쿼리와 px → vw 변환으로 다양한 해상도 대응',
          '웹 접근성 기준 준수 및 접근성 심사 통과, 운영 중 기준 유지',
          '디자인 변경에 대응하며 기존 UI 일관성 유지',
        ],
        stack: ['HTML', 'SCSS', 'JavaScript', 'Gulp'],
      },
    ],
  },
  {
    company: '㈜디온컴즈',
    period: '2020.10 ~ 2022.05',
    summary: '공공기관 홈페이지 웹디자인 · 퍼블리싱 · 웹 접근성',
    projects: [
      {
        title: '산업기술평가관리원 홈페이지',
        type: 'WEB',
        contribution: '100%',
        description: '산업기술평가관리원 홈페이지 퍼블리싱 프로젝트를 진행했습니다.',
        responsibilities: [
          '홈페이지 퍼블리싱',
          '웹 접근성 기준 준수 및 접근성 심사 통과, 운영 중 기준 유지',
          '반응형 웹 구현',
          '크로스 브라우징',
          '유지보수',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
      },
      {
        title: '농업ON 홈페이지',
        type: 'WEB',
        contribution: '100%',
        description:
          '농림축산식품부 농업ON 홈페이지의 웹디자인부터 퍼블리싱까지 전 과정을 단독으로 진행했습니다.',
        responsibilities: [
          'Photoshop으로 페이지별 레이아웃과 디자인 시안 직접 제작',
          '시안과 동일한 화면을 HTML · CSS로 구현',
          'jQuery로 메뉴·슬라이드·탭 인터랙션 개발',
          '구현 가능성과 유지보수성을 고려한 UI 설계',
          '유지보수',
        ],
        stack: ['Photoshop', 'HTML', 'CSS', 'JavaScript', 'jQuery'],
      },
      {
        title: '농림축산식품부 홈페이지 유지보수',
        type: 'WEB',
        contribution: '100%',
        description: '농림축산식품부 대표 홈페이지 운영 및 유지보수를 담당했습니다.',
        responsibilities: [
          '신규 페이지 퍼블리싱',
          '콘텐츠 운영',
          'UI 개선',
          '유지보수 및 오류 수정',
        ],
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
    ],
  },
]
