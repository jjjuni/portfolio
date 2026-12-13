import {
  BfMarketIcon,
  ColbrushIcon,
  EmotreeIcon,
  GithubIcon,
  KIISIcon,
  NpmIcon,
  OnestoreIcon,
  OnierIcon,
  OpensourceIcon,
  PharmquestIcon,
  PortfolioIcon,
  SKUnivIcon,
  SodosiroIcon,
  TravloomIcon,
  YoutubeIcon,
} from "../assets/svgs";
import BoldSpan from "../component/common/BoldSpan";
import ProjectLogo from "../component/common/ProjectLogo";

export const PROJECTS = [
  {
    id: 1,
    title: "절친마켓",
    desc: "1인가구를 위한 공동구매 플랫폼",
    icon: BfMarketIcon,
    image: "/projects/bfmarket/BfMarket.webp",
    parts: ["FE", "UI/UX"],
  },
  {
    id: 2,
    title: "소도시로",
    desc: "강원도 소도시 기반 AI 일정 추천 서비스",
    icon: SodosiroIcon,
    image: "/projects/sodosiro/Sodosiro.webp",
    parts: ["FE"],
  },
  {
    id: 3,
    title: "Colbrush",
    desc: "색각이상자를 위한 UI 테마 자동화 라이브러리",
    icon: ColbrushIcon,
    image: "/projects/colbrush/Colbrush.webp",
    parts: ["Library Developer"],
  },
  {
    id: 4,
    title: "EMOTree",
    desc: "알렉시티미아를 위한 감정 훈련 플랫폼",
    icon: EmotreeIcon,
    image: "/projects/emotree/EMOTree.webp",
    parts: ["PM", "Design", "FE", "BE"],
  },
  {
    id: 5,
    title: "ONIER",
    desc: "시각장애인 검색 효율을 높이는 AI 확장프로그램",
    icon: OnierIcon,
    image: "/projects/onier/ONIER.webp",
    parts: ["PM", "FE"],
  },
  {
    id: 6,
    title: "떠나,봄",
    desc: "나만의 AI 스마트 여행플래너",
    icon: TravloomIcon,
    image: "/projects/travloom/Travloom.webp",
    parts: ["PM", "Design", "FE", "BE"],
  },
  {
    id: 7,
    title: "어디약",
    desc: "해외 상비약 정보 및 약국 위치 제공 서비스",
    icon: PharmquestIcon,
    image: "/projects/pharmquest/Pharmquest.webp",
    parts: ["FE"],
  },
  {
    id: 8,
    title: "Portfolio",
    desc: "포트폴리오 사이트",
    icon: PortfolioIcon,
    image: "/projects/portfolio/Portfolio.webp",
    parts: ["Design", "FE"],
  },
];

