# tumblbug-study 교재 정리 — 4단계(모아, 텀블벅 클론 20주) 앞부분: 시작 페이지·1~9주차·PLAN·양식 9개

읽은 것: `tb-text/04-tumblbug-mvp--{index,week1..week9}.md` 전부, `docs/04-tumblbug-mvp/PLAN.md` 전체(229행), `docs/04-tumblbug-mvp/templates/` 의 양식 9개와 `README.md`, `docs/04-tumblbug-mvp/tutorial/README.md`·`app.js`(저장 방식)·`week*.html`(링크·머리말), `projects/04-tumblbug-mvp/`(태그 시점의 package.json·.env.example·lib/env.ts·db/schema.ts·scripts/seed.mts·docs/ 등), `git tag`(tumblbug-week5-step1 ~ tumblbug-week9-step4, 28개).
코드 대조: 교재 안 `[코드 경로 태그]` 블록 **전부(66개)** 중 경로·태그가 있는 **62개**를 스크립트로 `git show <태그>:projects/04-tumblbug-mvp/<경로>`와 비교했습니다. 경로·태그가 없는 4개(1주차 섭외 메시지·기록 양식, 2주차 사용자 스토리·ADR 양식)는 양식 파일과 눈으로 비교했습니다. 결과는 5절 B에 있습니다.
범위 밖: 10~20주차 교재, Figma 예시 파일 내용(로그인 필요 — 열지 않음), `.env` 파일(열지 않음).

---

## 4단계 모아 (1~9주차)

### 1. 주차별 표

활동 종류: 기획 / UX / 디자인 / 구현 / 회고. 1~4주차는 코드가 없어 태그가 없고, 5~9주차는 **태그 step 번호 = 교재 단계 번호**입니다(5절 B-2).
"이해 확인 장치"의 🤔 = "스스로 확인"(질문을 펼치면 답이 나옴, 답을 적는 칸·채점은 없음).

