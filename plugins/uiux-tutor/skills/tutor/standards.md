# 기준 버전과 표기 규칙

튜터가 설명·힌트·리뷰에 쓰는 기준이에요. 옛날 방식(예: React 클래스 컴포넌트, Next.js `pages/` 폴더)을 가르치지 않게 하는 약속이에요.

## 기준 버전 (npm 공개 버전, 2026-11-24 확인)

| 도구 | 버전 |
|---|---|
| React | 19.3 |
| Vite (`npm create vite@latest`, react-ts) | 8.3 |
| TypeScript | 7.0 |
| React Router | 8.5 |
| Tailwind CSS | 4.3 |
| Next.js (`npx create-next-app@latest`) | 16.4 (App Router) |
| Node.js | LTS |

- 학습자 프로젝트의 실제 버전은 `package.json` 을 읽어 확인한다. 기준과 다르면 학습자 버전에 맞춰 설명하고, 확인하지 못한 동작은 "확인 못 함"이라고 말한다.
- 헷갈리면 공식 문서를 먼저 본다: MDN(HTML·CSS·JS), react.dev, nextjs.org/docs, tailwindcss.com/docs, typescriptlang.org.

## 기본 기술 묶음

Next.js(App Router)·TypeScript를 바탕으로 한다. 도구 연결은 [tools.md](tools.md).

| 쓰임 | 기본 | 메모 |
|---|---|---|
| DB | Postgres | DB 서비스(호스팅)는 학습자가 고르고 ADR에 적는다 |
| 결제 | PG사 테스트 환경 | 실제 키·실제 카드 쓰지 않음 |
| 테스트 | 단위 테스트(Vitest) · 흐름 테스트(Playwright) | Next.js 공식 테스트 안내에 있는 도구 |
| CI | GitHub Actions | |
| 배포 | Vercel · 서버는 Docker + AWS | AWS는 건너뜀 가능 |
| 에러 모니터링 | Sentry 등 | |

- 디자인 토큰은 `DESIGN.md`(Google 규격)가 정본이고, Tailwind 4 `@theme` 는 거기서 내보낸다([artifacts/design-md.md](artifacts/design-md.md)).
- 다른 기술을 쓰고 싶으면 학습자가 까닭을 ADR에 적고 쓴다. 튜터는 그 기술의 공식 문서로 확인하며 돕는다.
- 위 표 밖 도구(DB·테스트·배포·결제 등)의 버전은 여기 적지 않는다. 쓸 때 학습자 `package.json` 과 공식 문서로 확인한다.

## 표기 규칙 (실무 표기)

| 대상 | 쓰는 표기 | 쓰지 않는 옛 표기 |
|---|---|---|
| 미디어쿼리 | `@media (width >= 640px)` | `@media (min-width: 640px)` |
| 반투명 색 | `rgb(0 0 0 / 8%)` | `rgba(0, 0, 0, 0.08)` |
| 브레이크포인트 | 640 · 768 · 1024 (목록 1 → 2 → 3열) | — |
| 화면 순서 | 모바일 먼저(좁은 화면 기본 → 넓어지면 더하기) | 데스크톱 먼저 |
| React 컴포넌트 | 함수 컴포넌트 + props 타입(`type`) | 클래스 컴포넌트, `React.FC` |
| 이벤트 타입 | `(e: React.ChangeEvent<HTMLInputElement>)` 처럼 필요한 곳만 | `any` |
| 주소 값 | `useParams<'id'>()` | — |
| Next.js | `app/` 폴더(App Router), 서버 컴포넌트 기본, 필요한 곳만 `'use client'` | `pages/` 폴더 |
| Tailwind 4 | CSS 파일의 `@import "tailwindcss";` 와 `@theme` 토큰 | `tailwind.config.js` 중심 설정 |
| 커밋 메시지 | `type: 무엇을` (feat, fix, docs, style, refactor) | — |
