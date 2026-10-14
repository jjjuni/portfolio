import { AwsIcon, ChromaIcon, DockerIcon, FastapiIcon, FigmaIcon, FirebaseIcon, FramerMotionIcon, GitactionIcon, GsapIcon, JavaIcon, JsIcon, MongodbIcon, MysqlIcon, NextjsIcon, NginxIcon, OpenAIIcon, PythonIcon, ReactIcon, SpringIcon, TailwindIcon, TanstackIcon, TsIcon, VercelIcon, ZustandIcon } from "../assets/svgs";

export const FRONTEND_SKILLS = [
  {
    Logo: JsIcon,
    title: "JavaScript",
    descList: [
      "Promise·async/await 기반 비동기 데이터 흐름 처리",
      "Content Script로 DOM을 탐색해 본문·링크 데이터 추출",
      "MediaStream 등 브라우저 API 직접 제어 및 리소스 정리"
    ]
  },
  {
    Logo: TsIcon,
    title: "TypeScript",
    descList: [
      "Discriminated Union으로 앱↔WebView 메시지 타입 설계",
      "API 응답 타입 정의로 서버 데이터 타입 안전성 확보",
      "제네릭·유틸리티 타입으로 재사용 가능한 컴포넌트·훅 작성"
    ]
  },
  {
    Logo: ReactIcon,
    title: "React / React Native",
    descList: [
      "커스텀 훅으로 반복 로직 추상화 및 컴포넌트 단위 UI 설계",
      "컴포넌트 분리로 불필요한 리렌더링 감소",
      "React Native·Expo 앱 개발 및 EAS Build로 원스토어 배포"
    ]
  },
  {
    Logo: NextjsIcon,
    title: "Next.js",
    descList: [
      "App Router 기반 라우팅·레이아웃 구성",
      "서버·클라이언트 컴포넌트 구분으로 렌더링 구조 설계",
      "Google Maps API 래핑 및 지도-스케줄러 연동"
    ]
  },
  {
    Logo: TanstackIcon,
    title: "TanStack Query",
    descList: [
      "서버 상태 캐싱으로 불필요한 API 호출 감소",
      "mutation 후 관련 쿼리 무효화로 목록 데이터 동기화",
      "푸시 알림 수신 시 알림 목록 쿼리 갱신 처리"
    ]
  },
  {
    Logo: ZustandIcon,
    title: "Zustand",
    descList: [
      "스토어 단위 전역 상태 관리로 컴포넌트 간 데이터 동기화",
      "Chrome Storage를 persist 커스텀 스토리지로 연결해 상태 유지",
      "지도·스케줄러가 공유하는 상태 구조 설계"
    ]
  },
  {
    Logo: TailwindIcon,
    title: "Tailwind CSS",
    descList: [
      "유틸리티 기반 반응형 UI 구현",
      "@theme 디자인 토큰으로 색상·폰트 일관 관리",
      "컨테이너 쿼리로 요소 크기 기반 레이아웃 구현"
    ]
  },
  {
    Logo: FramerMotionIcon,
    title: "Framer Motion",
    descList: [
      "AnimatePresence 기반 등장·퇴장 전환 애니메이션 구현",
      "드래그·제스처 기반 인터랙션 구현",
      "감정 흐름 애니메이션 인터페이스 구현"
    ]
  },
  {
    Logo: GsapIcon,
    title: "GSAP",
    descList: [
      "ScrollTrigger 기반 스크롤 인터랙션 구현",
      "타임라인 제어를 통한 순차 모션 설계",
      "사용자 흐름에 맞춘 인터랙션 모션 구현"
    ]
  },
  {
    Logo: VercelIcon,
    title: "Vercel",
    descList: [
      "React·Next.js 프로젝트 배포 및 환경 변수 관리",
      "Preview 배포로 PR 단위 화면 확인 및 협업",
      "Serverless Functions로 mock API 구성해 백엔드와 병행 개발"
    ]
  },
  {
    Logo: FigmaIcon,
    title: "Figma",
    descList: [
      "Auto Layout 기반 UI 설계",
      "컴포넌트·Variant 기반 디자인 시스템 관리",
      "직접 디자인한 화면을 구현까지 연결"
    ]
  },
]


