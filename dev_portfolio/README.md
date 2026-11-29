# 김재혁 개발자 포트폴리오

React, TypeScript, Vite로 만든 GitHub Pages용 포트폴리오입니다.

## 자주 수정하는 내용

- `src/data/profile.ts`: 이름, 소개, 주요 경험, 기술 목록과 이전 Unity 프로젝트를 수정합니다.
- `src/data/projects.ts`: 프로젝트의 이름, 배경, 구현, 결과와 사용 기술을 수정합니다. 같은 내용이 소개 화면과 프로젝트 화면에 함께 반영됩니다.
- `src/assets/projects/`: 프로젝트 화면에 쓰는 이미지를 관리합니다. 이미지를 바꾸면 `projects.ts` 상단의 import와 `featured.image`를 함께 수정합니다.

### 프로젝트 추가

`projects.ts`의 `projects` 배열에 기존 항목을 복사해 추가합니다. `id`는 다른 프로젝트와 겹치지 않는 영문 값으로 지정합니다. 소개 화면에도 표시하려면 `featured`의 설명, 이미지, 대체 텍스트를 작성합니다. 소개 화면에서 빼려면 `featured`만 제거합니다.

## 화면과 스타일 구조

```text
src/
  main.tsx                     React 시작점
  App.tsx                      주소에 따른 화면 선택
  app/navigation.ts            메뉴 이름과 화면 주소
  data/profile.ts              소개, 기술, 이전 경험 데이터
  data/projects.ts             프로젝트 데이터
  layout/Layout.tsx            공통 헤더와 푸터
  layout/layout.css            공통 틀 스타일
  features/home/               소개 화면과 전용 스타일
    components/ProjectCard.tsx 소개 화면의 프로젝트 카드
  features/work/               프로젝트 화면과 전용 스타일
    components/ProjectDetails.tsx 프로젝트 상세 항목
  features/about/              기술과 경험 화면 및 전용 스타일
  index.css                    공통 글꼴과 기본 스타일
```

공통 틀 안에서 화면 컴포넌트가 교체됩니다. iframe은 사용하지 않습니다. `#/work`처럼 해시 주소를 사용하여 GitHub Pages의 하위 경로에서도 화면을 열 수 있습니다. 디자인을 수정할 때는 각 화면 폴더의 CSS를 변경하세요.

## 실행과 확인

프로젝트에 설치된 Vite가 요구하는 Node.js 버전을 사용합니다. 프로젝트 폴더에서 `npm install` 후 `npm run dev`를 실행합니다. `npm run build`는 배포 파일을 만들고, `npm run lint`는 코드 검사를 수행합니다.
