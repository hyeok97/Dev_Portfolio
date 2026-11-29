export type PageId = 'home' | 'work' | 'about'

export const navigation: { id: PageId; label: string; number: string }[] = [
  { id: 'home', label: '소개', number: '01' },
  { id: 'work', label: '프로젝트', number: '02' },
  { id: 'about', label: '기술과 경험', number: '03' },
]

export function pageFromHash(hash: string): PageId {
  const page = hash.replace(/^#\/?/, '')
  return page === 'work' || page === 'about' ? page : 'home'
}
