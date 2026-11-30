# 개발자 포트폴리오

React, TypeScript, Vite를 사용하는 포트폴리오입니다.

## 내용 변경

`src/data/portfolio.ts`에서 이름, 개발 분야, 연락처와 왼쪽 프로필 소개를 수정합니다. `sections` 배열에서 상세 페이지의 제목과 순서를 바꾸고 항목을 추가하거나 삭제할 수 있습니다. 각 `id`는 중복되지 않는 영문으로 입력합니다.

## 화면 구조

- `src/App.tsx`: 주소에 따라 가운데 화면을 선택합니다.
- `src/layout/`: 공통 헤더, 프로필, 푸터입니다.
- `src/features/hero/Home.tsx`: 소개 메뉴와 첫 화면입니다.
- `src/features/projects/ContentSection.tsx`: 프로젝트 등 상세 화면입니다.
- `src/index.css`: 배치와 모바일 스타일입니다.

소개 메뉴는 첫 화면으로 이동하며, 다른 메뉴는 각 상세 화면을 표시합니다. `npm run dev`로 실행하고 `npm run build`로 배포 파일을 만듭니다.