| 주차 | 활동 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 이해 확인 장치 |
|---|---|---|---|---|---|---|---|---|
| 시작 페이지 | — | 태그 없음 | — | 읽는 법(🗺️ 그림 → 💡 왜 → 따라 하기 → ✅/🆘 → 🔁 정리 → 🤔), 전체 구조(Vercel·Neon·Blob·토스·Sentry·Actions·EC2) | 계정 준비 목록: GitHub·Vercel·Neon·Figma(무료)·Sentry(무료)·토스페이먼츠·(16주차) AWS | — | 체크박스만 | 없음 |
| 1주차 1 경쟁 서비스 분석 | 기획 | 태그 없음 | 텀블벅·와디즈·킥스타터 비교표(6행), 캡처 | 크라우드펀딩, MVP | 세 서비스 둘러보기. 🆘 "후원자 화면은 가입만 하면 대부분", "결제 직전 화면까지만 캡처" | 비교표·캡처(4주차에 다시 씀) | 공통점 3·다른 점 2를 한 문장씩 | 🤔 1개(왜 후원 즉시 결제인가) |
| 1주차 2 인터뷰 준비 | 기획 | 태그 없음 | 내 상황에 맞춘 질문지, 섭외 | 과거 행동을 묻기, 유도 질문 vs 열린 질문 | 섭외 메시지 보내기(지인·커뮤니티) | 질문지 | 질문지 2종 + 인터뷰 약속 3명 이상 | 없음 |
| 1주차 3 인터뷰 하기 | 기획 | 태그 없음 | 1명당 기록 1장 | 인용과 내 생각 나눠 적기 | 인터뷰 3~5명(녹음은 동의 받고) | 기록 3~5장 | 장마다 그대로 옮긴 인용 2개 이상 | 없음 |
| 1주차 4 인사이트 | 기획 | 태그 없음 | 묶음·인사이트 3~5개 | 관찰 vs 인사이트 | — | 인사이트 + 설계 영향 + 가장 중요한 1개 | 인사이트마다 인용 2개 이상 연결 | 🤔 2개 |
| 1주차 회고 | 회고 | — | — | — | — | 회고 3칸(브라우저 저장) | — | 회고 칸 |
| 2주차 1 PRD | 기획 | 태그 없음 | PRD 1~6칸 | 사용자 스토리, 인수 조건, 비목표, 스코프 크립 | — | PRD(예시 `03-prd.md`) | 목표마다 인용 근거, 비목표 3개 이상, 스토리마다 인수 조건 | 없음 |
| 2주차 2 ADR | 기획 | 태그 없음 | ADR 1개 이상 | ADR 양식, 대체됨 | — | ADR | 선택지 2개 이상, "결과(포기한 것)"가 비어 있지 않음 | 🤔 1개 |
| 2주차 3 개념 ERD | 기획 | 태그 없음 | 개체 5개 안팎 + 관계 | 명사→개체, 속성 vs 개체, N:M 연결 개체 | — | 개념 ERD | 모든 선에 1:N/N:M, 개체마다 속성 이름 | 🤔 1개 |
| 2주차 4 상태 전이도 | 기획 | 태그 없음 | 프로젝트·후원·리워드 수량 3개 | 끝 상태, "없는 화살표 = 막아야 할 버그" | — | 상태 전이도 | 3개 + "없는 화살표" 예 1개 말하기 | 🤔 1개 |
| 2주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 3주차 1 사용자 흐름도 | UX | 태그 없음 | 후원자·창작자·관리자 흐름도 | 갈림길(로그인·내 프로젝트·품절·마감·배송) | Figma(또는 FigJam·종이) | 흐름도 | 세 역할, 갈림길 5개 이상에 예/아니오 | 🤔 1개 |
| 3주차 2 와이어프레임 | UX | 태그 없음 | 홈·상세·후원 1단계 모바일 3장 | 저해상도, 모바일 먼저(약 390px), 로딩·빈·에러 상태 | Figma | 와이어프레임 3장 | 표의 요소 모두 + 빈/에러 상태 1개씩 | 없음 |
| 3주차 3 화면-데이터 매핑표 | UX | 태그 없음 | 매핑표 | 출처·계산·"누가 볼 수 있나" | — | 매핑표 | 모든 숫자가 표에, 빈 출처 없음 | 🤔 2개 |
| 3주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 4주차 1 토큰 | 디자인 | 태그 없음 | Figma 변수(Primitives·Color Light/Dark·Spacing·Radius), 글자 9단계 | 원시 색/의미 색, 모드 | Figma Local variables | 토큰 | 모음 4개 + 대비 4.5:1 이상(플러그인·온라인 검사기) | 없음 |
| 4주차 2 아이콘·상태별 컴포넌트 | 디자인 | 태그 없음 | 상태별 컴포넌트, Lucide 24개 | variant, "입력 규칙 문장 = 코드 검사 문장" | — | 컴포넌트 | Button·Input·RewardCard 모든 상태, 에러 문장이 규칙과 같음 | 🤔 1개 |
| 4주차 3 시안 | 디자인 | 태그 없음 | 모바일·데스크톱 시안, 다크 | 인스턴스·토큰만 쓰기, 상태 위치 메모(💡) | — | 시안 | 세 화면 모바일·데스크톱 + 다크에서 글자 보임 | 없음 |
| 4주차 4 프로토타입·사용성 테스트 | 디자인 | 태그 없음 | 클릭 프로토타입(홈→상세→후원 1·2·3→완료) | 생각 말하기, "3명 중 2명이 막힌 곳부터" | 참가자 3명 | 관찰 기록, 고친 것 전/후 캡처 | 3명 기록 + 1~2개 전/후 캡처 | 🤔 2개 |
| 4주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 5주차 1 프로젝트 + 토큰 | 구현 | `tumblbug-week5-step1` | `my-moa`, `design/figma-tokens.json`, `app/globals.css` | 토큰 두 층(원시→의미) | `npx create-next-app@16.3.6 my-moa --ts --no-tailwind --eslint --app --no-src-dir --no-react-compiler --import-alias "@/*" --use-npm --yes` | — | `npm run dev`, 개발자 도구 `:root`에 `--color-primary` | 🤔 1개 |
| 5주차 2 디자인 시스템 컴포넌트 | 구현 | `tumblbug-week5-step2` | `Button.tsx`(교재 코드), Badge·ProgressBar·Chip·Field·`/design-system`(코드 없음, "같은 방법으로") | Button vs ButtonLink, aria-valuenow/valuetext | (🆘에만) `npm i lucide-react@1.48.0` | — | `/design-system`에 부품, Tab 초점 테두리 | 🤔 1개 |
| 5주차 3 zod + Vitest | 구현 | `tumblbug-week5-step3` | `lib/env.ts`, `lib/env.test.ts`, `tests/tokens.test.ts`(일부) | zod, safeParse, 인자로 받기(순수 함수 예고) | `npm i zod@4.6.5`, `npm i -D vitest@5.0.2 @types/node@22` | — | `npm test` env·format·tokens 통과, `--color-primary` 바꿔 실패 확인 후 되돌림 | 🤔 1개 + 일부러 실패시키기 실습 |
| 5주차 4 Playwright | 구현 | `tumblbug-week5-step4` | `playwright.config.ts`, `e2e/design-system.spec.ts` | 단위 vs 흐름 테스트, getByRole | `npm i -D @playwright/test@1.63.0`, `npx playwright install chromium` | — | `npm run test:e2e` mobile·desktop 통과 | 없음 |
| 5주차 5 CI + PR 템플릿 | 구현 | `tumblbug-week5-step5` | `.github/workflows/ci.yml`, `.github/pull_request_template.md` | CI, `npm ci`, 1인 PR | 브랜치 → 커밋 → push → PR(GitHub) | 첫 PR | Checks 탭 모두 초록 → 합치기 | 없음 |
| 5주차 6 Sentry | 구현 | `tumblbug-week5-step6` | `sentry.shared.ts`, `next.config.ts`, `instrumentation.ts`, `.env.example` | DSN, 소스맵, `dataCollection`으로 개인정보 끄기 | `npm i @sentry/nextjs@11.0.0`, Sentry 프로젝트 만들기 → DSN을 `.env.local` | `.env.example` | `/debug/sentry` 버튼 → 1~2분 뒤 Issues | 🤔 1개 |
| 5주차 7 상태 관리 지도 | 구현(설계) | `tumblbug-week5-step7` | `docs/state-map.md` | 질문 순서(서버→URL→폼→Zustand→Context→useState) | — | state-map.md | ✅ 상자 없음(체크: "내 말로 세 줄 설명") | 🤔 1개 |
| 5주차 8 첫 CI 실패 고치기 | 구현 | `tumblbug-week5-step8` | `app/layout.tsx` 글꼴 | 가끔 실패하는 CI의 원인 없애기 | `npm i @fontsource-variable/noto-sans-kr@5.3.0` | — | PR CI 초록 | 없음 |
| 5주차 회고 | 회고 | — | — | — | — | 회고("그림의 어느 부분이었나?") | — | 회고 칸 |
| 6주차 1 DB 연결 | 구현 | `tumblbug-week6-step1` | ADR-005, `db/index.ts`, ci.yml의 PostgreSQL 서비스 | pg Pool, `-pooler`, `sslmode=verify-full`, CI 전용 DB | `npm i drizzle-orm@0.45.3 pg@8.23.0 better-auth@1.7.6`, `npm i -D drizzle-kit@0.31.11 @types/pg@8.23.1 tsx@4.23.15`, Neon `tumblbug_dev` + pooling 주소, `npx drizzle-kit generate --name auth_tables`, `npm run db:migrate` | `docs/adr/005-db-driver.md` | Neon Tables에 user·session·account·verification, PR CI에서 PostgreSQL 컨테이너 | 🤔 1개 |
| 6주차 2 물리 ERD | 구현 | `tumblbug-week6-step2` | `db/schema.ts`(reward·funding 발췌) | CHECK, UNIQUE, restrict/cascade | `npx drizzle-kit generate --name domain_tables`, `npm run db:migrate` | — | Tables에 project·reward·funding·project_like·payment_event | 🤔 1개 |
| 6주차 3 제약 조건 테스트 | 구현 | `tumblbug-week6-step3` | `tests/db/helpers.ts`, `constraints.test.ts`(발췌) | 트랜잭션+ROLLBACK 테스트 | — | — | constraints 11개 통과 | 없음(📌 "23503 아니라 23001" 사례) |
| 6주차 4 시드 | 구현 | `tumblbug-week6-step4` | `scripts/seed.mts`(앞부분) | 여러 번 돌려도 같은 결과, DB 이름 안전장치 | `npm run db:seed` | — | "홈에 예시 프로젝트 8개", 예시 계정 로그인(7주차부터) | 없음 |
| 6주차 5 SQL → Drizzle | 구현 | `tumblbug-week6-step5` | `sql/week6-stats.sql`, `lib/queries/stats.ts` | LEFT JOIN, FILTER, HAVING, timestamptz(시간대 함정) | Neon SQL Editor(tumblbug_dev) | — | `npm test` stats(결제 완료만·같은 후원자 1명·0건도 0) | 🤔 1개 |
| 6주차 6 인덱스·실행 계획 | 구현 | `tumblbug-week6-step6` | `sql/week6-explain.sql`, 인덱스 | Seq/Index Scan, 복합 인덱스 칸 순서, 인덱스의 대가 | `sql/week6-bulk.sql`(프로젝트 2만·후원 30만), `npm run db:sql -- sql/week6-explain.sql`, 정리 `sql/week6-bulk-cleanup.sql` | (작성자 측정 `docs/explain.md`) | 전후 계획(Seq→Index)·시간 변화를 봄 | 🤔 1개 |
| 6주차 7 트랜잭션 | 구현 | `tumblbug-week6-step7` | `lib/reward-stock.ts`, `transaction.test.ts`(발췌) | 조건부 차감, 원자성, 동시성 | — | — | 트랜잭션 없으면 재고만 줄어듦 / 있으면 함께 취소 / 10명 동시 → 1명 | 🤔 1개 |
| 6주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 7주차 1 가입·로그인 | 구현 | `tumblbug-week7-step1` (`lib/auth.ts`는 `tumblbug-week6-step1`) | `lib/validation/auth.ts`, `app/actions/auth.ts`(signUp), `lib/safe-redirect.ts`, `lib/session.ts` | 세션·쿠키, 오픈 리다이렉트 | — | — | 가입 → 상단에 내 이름, 로그아웃, 틀린 비밀번호 문구 | 🤔 1개 |
| 7주차 2 proxy.ts | 구현 | `tumblbug-week7-step2` | `proxy.ts` | proxy(Next.js 16, 옛 middleware), 403 대신 404 | — | — | 로그아웃 상태로 `/projects/new` → `/login?redirect=…` → 돌아옴 | 🤔 1개 |
| 7주차 3 프로젝트 만들기·수정 | 구현 | `tumblbug-week7-step3` | `lib/validation/project.ts`, `lib/image.ts`, `lib/blob.ts`, `createProject`, `next.config.ts` | preprocess(쉼표 숫자), 브라우저에서 사진 줄이기, remotePatterns | (설치·Blob 저장소 안내 없음 — 5절 G) | — | 빈 칸 이유, 사진 Blob 업로드, 남의 프로젝트 수정 404 | 🤔 1개 |
| 7주차 4 흐름 테스트 | 구현 | `tumblbug-week7-step4` | `e2e/projects.spec.ts`(발췌) | 번호 대신 제목으로 찾기 | — | — | `npm run test:e2e` projects·auth 통과 | 없음 |
| 7주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 8주차 1 모금 상태 함수 | 구현 | `tumblbug-week8-step1` | `lib/project-status.ts` + 테스트 | 순수 함수, 경계값, KST 마감 | — | — | 23:59:59 모금중·00:00:00 끝·딱 도달 성공·1원 모자라면 실패 | 🤔 1개 |
| 8주차 2 리워드 | 구현 | `tumblbug-week8-step2` | `lib/validation/reward.ts`, `app/actions/rewards.ts`(발췌) | 소유자 확인, 후원 있으면 가격·삭제 잠금 | — | — | 추가·수정·삭제, 11개째 "10개까지" | 없음 |
| 8주차 3 목록·상세 조회 | 구현 | `tumblbug-week8-step3` | `lib/queries/listing.ts`(발췌), `tests/db/listing.test.ts` | SQL CASE로 같은 규칙, 두 규칙을 테스트로 감시 | — | — | listing 테스트 | 없음 |
| 8주차 4 홈·목록·상세 화면 | 구현 | `tumblbug-week8-step4` | `lib/validation/list-params.ts`, `ProjectCard.tsx` (페이지 코드는 없음) | URL 상태, 이상한 주소 값 → 기본값, alt="" | — | — | 홈 D-3 배지, 칩 → 주소 바뀜·새로고침 유지, 상세 숫자 | 🤔 1개 |
| 8주차 5 둘러보기 테스트·안정화 | 구현 | `tumblbug-week8-step5` | `e2e/helpers.ts` | 가끔 실패하는 테스트의 원인(기다리는 조건) | — | — | 여러 번 돌려도 같은 결과 | 없음 |
| 8주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 9주차 1 GET /api/projects | 구현 | `tumblbug-week9-step1` | `lib/api.ts`, `app/api/projects/route.ts`, `lib/cursor.ts`, listing 커서 | 응답 코드 규칙, 커서 vs offset, `Cache-Control s-maxage` | — | — | `?limit=2` → items 2개·nextCursor, cursor로 다음, `?limit=abc` → 400 | 🤔 1개 |
| 9주차 2 요청 수 제한 | 구현 | `tumblbug-week9-step2` | `rate_limit` 표, `lib/rate-limit.ts` | upsert, 고정 시간 칸 | (마이그레이션 명령 없음 — 5절 G) | — | 헤더 `X-RateLimit-Limit: 60`, 61번째 429 | 없음 |
| 9주차 3 무한 스크롤 | 구현 | `tumblbug-week9-step3` | `QueryProvider.tsx`, `InfiniteProjectGrid.tsx` | useInfiniteQuery, initialData, IntersectionObserver, hydration | `npm i @tanstack/react-query@5.104.0` | — | 끝에서 다음 12개, 칩 바꾸면 처음부터, "모든 프로젝트를 봤어요" | 🤔 1개 |
| 9주차 4 API·무한 스크롤 테스트 | 구현 | `tumblbug-week9-step4` | `e2e/infinite.spec.ts` | 테스트끼리 간섭(TAG 표식, desktop만) | — | — | 30개·5페이지 빠짐·중복 없음, 400, 무한 스크롤 30개 | 없음 |
| 9주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| 계정 목록 | `04-…index.md` "시작하기 전 — 계정 준비: GitHub · Vercel · Neon · Figma(무료) · Sentry(무료) · 토스페이먼츠 개발자센터 · (16주차) AWS" | PLAN 선수 지식은 "AWS(16주차, 소액 과금 가능)". 9주차까지 실제로 쓰는 것: Figma·GitHub·Sentry·Neon·Vercel(Blob) |
| 원 서비스 가입 | `04-…week1.md` 1 🆘 "후원자 화면은 가입만 하면 대부분 볼 수 있습니다. 결제는 끝까지 하지 않아도 돼요" | 텀블벅·와디즈(·킥스타터)에 학습자가 가입하게 되는 곳. 2·3단계는 가입 지시가 없었음 |
| 인터뷰 대상자의 말·녹음 | `04-…week1.md` 3 "녹음은 동의를 받고, 기록에는 이름 대신 코드(창작자 A)" (`01-interview-guide.md` 진행 규칙과 같음) | 녹음 파일 보관·삭제 안내 없음. 섭외 메시지에 학습자 이름 `[이름]` |
| 메모 도구 | `04-…week1.md` 꼬리 "Google 문서/노션 등 메모 도구" | 선택 |
| Figma 계정(무료) | `04-…week3.md` 용어 "무료 요금제로 충분" / 예시 파일 링크는 `week3.html`에만 | 예시 파일이 로그인 없이 열리는지·복제 가능한지는 확인 못 함 |
| 사용성 테스트 참가자 3명 | `04-…week4.md` 4 | 관찰 기록에 참가자 말을 그대로 적음. 보관 안내 없음 |
| GitHub 저장소·Actions | `04-…week5.md` 5 "브랜치 → 커밋 → push → PR" | 저장소 만들기 안내 없음(5절 G). Actions 무료 사용량은 교재에 없음(확인 못 함) |
| Sentry 계정·DSN(비밀 값 취급) | `04-…week5.md` 6 "Sentry 에서 프로젝트를 만들고 DSN 을 .env.local 에" | 비용: "성능 기록은 요청 10개 중 1개만 (무료 사용량 아끼기)". 개인정보: `dataCollection`으로 사용자·쿠키·본문·쿼리 값 수집을 끔("11주차에 배송지를 다루기 때문") |
| Neon 개발 DB `tumblbug_dev` + `DATABASE_URL` | `04-…week6.md` 1 "Neon 에서 tumblbug_dev DB 를 만들고, Connect 화면에서 Connection pooling…" | 새 프로젝트인지 기존 프로젝트 안의 DB인지 안내 없음(5절 G) |
| 로그인 비밀키 `BETTER_AUTH_SECRET` | 교재에는 없음. 정답 `.env.example`(tumblbug-week6-step1)에만 `node -e "…randomBytes(32)…"` | 5절 G-3 |
| 대량 데이터(프로젝트 2만·후원 30만) | `04-…week6.md` 6 | Neon 무료 용량과의 관계는 교재에 없음(확인 못 함). 정리 SQL은 있음 |
| 배송지 칸(개인정보) | `04-…week6.md` 2 `funding` 표 "배송지 (개인정보 — 결제 완료 후 해당 프로젝트 창작자에게만 보여준다)" | 시드는 가짜 값(`010-0000-0000`, "서울특별시 마포구 월드컵로 12길 34" — `scripts/seed.mts`, 교재엔 안 나옴). 이 주소가 실제로 있는 주소인지는 확인 못 함 |
| 회원가입(이메일) | `04-…week7.md` 1 | 내 개발 DB에 저장. 시드 계정은 `…@seed.moa.test` |
| Vercel Blob 저장소·토큰 | `04-…week7.md` 3 "3단계 당근마켓의 사진 업로드와 같은 흐름" | 4단계용 저장소·토큰 만들기 안내 없음, `.env.example`에도 `BLOB_READ_WRITE_TOKEN` 없음(5절 G). 사진은 공개 저장소 |
| 외부 사진(Unsplash) | `04-…week7.md` 3 `next.config.ts` "시드 데이터의 Unsplash" | 라이선스 안내는 `templates/README.md` "사진은 Unsplash(Unsplash License)"에만 |
| 방문자 IP를 DB에 저장 | `04-…week9.md` 2 `rate_limit` 키 `api:projects:${clientIp(…)}` | "지난 칸 기록은 13주차 예약 작업이 하루 한 번 지웁니다". IP가 개인정보일 수 있다는 언급은 없음 |
| 비용 | 9주차까지 유료 단계 없음. 비용 언급은 PLAN "AWS(16주차, 소액 과금 가능)", "커스텀 도메인: 선택 (도메인 구매 비용 발생)", Sentry 샘플링 정도 | 각 서비스 무료 한도 숫자는 교재에 없음. 현재 요금 정책은 확인 못 함 |