export const COLBRUSH_DETAIL: ProjectDetail = {
  title: "Colbrush",
  background: "/projects/colbrush/Colbrush.webp",
  logo: (
    <ProjectLogo
      title={"colbrush"}
      className={`font-racing bg-gradient-to-r from-[#ffffff] to-[#666666] bg-clip-text text-transparent px-1`}
    />
  ),
  desc: "색각이상자를 위한 UI 테마 자동화 라이브러리",
  skills: ["React", "TypeScript", "chroma-js", "tsup"],
  links: [
    {
      icon: ColbrushIcon,
      link: "https://colbrush.site/",
    },
    {
      icon: GithubIcon,
      link: "https://github.com/2025-OSDC/colbrush",
    },
    {
      icon: NpmIcon,
      link: "https://www.npmjs.com/package/colbrush",
    },
    {
      icon: YoutubeIcon,
      link: "https://youtu.be/Li9QUlkowu8",
    },
  ],
  period: "2025.07 ~ 2025.10",
  team: "PM 1명, Design 1명, Library Developer 3명",
  parts: ["Library Developer"],
  intro: (
    <p>
      색각 이상 사용자가 색상 정보를 보다 쉽게 인지할 수 있도록{" "}
      <BoldSpan>색각 이상 유형별 테마 생성과 전환, 시야 시뮬레이션</BoldSpan>을
      제공하는 웹 접근성 라이브러리입니다. 색상 변환 알고리즘을 구현하고 이를
      실제 UI에 적용할 수 있도록 구성했습니다. 이 중{" "}
      <BoldSpan>색상 변환 알고리즘의 설계와 구현</BoldSpan>을 맡아, 색각 이상
      유형별 색상 변환 엔진을 만들었습니다.
    </p>
  ),
  award: [
    {
      icon: OpensourceIcon,
      title: "오픈소스 개발자 대회",
      result: "기업 대표상 수상",
    },
    {
      icon: KIISIcon,
      title: "한국지능시스템학회 추계 학술대회",
      result: "우수 논문상 수상",
    },
  ],
  development: [
    {
      key: "COLOR TRANSFORMATION",
      summary: "색각 이상 유형에 따른 색상 변환",
      title: "CIELAB Axis Value Replacement",
      desc: "색각 이상 유형에 따라 인지하기 어려운 색상의 축 값을 조정하여 새로운 색상을 생성",
      img: "/projects/colbrush/dev1.webp",
    },
    {
      key: "SCALE",
      summary: "스케일 변수의 중간 단계 변환",
      title: "Middle-step Scale Transform",
      desc: "스케일 그룹마다 중간 단계 하나만 변환하고, 나머지 단계는 기존 스케일 생성 로직으로 다시 생성",
      img: "/projects/colbrush/dev2.webp",
    },
    {
      key: "NEUTRAL COLOR",
      summary: "색각 유형과 무관한 무채색의 원본 값 유지",
      title: "Neutral Color Exclusion",
      desc: "R = G = B인 무채색은 변환에서 제외하고, 원본 변수를 테마 기본값으로 유지",
      img: "/projects/colbrush/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble:
            "색상 변수가 늘어날수록 테마 생성 시간이 급격히 증가하고 결과를 내지 못하는 경우 발생",
          cause:
            "DFS 백트래킹으로 색상 쌍의 거리를 비교하며 대체 색을 탐색해 탐색 공간이 조합적으로 증가",
          solution:
            "색상 간 비교를 없애고, 유형별 구분하기 어려운 CIELAB 축 값을 인지 가능한 축으로 옮기는 단일 패스 변환으로 바꿨습니다.",
          outcome: {
            title: "변수 7~9개 기준 : 최대 1분 이상 · 일부 미완료 → 0.1ms 미만",
            desc: "색상당 상수 시간 변환으로, 처리 시간이 변수 수에 비례(O(n))하도록 개선했습니다.",
          },
        },
        {
          trouble:
            "무채색 변수가 색상 변환 후 스케일 재생성 단계를 거치면서 원래 없던 색조가 생김",
          cause:
            "색상 변환은 무채색을 바꾸지 않지만, 스케일 재생성의 최소 채도 보정이 무채색에도 적용됨",
          solution:
            "R=G=B인 무채색은 변환·재생성 대상에서 제외하고, 원본 값을 각 테마의 기본값으로 유지했습니다.",
          outcome: {
            title: "테마 전환 시 무채색 색조 왜곡 해소",
            desc: "무채색은 변환·재생성 없이 원본 값을 테마 기본값으로 사용해, 모든 색각 유형 테마에서 원래 색을 유지합니다.",
          },
        },
      ],
    },
  ],
  images: [
    "/projects/colbrush/colbrush1_default.webp",
    "/projects/colbrush/colbrush2_tritan.webp",
  ],
};

