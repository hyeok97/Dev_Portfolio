export type PortfolioItem = {
  title: string
  subtitle?: string
  period?: string
  description?: string
  tags?: string[]
  url?: string
}

export type PortfolioSection = {
  id: string
  title: string
  description?: string
  items: PortfolioItem[]
}

export const portfolio = {
  name: '김재혁',
  email: 'rjqnrtjs0728@naver.com',
  github: '',
  profileTags: ['1종 보통 운전면허', '동일 회사 3년 이상 근무'],
}