### 3. PLAN.md 완료 기준 ↔ 교재

PLAN.md `## 완료 기준 (Definition of Done)` 192~208행, 체크박스 **17개 맞음**(직접 셈).

| # | PLAN 완료 기준 | 교재 어디서 (1~9주차) | 어떻게 확인 |
|---|---|---|---|
| 1 | 등록 → 목록 → 리워드 선택 → 배송지 → 결제 → 진행률·남은 수량 반영 | 일부: 7주차 3(등록), 8주차 2(리워드), 8주차 3·4(목록·상세·진행률), 9주차(무한 스크롤). 선택·배송지·결제는 10주차 이후 | 등록 ✅, 상세 숫자 ✅ |
| 2 | 후원 단계 새로고침 유지, 결제 후 초기화 | 10주차 이후 (5주차 7 상태 지도에 "Zustand + persist(sessionStorage)"로 계획만) | — |
| 3 | 초과 판매 없음(동시 결제 50건 부하 테스트) | 기초만: 6주차 2 `reward_sold_check`, 6주차 7 조건부 차감 + "10명 동시 → 1명" 테스트. 50건 부하는 10주차 이후 | `npm test` transaction 테스트 |
| 4 | API 응답 코드 규칙, 요청 수 제한 | 9주차 1·2 (`/api/projects`만. fundings·likes API는 10주차 이후) | `?limit=abc` → 400, 헤더 60, 61번째 429, e2e |
| 5 | 인덱스 전후 EXPLAIN ANALYZE 비교 | 6주차 6 | 전후 계획·시간. 작성자 값은 `docs/explain.md` |
| 6 | Docker·EC2·HTTPS 기록, 리소스 정리 | 10주차 이후 | — |
| 7 | 찜 즉시 반영·실패 시 되돌림 | 10주차 이후 | — |
| 8 | 마감 후 성공/실패, 예약 작업이 DB에 확정 | 일부: 8주차 1(함수·경계값), 8주차 3(SQL 같은 규칙). 예약 작업 확정은 10주차 이후 | project-status·listing 테스트 |
| 9 | 권한 분리(남의 프로젝트 수정 불가, 내 프로젝트 후원 불가, 배송지는 해당 창작자만, 관리자만 숨김) | 일부: 7주차 3·4(남의 프로젝트 수정 404), 7주차 2 `requireAdmin`(코드만), 8주차 2(남의 프로젝트에 리워드 불가 — 확인 절차 없음). 나머지 10주차 이후 | e2e "남의 프로젝트 수정 화면은 '없는 페이지'" |
| 10 | 모든 PR에서 CI(lint·타입·단위·흐름·빌드) 통과 | 5주차 5(전 항목), 6주차 1(DB 서비스 추가) | Checks 탭 초록 |
| 11 | CI 통과 코드만 배포, PR 미리보기 주소·DB | 10주차 이후 | — |
| 12 | EC2 배포 GitHub Actions 자동화, 롤백 연습 | 10주차 이후 | — |
| 13 | 운영 에러가 Sentry에 기록되고 알림 | 일부: 5주차 6(기록만, "알림은 15주차에 켭니다") | `/debug/sentry` → Issues |
| 14 | Figma 디자인 시스템과 코드 토큰·컴포넌트 이름 일치 | 4주차 1·2, 5주차 1·2·3 | `tests/tokens.test.ts`(색·간격·모서리 값만 비교). 컴포넌트 이름·글자 단계 비교 테스트는 없음 |
| 15 | 실제 창작자 1명 운영, 개선 전후 지표 | 10주차 이후 (1주차 인터뷰·4주차 사용성 테스트가 재료) | — |
| 16 | 케이스 스터디(상태 관리 도구 선택 이유 포함) | 10주차 이후 (재료: 1주차 "가장 중요한 인사이트", 2주차 ADR, 4주차 v1/v2 전후, 5주차 상태 지도) | — |
| 17 | 키보드 조작, Lighthouse 접근성 90 이상 | 일부: 5주차 2(Tab 초점), 5주차 4(getByRole), 8주차 4(alt=""), 9주차 3("더 보기" 버튼). Lighthouse 측정은 10주차 이후 | 직접 Tab |