export const TRAVLOOM_DETAIL: ProjectDetail = {
  title: "떠나,봄",
  background: "/projects/travloom/Travloom.webp",
  logo: (
    <ProjectLogo title={"떠나,봄"} className={`font-gmarket text-[#f1f3f4]`} />
  ),
  desc: "나만의 AI 스마트 여행플래너",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Firebase Firestore",
    "TanStack Query",
    "Zustand",
    "Tailwind CSS",
    "Framer Motion",
    "Java",
    "Spring Boot",
    "MySQL",
    "JWT",
    "Docker",
    "AWS",
    "Nginx",
    "OpenAI API",
  ],
  links: [
    {
      icon: GithubIcon,
      link: "https://github.com/Travloom",
    },
    {
      icon: YoutubeIcon,
      link: "https://youtu.be/_1I8ueNvpi0",
    },
  ],
  period: "2025.04 ~ 2025.06",
  team: "2인 개발",
  parts: ["PM", "Design", "FE", "BE"],
  intro: (
    <p>
      여행을 계획하고 함께 일정을 구성할 수 있도록{" "}
      <BoldSpan>AI 여행 일정 생성·장소 탐색·실시간 일정 공유 기능</BoldSpan>을
      제공하는 여행 계획 서비스입니다. 여행 조건을 바탕으로 AI가 여행지를
      추천하고, 지도와 일정 기능을 통해 여행 동선을 확인하고 수정하며 함께 여행
      계획을 완성할 수 있도록 구현했습니다.
    </p>
  ),
  development: [
    {
      key: "REALTIME EDITING",
      summary: "여러 사용자의 실시간 일정 편집",
      title: "Firestore Field-level Update",
      desc: "onSnapshot 구독 + 변경된 일정만 scheduleMap.{id} 경로로 갱신",
      img: "/projects/travloom/dev1.webp",
    },
    {
      key: "LLM GROUNDING",
      summary: "AI 추천 장소의 실존 여부 검증",
      title: "Two-step Grounded Generation",
      desc: "AI가 추천한 장소를 실제 데이터로 검증한 뒤에만 일정에 사용",
      img: "/projects/travloom/dev2.webp",
    },
    {
      key: "SCHEDULE UI",
      summary: "드래그로 편집하는 일정 화면",
      title: "Drag & Drop Schedule",
      desc: "react-grid-layout 기반 시간표 편집",
      img: "/projects/travloom/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble: "두 명 이상이 동시에 일정을 편집할 때 한쪽의 변경 유실",
          cause: "일정 배열 전체를 setDoc으로 덮어써 마지막 쓰기만 남음",
          solution:
            "일정을 id 키 맵(scheduleMap)으로 바꾸고, 변경·삭제된 항목만 필드 경로로 updateDoc 했습니다. 드래그 중 쓰기는 1초 throttle로 제한해 불필요한 요청을 최소화 했습니다.",
          outcome: {
            title: "동시 편집 시 서로의 변경 보존",
            desc: "각자 수정한 일정 항목만 갱신되어 다른 사람의 변경을 덮어쓰지 않습니다.",
          },
        },
        {
          trouble:
            "존재하지 않거나 지역과 맞지 않는 장소를 일정에 넣는 경우 발생",
          cause: "LLM이 생성한 장소를 검증 없이 사용",
          solution:
            "추천 장소를 Google Places로 조회해 placeId가 없는 장소는 제외하고 검증된 목록으로만 일정 생성 프롬프트를 작성했습니다.",
          outcome: {
            title: "일정의 모든 장소가 Places 검증 통과",
            desc: "존재하지 않는 장소가 일정에 들어가지 않습니다.",
          },
        },
      ],
    },
  ],
  images: [
    "/projects/travloom/travloom1_home.webp",
    "/projects/travloom/travloom2_plan.webp",
    "/projects/travloom/travloom3_map.webp",
    "/projects/travloom/travloom4_mypage.webp",
    "/projects/travloom/travloom5_calendar.webp",
  ],
};