export const BACKEND_SKILLS = [
  {
    Logo: JavaIcon,
    title: "Java",
    descList: [
      "객체지향 설계 기반 비즈니스 로직 구현",
      "컬렉션과 스트림 API를 활용한 데이터 처리",
      "레이어드 아키텍처 기반 서버 구조 설계"
    ]
  },
  {
    Logo: SpringIcon,
    title: "Spring Boot",
    descList: [
      "RESTful API 설계 및 구현",
      "JWT 기반 인증/인가 처리",
      "JPA 기반 데이터베이스 연동"
    ]
  },
  {
    Logo: PythonIcon,
    title: "Python",
    descList: [
      "데이터 처리 및 자동화 스크립트 작성",
      "API 서버 및 백엔드 로직 구현",
      "비동기 기반 서버 구조 설계"
    ]
  },
  {
    Logo: FastapiIcon,
    title: "FastAPI",
    descList: [
      "비동기 API 서버 구현",
      "Pydantic 기반 API 요청 데이터 검증",
      "Swagger 자동 문서화 활용"
    ]
  },
  {
    Logo: MysqlIcon,
    title: "MySQL",
    descList: [
      "정규화 기반 데이터베이스 설계",
      "복잡한 JOIN 및 쿼리 최적화",
      "인덱스 설계를 통한 성능 최적화"
    ]
  },
  {
    Logo: MongodbIcon,
    title: "MongoDB",
    descList: [
      "NoSQL 기반 유연한 스키마 설계",
      "Document 기반 데이터 모델링 및 CRUD 구현",
      "MongoDB 기반 애플리케이션 데이터 관리"
    ]
  },
  {
    Logo: FirebaseIcon,
    title: "Firebase",
    descList: [
      "NoSQL 데이터 모델 설계",
      "실시간 데이터 동기화 구조 구현",
      "컬렉션 / 도큐먼트 구조 기반 데이터 관리"
    ]
  },
  {
    Logo: ChromaIcon,
    title: "ChromaDB",
    descList: [
      "임베딩 기반 벡터 데이터 저장 및 관리",
      "유사도 검색을 활용한 RAG 구조 구현",
      "FastAPI와 연동하여 AI 검색 API 서버 구성"
    ]
  },
  {
    Logo: OpenAIIcon,
    title: "OpenAI API",
    descList: [
      "LLM API 연동 및 응답 파이프라인 구축",
      "입력 조건과 응답 구조를 프롬프트에 정의해 일관된 결과 유도",
      "이전 시도를 메모리로 함께 전달해 개인화 피드백 생성"
    ]
  }
]


export const INFRA_SKILLS = [
  {
    Logo: NginxIcon,
    title: "Nginx",
    descList: [
      "리버스 프록시 및 로드밸런싱 설정",
      "HTTPS 인증서 적용 및 보안 설정",
      "정적 파일 서빙 최적화"
    ]
  },
  {
    Logo: GitactionIcon,
    title: "GitHub Actions",
    descList: [
      "CI/CD 파이프라인 구축",
      "빌드 및 테스트 자동화",
      "자동 배포 워크플로우 구성"
    ]
  },
  {
    Logo: AwsIcon,
    title: "AWS",
    descList: [
      "EC2 기반 애플리케이션 서버 배포 및 운영",
      "Load Balancer를 활용한 HTTPS 인증서 적용 및 트래픽 라우팅 구성",
      "Route53 기반 도메인 DNS 및 서비스 연결 설정"
    ]
  },
  {
    Logo: DockerIcon,
    title: "Docker",
    descList: [
      "애플리케이션 컨테이너화",
      "Docker Compose 기반 멀티 서비스 구성",
      "배포 환경 일관성 유지"
    ]
  },
]