### 4. 양식 9개 (`docs/04-tumblbug-mvp/templates/`)

"README 쓰는 때"는 `templates/README.md` 표, "교재에서 쓰는 곳"은 1~9주차 교재에서 직접 확인한 곳입니다.

| 파일 | 이름 | 무엇을 채우나 | README 쓰는 때 | 교재에서 쓰는 곳 |
|---|---|---|---|---|
| `01-interview-guide.md` | 사용자 인터뷰 질문지 | 인터뷰 대상·인원(창작자 2~3, 후원자 2~3), 섭외 메시지, 진행 규칙, 창작자용 질문 6개·후원자용 5개·마무리 2개, 1명당 기록 양식(배경·인용·행동·불편·우회로·내 생각), 정리하는 법 4단계 | 1주차 | 1주차 2(링크, 섭외 메시지 인용)·3(기록 양식 인용) |
| `02-interview-synthesis-example.md` | 인터뷰 정리 예시(**가상**) | 채우는 양식이 아니라 예시: 대상 5명 표 → 인용 묶기 → 인사이트·설계 영향·PRD 반영 위치 → 가장 중요한 인사이트 1개. "이 예시를 그대로 PRD 근거로 쓰지 마세요" | 1주차 | 1주차 4(링크, 인사이트 3줄을 표로 옮김) |
| `03-prd.md` | PRD 예시 답안 | 문제(근거=내 인터뷰 인용), 대상 사용자, 목표/비목표, 사용자 스토리 B-1~5·C-1~5·A-1~2와 인수 조건, 성공 지표(핵심 목표 5% 가설), 위험과 대응 8개, 아직 정하지 않은 것, 일정 | 2주차 | 2주차 1(링크, 요점 표·B-3 인용). PRD 7·8절은 교재 ✅에 없음 |
| `04-adr.md` | 결정 기록 양식 + 예시 4개 + 상태 전이도 | ADR 양식(상태·날짜·상황·선택지·결정·이유·결과), 예시 ADR-001 모금 상태·002 결제 시점·003 초과 판매·004 브라우저 상태 도구, 상태 전이도 3종 | 2주차~ | 2주차 2(링크, 양식 인용·4개 요약 표), 2주차 4(상태 전이도 — 그림으로만, 링크 없음). ADR-004(5주차)를 쓰는 단계는 5주차에 없음 |
| `05-pr-checklist.md` | PR 셀프 리뷰 체크리스트 | PR 본문(무엇·왜·화면·확인한 것) + 합치기 전 체크(동작·보안/권한·품질·기록) | 5주차~ | 5주차 5에서 `.github/pull_request_template.md`로 합쳐 옮김(양식 파일 링크 없음, 항목 조금 다름 — A-13) |
| `06-case-study.md` | 케이스 스터디 양식 | 문제와 사용자, 만든 것, 디자인, 기술·설계 결정(상태 관리·DB·배포·품질), 운영과 개선(전후 지표), 한계, 배운 것 + 작성 요령 | 20주차 | 10주차 이후. 1~9주차에는 "20주차 케이스 스터디에 씁니다"(1주차 4), "케이스 스터디의 좋은 재료"(4주차 3)로 언급만 |
| `07-data-model.md` | 데이터 모델 | ① 개념 ERD(그리는 순서·예시·범위 판단), ② 화면-데이터 매핑표(화면·보이는 것·출처·계산·누가 볼 수 있나), ③ 물리 ERD(개념→물리 바뀐 점·정규화) | 2~6주차 | ① 2주차 3(링크), ② 3주차 3(링크), ③ 6주차 2("템플릿 07-data-model.md ③" 글자만) |
| `08-incident-review.md` | 장애 회고 양식 | 요약(종류·영향·심각도), 시간 순서, 원인(다섯 번 왜), 잘된/아쉬운 점, 다시 안 생기게 할 일, 사용자에게 알린 내용 | 15주차~ | 10주차 이후(1~9주차 언급 없음) |
| `09-ops-log.md` | 주간 운영 일지 | 퍼널 숫자(Ops check), 핵심 지표, 점검 결과, 알림과 장애, 사용자의 말, 고친 것, 다음 주 할 것 | 17~20주차 | 10주차 이후(1~9주차 언급 없음) |