export const PHARMQUEST_DETAIL: ProjectDetail = {
  title: "어디약",
  background: "/projects/pharmquest/Pharmquest.webp",
  logo: (
    <ProjectLogo title={"어디약"} className={`font-paperlogy text-[#f1f3f4]`} />
  ),
  desc: "해외 상비약 정보 및 약국 위치 제공 서비스",
  skills: [
    "React",
    "Next.js",
    "TanStack Query",
    "Tailwind CSS",
    "Framer Motion",
  ],
  links: [
    {
      icon: GithubIcon,
      link: "https://github.com/Pharmquest/FE",
    },
    {
      icon: YoutubeIcon,
      link: "https://vaulted-babcat-ad0.notion.site/3144c9768979808bbed4ebf49fc9cd28",
    },
  ],
  period: "2025.01 ~ 2025.02",
  team: "PM 1명, Design 1명, FE 4명, BE 5명",
  parts: ["FE"],
  intro: (
    <p>
      해외 여행 중 필요한{" "}
      <BoldSpan>상비약 정보와 약국 위치를 한 곳에서 제공</BoldSpan>하는
      서비스입니다. 커뮤니티 기능을 맡아 게시글·댓글·좋아요를 구현하고,{" "}
      <BoldSpan>TanStack Query와 Custom Hook으로</BoldSpan> 비동기 처리와 반복
      로직을 정리했습니다.
    </p>
  ),
  development: [
    {
      key: "COMMUNITY",
      summary: "사용자 간 정보 공유 커뮤니티",
      title: "Community Features",
      desc: "글쓰기, 댓글·대댓글, 좋아요, 신고하기 기능 구현",
    },
    {
      key: "DATA FETCHING",
      summary: "효율적인 비동기 처리",
      title: "TanStack Query",
      desc: "캐싱으로 불필요한 API 호출을 줄이고 서버 상태를 관리",
    },
    {
      key: "UI CONSISTENCY",
      summary: "서비스 전반의 UI 일관화",
      title: "Shared Components",
      desc: "개별 개발로 생긴 디자인 편차를 정리하고 Modal 등 공통 컴포넌트로 분리",
    },
  ],
  troubleShooting: [
    {
      label: "좋아요 중복 문제",
      desc: [
        {
          trouble:
            "좋아요 기능 구현 과정에서 사용자가 버튼을 빠르게 연속으로 클릭할 경우, 짧은 시간 내 동일한 요청이 여러 번 발생하여 좋아요 수가 실제 사용자 동작보다 많이 증가하는 문제가 발생했습니다.",
          solution:
            "좋아요 요청에 쓰로틀링을 적용하여 일정 시간 내 중복 요청이 반복적으로 전달되지 않도록 제한했습니다. 이를 통해 빠른 연속 클릭으로 발생하는 불필요한 서버 요청을 줄이고, 좋아요 수가 중복 반영되는 문제를 방지했습니다.",
        },
      ],
    },
  ],
  imageLabel: "주요 구현 UI",
  images: [
    "/projects/pharmquest/pharmquest1_community.webp",
    "/projects/pharmquest/pharmquest2_create.webp",
    "/projects/pharmquest/pharmquest3_post.webp",
    "/projects/pharmquest/pharmquest4_activity.webp",
  ],
};

