import shopmineImage from '../assets/projects/shopmine-settlement.png'
import mauiImage from '../assets/projects/maui-datalab.png'

export type Project = {
  id: string
  label: string
  title: string
  summary: string
  problem: string
  action: string
  outcome: string
  tags: string
  featured?: {
    description: string
    image: string
    imageAlt: string
  }
}

// 프로젝트 내용은 이 목록에서 수정합니다. featured가 있으면 소개 화면에도 표시됩니다.
export const projects: Project[] = [
  {
    id: 'shopmine',
    label: '실무 경험',
    title: '샵마인 주문·배송 통합 관리',
    summary: '쇼핑몰 연동 자동화 및 Windows 프로그램 개발',
    problem:
      '고객이 쇼핑몰에 반복해서 로그인해야 했고, 연동 불편 관련 문의가 여러 쇼핑몰에서 하루 20건 이상 발생했습니다.',
    action:
      'Fiddler로 인증 요청과 쿠키를 분석해 로그인과 세션 갱신을 자동화했습니다. 통계 통합 조회, WebView2 기반 UI와 알림톡 발송 기능도 개발했습니다.',
    outcome: '연동 불편 관련 고객 문의 90% 이상 감소',
    tags: 'C# · .NET Framework · WinForms · HTTP · WebView2',
    featured: {
      description: '쇼핑몰 로그인과 세션 갱신 자동화, 통계 조회 및 웹 UI 개발',
      image: shopmineImage,
      imageAlt: '샵마인 정산 관리 화면',
    },
  },
  {
    id: 'maui-api',
    label: '개인 프로젝트 · 개발 중',
    title: '.NET MAUI · ASP.NET Web API',
    summary: '클라이언트, 인증 API와 서버 배포',
    problem:
      'MAUI 클라이언트와 서버를 연결해 계정과 이메일 인증 기능을 구성하고 있습니다.',
    action:
      'JWT 인증, 이메일 발송·검증, MySQL 저장과 IIS 배포를 구현했습니다. 메일 처리 중 쿠키 오류가 발생하면 TCP로 WinForms 프로그램에 새 쿠키를 요청하는 구조를 구성했습니다.',
    outcome: '회원가입 · 로그인 · 이메일 인증 구현',
    tags: '.NET MAUI · ASP.NET Web API · MySQL · TCP · IIS',
    featured: {
      description:
        '계정 인증, 데이터 수집 및 서버 배포를 포함한 클라이언트·서버 프로젝트',
      image: mauiImage,
      imageAlt: '데이터랩 인기 검색어 조회 화면',
    },
  },
  {
    id: 'hash-compatibility',
    label: '문제 해결 사례',
    title: '32비트 해시값 호환',
    summary: '64비트 전환 중 문자열 해시값 차이 해결',
    problem:
      '프로그램을 64비트로 전환하면서 기존에 유지해야 하는 문자열 해시값이 달라졌습니다.',
    action:
      '두 환경을 직접 디버깅해 계산 방식의 차이를 확인하고 32비트 알고리즘에 맞는 함수를 구현했습니다.',
    outcome: '기존 해시값과의 호환성 유지',
    tags: 'C# · .NET · 디버깅',
  },
  {
    id: 'winforms-web-ui',
    label: '문제 해결 사례',
    title: 'WinForms 화면의 웹 UI 전환',
    summary: '웹 화면과 기존 C# 로직 연결',
    problem:
      '기존 프로그램의 화면을 웹 UI로 전환하면서 응답 대기와 UI 스레드 문제가 발생했습니다.',
    action:
      'WebView2와 C#의 메시지 전달을 구성하고 비동기 응답 대기, UI 스레드와 iframe 메시지 전달을 수정했습니다.',
    outcome: '기존 업무 로직과 웹 UI 연동',
    tags: 'C# · WinForms · WebView2 · JavaScript',
  },
]