`templates/README.md`에는 Figma 예시 파일 안내도 있음: 페이지 Flow·Wireframes·Foundations(색 토큰 22개, 글자 9단계, 간격 7, 모서리 4, 그림자 2)·Icons(Lucide 24)·Button~Toast(컴포넌트 19종)·Screens·Archive — v1, "브랜드 '모아'와 프로젝트 내용은 가상", "토큰 이름 = 코드의 CSS 변수 이름", "시안의 입력 규칙은 코드의 zod 검사와 같은 문장이어야".

### 4-2. PLAN·교재에 적힌 피드백·작성자 경험 기록 (빠짐없이)

PLAN.md에 있는 것:
- **217~224행 "HTML 교재로 옮길 때 지킬 것 (첫 검증 독자의 피드백, 2026-09-27)"**
  - "시키는 대로 따라 했지만 이해하고 한 것은 아니다" — 14~16주차(CD·운영·Docker·AWS)를 마친 작성자의 말. 독자도 같을 것이다
    - 단계마다 그림(멘탈 모델) 먼저 → 따라 하기 → "방금 무슨 일이 일어났나" 정리 → 스스로 확인 질문 1~3개 (예: 이미지와 컨테이너의 차이는? GitHub Actions 는 어느 컴퓨터에서 도나? 보안 그룹의 SSH 를 "내 IP"로 두면 배포가 왜 실패하나?)
    - "예측하고 확인하기" 실습을 넣는다 (예: 고장 난 이미지를 배포하면 무슨 일이 생길까 → 자동 롤백 확인)
    - 💡 왜? 에 개념을 담는다 — 명령어 설명이 아니라 "이게 없으면 무엇이 곤란한가"
  - 운영체제·도구 설치도 교재 범위: WSL2·가상화·Docker Desktop 은 Windows 10·11 모두, 실제 화면 기준으로 (`projects/04-tumblbug-mvp/docs/docker.md`)
  - 화면(AWS·Sentry·Neon·Docker 설치 화면)은 자주 바뀐다 → 메뉴 이름에 영어 이름을 함께 적고, 확인 날짜를 남긴다
- **176행 "누가 하나 (2026-09-28 결정)"**: 실제 사용자 운영은 학습자가 강의 뒤에 직접, 정답 코드는 가상 사례(`npm run ops:simulate`, `projects/04-tumblbug-mvp/docs/case-study/`)로 18~20주차를 시연, 실제로 한 것만 "실제" 표시. (PLAN에 적힌 결정 — 누가 내린 결정인지는 이 문서만으로 확인 못 함)
- 226~229행 "독자 회고 양식 (매주 3줄)": 이번 주에 한 것 / 새로 이해한 것 / 막혔던 것과 해결 방법.

교재에 있는 것:
- `04-…index.md` "이 교재를 읽는 법": "작성자(첫 검증 독자)도 16주차까지 따라 한 뒤 '시키는 대로 따라 했지만, 이해하고 한 것은 아니었다'고 돌아봤습니다. 그래서 모든 단계를 같은 순서로 씁니다."
- 작성자 경험 상자(1~9주차 전부):
  - `week4` 3 🆘 "작성자 경험: 첫 시안이 '포트폴리오 수준이 아니다'" — 예시 파일도 v1을 버리고 v2로 (Archive — v1 페이지)
  - `week5` 6 ⚠️ "작성자가 실제로 한 실수" — `.env.example`에 진짜 DSN·토큰을 적었다가 커밋 직전 발견
  - `week5` 8 "작성자의 첫 CI 는 빌드에서 실패" — `next/font/google`이 한국어 글꼴 조각 100개 이상을 내려받다 가끔 실패
  - `week6` 3 📌 "테스트가 가정을 바로잡은 순간" — restrict는 23503이 아니라 23001
  - `week6` 5 ⚠️ "시간대 함정 (작성자가 실제로 겪음)" — timestamp → timestamptz(마이그레이션 0002)
  - `week6` 6 "작성자 측정 [실제]: 2026-09-26, Neon PostgreSQL 18.6 — docs/explain.md"
  - `week7` 4 📌 "원격 DB 라 느릴 수 있다" — 대기 10초, 사진 업로드 20초
  - `week8` 5 🆘 "작성자가 겪은 '가끔 실패하는 테스트'" — 정규식 `toHaveURL(/\//)` 문제

---

## 5. 문제 (튜터 설계에 영향)

### A. PLAN.md와 교재가 다른 곳 / 교재 안에서 서로 다른 곳

1. **"N단계"가 세 가지 뜻으로 쓰임.**
   - 과정 단계: "1~3단계", "3단계 당근마켓"(`week7` 3), 시작 페이지 "4단계 · 포트폴리오 프로젝트".
   - 주차 안의 step: `lib/env.ts` 주석 "Sentry 주소 (6단계)", `instrumentation.ts` "(3단계의 zod 검사)", `week5` 3 "1단계에서 말한 '디자인 = 코드' 약속"(→ 5주차 1단계인데 과정 1단계로 읽힘), `sql/week6-stats.sql` "6주차 5단계", `week7` 4 "8주차 5단계에서 공용 도우미로".
   - 페이지 머리말(eyebrow): `week1.html` "1주차 · 4단계 · 기획의 시작", `week5.html` "5주차 · 8단계". 5~9주차는 그 주의 step 수와 같음(8·7·4·5·4). 그런데 **3주차는 step 3개인데 "4단계", 4주차는 step 4개인데 "5단계"** — 1~3주차의 "4단계"는 과정 이름으로도 읽혀 뜻이 정해지지 않음.