export const EMOTREE_DETAIL: ProjectDetail = {
  title: "EMOTree",
  background: "/projects/emotree/EMOTree.webp",
  logo: (
    <ProjectLogo title={"EMOTree"} className={`font-abel text-[#f1f3f4]`} />
  ),
  desc: "알렉시티미아를 위한 감정 훈련 플랫폼",
  skills: [
    "React",
    "TypeScript",
    "Zustand",
    "TanStack Query",
    "Tailwind CSS",
    "Framer Motion",
    "GSAP",
    "Nivo",
    "Vercel",
    "Python",
    "FastAPI",
    "MySQL",
    "ChromaDB",
    "LangChain",
    "OpenAI API",
  ],
  links: [
    {
      icon: EmotreeIcon,
      link: "https://emotreee.vercel.app/",
    },
    {
      icon: GithubIcon,
      link: "https://github.com/EMOTreee",
    },
    {
      icon: YoutubeIcon,
      link: "https://youtu.be/b-ayNzCNt68",
    },
  ],
  period: "2025.11 ~ 2025.12",
  team: "5인 개발",
  parts: ["PM", "Design", "FE", "BE"],
  intro: (
    <p>
      감정을 인지하고 표현하는 과정을 단계적으로 훈련할 수 있도록 감정
      인지·표현·공감 기능을 제공하는 AI 감정 훈련 플랫폼입니다. 감정의 변화를
      시각적으로 표현하고,{" "}
      <BoldSpan>
        음성·표정 기반 감정 분석과 AI 대화를 통해 자신의 감정을 탐색하고 표현
      </BoldSpan>
      할 수 있도록 구현했습니다.
    </p>
  ),
  award: [
    {
      icon: SKUnivIcon,
      title: "SK-AI-ON LLM 프로젝트 경진대회",
      result: "대상 수상",
    },
  ],
  development: [
    {
      key: "GROWTH REPORT",
      summary: "기록을 모아 돌려주는 월간 성장 리포트",
      title: "Monthly Growth Report",
      desc: "스케줄러로 한 달 치 학습 데이터를 집계해 LLM으로 개인별 리포트를 생성하고, 월별 감정 데이터를 시각화",
      img: "/projects/emotree/dev1.webp",
    },
    {
      key: "LLM MEMORY",
      summary: "대화 맥락 및 세션 관리",
      title: "Conversation Memory",
      desc: "LangChain 메모리(최근 5회)로 이전 시도 피드백을 프롬프트에 포함",
      img: "/projects/emotree/dev2.webp",
    },
    {
      key: "EMPATHY CLASSIFICATION",
      summary: "벡터 DB 기반 공감 유형 분류",
      title: "Vector Database",
      desc: "라벨링한 공감 사례 500건을 임베딩, 유사 사례 top-5 다수결로 유형 분류",
      img: "/projects/emotree/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble:
            "카메라 · 마이크 세션을 반복함에 따른 브라우저 메모리 사용량 증가",
          cause: "언마운트 시 MediaStream 종료하지 않음",
          solution:
            "cleanup과 녹음 종료 시 getTracks()의 모든 트랙을 stop하고, 세션 종료 · 서버 기록 처리까지 한 흐름으로 묶었습니다.",
          outcome: {
            title: "기능 종료 즉시 미디어 스트림 해제",
            desc: "세션을 반복해도 미디어 리소스가 남지 않습니다.",
          },
        },
        {
          trouble:
            "현재 답변에 대한 피드백만 제공해, 이전 시도와 비교한 변화를 알기 어려움",
          cause:
            "답변마다 독립 질의로 LLM을 호출해 이전 맥락에 대한 개선점 피드백 불가",
          solution:
            "사용자 · 감정별 LangChain 메모리에 시도와 피드백을 저장해 프롬프트에 함께 전달했습니다.",
          outcome: {
            title: "이전 시도 대비 개선점 피드백",
            desc: "공감의 변화를 이어서 확인할 수 있게 됐습니다.",
          },
        },
        {
          trouble: "같거나 비슷한 입력에도 공감 유형이 다르게 분류",
          cause: "분류를 LLM 생성 결과에만 의존",
          solution:
            "라벨링한 공감 사례 500건을 임베딩해 ChromaDB에 저장하고, 가장 가까운 5건의 다수결로 유형을 정했습니다.",
          outcome: {
            title: "같은 입력 → 항상 같은 유형",
            desc: "LLM 생성 결과 대신 기준 문장과의 유사도로 판단해 일관성을 확보했습니다.",
          },
        },
      ],
    },
  ],
  images: [
    "/projects/emotree/emotree1_home.webp",
    "/projects/emotree/emotree2_quiz.webp",
    "/projects/emotree/emotree3_empathy.webp",
    "/projects/emotree/emotree4_voice.webp",
    "/projects/emotree/emotree5_expression.webp",
    "/projects/emotree/emotree6_growth.webp",
  ],
};

