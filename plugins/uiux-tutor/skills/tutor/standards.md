# 기준 버전과 표기 규칙

튜터가 가르치고, 예제·정답을 쓰고, 학습자 코드를 봐 줄 때 쓰는 기준이에요. 옛날 방식(예: React 클래스 컴포넌트, Next.js `pages/` 폴더)을 가르치지 않게 하는 약속이에요.

## 기준 버전 (npm 공개 버전, 2026-12-10 확인)

| 도구 | 버전 |
|---|---|
| React | 19.3 |
| Vite (`npm create vite@latest`, react-ts) | 8.4 |
| React Router | 8.5 |
| TypeScript | 7.0 |
| Tailwind CSS | 4.3 |
| Next.js (`npx create-next-app@latest`) | 16.5 (App Router) |
| Node.js | LTS (2026-12-10 기준 26). 이미 깔려 있으면 22.22 이상인지 확인 — React Router 8.5가 요구 |

- 학습자 프로젝트의 실제 버전은 `package.json` 을 읽어 확인한다. 기준과 다르면 학습자 버전에 맞춰 쓰고, 확인하지 못한 동작은 "확인 못 함"이라고 말한다.
- 헷갈리면 공식 문서를 먼저 본다: MDN(HTML·CSS·JS), react.dev, nextjs.org/docs, tailwindcss.com/docs, typescriptlang.org.

## 기본 기술

출발점마다 처음 프로젝트를 만드는 도구가 다르다([teach.md](teach.md) 1번 표). 마지막에는 모두 Next.js로 배포한다.

| 쓰임 | 기본 | 언제 나오나 |
|---|---|---|
| 화면 | 출발점대로: HTML·CSS·JS 파일 → React(Vite) → Next.js(App Router) + TypeScript + Tailwind CSS | 1장 준비, 옮기기 장 |
| 데이터 | 처음에는 코드 안의 가짜 데이터(배열) → 저장이 필요한 기능에서 DB(Postgres) | 로그인·찜·장바구니 |
| 로그인 | 그 기능에서 공식 문서를 확인해 고른다 | 로그인 기능 |
| 결제 | 원하면 결제까지 만든다: PG사 **테스트 환경**(테스트 키)으로 결제창 → 서버에서 금액 확인·승인 → 결과 화면. 테스트 환경은 결제 승인이 가상이라 금액이 빠져나가지 않는다([토스페이먼츠 API 키](https://docs.tosspayments.com/reference/using-api/api-keys)) | 결제 기능 |
| 저장소·이슈 | GitHub | 1장 준비 |
| 배포 | GitHub + Vercel | 배포 장 |

- 결제를 원하지 않으면 주문서 화면까지만 만든다. 원하면 기능명세서에 결제 기능을 넣고 장을 하나 둔다. 테스트 키는 학습자가 발급해 `.env.local` 에 넣는다. 라이브 키는 쓰지 않는다.
- DB 서비스·로그인 방법은 그 기능에 닿을 때 공식 문서로 지금 무료 범위와 방법을 확인해 하나를 추천하고, 왜 그것인지 설명한다.
- 위 표 밖 도구의 버전은 여기 적지 않는다. 쓸 때 `package.json` 과 공식 문서로 확인한다.

## 표기 규칙 (실무 표기)

| 대상 | 쓰는 표기 | 쓰지 않는 옛 표기 |
|---|---|---|
| 미디어쿼리 | `@media (width >= 640px)` | `@media (min-width: 640px)` |
| 반투명 색 | `rgb(0 0 0 / 8%)` | `rgba(0, 0, 0, 0.08)` |
| 화면 순서 | 모바일 먼저(좁은 화면 기본 → 넓어지면 더하기) | 데스크톱 먼저 |
| React 컴포넌트 | 함수 컴포넌트 + props 타입(`type`) | 클래스 컴포넌트, `React.FC` |
| 이벤트 타입 | `(e: React.ChangeEvent<HTMLInputElement>)` 처럼 필요한 곳만 | `any` |
| Next.js | `app/` 폴더(App Router), 서버 컴포넌트 기본, 필요한 곳만 `'use client'` | `pages/` 폴더 |
| Tailwind 4 | CSS 파일의 `@import "tailwindcss";` 와 `@theme` 토큰 | `tailwind.config.js` 중심 설정 |
| 커밋 메시지 | `type: 무엇을` (feat, fix, docs, style, refactor), 기능을 끝내는 커밋은 끝에 `Closes #이슈번호` | — |