2. **시작 페이지 완료 기준(8개) ≠ PLAN 완료 기준(17개).** index에는 PLAN 2(새로고침 유지)·4(API 규칙)·5(EXPLAIN)·7(찜)·8(마감 상태)·9(권한)·14(토큰 이름 일치)가 없고, PLAN 12의 "GitHub Actions로 자동화"도 빠짐. 반대로 index의 "사이트가 멈추면 가동 감시 알림이 온다"는 PLAN 완료 기준에 없음(PLAN 운영 루프·15주차에만).
3. **PLAN 머리 "교재 제작 상태: 기획 확정 / 정답 코드 작성 전"** — 정답 코드·HTML 교재가 이미 있음. 낡은 문구.
4. **PLAN 회고 양식 ≠ 교재 회고 칸.** PLAN "이번 주에 한 것 / 새로 이해한 것 / 막혔던 것과 해결 방법" ↔ 교재 "잘된 것 / 막힌 것 (어디서, 왜) / 다음에 다르게 할 것".
5. **PLAN 상태 관리 지도(99~110행)에 있는 "사용자 설정(기기별) — 쿠키 → `<html data-theme>`, 화면 테마" 줄이 교재 `docs/state-map.md`(5주차 7)에는 없음.** (`templates/README.md`는 ThemeOption을 "14주차 마이페이지"로 적음 → 뒤에 추가되는 것으로 보이나 5주차 문서엔 언급 없음.)
6. **PLAN "피드백 반영" 약속과 교재의 차이** (PLAN 217~224행):
   - "단계마다 … 스스로 확인 질문 1~3개" ↔ 1~9주차 43개 단계 중 **17개 단계에 🤔가 없음**(F 표). 시작 페이지도 "모든 단계를 같은 순서로 씁니다"라고 함.
   - "'예측하고 확인하기' 실습을 넣는다" ↔ 1~9주차에 **0개**("예측" 단어 없음).
7. **PRD 예시(`03-prd.md`)와 코드 규칙 차이.**
   - C-2 "후원이 1건이라도 있으면 목표 금액·마감일은 수정 불가" ↔ `week7` 3 "결제 완료 후원이 있으면 두 칸을 잠급니다 (hasPaidFunding)", 코드도 `eq(funding.status, "paid")`만(`lib/queries/projects.ts`).
   - C-4 "판매된 리워드는 금액 수정 불가" ↔ `week8` 2 "이 리워드로 들어온 후원(결제 대기 포함)이 있는가 → 있으면 금액 변경·삭제 불가". 프로젝트는 paid만, 리워드는 pending 포함 — 기준이 서로 다름.
8. **금액 CHECK**: PLAN "CHECK amount > 0", `07-data-model.md` ③ "정수(원 단위) + CHECK (amount > 0)" ↔ 코드 `funding_amount_check … between 1000 and 1000000`(`week6` 2).
9. **ADR 파일**: `04-adr.md` "결정 1개 = 파일 1개(`adr/001-제목.md`)", ADR-004 날짜 "(4단계 5주차)" ↔ 정답 저장소 `docs/adr/`에는 `005-db-driver.md`만 있음(HEAD도 같음). 5주차 교재에 ADR-004를 쓰는 단계 없음(state-map 끝에 "관련 결정 기록: ADR-004"만).
10. **인터뷰 정리 예시(`02-…example.md`)의 설계 영향 "후원 폼 입력칸 최소화(금액·메시지만)"** ↔ PLAN·PRD의 3단계 후원(배송지 포함). `week1` 4 표는 "입력칸 최소화 + 퍼널"로 바꿔 옮김. 가상 예시지만 범위와 어긋나는 문장.
11. **`week2` 1 🔁 "앞으로 16주 동안 범위를 판단할 기준"** — 과정은 20주(2주차 이후 18주). 16주 과정 시절(커밋 `bd592fe` "4단계를 16주로 확장") 문구로 보임.
12. **경쟁 서비스**: PLAN·`week1` "텀블벅·와디즈·킥스타터" ↔ 시작 페이지 목차 "텀블벅·와디즈 분석".
13. **PR 양식 차이(작음)**: `05-pr-checklist.md`의 CI 항목 "(코드 검사·타입 검사·테스트·빌드)", 동작 항목 "네트워크 실패" ↔ 교재·정답 `.github/pull_request_template.md`는 "흐름 테스트" 추가, "네트워크 실패" 빠짐.
14. **Figma 예시 시안 수**: `week4` 3 "Screens: 모바일 14개 + 데스크톱 3개 + 다크 모드 2개" ↔ `templates/README.md` "모바일 14개(M14 마이페이지 — 14주차 추가)" — 4주차에 보는 예시 파일에 이미 14주차 화면이 들어 있음.
15. **프로젝트 이름**: 교재 `my-moa` ↔ 정답 폴더·`package.json` name `04-tumblbug-mvp`. 비교할 때 경로 접두어를 빼야 함.

### B. 교재 코드와 `projects/` 정답·태그가 다른 곳

교재 코드 블록 62개를 해당 태그 파일과 비교한 결과 **코드 내용은 전부 일치**(전체 일치 27개, 발췌 35개는 정답에 그대로 포함). 주차별: 5주차 16(전체 11), 6주차 14(4), 7주차 12(5), 8주차 9(3), 9주차 11(4). 경로 없는 4개 블록은 양식을 줄여 옮긴 것(1주차 기록 양식은 인용 줄 `"..."` 2개 → 1개, 2주차 ADR 양식은 절 제목을 한 줄씩으로 압축) — 내용 차이는 없음. 대신 아래를 알아야 함.

1. **ADR-005가 태그 시점의 틀린 문장을 보여 줌.** `week6` 1 ADR-005 결과: "미들웨어(Edge)에서는 DB에 직접 붙지 않는다 (쿠키만 확인) — Edge에서는 TCP 연결을 못 쓰기 때문". 커밋 `b0d8391`("ADR-005 proxy 실행 환경 설명 바로잡기 (Next.js 16은 Node.js)", week7-step4와 week8-step1 사이)이 정답 파일을 "proxy.ts(Next.js 16, 옛 미들웨어)는 Node.js에서 돌아 DB에 붙을 수는 있지만, 공식 권장대로 가볍게 쿠키만 확인…"으로 고쳤으나, 교재는 `tumblbug-week6-step1` 블록이라 옛 문장 그대로. 학습자 ADR이 정답 HEAD와 다르게 됨. (Next.js 16 proxy 실행 환경의 공식 문서 원문은 이번에 확인 못 함)
2. **태그 = 교재 단계.** 5주차 step1~8, 6주차 1~7, 7주차 1~4, 8주차 1~5, 9주차 1~4 — 교재 단계 수와 태그 수가 같고 커밋 메시지도 "N주차 M단계". 1~4주차는 태그 없음. 태그는 한 줄로 이어짐(조상 관계 확인). 사이에 낀 커밋: market-week4-step1..tumblbug-week5-step1 사이 12개(docs 11개 + `b4ffcd2` linktree SQL 1개), week5-step8..week6-step1 사이 1개(`14ff22a`, docs만), week7-step4..week8-step1 사이 1개(`b0d8391`, 위 B-1). 비교는 `-- projects/04-tumblbug-mvp`로 좁혀야 함.
3. **교재가 보여 주지 않지만 태그에서 생기거나 바뀌는 파일이 많음.** 28개 태그에서 바뀐 파일 187개(drizzle/meta·lock 제외) 중 그 단계 교재 블록에 없는 파일 127개. 자동 생성(`drizzle/000N_*.sql`, `db/auth-schema.ts`, package.json)을 빼도 학습자가 직접 써야 하는 파일이 다수 빠짐. 대표:
   - 5주차: `app/page.tsx`(5주차 4 e2e가 이 화면의 h1 "작은 응원이 모여 창작이 돼요"를 확인), Badge·ProgressBar·Chip·Field와 CSS 모듈, `app/design-system/page.tsx`(5주차 2 ✅ 대상), `lib/format.ts`·`format.test.ts`(5주차 3 ✅ "env·format·tokens"), `vitest.config.mts`, `app/debug/sentry/*`(5주차 6 ✅ 대상), `sentry.server/edge.config.ts`, `instrumentation-client.ts`, `app/global-error.tsx`.
   - 6주차: 고친 `lib/env.ts`(serverEnv·DATABASE_URL·BETTER_AUTH_SECRET), `drizzle.config.ts`, `lib/auth.ts`(7주차에야 보여 줌), `lib/categories.ts`, `tests/setup-env.ts`, `scripts/run-sql.mts`, `sql/week6-bulk*.sql`, timestamptz 바꾼 `db/schema.ts`.
   - 7주차: 로그인·가입 페이지와 폼, `AppHeader`·`Logo`, `app/api/auth/[...all]/route.ts`, 프로젝트 만들기·수정 페이지와 `ProjectForm`, `lib/dates.ts`, `lib/queries/projects.ts`(hasPaidFunding).
   - 8주차: `RewardForm`·`RewardManager`, 홈·목록·상세 페이지 전부와 CSS, `RewardCard`, `e2e/browse.spec.ts`.
   - 9주차: `lib/validation/api-list.ts`, 바뀐 `app/projects/page.tsx`·`app/layout.tsx`(QueryProvider 감싸기).
   → 교재만으로는 ✅를 통과할 수 없는 단계가 있음. 교재 본문에 "이 단계 나머지 파일은 태그에서 가져오라"는 안내는 없고, 태그 안내는 시작 페이지 한 줄("주차별 git 태그(예: tumblbug-week11-step2)")뿐.