export const ONIER_DETAIL: ProjectDetail = {
  title: "ONIER",
  background: "/projects/onier/ONIER.webp",
  logo: <ProjectLogo title={"ONIER"} className={`font-krona text-[#f1f3f4]`} />,
  desc: "시각장애인 검색 효율을 높이는 AI 확장프로그램",
  skills: [
    "React",
    "TypeScript",
    "Zustand",
    "Tailwind CSS",
    "Framer Motion",
    "Chrome Extension",
  ],
  links: [
    {
      icon: GithubIcon,
      link: "https://github.com/D2S4-ONier",
    },
  ],
  period: "2025.09.12 ~ 2025.09.14",
  team: "Design 2명, FE 1명, BE 3명",
  parts: ["PM", "FE"],
  intro: (
    <p>
      시각장애인의 웹 정보 탐색을 돕기 위해 음성 기반 페이지 요약과 검색, TTS
      기능을 제공하는 브라우저 확장 프로그램입니다.{" "}
      <BoldSpan>음성 안내와 키보드 단축키를 통해</BoldSpan> 마우스 없이도 웹의
      주요 정보를 탐색할 수 있도록 구현했습니다.
    </p>
  ),
  award: [
    {
      icon: SKUnivIcon,
      title: "서경대 X 멋쟁이 사자처럼 해커톤",
      result: "최우수상 수상",
    },
  ],
  development: [
    {
      key: "BROWSER EXTENSION",
      summary: "웹 브라우저 확장 프로그램",
      title: "Browser Extension",
      desc: "웹 탐색 효율 증강을 위한 웹 브라우저 확장 프로그램으로 서비스 구현",
      img: "/projects/onier/dev1.webp",
    },
    {
      key: "DOM PARSING",
      summary: "웹 페이지 콘텐츠 추출",
      title: "DOM Content Extraction",
      desc: "웹 페이지의 DOM을 탐색해 필요한 콘텐츠를 추출",
      img: "/projects/onier/dev2.webp",
    },
    {
      key: "ACCESSIBILITY",
      summary: "사용자 특성을 고려한 접근성 개선",
      title: "Keyboard Interaction",
      desc: "단축키를 활용해 마우스 없이 주요 기능을 탐색",
      img: "/projects/onier/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble: "팝업을 닫았다 열면 진행 중이던 대화가 초기화됨",
          cause:
            "팝업이 닫히면 실행 환경이 사라져, 메모리에만 둔 상태도 함께 사라짐",
          solution:
            "세션과 진행 단계를 Zustand로 관리하고, persist 저장소를 Chrome Storage API로 연결하는 커스텀 어댑터를 만들었습니다.",
          outcome: {
            title: "단발성 검색 → 대화형 검색",
            desc: "팝업을 닫았다 열어도 세션이 유지되어, 이전 대화에 이어서 질문할 수 있게 되었습니다.",
          },
        },
        {
          trouble:
            "음성으로 페이지 요약 · 질문은 가능했지만, 원하는 링크로 이동 불가",
          cause: "서버에 본문(innerText)만 전달해 링크 대상(URL)을 알 수 없음",
          solution:
            "content script에서 <a>태그의 텍스트와 URL을 함께 추출해 본문과 같이 서버로 전달했습니다.",
          outcome: {
            title: "음성만으로 링크 탐색 · 이동",
            desc: "요약을 넘어 원하는 페이지까지 음성만으로 이동할 수 있게 되었습니다.",
          },
        },
      ],
    },
  ],
  images: [
    "/projects/onier/onier1_init.webp",
    "/projects/onier/onier2_home.webp",
    "/projects/onier/onier3_summary.webp",
    "/projects/onier/onier4_voice.webp",
    "/projects/onier/onier5_result.webp",
  ],
};

export const PORTFOLIO_DETAIL: ProjectDetail = {
  title: "Portfolio",
  background: "/projects/portfolio/Portfolio.webp",
  logo: (
    <ProjectLogo
      title={"Portfolio"}
      className={`font-pretendard font-extrabold text-[#f1f3f4]`}
    />
  ),
  desc: "포트폴리오 사이트",
  skills: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Framer Motion",
    "Zustand",
    "Figma",
  ],
  links: [
    {
      icon: GithubIcon,
      link: "https://github.com/jjjuni/portfolio",
    },
  ],
  period: "2026.02 ~ 진행 중",
  team: "개인 프로젝트",
  parts: ["Design", "FE"],
  intro: (
    <p>
      macOS 데스크톱 경험을 웹으로 옮긴 포트폴리오 사이트입니다.
      아이콘·Dock·윈도우 시스템을 직접 구현하고,{" "}
      <BoldSpan>Framer Motion 기반 드래그와 윈도우 상태 관리</BoldSpan>로 실제
      데스크톱처럼 탐색할 수 있도록 만들었습니다.
    </p>
  ),
  development: [
    {
      key: "DESKTOP UI",
      summary: "macOS 데스크톱을 웹으로 재구성",
      title: "Window System",
      desc: "아이콘·Dock·윈도우를 구현하고 열기·닫기·선택 상태를 일관되게 관리",
    },
    {
      key: "DRAG",
      summary: "윈도우와 아이콘 드래그",
      title: "Drag Controls",
      desc: "useDragControls로 타이틀 바에서만 윈도우를 이동하고, 드래그와 클릭을 분리",
    },
    {
      key: "DATA DRIVEN",
      summary: "데이터 기반 프로젝트 구성",
      title: "Data-driven Content",
      desc: "프로젝트 데이터와 윈도우 컴포넌트를 분리해 데이터 추가만으로 새 프로젝트 반영",
    },
  ],
  troubleShooting: [
    {
      label: "윈도우 드래그 영역과 콘텐츠 인터랙션의 충돌 문제",
      desc: [
        {
          trouble:
            "윈도우에 Drag 이벤트를 적용한 상태에서 내부 콘텐츠를 스크롤하거나 버튼을 클릭할 때 드래그 이벤트가 함께 발생하여, 콘텐츠 조작과 윈도우 이동이 충돌하는 문제가 발생하였습니다.",
          solution:
            "Framer Motion의 useDragControls를 적용하여 Drag Listener를 비활성화하고, Title Bar의 Pointer 이벤트를 통해서만 드래그가 시작되도록 이벤트 영역을 명확하게 분리했습니다.",
        },
      ],
    },
  ],
};

