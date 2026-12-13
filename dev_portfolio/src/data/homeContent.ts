import shopmineMobileHome from '../assets/shopmine-mobile-dashboard.png'
import shopmineMobileNotifications from '../assets/shopmine-mobile-notifications.png'
import shopmineMobileAccount from '../assets/shopmine-mobile-account.png'
import shopmineConnectionArchitecture from '../assets/shopmine-connection-architecture.png'
import shopmineApiContract from '../assets/shopmine-api-contract.png'
import shopmineConnectionLifecycle from '../assets/shopmine-connection-lifecycle.png'
import renewalEhseight from '../assets/renewal-ehseight.png'
import renewalCamping from '../assets/renewal-camping.jpg'
import mailAuthConsole from '../assets/mail-auth-console-redacted.png'
import shopmineHomeUi from '../assets/shopmine-home-ui.jpg'
import shopmineSettlementUi from '../assets/shopmine-settlement-ui.png'
import shopminePrintUi from '../assets/shopmine-print-ui.png'
import shopmineExcelUi from '../assets/shopmine-excel-ui.jpg'
import shopmineColumnsUi from '../assets/shopmine-columns-ui.jpg'
import shopmineSettingsUi from '../assets/shopmine-settings-ui.jpg'
import mauiDatalabUi from '../assets/maui-datalab-ui.png'
import mauiSignupUi from '../assets/maui-signup-ui.png'
import mauiEmailCode from '../assets/maui-email-code.png'
import mauiEmailVerified from '../assets/maui-email-verified.png'
import mauiSourcingUi from '../assets/maui-sourcing-ui.png'
import mauiRegisterUi from '../assets/maui-register-ui.png'
import unityMetabooks from '../assets/unity-metabooks.jpg'
import unityMetaoasis from '../assets/unity-metaoasis.jpg'
import unityMrElectric from '../assets/unity-mr-electric.png'

// 첫 화면의 이력과 기술 요약을 수정하는 곳입니다.
export type CareerExperienceItem = {
  title: string
  details: string[]
  result?: string
  tags?: string[]
}

export type ProjectTechItem = {
  category: string
  tech: string
  description: string
}

export type ProjectArchStep = {
  layer: string
  role: string
}

export type ProjectFeatureItem = {
  status: string
  title: string
  summary: string
  details: string[]
  videoUrl?: string
}

export type ProjectScreenshot = {
  src: string
  alt: string
  caption: string
}

export type SkillBadge = {
  name: string
  primary?: boolean
}

export type SkillGroup = {
  label: string
  items: SkillBadge[]
}

export type ProjectItem = {
  id: string
  title: string
  url?: string
  type: string
  detail: string
  stack: string
  techStack: ProjectTechItem[]
  architecture?: {
    steps: ProjectArchStep[]
    description: string
  }
  features: ProjectFeatureItem[]
  renewalProjects?: { title: string; category: string; description: string; image: string; url: string; originalUrl: string; originalLabel?: string }[]
  screenshotsNote?: string
  screenshots?: ProjectScreenshot[]
}

export type CareerItem = {
  id: string
  company: string
  companyUrl?: string
  role: string
  period: string
  duration: string
  location: string
  overview: string
  highlights: string[]
  tools: { label: string; items: string[] }[]
  experience: CareerExperienceItem[]
}