4. **`package.json` scripts를 교재가 보여 주지 않음**: `typecheck`(5주차 1 태그부터 있음, CI가 `npm run typecheck` 호출), `test`·`test:e2e`, `db:generate`·`db:migrate`·`db:seed`·`db:sql`. create-next-app 기본 scripts에 typecheck가 있는지는 확인 못 함.
5. **설치 명령에 `--save-exact` 없음**: 교재 `npm i zod@4.6.5` 등 ↔ 정답 package.json은 모두 고정 값(`"zod": "4.6.5"`), 저장소에 `.npmrc` 없음. 학습자 package.json에는 `^`가 붙어 diff에 나올 것으로 보임(실행해 보지는 않음). `@types/node@22` → 정답 `22.20.4`.
6. **발췌 블록이 많아(35개) 그대로 붙이면 동작하지 않는 곳**: 예) `tests/tokens.test.ts`(import·readVariables 없음), `constraints.test.ts`(makeUser·makeProject·expectRejected 없음), `app/actions/auth.ts`(readForm·toFieldErrors·toMessage 없음), `lib/blob.ts`(`import { put }`·`server-only` 없음).
7. 태그 이름: 이 범위는 모두 `tumblbug-` 접두어. 16~20주차는 `week16-step1`처럼 접두어 없음(`tutorial/README.md`가 밝힘) — 튜터가 태그를 찾을 때 두 형식을 다 봐야 함.

### C. 원 서비스 이름·로고를 학습자 화면에 쓰게 하는 곳

- **학습자 화면: 없음.** 화면·탭 제목은 "모아"(`app/layout.tsx` title "모아 — 작은 응원이 모여 창작이 돼요"), 로고는 Lucide `Plus` + "모아"(`components/layout/Logo.tsx`, 주석 "예시 브랜드 '모아'"). tumblbug-week9-step4에서 `텀블벅|tumblbug|와디즈|wadiz`를 `git grep`한 결과 화면 코드에는 없음.
- 원 서비스 이름이 남는 곳(화면 밖): 개발 DB 이름 `tumblbug_dev`(`week6` 1), CI DB `tumblbug_test`, 교재 제목 "모아(텀블벅 클론)", 정답 폴더 `04-tumblbug-mvp`, 3단계 링크 "← 3단계 당근마켓 미니".
- `week1` 1: 원 서비스 화면 캡처를 "4주차 디자인 때 다시 씁니다" — 캡처를 참고만 하는지, 시안에 넣는지 안내 없음.
- 주요 색 `--color-primary: #c8342a`(빨강)가 원 서비스 색과 비슷한지는 확인 못 함.
- 시드 데이터는 가상 창작자(오늘의공방·흙과불·골목사진관 등)와 Unsplash 사진. 로고·이미지 파일은 `public/`에 없음.

### D. 비밀 값처럼 보이는 실제 값

- 진짜 비밀 값은 찾지 못함: tumblbug-week5-step1~week9-step4 모든 태그에 `.env*`(example 제외) 파일 없음, `npg_`·`@ep-`·`sntrys_`·`vercel_blob_rw_…`·실제 Sentry DSN·토스 키 모양 문자열 없음(`git grep`).
- 비밀 값 모양의 **가짜·테스트 값**(비밀 값 검사 도구가 경고할 수 있음):
  - 시드 계정 비밀번호 `moa-dev-1234` — `week6` 4 코드와 ✅, `week7` 1 🆘 "(…@seed.moa.test / moa-dev-1234)", `week8` 5 `e2e/helpers.ts`.
  - CI 값 `BETTER_AUTH_SECRET: ci-only-secret-not-used-anywhere-else-000`, `POSTGRES_PASSWORD: postgres`, `DATABASE_URL: postgresql://postgres:postgres@localhost:5432/tumblbug_test` — `week6` 1. 교재가 "진짜 비밀값이 아니다"라고 밝힘.
  - 테스트용 가짜 DSN `https://abc@o1.ingest.sentry.io/1` — `week5` 3 `lib/env.test.ts`.
  - 정답 `lib/env.test.ts`의 `postgresql://user:pw@localhost:5432/tumblbug_test`(교재엔 없음).
- 공개 링크: `templates/README.md`·`week3.html`의 Figma 파일 주소(파일 키 포함). 비밀 값은 아님.

### E. 강사·수업을 전제한 곳 (혼자 학습자가 막히는 곳)

- **"강의" 전제 문장**: `04-…index.md` "📌 17~20주차는 강의 뒤에 여러분이 직접", 목차 "운영·개선 (17~20주) — 강의 뒤 직접", 완료 기준 "(강의 뒤)". PLAN 176행도 "학습자가 강의 뒤에 직접". 혼자 학습자에게는 "강의"가 무엇인지 없음. 강사를 직접 부르는 문장은 없음.
- **다른 사람이 꼭 필요한 과제**
  - 1주차: 인터뷰 3~5명(창작자 2~3 + 후원자 2~3). 🆘에 대안 있음("끝까지 못 찾으면 후원자 4~5명으로 하고, 그 한계를 PRD 에 적습니다").
  - 4주차 4: 사용성 테스트 3명. 대안 없음.
  - 2주차 PRD ✅ "목표마다 근거(인터뷰 인용)" — 1주차 인터뷰를 못 하면 막힘.
- **혼자 PR**: `week5` 5 "코드 리뷰어가 없는 1인 프로젝트에서 특히 중요" — 셀프 리뷰로 대신하게 안내함(좋음).
- **기록이 튜터가 읽을 수 없는 곳에 남음**: 회고·체크박스는 교재 페이지 `localStorage`(`tutorial/app.js` "체크박스/회고 메모를 브라우저(localStorage)에 저장"). 인터뷰 기록·PRD·ADR·흐름도·시안은 "내 기획 폴더"·Figma에 남는데, 그 폴더 위치가 정해져 있지 않음(G-14).
- **Figma 계정·예시 파일**: 3·4주차 전부 Figma 전제. 예시 파일이 열리지 않으면 대체 경로는 "종이에 그려서 사진"(3주차 1 🆘)뿐, 4주차 토큰·컴포넌트는 Figma 없이 할 방법 안내 없음.

### F. 이해 확인 장치(질문·예측하기)가 없는 주차·단계

모든 주차에 🤔(답 펼치기형)가 1개 이상 있음. 하지만 단계 단위로는 43개 중 17개에 없음, "예측하고 확인하기"는 0개.