export const BFMARKET_DETAIL: ProjectDetail = {
  title: "절친마켓",
  background: "/projects/bfmarket/BfMarket.webp",
  logo: (
    <ProjectLogo
      title={"절친마켓"}
      className={`font-extrabold text-[#f1f3f4]`}
    />
  ),
  desc: "1인가구를 위한 공동구매 플랫폼",
  skills: ["React"],
  links: [
    {
      icon: BfMarketIcon,
      link: "https://bf-market.com/",
    },
  ],
  period: "2026.10 ~ 진행 중",
  team: "3인 · 기존 2인 운영 중 합류",
  parts: ["FE", "UI/UX"],
  intro: (
    <p>
      1인 가구가 건강한 먹거리를 합리적인 가격에 소비할 수 있도록 판매자의 이번
      주 상품과 수령 장소를 공동 구매로 연결하는 서비스입니다. 실사용자가 이용
      중인 서비스에 합류하여,{" "}
      <BoldSpan>색 토큰 · 간격 · 버튼 · 커서 등을 재설계</BoldSpan>했고,{" "}
      <BoldSpan>Lighthouse 접근성 검사 항목 및 첫 로딩 성능</BoldSpan>을
      개선했습니다.
    </p>
  ),
  // joined a live service, so this work is improvements rather than new builds
  developmentLabel: "Improvement",
  development: [
    {
      key: "COLOR TOKEN",
      summary: "브랜드 컬러를 지킨 고대비 컬러 토큰",
      title: "Surface vs Ink",
      desc: "primary는 면에만, 텍스트에는 primary-ink",
      img: "/projects/bfmarket/dev1.webp",
    },
    {
      key: "A11Y AUDIT",
      summary: "Lighthouse 접근성 실패 항목 해결",
      title: "Accessibility Audit",
      desc: "스크린리더 · 확대 · 터치 영역 등 실패 항목 화면 단위로 수정",
      img: "/projects/bfmarket/dev2.webp",
    },
    {
      key: "CODE SPLITTING",
      summary: "화면 단위 코드 분할로 줄인 초기 로딩 용량",
      title: "Route-level Lazy-Loading",
      desc: "홈을 제외한 모든 화면을 React.lazy로 분리",
      img: "/projects/bfmarket/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble:
            "로고 · 달성률 · 링크 등 브랜드 라임 텍스트가 배경 위에서 거의 읽히지 않음",
          cause: "텍스트와 배경 명암비가 1.31 : 1",
          solution:
            "기존 primary 색상은 면에만 남기고, 텍스트용 primary-ink 토큰(5.5 : 1)을 새로 만들어 117곳 · 43개 파일을 일괄 교체했습니다.",
          outcome: {
            title: "색 대비 실패 12건 → 0건",
            desc: "브랜드 라임 색상은 유지한 채 6개 화면 모바일/데스크톱 전 측정에서 AA를 충족합니다.",
          },
        },
        {
          trouble: "모바일 로딩 지연 (성능 40~71점)",
          cause:
            "40여 개 화면을 JS 한 파일(2,124KB)로 받아 홈에서도 어드민 · 편집기 코드를 내려받음",
          solution:
            "홈을 제외한 모든 화면을 React.lazy로 분할하고 장당 1.3~3.9MB인 PNG를 WebP(10~46KB)로 교체, PerformanceObserver로 찾은 레이아웃 이동은 응답 전 배너·카드 자리를 미리 잡아 없앴습니다.",
          outcome: {
            title: "초기 JS 2,124KB → 560KB",
            desc: "모바일 성능 40~71점 → 67~92점, LCP 4.8~6.9초 → 2.9~3.6초, 푸터·스크롤바 밀림 제거",
          },
        },
      ],
    },
  ],
};