export const homeContent = {
  summary:
    '익숙한 방식에 머물지 않고, 새로운 기술을 직접 시도하며 더 나은 해결 방법을 찾아가는 것을 좋아합니다.',
  // 경력이 추가되면 이 배열에 항목을 추가하세요.
  careers: [
    {
      id: 'shopmine',
      company: '샵마인',
      companyUrl: 'https://www.shopmine.co.kr/sm/',
      role: '개발팀 · 대리 · 솔루션',
      period: '2023.02 ~ 재직중',
      duration: '3년 10개월',
      location: '인천',
      overview:
        '온라인 쇼핑몰의 주문·배송을 통합 관리하는 Windows 응용 프로그램의 신규 기능 개발, 유지보수 및 CS 업무 보조를 담당합니다.',
      tools: [
        { label: '언어 · 웹', items: ['C#', 'HTML', 'CSS', 'JavaScript'] },
        { label: '앱 · 서버', items: ['WinForms', 'WebView2', '.NET MAUI', 'ASP.NET API', 'SignalR'] },
        { label: '데이터베이스', items: ['MySQL', 'SQLite'] },
        { label: '개발 · 분석', items: ['Visual Studio', 'Fiddler', 'Postman', 'SVN'] },
        { label: 'AI 도구', items: ['Codex', 'GitHub Copilot', 'Antigravity'] },
      ],
      highlights: [
        'C#·.NET Framework WinForms 주문·배송 솔루션 개발 및 유지보수',
        'HTTP 패킷 분석 기반 로그인 자동화로 연동 문의 90% 이상 감소',
        'WebView2 전환 및 HTML·JS 웹 UI 개편, 알림톡·배송대행지 자동화 구축',
        '샵마인 PC 프로그램과 모바일 클라이언트 간 실시간 연동 기능 개발 및 배포 테스트 완료',
      ],
      experience: [
        {
          title: 'HTTP 패킷 분석 기반 쇼핑몰 로그인 자동화 및 연동 안정화',
          details: [
            'Fiddler로 로그인 과정의 HTTP 요청·응답 패킷과 인증 쿠키 흐름을 분석해 로그인 정보와 쿠키를 저장·재사용·갱신하는 로직을 구축했습니다.',
            '세션 만료 시 자동 재인증과 쿠키 갱신이 이루어지도록 처리하고, 반복적인 2단계 인증 및 IP 변경 시 발생하는 추가 인증 문제를 해결했습니다.',
          ],
          result:
            '여러 쇼핑몰에서 하루 20건 이상 접수되던 연동 불편 문의 90% 이상 감소',
          tags: ['C#', 'HTTP', 'Fiddler', 'Cookie · Session'],
        },
        {
          title: 'WebView2·웹 UI 전환 및 기존 처리 흐름 리팩토링',
          details: [
            '기존 Chromium 기반 내장 브라우저를 WebView2로 전환해 배포 용량을 줄이고 브라우저 제어·웹 자동화 안정성을 높였습니다.',
            'WinForms UI를 HTML·CSS·JavaScript·Bootstrap 기반 웹 UI로 개편하고, 불필요한 로직과 전체 데이터 반복 재수집 흐름을 필요한 건만 처리하도록 정리했습니다.',
            'SQLite·JSON 기반 로컬 설정 관리, 일괄 처리, 매크로 등 사용자 요청에 맞춘 업무 편의 기능을 확장했습니다.',
          ],
          result: '배포 용량 절감 및 웹 UI 기반 작업 효율·처리 흐름 개선',
          tags: ['WebView2', 'HTML · CSS', 'JavaScript', 'Bootstrap', 'SQLite'],
        },
        {
          title: '쇼핑몰 데이터 수집 유지보수 및 통계 통합 조회 화면 개발',
          details: [
            '쇼핑몰 패킷 구조 변경 시 HTTP 패킷을 재분석해 수집 로직을 수정하고, 다중 처리를 제한하는 쇼핑몰 환경의 비동기 요청 흐름을 제어했습니다.',
            '쇼핑몰별 통계 데이터를 HTTP 요청으로 직접 수집·가공하고, WinForms 내 HTML 기반 통계 화면을 개발해 여러 쇼핑몰·계정의 통계를 한 화면에서 통합 조회할 수 있도록 했습니다.',
          ],
          tags: ['C#', 'Async · Await', 'HTTP', 'HTML'],
        },
        {
          title: '배송대행지 웹 자동화 안정화 및 편의 기능 확장',
          details: [
            '배송대행지 웹 페이지 정보 자동 입력 기능을 개발·유지보수하며 로그인과 페이지 로딩 등 공통 로직을 함수로 모듈화했습니다.',
            '사용자별 인터넷 속도 차이로 발생하던 자동화 동작 오류를 안정화하고, 고객 요청에 맞춰 페이지별 자동화 및 업무 편의 기능을 지속 추가했습니다.',
          ],
          tags: ['WebView2', 'JavaScript', '웹 자동화'],
        },
        {
          title: '주문·배송 알림톡 발송 UI 및 서버 발송 프로그램 구현',
          details: [
            '주문·배송 알림톡 발송 UI를 구성하고 알림톡 API의 요청·응답 구조와 실제 발송 동작을 검증해 연동 로직을 개발했습니다.',
            '이를 기반으로 Windows Server 환경에서 실제 메시지 발송을 처리하는 서버 발송 프로그램을 구현했습니다.',
          ],
          tags: ['C#', 'REST API', 'Windows Server'],
        },
        {
          title: '샵마인 PC · 모바일 연동 기능 개발 (2026.12.01 ~ 2026.12.08)',
          details: [
            '고객 PC의 샵마인 프로그램과 .NET MAUI 모바일 클라이언트를 ASP.NET API 및 SignalR로 연동하고, PC에서 모바일로 데이터를 전달하고 모바일에서 PC로 요청을 전달하는 양방향 통신을 확인했습니다.',
            'API에서 MySQL의 연계 정보를 확인해 모바일 요청을 해당 PC로 전달하고, 처리 결과와 PC에서 발생한 알림을 모바일로 전달하도록 구현했습니다.',
            'API를 IIS에 배포하고 도메인 및 HTTPS 연결을 통한 테스트를 완료했습니다. 상용화는 계획하지 않았습니다.',
          ],
          tags: ['.NET MAUI', 'ASP.NET API', 'SignalR', 'MySQL'],
        },
      ],
    },
  ] satisfies CareerItem[],
  projects: [
    {
      id: 'renewal-page',
      title: 'RE:PAGE · 페이지 리뉴얼 프로젝트',
      url: 'https://hyeok97.github.io/Renewal_Page_Project/',
      type: '개인 프로젝트 · 웹 리뉴얼',
      detail:
        '기존 쇼핑몰 사이트와 상품 페이지를 살펴보고, 고객이 상품을 더 편하게 보고 이해할 수 있도록 화면과 구성을 새롭게 리뉴얼하는 개인 프로젝트입니다.',
      stack: 'React · TypeScript · Vite · CSS · Noto Sans KR · GitHub Pages',
      techStack: [
        {
          category: '프론트엔드',
          tech: 'React · TypeScript',
          description:
            '리뉴얼 프로젝트 목록(`projects.ts`)과 개별 리뉴얼 페이지(에세잇 16종 상품·컬러·코디 데이터)를 타입으로 분리해 관리했습니다.',
        },
        {
          category: '화면 구성 · 타이포',
          tech: 'HTML · CSS · Noto Sans KR',
          description:
            'RE:PAGE 메인 아카이브와 파스텔 베이지 톤의 정적 매거진·사계절 화보집 UI를 구성하고 로컬 Noto Sans KR 폰트를 적용했습니다.',
        },
        {
          category: 'AI 도구',
          tech: 'Codex · Antigravity',
          description:
            'Codex와 Antigravity를 활용해 리뉴얼 페이지의 화면 구성과 개발 작업을 진행했습니다.',
        },
        {
          category: '빌드 · 배포',
          tech: 'Vite · GitHub Pages',
          description:
            '이미지와 로컬 폰트 에셋을 Vite로 번들링해 GitHub Pages 하위 경로에 배포했습니다.',
        },
      ],
      features: [],
      renewalProjects: [{
        title: '에세잇 쇼핑몰 리뉴얼',
        category: '패션 · 쇼핑몰',
        description: '상품을 찾기 쉽도록 메뉴를 정리하고, 브랜드 분위기에 맞춰 화면을 새롭게 구성했습니다.',
        image: renewalEhseight,
        url: 'https://hyeok97.github.io/Renewal_Page_Project/ehseight/',
        originalUrl: 'https://ehseight8.com/index.html',
      }, {
        title: '캠핑 제품 상세페이지 제작',
        category: '캠핑 · 상세페이지',
        description: '캠핑 제품을 소개하고 타프와 스크린 조합을 비교할 수 있도록 상세페이지를 새롭게 제작했습니다.',
        image: renewalCamping,
        url: 'https://hyeok97.github.io/Renewal_Page_Project/camping/',
        originalUrl: '',
        originalLabel: '',
      }],
    },
    {
      id: 'shopmine-pc-mobile',
      title: '샵마인 PC · 모바일 연동 기능 개발',
      type: '회사 프로젝트 · 2026.12.01 ~ 2026.12.08',
      detail:
        '샵마인 PC 프로그램과 모바일 클라이언트를 연동해 실시간 알림 수신과 모바일 데이터 요청을 구현했습니다. IIS 배포 및 도메인·HTTPS 연결 테스트를 마쳤으며, 상용화는 계획하지 않았습니다.',
      stack: '.NET MAUI · ASP.NET API · SignalR · MySQL · IIS',
      techStack: [
        {
          category: '모바일',
          tech: '.NET MAUI',
          description: 'PC 연결 상태, 수신 알림과 데이터 요청을 확인할 수 있는 모바일 클라이언트를 개발했습니다.',
        },
        {
          category: '서버 · 실시간 통신',
          tech: 'ASP.NET API · SignalR',
          description: '인증된 PC와 모바일 사이에 요청, 처리 결과 및 알림을 실시간으로 전달합니다.',
        },
        {
          category: '연결 정보',
          tech: 'MySQL',
          description: 'PC 등록과 모바일 연결 정보를 저장하고 인증 및 전달 대상 확인에 활용합니다.',
        },
        {
          category: '배포 · 테스트',
          tech: 'IIS · 도메인 · HTTPS',
          description: 'API를 IIS에 배포하고 도메인과 HTTPS를 연결해 테스트했습니다.',
        },
      ],
      architecture: {
        steps: [
          { layer: '모바일', role: '데이터 요청 · 알림 수신' },
          { layer: 'ASP.NET API', role: '인증 · 요청 처리 및 전달' },
          { layer: 'MySQL', role: 'PC · 모바일 연결 정보 관리' },
          { layer: 'SignalR', role: '연결된 대상에 실시간 전달' },
          { layer: '샵마인 PC', role: '요청 처리 · 결과 및 알림 전달' },
        ],
        description:
          '모바일 요청은 ASP.NET API가 MySQL에서 인증과 연결 정보를 확인한 후 SignalR로 해당 PC에 전달합니다. PC가 보낸 처리 결과와 알림은 API와 SignalR을 통해 해당 PC에 연결된 모바일로 전달됩니다. MySQL은 연결 정보 저장소로 사용됩니다.',
      },
      features: [
        {
          status: '동작 확인',
          title: '실시간 알림 및 데이터 요청',
          summary: 'PC와 모바일 간 양방향 통신을 구현하고 실시간 알림 수신과 데이터 요청 동작을 확인했습니다.',
          details: [
            '모바일 데이터 요청을 연결된 PC로 전달하고 PC의 처리 결과를 모바일로 전달',
            '샵마인 PC 프로그램에서 발생한 알림을 연결된 모바일로 실시간 전달',
            'PC별 연결 정보를 확인해 해당 PC에 연결된 모바일에만 메시지 전달',
          ],
        },
        {
          status: '테스트 완료',
          title: 'IIS 배포 및 HTTPS 연결',
          summary: 'API를 IIS에 배포하고 도메인과 HTTPS를 연결해 테스트를 완료했습니다.',
          details: ['기능 구현과 배포 테스트를 마쳤으며 상용화는 계획하지 않음'],
        },
      ],
      screenshotsNote: '모바일 화면과 통신 구조 자료를 선택하면 크게 볼 수 있습니다.',
      screenshots: [
        {
          src: shopmineMobileHome,
          alt: '샵마인 모바일 홈 대시보드 화면',
          caption: '모바일 홈 — 수신 집계, PC 연동 상태와 최근 알림',
        },
        {
          src: shopmineMobileNotifications,
          alt: '샵마인 모바일 알림함 화면',
          caption: '알림함 — PC에서 수신한 알림과 기간별 조회',
        },
        {
          src: shopmineMobileAccount,
          alt: '샵마인 모바일 내 계정 화면',
          caption: '내 계정 — 로그인 계정 정보 및 로그아웃',
        },
        {
          src: shopmineConnectionArchitecture,
          alt: 'PC와 모바일을 연결하는 서버 및 데이터베이스 구조도',
          caption: '통신 구조 — PC별 연결과 SignalR 전달 범위',
        },
        {
          src: shopmineApiContract,
          alt: '모바일과 PC 간 API 요청 및 응답 전달 계약',
          caption: 'API 전달 계약 — 모바일과 PC의 요청 및 응답',
        },
        {
          src: shopmineConnectionLifecycle,
          alt: '연결 정보 저장과 인증 및 연결 유지와 종료 구조',
          caption: '연결 관리 — 저장, 인증, 유지 및 종료',
        },
      ],
    },
    {
      id: 'maui-webapi-portfolio',
      title: '앱 클라이언트 & REST API 연동 프로젝트',
      type: '개인 프로젝트 · 개발 진행 중',
      detail:
        '화면(MVVM)부터 REST API(CRUD·JWT 인증), MySQL 연동, IIS 배포까지 풀스택 전 과정을 직접 설계·구현하며 확장 중인 프로젝트입니다.',
      stack: '.NET MAUI Blazor · ASP.NET Web API · MySQL · WindowServer · IIS · Hyper-V',
      techStack: [
        {
          category: '클라이언트',
          tech: '.NET MAUI Blazor',
          description:
            'Blazor와 Bootstrap으로 UI를 구성하고, MVVM 패턴으로 View(화면·이벤트)와 ViewModel(상태·동작)을 분리했습니다.',
        },
        {
          category: '백엔드',
          tech: 'ASP.NET Web API',
          description:
            'REST API 기반 CRUD와 Swagger 테스트를 구성하고, JWT 검증 미들웨어와 이메일 인증번호 발송·검증을 구현했습니다.',
        },
        {
          category: '데이터베이스',
          tech: 'MySQL · Dapper',
          description:
            'Dapper를 활용해 회원·인증·데이터 저장 및 조회 CRUD를 처리했습니다.',
        },
        {
          category: '데이터 수집',
          tech: 'HTTP 스크래핑',
          description:
            'HTTP 요청으로 네이버 데이터랩 인기 검색어를 수집·가공해 조회 화면에 연결했습니다.',
        },
        {
          category: '서버 · 배포',
          tech: 'Windows Server · IIS · 가비아 도메인',
          description:
            'Hyper-V 가상 머신에 IIS를 구축해 ASP.NET Web API를 배포하고, 가비아에서 구매한 도메인을 연결해 외부에서도 도메인 기반으로 접근할 수 있도록 구성했습니다. (개인 PC 기반 서버로 동작하여 접속이 원활하지 않거나 열리지 않을 수 있습니다.)',
        },
        {
          category: '협업 · AI 도구',
          tech: 'GitHub · Sourcetree · Codex · Antigravity',
          description:
            '형상 관리와 AI 개발 도구를 활용해 설계·구현·테스트를 진행했습니다.',
        },
      ],
      architecture: {
        steps: [
          { layer: 'View', role: 'Razor 화면과 이벤트' },
          { layer: 'ViewModel', role: '화면 동작과 상태' },
          { layer: 'Core', role: '업무 흐름과 서비스 연결' },
          { layer: 'AB.* 서비스', role: 'HTTP 통신과 외부 연동' },
        ],
        description:
          'View → ViewModel → Core → AB.* 서비스 순으로 역할을 분리하고, Core와 서비스 계층은 Hub.Abstraction의 공통 모델·인터페이스를 참조하도록 설계했습니다.',
      },
      features: [
        {
          status: '실제 구현',
          title: '계정 · 인증 REST API 및 CRUD',
          summary:
            '회원가입, 로그인(JWT), 계정 찾기, 이메일 인증번호 발송·검증 API와 MySQL 저장·조회 기능을 구현했습니다.',
          details: [
            '아이디 중복 확인, 비밀번호·연락처 입력 및 이메일 인증번호 검증 흐름 구현',
            'ASP.NET 미들웨어에서 요청의 JWT를 검증해 인증된 요청을 처리하도록 구성했습니다.',
            'Swagger를 통한 REST API 요청·응답 검증 및 IIS · 가비아 도메인 연결 배포 (개인 PC 서버 특성상 상시 열리지 않을 수 있음)',
          ],
        },
        {
          status: '실제 구현',
          title: 'TCP 기반 메일 인증 보조 시스템',
          summary:
            '메일 처리 중 인증 또는 쿠키 문제가 발생하면 ASP.NET 서버가 WinForms 보조 프로그램에 재인증을 요청하고, 전달받은 인증 정보로 처리를 이어가는 구조를 구성했습니다.',
          details: [
            'WinForms 프로그램에 TCP 리스너를 구현해 ASP.NET 서버의 요청을 수신하고, 등록된 처리기로 인증 작업을 수행한 뒤 결과를 반환합니다.',
            'TCP 연결에서 UTF-8 줄바꿈 기준으로 요청과 응답을 주고받으며, 처리 중 발생한 오류는 JSON 응답으로 전달합니다.',
            '리스너 시작·중지와 연결·요청 처리 상태를 관리 콘솔과 로그에서 확인할 수 있도록 구성했습니다.',
          ],
        },
        {
          status: '실제 구현',
          title: '네이버 데이터랩 인기 검색어 수집',
          summary:
            'HTTP 요청으로 일간·카테고리별 인기 검색어를 수집하고 MAUI Blazor 화면에 표시합니다.',
          details: [
            '기간 및 카테고리 조건에 따른 인기 검색어 순위 데이터 수집·가공',
          ],
        },
        {
          status: 'UI 구성 · 샘플 데이터',
          title: '상품 검색 및 등록 관리 UI',
          summary:
            '향후 기능 확장을 위해 상품 소싱 검색과 마켓 등록 관리 화면을 구성했습니다.',
          details: [
            '검색 필터·비교 카드 및 등록 대상 선택·일괄 등록 테이블 UI 구성',
          ],
        },
      ],
      screenshotsNote:
        '실제 구현된 인증 보조 시스템·데이터랩 수집·이메일 인증 화면과 상품 소싱·등록 UI 프로토타입 화면입니다. 인증 보조 화면은 인증 정보를 가리기 위해 편집했습니다.',
      screenshots: [
        {
          src: mailAuthConsole,
          alt: 'TCP 인증 보조 시스템 관리 콘솔 화면',
          caption: 'TCP 인증 보조 시스템 — 리스너 상태와 요청 처리 기록 (인증 정보 가림)',
        },
        {
          src: mauiDatalabUi,
          alt: '네이버 데이터랩 인기 검색어 수집 화면',
          caption: '데이터랩 홈 — 일간·카테고리별 인기 검색어 수집 및 조회',
        },
        {
          src: mauiSignupUi,
          alt: '회원가입 및 이메일 인증 요청 화면',
          caption: '회원가입 — 중복 확인 및 이메일 인증번호 요청 UI',
        },
        {
          src: mauiEmailCode,
          alt: '인증번호 메일 수신 화면',
          caption: '이메일 인증 — 서버에서 발송된 인증번호 메일 수신 확인',
        },
        {
          src: mauiEmailVerified,
          alt: '이메일 인증 완료 알림 화면',
          caption: '인증 완료 — 인증번호 검증 후 완료 처리',
        },
        {
          src: mauiSourcingUi,
          alt: '상품 소싱 검색 UI 샘플 화면',
          caption: '상품 소싱 검색 UI — 마켓·가격 필터 및 비교 화면 (샘플)',
        },
        {
          src: mauiRegisterUi,
          alt: '상품 등록 관리 UI 샘플 화면',
          caption: '상품 등록 UI — 등록 대상 선택 및 상태 관리 화면 (샘플)',
        },
      ],
    },
    {
      id: 'shopmine-web-ui',
      title: 'WinForms UI -> 웹 UI 전환 및 정산 관리 기능 개발',
      type: '회사 프로젝트 · 샵마인',
      detail:
        '기존 WinForms UI를 웹 UI로 개편하고, 쇼핑몰별 정산 현황을 조회하는 통합 대시보드를 개발했습니다.',
      stack: 'C# · WinForms · WebView2 · HTML/CSS · JS · Bootstrap',
      techStack: [
        {
          category: '프레임워크',
          tech: 'C# · WinForms · WebView2',
          description:
            '기존 Chromium 기반 내장 브라우저를 WebView2로 전환해 배포 용량을 줄이고 브라우저 제어·웹 자동화 안정성을 높였습니다.',
        },
        {
          category: '웹 UI',
          tech: 'HTML · CSS · JavaScript · Bootstrap',
          description:
            'WinForms 화면을 직관적인 웹 대시보드·조회 UI로 개편하고, 사용자 편의를 위해 라이트/다크 테마 전환을 지원했습니다.',
        },
        {
          category: '데이터 연동',
          tech: 'HTTP 요청 · C# 브릿지',
          description:
            '쇼핑몰별 주문·클레임·배송·정산 데이터를 HTTP 요청으로 직접 수집·가공해 WinForms 내 웹 UI와 연동했습니다.',
        },
        {
          category: '성능 · 편의 개선',
          tech: '리팩토링 · SQLite · JSON',
          description:
            '전체 데이터 반복 재수집 로직을 필요한 건만 처리하도록 정리하고, SQLite·JSON 기반 로컬 설정 관리 및 일괄 처리 기능을 확장했습니다.',
        },
      ],
      architecture: {
        steps: [
          { layer: 'WebView2 웹 UI', role: 'HTML·JS 화면과 이벤트' },
          { layer: 'C# 브릿지', role: 'UI ↔ WinForms 양방향 통신' },
          { layer: '업무 로직', role: '필요 데이터 선별·가공' },
          { layer: '쇼핑몰 HTTP', role: '주문·정산 데이터 수집' },
        ],
        description:
          'WinForms 내 WebView2 컨테이너에서 사용자 이벤트를 전달받으면 C# 브릿지가 기존 주문·배송·정산 로직을 호출하고, 필요한 데이터만 선별 수집·가공해 웹 UI에 반영하도록 구성했습니다.',
      },
      features: [
        {
          status: '실제 구현',
          title: '주문·클레임·배송 통합 홈 대시보드',
          summary:
            '신규주문·발송대기·클레임·배송 현황과 오류 계정 모니터링, 공지사항을 한 화면에서 통합 조회할 수 있도록 개편했습니다.',
          details: [
            '최근 14일 기준 주문·클레임·배송 현황 카드 및 쇼핑몰 계정별 오류 상태 실시간 확인',
            '기존 WinForms 대비 직관적인 레이아웃으로 작업 흐름과 가독성 개선',
          ],
        },
        {
          status: '실제 구현',
          title: '쇼핑몰 정산 내역 통합 조회 (BETA)',
          summary:
            'ESM·11번가·스마트스토어·쿠팡 등 여러 쇼핑몰의 정산 데이터를 HTTP로 직접 수집·가공해 통합 조회 화면을 구현했습니다.',
          details: [
            '계정·조회 기간별 매출기준·정산완료·정산미완료·구매미결정 요약 및 부가가치세 신고/판매진행 내역 탭 제공',
            '매출/매입 내역 엑셀 다운로드 및 테마 전환(라이트/다크) 기능 지원',
          ],
        },
      ],
      screenshotsNote:
        '기존 WinForms 프로그램의 대부분 기능 UI를 WebView2 기반 웹 화면으로 전환했으며, 아래 화면들은 그중 주요 사례 일부입니다.',
      screenshots: [
        {
          src: shopmineHomeUi,
          alt: '샵마인 WebView2 홈 대시보드 화면',
          caption: '홈 대시보드 — 주문·클레임·배송 현황 및 계정 오류 모니터링',
        },
        {
          src: shopmineSettlementUi,
          alt: '샵마인 정산 관리 통합 조회 화면',
          caption:
            '정산 관리(BETA) — 스토어별 정산 내역 통합 조회 및 엑셀 다운로드',
        },
        {
          src: shopminePrintUi,
          alt: '샵마인 주문서 인쇄 웹 UI 화면',
          caption: '주문서 인쇄 — 출력 대상·템플릿·방식 선택 및 미리보기',
        },
        {
          src: shopmineExcelUi,
          alt: '샵마인 엑셀 파일 생성 웹 UI 화면',
          caption: '엑셀 파일 생성 — 양식·프리셋 관리 및 생성 옵션 미리보기',
        },
        {
          src: shopmineColumnsUi,
          alt: '샵마인 표시항목설정 웹 UI 화면',
          caption: '표시항목설정 — 고정 컬럼·드래그 순서 변경 및 너비·색상 설정',
        },
        {
          src: shopmineSettingsUi,
          alt: '샵마인 고급설정 웹 UI 화면',
          caption: '고급설정 — 현황 자동 수집·새로고침 주기 및 세부 동작 제어',
        },
      ],
    },
    {
      id: 'unity-ar-vr',
      title: 'Unity AR · VR · 메타버스 프로젝트',
      type: '교육 프로젝트 · Unity · C#',
      detail:
        'Photon 멀티플레이 서점 메타버스, AWS 서버리스 연동 기업 예약 시스템, HoloLens 2 혼합현실 교육 콘텐츠를 구현했습니다.',
      stack: 'Unity · C# · Photon · AWS · WinForms · HoloLens 2',
      techStack: [
        {
          category: '엔진 · 언어',
          tech: 'Unity · C#',
          description:
            '3D 가상 공간 탐색과 Physics, Navigation, Animator, iTween 기반 상호작용 및 시뮬레이션 동작을 구현했습니다.',
        },
        {
          category: '멀티플레이',
          tech: 'Photon',
          description:
            '다중 사용자 이동·애니메이션 동기화, 사용자 간 채팅 및 팀 배정·역할 수행 미니게임을 구현했습니다.',
        },
        {
          category: '클라우드 · 관리',
          tech: 'AWS · WinForms',
          description:
            'API Gateway·Lambda·DynamoDB·Cognito로 예약·상담 정보를 등록·조회하고, WinForms 관리자 프로그램과 연동했습니다.',
        },
        {
          category: '혼합현실 (MR)',
          tech: 'HoloLens 2 · MRTK',
          description:
            'Mixed Reality Toolkit 입력과 Physics.OverlapBox를 활용해 전등 교체 과정 체험형 교육 콘텐츠를 구현했습니다.',
        },
      ],
      features: [
        {
          status: '실제 구현',
          title: '메타북스 — 멀티플레이어 서점 메타버스',
          videoUrl: 'https://www.youtube.com/watch?v=pR364rEc-bw',
          summary:
            '교보문고 광화문점을 참고한 가상 서점에서 이용자들이 함께 공간을 탐색하고, 도서 검색과 게임·채팅을 이용할 수 있도록 구현했습니다.',
          details: [
            'Photon 멀티플레이·채팅: 플레이어 이동·애니메이션 동기화 및 사용자 간 채팅 구현',
            '팀 게임 및 서점 콘텐츠: 팀 배정·역할 수행 미니게임, 도서 검색·찜, 베스트셀러 전시, Navigation 기반 NPC·도서 이동 구현',
            '성능 개선: 버텍스가 많은 장면의 프레임 저하를 직접 분석·개선하고 Occlusion Culling과 Sprite Atlas 활용',
          ],
        },
        {
          status: '실제 구현',
          title: '메타오아시스 — 기업 메타버스 예약·상담 시스템',
          videoUrl: 'https://www.youtube.com/watch?v=tKFKMRP0ilU',
          summary:
            '특정 기업을 배경으로 한 가상 공간을 탐색하고, 이용자가 상담을 예약할 수 있도록 구현한 메타버스 프로젝트입니다.',
          details: [
            'Unity 클라이언트: Photon 동기화·채팅·로딩 표시와 플레이어·NPC 움직임, 외부 URL 연결 구현',
            '예약·상담 연동: API Gateway·Lambda를 통해 DynamoDB에 예약 정보 등록·조회 (Cognito 연동)',
            '관리자 프로그램: WinForms에서 DynamoDB 데이터를 불러와 조회·정렬하고 수정 내용을 저장하도록 구현',
          ],
        },
        {
          status: '실제 구현',
          title: 'MR 전기안전 — HoloLens 2 기반 전등 교체 교육',
          videoUrl: 'https://www.youtube.com/watch?v=SKO7A1110sM',
          summary:
            'HoloLens 2에서 안내에 따라 전등 교체 과정을 직접 수행하며 익힐 수 있도록 구현한 혼합현실 교육 콘텐츠입니다.',
          details: [
            '전등 조작: MRTK 버튼 입력으로 전등을 켜고 끄며 교체 과정에 맞춘 애니메이션 제어',
            '자동 위치 맞춤: Physics.OverlapBox로 교체 위치의 전등을 감지하고 자동 정렬하도록 구현',
          ],
        },
      ],
      screenshots: [
        {
          src: unityMetabooks,
          alt: '메타북스 멀티플레이 서점 및 팀 게임 화면',
          caption: '메타북스 — 멀티플레이 서점 및 팀 게임 시연 화면',
        },
        {
          src: unityMetaoasis,
          alt: '메타오아시스 기업 메타버스 예약·상담 시연 화면',
          caption: '메타오아시스 — 기업 메타버스 예약·상담 시연 화면',
        },
        {
          src: unityMrElectric,
          alt: 'MR 전기안전 HoloLens 2 전등 교체 교육 화면',
          caption: 'MR 전기안전 — HoloLens 2 전등 교체 교육 시뮬레이션 화면',
        },
      ],
    },
  ] as ProjectItem[],
  skills: [
    {
      label: '언어 · 플랫폼',
      items: [
        { name: 'C#', primary: true },
        { name: '.NET Framework', primary: true },
        { name: 'WinForms', primary: true },
        { name: '.NET MAUI Blazor' },
        { name: 'Unity' },
      ],
    },
    {
      label: '백엔드 · 데이터',
      items: [
        { name: 'ASP.NET Web API', primary: true },
        { name: 'REST API' },
        { name: 'JWT' },
        { name: 'MySQL', primary: true },
        { name: 'Dapper' },
        { name: 'SQLite' },
      ],
    },
    {
      label: '웹 · 자동화',
      items: [
        { name: 'WebView2', primary: true },
        { name: 'JavaScript' },
        { name: 'HTML · CSS' },
        { name: 'Bootstrap' },
        { name: 'Fiddler' },
      ],
    },
    {
      label: '인프라 · 협업',
      items: [
        { name: 'Windows Server' },
        { name: 'IIS' },
        { name: 'Hyper-V' },
        { name: '가비아 도메인' },
        { name: 'AWS (Lambda · DynamoDB)' },
        { name: 'GitHub' },
        { name: 'SVN' },
        { name: 'Sourcetree' },
      ],
    },
    {
      label: 'AI 개발 도구',
      items: [
        { name: 'Codex' },
        { name: 'Antigravity' },
        { name: 'GitHub Copilot' },
      ],
    },
  ] as SkillGroup[],
  history: [
    {
      label: '교육',
      title: 'VR·AR 콘텐츠 제작 교육',
      detail: '영진직업전문학교 과정 이수',
      period: '2022.07 ~ 2023.01',
    },
    {
      label: '학력',
      title: '김포대학교 전기자동차과',
      detail: '졸업',
      period: '2020.03 ~ 2022.02',
    },
    {
      label: '학력',
      title: '중부대학교 경찰행정학과',
      detail: '중퇴 (4년제)',
      period: '',
    },
  ],
}