| 주차 | 🤔 있는 단계 (질문 수) | 🤔 없는 단계 | 판단 |
|---|---|---|---|
| 1주차 | 1(1), 4(2) | 2 인터뷰 준비, 3 인터뷰 하기 | 실제 인터뷰 단계에 확인 없음 |
| 2주차 | 2(1), 3(1), 4(1) | 1 PRD | PRD 단계 확인 없음 |
| 3주차 | 1(1), 3(2) | 2 와이어프레임 | |
| 4주차 | 2(1), 4(2) | 1 토큰, 3 시안 | |
| 5주차 | 1·2·3·6·7(각 1) | 4 Playwright, 5 CI, 8 CI 실패 | CI(처음 나오는 PR 흐름)에 확인 없음. 3의 "일부러 실패시키기"는 결과를 미리 알려 줌 |
| 6주차 | 1·2·5·6·7(각 1) | 3 제약 테스트, 4 시드 | 6 인덱스 전후는 작성자 숫자를 먼저 보여 줘 예측형 아님 |
| 7주차 | 1·2·3(각 1) | 4 흐름 테스트 | |
| 8주차 | 1(1), 4(1) | 2 리워드, 3 목록 SQL, 5 테스트 안정화 | 가장 어려운 "규칙 두 곳 감시"(3)에 확인 없음 |
| 9주차 | 1(1), 3(1) | 2 요청 수 제한, 4 흐름 테스트 | |

- 모든 🤔는 답이 바로 아래 펼침에 있어, 학습자가 설명했는지 확인할 장치는 없음(튜터가 대신할 자리).
- 회고 칸은 매주 있음(5주차부터 "그림의 어느 부분이었나?" 추가).

### G. 깨진 안내, 낡은 화면 안내, 빠진 단계

1. **교재만으로 따라 할 수 없는 단계가 많음** — B-3·B-4 참고. 특히 ✅ 확인 대상 화면(`/design-system`, 첫 화면 h1, `/debug/sentry`, 로그인·가입 화면, 홈·목록·상세)의 코드가 교재에 없음. 태그에서 가져오라는 단계별 안내도 없음.
2. **6주차 ✅ "홈에 예시 프로젝트 8개"는 6주차에 확인 불가.** tumblbug-week6-step4~week7-step4의 `app/page.tsx`는 "5주차 1단계: … 임시 첫 화면. 8주차에 … 진짜 홈 화면으로 바꾼다". 프로젝트 카드는 8주차 4부터 보임. ("(7주차부터)"는 로그인에만 붙어 있음)
3. **`BETTER_AUTH_SECRET` 안내 없음.** tumblbug-week6-step1의 `lib/env.ts`는 `BETTER_AUTH_SECRET`을 32자 이상 필수로 검사하고, `drizzle.config.ts`도 `parseEnv(process.env)`를 부름 → 값이 없으면 `drizzle-kit generate`부터 멈출 것으로 보임(실행해 보지는 않음). 교재 6주차 1은 `DATABASE_URL`만 말하고, 비밀키 만드는 명령은 정답 `.env.example`에만 있음. 7주차 1 "인증 설정은 6주차에 표를 만들면서 이미 두었습니다"도 6주차 교재엔 없는 내용.
4. **Better Auth 표(`db/auth-schema.ts`) 만드는 명령 없음.** 정답 `db/schema.ts` 주석 "Better Auth CLI가 만든 auth-schema.ts". 교재·저장소 어디에도 CLI 명령이 없음(`git grep 'auth@\|auth generate'` 결과 없음). 2·3단계는 `npx auth@1.7.6 generate …`를 보여 줬음.
5. **Neon `tumblbug_dev` 만드는 법이 모호.** "Neon 에서 tumblbug_dev DB 를 만들고" — 새 프로젝트인지, 프로젝트 안 Database 추가인지 없음(`.env.example`은 "Neon → Connect → Database: tumblbug_dev"). 시드 안전장치가 DB 이름 끝 `_dev`를 검사하므로 이름이 틀리면 시드가 멈춤.
6. **Vercel Blob 저장소·토큰 안내 없음(7주차 3).** "3단계 당근마켓의 사진 업로드와 같은 흐름"뿐. 4단계용 저장소를 새로 만드는지, 3단계 저장소를 쓰는지 없음. `.env.example`에도 `BLOB_READ_WRITE_TOKEN` 없음. 토큰이 없으면 사진 업로드 e2e는 `test.skip(!hasBlob, "BLOB_READ_WRITE_TOKEN 이 없어서 건너뜀")`으로 조용히 건너뜀(`e2e/projects.spec.ts`).
7. **빠진 설치 명령**: `lucide-react`(5주차 2 🆘에만), `@vercel/blob`·`server-only`(7주차 3, 정답 package.json엔 있음).
8. **빠진 마이그레이션 명령**: 6주차 5 timestamptz(0002), 6주차 6 인덱스(0003), 9주차 2 rate_limit(0004) — `drizzle-kit generate`·`db:migrate`를 하라는 줄이 없음.
9. **6주차 6 인덱스 전후 비교 순서가 없음.** "대량 데이터 넣기 → 전 측정 → 인덱스 추가·마이그레이션 → 후 측정 → 정리" 순서가 글로 없음. 또 ② 쿼리에 필요한 `funding_project_status_idx (project_id, status)`는 교재 "추가한 인덱스" 블록에 없음(`docs/explain.md`에만) → 교재대로면 ② 결과가 작성자 표와 다를 것으로 보임(실행해 보지는 않음).
10. **5주차 5 GitHub 저장소 만들기·브랜치·PR 여는 법 없음.** PLAN 표는 1~3단계를 "한 줄기로 바로 커밋"이라 하므로 PR은 처음. "브랜치 → 커밋 → push → PR 을 열면"만 있음. 6주차 이후 단계마다 브랜치·PR을 하라는 안내도 없음(PLAN "기능마다 브랜치 → PR").
11. **5주차 7 상태 관리 지도에 ✅ 상자 없음**, 6주차 3에 🗺️·💡 없음. 8주차 2·3은 남의 프로젝트에 리워드 붙이기 조작을 확인하는 절차 없음(코드엔 `requireMyProject`).
12. **화면 안내가 바뀔 수 있다고 교재가 인정**: `week4` 1 🆘 "메뉴 이름은 Figma 업데이트로 바뀔 수 있어요", Sentry "Settings → Projects → (프로젝트) → Client Keys (DSN)"(`.env.example`), Neon "Connect … Connection pooling". 현재 화면과 맞는지 확인 못 함. 꼬리 "마지막 검증: 2026-09-30"(index는 2026-09-29).
13. **ADR-005의 낡은 설명(Edge·TCP)** — B-1.
14. **"내 기획 폴더" 위치가 없음.** `week1` 2 "내 기획 폴더에 복사해서 씁니다", `templates/README.md` 같음. `my-moa`는 5주차에 생기고, 정답의 `docs/adr/`에는 005만 있음 → 1~4주차 산출물(인터뷰 기록·PRD·ADR 001~004·ERD)을 어디에 두는지 정해지지 않음.
15. **양식 링크**: 1~9주차 HTML이 링크하는 양식은 01·02·03·04·07뿐(1~3주차). 5주차 PR 템플릿은 `05-pr-checklist.md`를 링크하지 않고, 6주차 3 "템플릿 07-data-model.md ③"은 글자만 있고 링크 없음. 4주차에는 Figma 예시 파일 링크가 없음(3주차에만).
16. **흐름 테스트가 개발 DB(Neon)를 직접 씀**: `week9` 4는 개발 DB에 프로젝트 30개를 넣고 지움, `week7` 4는 사진을 실제 Blob에 올림. 테스트가 중간에 멈추면 데이터가 남을 수 있다는 안내·정리 방법은 없음(사진 업로드 테스트만 "try/finally 로 만든 데이터를 정리" 언급).