export const SODOSIRO_DETAIL: ProjectDetail = {
  title: "소도시로",
  background: "/projects/sodosiro/Sodosiro.webp",
  logo: (
    <ProjectLogo title={"소도시로"} className={`font-gmarket text-[#f1f3f4]`} />
  ),
  desc: "강원도 소도시 기반 AI 일정 추천 서비스",
  skills: [
    "React Native",
    "Expo",
    "TypeScript",
    "Firebase",
    "TanStack Query",
    "Zustand",
    "NativeWind",
    "Reanimated",
  ],
  links: [
    {
      icon: OnestoreIcon,
      link: "https://m.onestore.co.kr/v2/ko-kr/app/0001008443",
    },
    {
      icon: GithubIcon,
      link: "https://github.com/Sodosiro",
    },
  ],
  period: "2026.07 ~ 2026.09",
  team: "Design 1명, FE 2명, BE 2명",
  parts: ["FE"],
  intro: (
    <p>
      강원도 소도시의 관광지를 발견하고 취향에 맞는 여행을 계획할 수 있도록
      기획한 여행 서비스입니다. React Native와 Expo로 주요 기능을 구현하고,
      WebView를 활용해 지도와 앱을 연결했습니다.{" "}
      <BoldSpan>데이터 흐름과 사용자 경험을 함께 고민하며</BoldSpan> 기능 간의
      흐름을 자연스럽게 설계했습니다.
    </p>
  ),
  development: [
    {
      key: "WEBVIEW BRIDGE",
      summary: "앱과 지도를 연결하는 메시지 구조",
      title: "React Native ↔ WebView",
      desc: "장소·경로·위치·마커 이벤트를 discriminated union과 handler map으로 주고받는 양방향 통신",
      img: "/projects/sodosiro/dev1.webp",
    },
    {
      key: "MARKER",
      summary: "장소 데이터를 효율적으로 관리하는 마커 구조",
      title: "Marker Instance Caching",
      desc: "마커를 미리 생성해 저장하고 변경된 마커만 갱신",
      img: "/projects/sodosiro/dev2.webp",
    },
    {
      key: "PUSH NOTIFICATION",
      summary: "알림 타입별 화면으로 이어지는 푸시 알림",
      title: "FCM Push Notification",
      desc: "기기별 FCM 토큰을 등록하고, 알림 타입별 화면 이동과 읽음 처리를 하나의 핸들러로 관리",
      img: "/projects/sodosiro/dev3.webp",
    },
  ],
  troubleShooting: [
    {
      desc: [
        {
          trouble: "지도 화면 진입 직후 장소 마커가 표시되지 않는 경우 발생",
          cause:
            "카카오맵 SDK 초기화 전 도착한 메시지는 처리할 지도 인스턴스가 없어 유실됨",
          solution:
            "지도 생성이 끝나면 Webview에서 MAP_READY를 보내고 앱은 이 신호를 받은 뒤에만 장소 위치 메시지를 보내도록 핸드셰이크를 추가했습니다.",
          outcome: {
            title: "첫 진입에서도 마커 누락 없이 표시",
            desc: "초기화 순서와 무관하게 첫 화면에서도 마커가 안정적으로 표시됩니다.",
          },
        },
        {
          trouble: "장소가 많아질수록 목록이 바뀔 때마다 렌더링 지연 발생",
          cause:
            "변경 여부와 관계없이 전체 장소를 다시 보내 모든 마커를 새로 생성/제거",
          solution:
            "마커를 한 번만 생성해 placeId → MarkerMap에 보관하고, 마커 이미지는 카테고리 상태별 캐시했습니다. 이후 변경된 장소만 갱신합니다.",
          outcome: {
            title: "갱신 시 새로 만드는 마커 : 전체 → 신규 장소만",
            desc: "장소 수가 늘어도 마커 생성 비용이 반복되지 않습니다.",
          },
        },
      ],
    },
  ],
  images: [
    "/projects/sodosiro/sodosiro1_hero.webp",
    "/projects/sodosiro/sodosiro2_roulette.webp",
    "/projects/sodosiro/sodosiro3_region.webp",
    "/projects/sodosiro/sodosiro4_course.webp",
    "/projects/sodosiro/sodosiro5_trip.webp",
    "/projects/sodosiro/sodosiro6_bingo.webp",
  ],
};
