# tumblbug-study 교재 정리 — 4단계(모아, 텀블벅 클론 20주) 가운데: 10~15주차

읽은 것: `tb-text/04-tumblbug-mvp--week10.md` ~ `--week15.md` 전부(6개, 3,860행), `docs/04-tumblbug-mvp/PLAN.md` 전체(HEAD, 229행), `docs/04-tumblbug-mvp/templates/README.md`·`04-adr.md`(ADR-001·003)·`08-incident-review.md`, `docs/04-tumblbug-mvp/tutorial/README.md`·`week10~15.html`(머리말·링크), `projects/04-tumblbug-mvp/`의 태그 시점 파일(.env.example·lib/env.ts·scripts/seed.mts·proxy.ts·playwright.config.ts·ci.yml·vercel.json·lib/likes-api.ts·app/api/funnel/route.ts·scripts/ops-check.mts·docs/deploy.md·docs/operations.md 등), `git tag`(tumblbug-week10-step1 ~ tumblbug-week15-step3, 26개 + `week16-step1`).
코드 대조: 교재 안 `[코드 경로 태그]` 블록 **전부(51개)** 를 스크립트로 `git show <태그>:projects/04-tumblbug-mvp/<경로>`와 비교했습니다. 이 범위에는 경로·태그가 없는 블록이 없습니다. 태그마다 바뀐 파일과 교재 블록의 대응은 `digest-scripts/tagfiles4.py`(결과 `tagfiles4.txt`)로 셌습니다. 결과는 5절 B에 있습니다.
범위 밖: 1~9주차·16~20주차 교재, `.env` 파일(열지 않음), 외부 서비스 화면(토스·Vercel·Neon·Sentry·UptimeRobot — 가입·로그인하지 않음), 코드 실행(테스트·빌드를 돌리지 않음).

---

## 4단계 모아 (10~15주차)

### 1. 주차별 표

활동 종류: 기획 / UX / 디자인 / 구현 / 배포 / 운영 / 회고. 10~13주차는 **태그 step 번호 = 교재 단계 번호**, 14·15주차는 **다름**(5절 B-1).
"이해 확인 장치"의 🤔 = "스스로 확인"(질문을 펼치면 답이 나옴, 답을 적는 칸·채점은 없음).

| 주차 | 활동 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 이해 확인 장치 |
|---|---|---|---|---|---|---|---|---|
| 10주차 1 후원 스토어·단계 규칙 | 구현 | `tumblbug-week10-step1` | `lib/funding/rules.ts`, `lib/funding/store.ts` | Zustand, persist(sessionStorage — 배송지 때문에 localStorage 안 씀), 순수 함수 | `npm install zustand@5.0.15`, `npx vitest run lib/funding/rules.test.ts`(테스트 파일 코드는 교재에 없음) | — | 규칙 테스트 통과, `npm run typecheck` | 🤔 2개 |
| 10주차 2 세 단계 화면 | 구현 | `tumblbug-week10-step2` | `app/projects/[id]/fund/page.tsx`, `FundFlow.tsx`, `RewardStep.tsx`(일부). ShippingStep·ConfirmStep·Steps·QuantityStepper는 코드 없음 | 단계는 주소(`?step=`), 선택은 스토어, `useIsClient`(hydration), push vs replace | — | — | supporter_kim 로그인 → 리워드→배송지→확인, 새로고침 유지, `?step=3` → 1단계, 배송 없는 리워드는 2단계 건너뜀 | 🤔 1개 |
| 10주차 3 결제 직전 서버 검사 | 구현 | `tumblbug-week10-step3` | `lib/validation/funding.ts`, `lib/funding/quote.ts`, `app/actions/funding.ts`(checkFunding) | zod = 모양, quoteFunding = DB 기준 검사, 서버가 총액 다시 계산 | `npx vitest run tests/db/quote.test.ts` | — | DB 테스트 7개(정답 `it` 7개 직접 셈) | 🤔 2개 |
| 10주차 4 후원 흐름 테스트 | 구현 | `tumblbug-week10-step4` | `e2e/fund.spec.ts` | `role="group"`+이름으로 하나만 찾기 | `npx playwright test e2e/fund.spec.ts` | — | 휴대폰·데스크톱 5개 통과 | 없음 |
| 10주차 회고 | 회고 | — | — | — | — | 회고 3칸 | — | 회고 칸 |
| 11주차 1 결제 시작 | 구현 | `tumblbug-week11-step1` | `startFunding`·`cancelFunding`, `ConfirmStep.tsx`(결제 부분) | 결제창 전에 결제 대기(pending) 후원 저장, 결제위젯, 필요할 때만 배송지 저장 | `npm install @tosspayments/tosspayments-sdk@2.8.1`, 토스 개발자센터 테스트 키 2개 → `.env.local` | — | 위젯·약관이 그려지고 버튼이 켜짐, 결제창을 닫으면 DB 후원이 failed | 없음 |
| 11주차 2 결제 승인 | 구현 | `tumblbug-week11-step2` | `lib/reward-stock.ts`, `lib/funding/confirm.ts`(발췌), `fund/success/page.tsx`(일부) | 주문 선점(payment_key) + 조건부 차감을 한 트랜잭션, 토스 승인은 트랜잭션 밖, 가짜 토스 주입 | `npx vitest run tests/db/confirm.test.ts`, **직접 테스트 결제 1건**(결제창 인증은 직접) | — | 10명 동시 → 1명, 같은 주문 두 번 → 승인 한 번, 품절·금액 조작 → 토스 안 부름 | 🤔 2개 |
| 11주차 3 토스 웹훅 | 구현 | `tumblbug-week11-step3` | `lib/funding/webhook.ts`, `app/api/webhooks/toss/route.ts` | 웹훅, 멱등성, 알림을 믿지 말고 결제 조회, "처리 다음에 기록" | `npx vitest run tests/db/webhook.test.ts` (웹훅 등록은 "배포 뒤") | — | 같은 알림 한 번만, 가짜 DONE 무시, 끝난 후원 그대로, 조회 실패 → 500 | 🤔 1개 |
| 11주차 4 내 후원 내역 | 구현 | `tumblbug-week11-step4` | `lib/queries/fundings.ts` (화면 `app/me/fundings/page.tsx` 코드 없음) | DB 상태 → 화면 말(확인 중·결제 완료·실패) | — | — | `/me/fundings`에 방금 후원이 "결제 완료", 닫은 결제는 안 보임 | 없음 |
| 11주차 5 결제 흐름 테스트 | 구현 | `tumblbug-week11-step5` | `e2e/payment.spec.ts`(앞부분) | DB에 결제 대기 후원을 직접 넣어 "돌아온 순간"을 흉내 | `npx playwright test e2e/payment.spec.ts` | — | 금액 조작·남의 주문·취소·내역·웹훅 400/200. 진짜 토스 테스트는 키 있을 때만 | 없음 |
| 11주차 회고 | 회고 | — | — | — | — | 회고("그림의 어느 조각이었나?") | — | 회고 칸 |
| 12주차 1 찜 API | 구현 | `tumblbug-week12-step1` | `app/api/likes/route.ts`, `app/api/likes/[projectId]/route.ts` (import하는 `lib/likes-api.ts`·`lib/queries/likes.ts`·`lib/validation/likes.ts` 코드 없음) | Route Handler GET·POST·DELETE, 201 vs 200(두 번 보내도 같은 결과) | `npx vitest run tests/db/likes.test.ts` | — | 두 번째 찜 "이미 있음", 로그인 없이 401, 잘못된 번호 400 | 없음 |
| 12주차 2 찜 버튼·토스트 | 구현 | `tumblbug-week12-step2` (ToastProvider 블록만 `step5`) | `lib/likes-key.ts`, `lib/likes-client.ts`, `LikeButton.tsx`, `app/layout.tsx`(일부), `ToastProvider.tsx` | useMutation 낙관적 업데이트(onMutate·onError·onSettled), HydrationBoundary, React Context | — | — | 카드 하트 즉시 + 헤더 ♡ +1, 상세 하트·개수, 로그아웃 상태 → 로그인 화면 | 🤔 2개 |
| 12주차 3 내 찜 | 구현 | `tumblbug-week12-step3` | `app/me/likes/page.tsx`, `LikedProjectGrid.tsx` | 서버 목록을 같은 캐시로 다시 거르기 | — | — | 취소하면 카드가 바로 사라지고 헤더 −1 | 없음 |
| 12주차 4 스튜디오 새 후원 | 구현 | `tumblbug-week12-step4` | `components/studio/RecentFundings.tsx` (`/api/projects/[id]/fundings`·`app/studio/page.tsx`·`lib/queries/studio.ts` 코드 없음) | refetchInterval, initialData, "결제 완료 시각"으로 새 후원 판단, Context 값 `useMemo` | — | — | ohneul_workshop 스튜디오 + 다른 브라우저 테스트 결제 → 15초 안·토스트 한 번 | 🤔 1개 |
| 12주차 5 흐름 테스트·prefetch | 구현 | `tumblbug-week12-step5` | `e2e/likes.spec.ts`(발췌), `HeaderLikes.tsx` | `page.route`로 실패 만들기, 운영 빌드 Link prefetch | (✅ 안에) `npx playwright test e2e/likes.spec.ts` | — | 로그인 안내·API 401/400/403·네 곳 동시 반영·되돌림·스튜디오 15초 | 없음 |
| 12주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 13주차 1 창작자 대시보드 | 구현 | `tumblbug-week13-step1` | `lib/queries/dashboard.ts`, `app/studio/page.tsx`(일부) (`Dashboard.tsx` 코드 없음) | 합계를 저장하지 않고 SQL 집계, 한국 시간으로 날짜 자르기, generate_series, Promise.all, `?project=` | `npx vitest run tests/db/dashboard.test.ts` | — | `/studio` 숫자·14일 막대·리워드별·후원자·배송지 표, 칩 → `?project=` 유지 | 🤔 1개 |
| 13주차 2 관리자 | 구현 | `tumblbug-week13-step2` | `app/actions/admin.ts`, `app/admin/page.tsx`(일부) (`lib/queries/admin.ts` 코드 없음) | 서버 액션도 직접 부를 수 있다 → `requireAdmin`, 404로 숨기기, revalidatePath | (체크박스에 "DB 테스트"가 있으나 명령 없음) | — | moa_admin 숨기기·다시 보이기, 일반 계정 404, 실패 이유별 개수 | 없음 |
| 13주차 3 예약 작업 | 구현 | `tumblbug-week13-step3` | `lib/cron/daily.ts`, `app/api/cron/daily/route.ts`, `vercel.json` | Vercel Cron(15:00 UTC = 한국 0시), `CRON_SECRET` Bearer, 멱등 | `node -e "…randomBytes(24)…"` → `.env.local`의 `CRON_SECRET`, `npx vitest run tests/db/cron.test.ts` | — | DB 테스트 5가지, 비밀값 없이 401(설정 전 500) | 🤔 1개 |
| 13주차 4 로딩·빈 화면·에러·404 | 구현 | `tumblbug-week13-step4` | `EmptyState.tsx`, `app/error.tsx` (loading·not-found·Skeleton 코드 없음) | Next.js 규칙 파일, 오류 번호(digest)만 보여 주기 | — | — | Slow 4G 뼈대, 찜 없는 계정 빈 화면, `/debug/sentry?throw=render` | 없음 |
| 13주차 5 흐름 테스트·스트리밍 404 | 구현 | `tumblbug-week13-step5` | `app/projects/(list)/loading.tsx` | 스트리밍이 200을 먼저 보냄, 라우트 그룹 | `npx playwright test e2e/ops.spec.ts e2e/browse.spec.ts` (ops.spec 코드 없음) | — | 대시보드·남의 대시보드 불가·숨기기·비밀값·없는 주소 404 | 🤔 1개 |
| 13주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 14주차 1 배포 준비 | 배포 | 블록: `vercel.json`@`tumblbug-week14-step1`, health·smoke@`step2`(둘 다 step1에서 생기고 step2에서 안 바뀜) | `vercel.json`(`deploymentEnabled: false`), `app/api/health/route.ts`, `e2e/smoke.spec.ts` | CI vs CD, 연기 테스트, 배포된 commit 확인 | — | — | **✅ 상자 없음** | 없음 |
| 14주차 2 cd.yml 읽기 | 배포 | `tumblbug-week14-step3` (= PR #1 합치기) | `.github/workflows/cd.yml`, `lib/env.ts`(일부, 빌드 중 검사 건너뛰기) | job 4개, `DEPLOY_ENABLED` 스위치, 마이그레이션 먼저, 빌드 때 Secret 값 없음 | — | — | **✅ 상자 없음**(체크: "설명할 수 있다") | 🤔 2개 |
| 14주차 3 Neon·Vercel 설정 | 배포 | 태그 없음 | Neon `moa-prod`(Postgres 18, Singapore) + 주소 2개, Vercel 환경 변수 7개, Blob 연결, Bypass, ID 2개, 토큰 | Secret vs Config, 팀 ID(team_…) | 웹 콘솔 설정만 | — | **✅ 상자 없음** | 없음 |
| 14주차 4 GitHub 설정 | 배포 | 태그 없음 | Secrets 6개, Variables 3개 + `DEPLOY_ENABLED`, Environment `production` | GitHub Environments | 웹 설정만 | — | **✅ 상자 없음** | 없음 |
| 14주차 5 첫 파이프라인 | 배포 | 태그 없음 | 브랜치 → PR → 미리보기 → 합치기 → 운영 | — | PR·합치기, 운영 사이트 가입 → Neon `moa-prod` SQL Editor에서 `update "user" set role = 'admin' …` | (작성자 기록 [실제]) | 체크: 댓글·health commit·브랜치 삭제. ✅ 상자 없음 | 🤔 1개 |
| 14주차 회고 | 회고 | — | — | — | — | 회고("그림의 어느 단계였나?") | — | 회고 칸 |
| 15주차 1 퍼널 기록 | 운영 | `tumblbug-week15-step1` | `lib/funnel.ts`(기록 부분), `TrackFunnel.tsx` | 익명 방문자 쿠키 `moa-vid`, 결제 요청·완료는 서버가 기록, ON CONFLICT DO NOTHING | (마이그레이션 명령 없음 — 5절 G-6) | — | ✅ 상자 없음 | 없음 |
| 15주차 2 운영 점검 | 운영 | `tumblbug-week15-step2` | `lib/ops/checks.ts` | "조용히 어긋난 데이터"를 SQL로 찾기(재고·결제 상태·예약 작업·오래된 대기) | `npm run ops:check`(스크립트 코드 없음), Neon SQL Editor에 `sql/week15-ops.sql` | — | ✅ 상자 없음(체크: 퍼널 + 점검 4가지 ✅) | 없음 |
| 15주차 3 매일 아침 자동 점검 | 운영 | `tumblbug-week15-step3` | `.github/workflows/ops-check.yml` | 예약 실행(22:00 UTC), 실패 메일 = 알림, 운영 DB 주소는 내 컴퓨터에 두지 않음 | Actions → Ops check → Run workflow | — | 초록불, 로그에 점검·운영 퍼널 | 없음 |
| 15주차 4 Sentry 알림 | 운영 | 태그 없음. 고친 코드 블록은 **`week16-step1`** | Sentry 알림 규칙, `db/pool.ts`, `tests/db/pool.test.ts` | 새 이슈 + 재발 알림, Resolve, `pool.on("error")` | Sentry 웹 설정, 운영 주소 `/debug/sentry?throw=render` | — | 확인 절차(History·메일)는 있으나 ✅ 상자 없음 | 🤔 1개 |
| 15주차 5 가동 감시 | 운영 | 태그 없음 | UptimeRobot 감시(5분, `/api/health`) | Sentry로 부족한 이유(서버가 멈추면 에러도 못 보냄) | **UptimeRobot 가입** | — | 감시 화면 Up, 5분 간격 | 없음 |
| 15주차 6 백업·복구 연습 | 운영 | 태그 없음 | Neon 과거 시점 브랜치 `restore-drill` | 복구해 본 적 없는 백업은 백업이 아니다, 일부 줄만 되살리기 | Neon 운영 프로젝트 SQL Editor·New Branch·삭제 | 장애 회고 양식에 "연습" 기록 | 작성자 기록만, ✅ 상자 없음 | 없음 |
| 15주차 7 토스 웹훅 등록 | 운영 | 태그 없음 | 토스 개발자센터 웹훅 등록 | 공용 테스트 키의 한계 | 토스 개발자센터 → 웹훅 → 등록 | — | ✅ 상자 없음 | 없음 |
| 15주차 회고 | 회고 | — | — | — | — | 회고("막힌 것"만, 그림 질문 없음) | — | 회고 칸 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| 배송지(이름·연락처·주소)를 브라우저에 저장 | `04-…week10.md` 1 store.ts 주석 "배송지(이름·연락처·주소)가 들어가므로 공용 컴퓨터에 오래 남지 않게 localStorage 를 쓰지 않는다" | sessionStorage, 주소창에도 넣지 않음(💡). 결제 후 비우기는 정답 `ClearDraft.tsx`(11-2)에만 있음 — 교재엔 없음(5절 A-3) |
| 흐름 테스트용 가짜 배송지 | `04-…week10.md` 4 `fill("서울시 중구 세종대로 1, 101동 101호")`, 연락처 `010-1234-5678` | 이 주소가 실제로 있는 주소인지는 확인 못 함 |
| 배송지를 DB에 저장 | `04-…week11.md` 1 "배송이 필요한 리워드일 때만 배송지를 저장한다 (필요 없는 개인정보는 받지도 두지도 않는다)" | 보관 기간·삭제 안내 없음 |
| 토스페이먼츠 개발자센터 계정·테스트 키 | `04-…week11.md` 1 ".env.local 에 토스 테스트 키 두 개를 넣습니다 (개발자센터 → API 키 → 결제위젯 연동 키)" | 가입 절차 안내 없음. "(값은 여러분의 테스트 키 — 채팅·저장소에 올리지 않기)". 라이브 키(`live_`)는 `lib/env.ts`가 막음(정답 코드 확인) |
| 전자결제 신청 | `04-…week11.md` 1 🆘 "전자결제 신청 전이라 '문서 예제용 공용 키'(test_gck_docs_…)만 보여요" | 신청 조건은 교재에 없음. PLAN 141행 "라이브 결제에는 사업자등록 등이 필요". 공용 키로는 내 웹훅이 안 불림(11-3·15-7) |
| 테스트 결제(결제창 인증) | `04-…week11.md` 2 체크 "직접 테스트 결제 1건 (결제창의 인증 단계는 직접 — 테스트라 실제 청구 없음)", 5 🆘 "자동화 도구나 AI 에게 맡기지 않고 여러분이 직접" | 결제창에 무엇을 입력하는지(카드 정보 등) 안내 없음 — 확인 못 함 |
| 토스 웹훅 알림 원문을 DB에 저장 | `04-…week11.md` 3 `paymentEvent … payload: event` | 원문에 개인정보가 들어 있는지는 확인 못 함 |
| 후원자 이름·**이메일**·배송지를 창작자 화면에 | `04-…week13.md` 1 `listSupporters` "개인정보: 결제 완료 후원만, 그 프로젝트의 창작자에게만" | `supporterEmail`까지 보여 줌. PLAN 권한 표는 "후원자·배송지 보기"(이메일 언급 없음) |
| Vercel Cron + `CRON_SECRET` | `04-…week13.md` 3 | 요금제별 Cron 제한은 교재에 없음 — 확인 못 함 |
| Neon 운영 프로젝트 `moa-prod`·API 키 | `04-…week14.md` 3 "Neon → New Project moa-prod … 지역 Singapore", "계정 → API keys → github-actions" | 무료 요금제 프로젝트 수 제한은 교재에 없음 — 확인 못 함 |
| PR마다 Neon DB 브랜치 | `04-…week14.md` 2 cd.yml 주석 "남겨 두면 무료 사용량을 차지한다", "운영 데이터(개인정보)는 복사되지 않는다" | 무료 한도 숫자는 교재에 없음 |
| Vercel 프로젝트·토큰·Bypass 비밀값·운영 Blob | `04-…week14.md` 3 | Vercel 프로젝트를 만드는(Import) 단계는 교재에 없음(5절 G-3). 토큰 Scope "팀 → All Projects" |
| GitHub Secrets·Environments | `04-…week14.md` 4 "(승인자 지정은 비공개 저장소면 유료 요금제에서만 …)" | 이 범위에서 유료 언급 첫 곳. GitHub 공식 문서는 확인 못 함 |
| Sentry Auth Token(비밀값) | `04-…week14.md` 4 표에 `SENTRY_AUTH_TOKEN` 이름만 | 만드는 법 없음(5절 G-4) |
| 운영 DB에 내 계정(이메일) | `04-…week14.md` 5 "운영 주소에서 가입 → … update "user" set role = 'admin' where email = '내이메일';" | 학습자가 운영 DB에 직접 UPDATE |
| 방문자 쿠키 `moa-vid` | `04-…week15.md` 1 💡 "로그인 계정·IP 와 연결하지 않아요" | 정답: 1년·httpOnly(`lib/funnel.ts`). 정답 `/api/funnel`은 IP로 요청 수 제한(키 `api:funnel:${clientIp}`가 `rate_limit` 표에 남음 — 교재엔 없음). 쿠키 동의 안내 없음 |
| GitHub Actions 실패 메일 | `04-…week15.md` 3 "GitHub 가 저장소 주인에게 실패 메일" | |
| Sentry 알림 메일 | `04-…week15.md` 4 | 시간대 설정(User Settings → Preferences → Timezone) 안내 있음 |
| **UptimeRobot 계정** | `04-…week15.md` 5 "UptimeRobot 가입 … 소식 메일 스위치는 꺼도 됨 … 'Upgrade by …' 유료 홍보 알림은 닫기" | **시작 페이지 계정 목록에 없음**(index 107행). "무료로 되면 Keyword" — 무료 범위는 확인 못 함 |
| Neon 과거 시점 브랜치 | `04-…week15.md` 6 | 무료 요금제에서 되돌릴 수 있는 기간은 교재에 없음 — 확인 못 함 |
| 비용 | 10~15주차에 돈을 내는 단계 없음. 언급: GitHub 승인자(유료), Neon 무료 사용량, UptimeRobot 유료 홍보 | 커스텀 도메인(비용)은 15주차 교재에 없고 `docs/operations.md` 6번에만 |

### 3. PLAN.md 완료 기준 ↔ 교재

PLAN.md `## 완료 기준 (Definition of Done)` 192~208행, 체크박스 17개. 이 표는 03의 "10주차 이후" 칸 중 10~15주차 몫을 채운 것입니다.

| # | PLAN 완료 기준 | 교재 어디서 (10~15주차) | 어떻게 확인 |
|---|---|---|---|
| 1 | 등록 → 목록 → 리워드 선택 → 배송지 → 결제 → 진행률·남은 수량 반영 | 10주차 1~4(리워드·배송지·확인), 11주차 1·2(결제·승인·재고 차감), 11주차 4(내 후원 내역) | 10주차 e2e, 11주차 "직접 테스트 결제 1건", `/me/fundings` "결제 완료". **결제 뒤 상세의 진행률·남은 수량이 바뀌는지 보는 ✅는 없음** |
| 2 | 후원 단계 새로고침 유지, 결제 후 초기화 | 새로고침 유지: 10주차 1(persist)·2(✅)·4(e2e `page.reload()`). 초기화: store 주석 "결제가 끝나면 reset() 으로 비운다 (11주차)"뿐 — 11주차 교재에 없음, 정답 `ClearDraft.tsx`(tumblbug-week11-step2) | 유지 ✅ 있음. 초기화 확인 절차 없음 |
| 3 | 초과 판매 없음(동시 결제 50건 부하 테스트) | 11주차 2 조건부 차감 + 주문 선점 트랜잭션, "남은 1개를 10명이 동시에 → 1명". 50건 부하는 16주차 이후(11주차 🔁 "16주차 k6") | `tests/db/confirm.test.ts` |
| 4 | API 응답 코드 규칙, 요청 수 제한 | 12주차 1(찜 201/200/401/400), 12주차 5(403), 11주차 3·5(웹훅 400/200), 14주차 1(연기 테스트 400·401). 요청 수 제한: 찜(사용자별 30/분)·퍼널(IP별 60/분)은 정답에만, 교재는 `likes-client.ts`의 429 문구뿐 | e2e likes·payment·smoke |
| 5 | 인덱스 전후 EXPLAIN ANALYZE | 이 범위에 없음(6주차에서 끝) | — |
| 6 | Docker·EC2·HTTPS 기록, 리소스 정리 | 16주차 이후 | — |
| 7 | 찜 즉시 반영·실패 시 되돌림 | 12주차 2·3·5 | ✅ 하트·헤더 +1, e2e "서버가 실패하면 하트가 되돌아가고 토스트" |
| 8 | 마감 후 성공/실패, 예약 작업이 DB에 확정 | 13주차 3(`finalizeProjectStatuses`, Vercel Cron), 15주차 2·3(점검 ③ "예약 작업이 돌았나") | `tests/db/cron.test.ts`, 매일 아침 Ops check. 운영에서 Cron이 실제로 도는지 보는 ✅는 없음(13주차 🆘 "배포 뒤 Vercel → Settings → Cron Jobs"만) |
| 9 | 권한 분리(남의 수정 불가, 내 프로젝트 후원 불가, 배송지는 해당 창작자만, 관리자만 숨김) | 내 프로젝트 후원 불가: 10주차 2·3·4. 배송지: 13주차 1(listSupporters) + 13주차 5 e2e "남의 대시보드 불가". 관리자: 13주차 2(`requireAdmin`, 일반 계정 404). 그 밖: 11주차 5 "남의 주문 번호", 12주차 5 "남의 후원 목록 403" | e2e fund·payment·likes·ops |
| 10 | 모든 PR에서 CI 통과 | 계속 유지. 정답은 13주차 5에서 CI에 `CRON_SECRET`, 14주차에서 `ci.yml`을 `workflow_call`로 바꿈 — 교재엔 없음(5절 B-3) | Checks 탭 |
| 11 | CI 통과 코드만 배포, PR 미리보기 주소·DB | 14주차 1~5 | 14주차 5 체크: 미리보기 댓글, 운영 health commit, Neon 브랜치 삭제 |
| 12 | EC2 배포 GitHub Actions 자동화, 롤백 연습 | 16주차 이후 | — |
| 13 | 운영 에러가 Sentry에 기록되고 알림 | 기록: 11주차 3·13주차 3(`captureException`), 13주차 4(`error.tsx`), 14주차(릴리스 기록). 알림: 15주차 4 | 15주차 4 "테스트 이슈 Resolve → /debug/sentry?throw=render → History·메일" |
| 14 | Figma 디자인 시스템과 코드 토큰·컴포넌트 이름 일치 | 코드 주석으로만: "Figma M04~M06"(10주차), "Figma LikeButton: Default / Liked"(12주차), "Figma State/Empty"(13주차) | 비교 테스트 없음 |
| 15 | 실제 창작자 1명 운영, 개선 전후 지표 | 16주차 이후 (재료: 15주차 1 퍼널, 15주차 2 `ops:check` 퍼널 출력) | — |
| 16 | 케이스 스터디(상태 관리 도구 선택 이유 포함) | 16주차 이후 (재료: 10주차 💡 스토어·sessionStorage, 12주차 💡 "토스트는 Zustand 가 아니라 Context", 15주차 4 실제 장애 사례) | — |
| 17 | 키보드 조작, Lighthouse 접근성 90 이상 | 일부: 12주차 2(`aria-pressed`·`aria-label`, 토스트 `aria-live`), 10주차 4(`role="group"` "화면 낭독기에도 좋은 구조"), 13주차 5(`sr-only` 상태 문구). Lighthouse 측정은 16주차 이후 | 측정 절차 없음 |

### 4. 이 범위에서 쓰는 양식 (`docs/04-tumblbug-mvp/templates/`)

"README 쓰는 때"는 `templates/README.md` 표, "교재에서 쓰는 곳"은 10~15주차 교재에서 직접 확인한 곳입니다. week10~15.html에는 양식·문서 링크가 **하나도 없습니다**(href는 코드 예시 안의 `/me/likes`·`/projects`·`/`·`/projects/new`뿐).

| 파일 | 이름 | 무엇을 채우나 | README 쓰는 때 | 교재에서 쓰는 곳 |
|---|---|---|---|---|
| `08-incident-review.md` | 장애 회고 양식 | 요약(종류: 실제 장애/연습, 영향, 심각도), 시간 순서(한국 시간), 원인(다섯 번 왜), 잘된/아쉬운 점, 다시 안 생기게(감지/예방/복구), 사용자에게 알린 내용 | 15주차~ | 15주차 5 📌 "끝나면 장애 회고(templates/08-incident-review.md)"(글자만), 15주차 6 체크 "장애 회고 양식에 '연습'으로 기록". 양식 내용과 README 줄은 `tumblbug-week15-step3` 커밋(947d4e8)에서 추가됨 |
| `04-adr.md` | 결정 기록 | (ADR-001 모금 상태, ADR-003 초과 판매) | 2주차~ | 새 ADR을 쓰는 단계 없음. 이름만: 11주차 2 💡 "(ADR-003)", 13주차 3 주석·🤔 "ADR-001". 내용은 양식의 예시와 맞음(ADR-003 "토스 승인 API 호출은 트랜잭션 밖에서") |
| `05-pr-checklist.md` | PR 셀프 리뷰 | — | 5주차~ | 14주차 5 "브랜치 → PR"에서도 언급 없음 |
| `06`·`07`·`09`·`01~03` | — | — | — | 10~15주차 언급 없음 |

교재가 가리키는 양식 밖 문서(정답 `projects/04-tumblbug-mvp/docs/`):

| 문서 | 교재에서 가리키는 곳 | 정답에 처음 생긴 때 |
|---|---|---|
| `docs/state-map.md` | 10주차 1 💡 "(docs/state-map.md의 상태 관리 지도)" | 5주차. 13주차 5·14주차 step4·15주차 3 태그에서 바뀜 — 교재는 바뀐 내용을 안 보여 줌 |
| `docs/deploy.md` | 14주차 2 cd.yml 주석 "docs/deploy.md 에 만드는 방법" | `tumblbug-week14-step2` |
| `docs/operations.md` | **11주차 3** 🆘 "docs/operations.md 0번" | `tumblbug-week15-step3` (11주차 태그엔 없음) |
| `docs/accounts.md` | **14주차 5** "(… → docs/accounts.md)" | 커밋 4ae7596(2026-09-28) — 15주차 태그에도 없음, HEAD엔 있음 |
| `sql/week15-ops.sql` | 15주차 2 | `tumblbug-week15-step2` |

### 4-2. PLAN·교재에 적힌 피드백·작성자 경험 기록 (이 범위, 빠짐없이)

PLAN.md에 있는 것:
- **62~64행 "알려진 한계"** 끝 문장 "결제위젯 문서 예제용 공용 테스트 키를 쓰므로 토스 웹훅이 실제로 전송되지 않는다 (내 키는 전자결제 신청 후 발급 …)" — 커밋 dd5bcb9(2026-09-27, 15주차 태그 뒤)에서 추가. 11주차 3 🆘 "PLAN 의 알려진 한계"가 가리키는 곳.
- **217~224행 "HTML 교재로 옮길 때 지킬 것"**: "14~16주차(CD·운영·Docker·AWS)를 마친 작성자의 말" — 이 범위의 14·15주차가 바로 그 대상. 예시 질문 "GitHub Actions 는 어느 컴퓨터에서 도나?"는 14주차 교재에 없음(5절 F).
- PLAN 73·109행 마이페이지·화면 테마 — 커밋 a7bc8bc(tumblbug-week14-step4 안)에서 PLAN에 추가.

교재에 있는 것(작성자 경험 상자):
- `week10` 4 🆘 "작성자가 실제로 겪은 문제" — `getByText("후원 내용")` strict mode violation → `role="group"` + 이름
- `week11` 1 🆘 공용 키는 내 상점 웹훅을 부르지 않음 "작성자가 실제로 확인한 한계"
- `week11` 2 🆘 PostgreSQL `now()`는 트랜잭션 시작 시각 "작성자가 겪은 함정"
- `week11` 3 🆘 웹훅 전송 기록이 비어 있음 "작성자가 실제로 겪은 일"
- `week11` 5 🆘 "작성자도 이 단계는 직접 확인했어요"(결제창 인증)
- `week12` 4 🆘 "작성자가 겪은 버그: 토스트가 세 번 떠요" → `useMemo`
- `week12` 5 🆘 "작성자가 겪은 문제: 개발 서버에서는 되는데 운영 빌드에서만 내 찜이 비어요" → `prefetch={false}`
- `week13` 5 🆘 "작성자가 실제로 겪은 문제" — 없는 주소가 200 → 라우트 그룹
- `week14` 2 "빌드 때 비밀값이 없다 … (작성자가 실제로 겪음)"
- `week14` 3 🆘 "작성자가 실제로 막힌 곳" 4개(Import .env, Blob 체크, 토큰 Scope, Your ID vs 팀 ID), 4 🆘 새 토큰 403(옛 토큰을 쓰던 실행)
- `week14` 5 "✅ 작성자 기록 [실제]" — 첫 실행 여러 번 실패 후 초록불
- `week15` 3 🆘 "작성자가 실제로 헷갈린 부분"(내 터미널에서 ops:check?) + 작성자 기록 퍼널 1·1·0·1·1
- `week15` 4 🆘 "작성자가 실제로 막힌 곳" 2개(Resolve 안 해서 알림 없음, UTC 시간) + "✅ 실제 사례 [실제]" Fatal `Connection terminated unexpectedly`
- `week15` 6 "✅ 작성자 기록 [실제] 15:03 시점 복사본 1개 · 운영 2개"
- `week15` 7 🆘 "작성자 실제 경험 — 알려진 한계"
- 꼬리 "마지막 검증": 10~13주차 2026-09-30, 14·15주차 2026-09-27.

---

## 5. 문제 (튜터 설계에 영향)

### A. PLAN.md와 교재가 다른 곳 / 교재 안에서 서로 다른 곳

1. **단계 번호가 맞지 않음.**
   - 머리말: `week14.html` "14주차 · **7단계** · 배포(CD)의 시작" — 14주차 단계는 **5개**. (10·11·12·13·15주차는 4·5·5·5·7로 단계 수와 같음)
   - `week15` 첫 그림: "Sentry 알림 메일 **1단계**", "가동 감시 메일 … **2단계**", "매일 아침 운영 점검 … **3~4단계**", "과거 시점 복구 … **6단계**" ↔ 실제 단계는 Sentry 4, 가동 감시 5, 점검 2~3, 복구 6.
   - "N단계" 뜻이 섞임: 과정 단계("2단계(커피 후원)" `week11` 머리, "1~3단계에서는 Vercel 이" `week14` 머리, health 주석 "2단계 health 를 이어서") ↔ 주차 안 단계(`week12` 2 "4·5단계에서 고친 뒤의 모습").
2. **토스 웹훅 등록 시점**: `week11` 3 route 주석 "(14주차 배포 후)", 🆘 "웹훅 주소 등록은 배포 뒤(14주차)에" ↔ 14주차 교재에 없음, 실제로는 **15주차 7**에서 등록. 정답 `docs/operations.md` 0번 제목도 "(14주차에 '배포 뒤에'로 미룬 것)".
3. **결제 후 후원서 비우기**: `week10` 1 store.ts "결제가 끝나면 reset() 으로 비운다 (11주차)" ↔ 11주차 교재에 해당 단계·코드 없음(정답 `components/fund/ClearDraft.tsx`, tumblbug-week11-step2). PLAN 완료 기준 2 "결제 완료 후에는 초기화"와 직결.
4. **운영 배포 승인**: PLAN 171행 "GitHub Environments로 운영 배포 승인" ↔ `week14` 4 💡 "(승인자 지정은 비공개 저장소면 유료 요금제에서만 — 그래서 이 교재에서는 합치기가 관문입니다.)". 그런데 cd.yml 머리 주석은 여전히 "main 에 합치면: CI → (사람 승인) → …".
5. **배포 뒤 확인**: PLAN 171행 "배포 주소에 흐름 테스트" ↔ 교재는 연기 테스트(`e2e/smoke.spec.ts` 5개, DB에 쓰지 않음)만.
6. **커스텀 도메인**: PLAN 172행 15주차 "(선택) 커스텀 도메인" ↔ 15주차 교재에 없음(정답 `docs/operations.md` "6. (선택) 커스텀 도메인"에만).
7. **마이페이지·화면 테마**: PLAN 73행 화면 "마이페이지 `/me` (내 정보, 화면 테마)", 109행 상태 관리 지도 "사용자 설정(기기별) — 쿠키 → `<html data-theme>`" ↔ 10~15주차 교재 어디에도 없음. 정답은 교재가 쓰지 않는 태그 `tumblbug-week14-step4`에만(B-2). (03 A-5에서 본 상태 관리 지도 차이가 여기서 정답 코드로 생김)
8. **내 후원 내역 범위**: PLAN 59행 "내 후원 내역 (리워드·배송지·프로젝트 결과)" ↔ `week11` 4 `listMyFundings`와 정답 화면(15주차 태그·HEAD 모두)에 배송지·프로젝트 결과(성공/실패) 없음.
9. **웹훅 고유값**: PLAN 89행 `payment_event: … event_id(토스가 준 고유값, UNIQUE …)` ↔ `week11` 3 `eventId = \`${event.eventType}:${paymentKey}:${event.data.status}:${event.createdAt}\``(우리가 만든 값). 웹훅 서명 없음 설명("일반 결제 웹훅에는 서명이 없어서")은 토스 공식 문서로 확인 못 함.
10. **"공개 API"**: PLAN 54행 범위표 "공개 API (`/api/projects`, `/api/projects/[id]/fundings`, `/api/likes`)" ↔ `/api/projects/[id]/fundings`는 창작자 전용(`week12` 5 e2e "남의 프로젝트 후원 목록은 403"), `/api/likes`는 로그인 필요(401).
11. **창작자에게 보이는 개인정보**: PLAN 37행 창작자 "후원자·배송지 보기" ↔ `week13` 1 `listSupporters`가 `supporterEmail`도 돌려줌.
12. **요청 수 제한**: PLAN 129행 "IP·사용자별 요청 수 제한" ↔ 교재 10~15주차는 설명 없음. 정답에만 찜 "사용자별 30/분"(`lib/likes-api.ts` "1분에 30번이면 충분"), 퍼널 "IP별 60/분"(`app/api/funnel/route.ts`).
13. **회고 칸 문구가 주마다 다름**: 11주차 "그림의 어느 조각", 14주차 "어느 단계", 15주차 "막힌 것"(그림 질문 없음). PLAN 회고 양식과도 다름(03 A-4 그대로).
14. **15주차 3 ✅ "로그에 '점검 ✅ 4개'"** ↔ 정답 `scripts/ops-check.mts`는 점검마다 `✅ 제목`을 한 줄씩 찍음("점검 ✅ 4개"라는 문구는 없음). 작음.

### B. 교재 코드와 `projects/` 정답·태그가 다른 곳

교재 코드 블록 **51개**를 해당 태그 파일과 비교한 결과 **코드 내용은 전부 일치**(전체 일치 40개, 발췌 11개는 정답에 그대로 포함, 불일치 0). 주차별: 10주차 9(전체 8), 11주차 9(5), 12주차 12(10), 13주차 10(8), 14주차 5(4), 15주차 6(5). 대신 아래를 알아야 함.

1. **14·15주차는 태그 ≠ 교재 단계.** 10~13주차는 태그 1개 = 커밋 1개 = 교재 1단계(커밋 메시지 "N주차 M단계"), 태그가 한 줄로 이어짐(조상 관계 확인).
   - 14주차: 교재 5단계 / 태그 4개. 교재 1단계 블록은 `step1`(vercel.json)과 `step2`(health·smoke — 실제로는 step1에서 생기고 step2에서 안 바뀜). 교재 2단계 블록은 `step3` = "Merge pull request #1" — step2와 사이에 커밋 11개(빌드 중 비밀값 검사 건너뛰기 d6bacb8, Vercel 연결 확인 단계 8f2b64f, 마이그레이션은 DB 주소만 2e7d0c5, BETTER_AUTH_URL 끝 "/" 떼기 84179ef, 테스트 ID를 UUID로 a345a32, deploy.md 고침 5개). step2 태그의 cd.yml(연결 확인 단계 없음)은 교재가 안 씀. 교재 3~5단계는 태그 없음.
   - 15주차: 교재 7단계 / 태그 3개(1 퍼널, 2 운영 점검, 3 운영 안내서 + ops-check.yml + 장애 회고 양식). 교재 4~7단계 태그 없음. 4단계 블록(`db/pool.ts`, `tests/db/pool.test.ts`)의 태그는 **`week16-step1`**(접두어 없음, 16주차 Dockerfile·compose까지 들어간 태그). 15주차 step3 → week16-step1 사이 커밋 15개(PR #4~#9: pg 연결 끊김 수정 63299a1, operations.md 고침, PLAN 알려진 한계 dd5bcb9 등).
   → 튜터가 "N주차 M단계 정답"을 태그 이름으로 찾으면 14·15주차에서 틀림. 교재 HTML의 `data-tag` 값으로 찾아야 함.
2. **교재가 안 쓰는 태그 `tumblbug-week14-step4`** — 있음(확인). 교재 HTML·tb-text 어디서도 쓰지 않음(`grep` 0건). 내용: Merge PR #3 "마이페이지(/me) + 화면 테마 고르기 (시스템·라이트·다크, 쿠키 → 서버가 첫 화면부터 적용)" + PR #2 ".container 우선순위를 :where() 로 낮추기 (운영 빌드에서 로그인·회원가입 입력칸이 1120px 로 늘어나던 문제)". 바뀐 파일 13개(`app/actions/theme.ts`, `app/me/page.tsx`, `components/me/ThemePicker.tsx`, `lib/theme.ts`·`theme.test.ts`, `e2e/theme.spec.ts`, `app/globals.css`(`:root:not([data-theme="light"])` 등), `app/layout.tsx`, `AppHeader.tsx`, `docs/state-map.md`, `tests/tokens.test.ts` 등) + `PLAN.md`. 15주차 이후 모든 태그가 이것을 포함 → **학습자 코드와 정답이 여기서 갈라지고**, 입력칸 너비 버그 수정도 교재로는 전달되지 않음.
3. **교재가 보여 주지 않지만 태그에서 생기거나 바뀌는 파일이 많음.** 26개 태그에서 바뀐 파일 **196개**(drizzle/meta·lock 제외) 중 그 태그의 교재 블록에 없는 파일 **148개**(CSS 22, 테스트·e2e 37, docs 6, package.json·drizzle SQL 4, 설정 8, 화면·로직 코드 71; 이 중 13개는 B-2 태그). 교재대로만 하면 막힐 것으로 보이는 대표(실행해 보지는 않음):
   - 10주차: `lib/funding/rules.test.ts`(1단계 ✅가 돌리는 파일), `ShippingStep`·`ConfirmStep`·`Steps`·`QuantityStepper`(2단계 ✅ 대상), ConfirmStep의 `checkFunding` 호출(3단계), `tests/db/quote.test.ts`.
   - 11주차: `lib/env.ts`·`.env.example`(토스 키 검사 — 교재는 "lib/env.ts 가 막습니다"라고만), `proxy.ts` matcher를 `/projects/:id/fund/:path*`로, `fund/fail/page.tsx`·`FundResult`, `lib/funding/settle.ts`·`lib/payments/toss.ts`(confirm.ts·webhook.ts가 import), `ClearDraft.tsx`, `/me/fundings` 화면, **`e2e/fund.spec.ts` 수정**(10주차의 "서버 확인 완료: 118,000원" 검사를 "결제 준비 안 됨"으로 — 안 고치면 10주차 테스트가 11주차에 깨질 것으로 보임).
   - 12주차: `lib/likes-api.ts`·`lib/queries/likes.ts`·`lib/validation/likes.ts`(1단계 API가 import), 카드·상세에 LikeButton 넣기, `AppHeader`+`HeaderLikes`(2단계 ✅ "헤더 ♡ +1" 대상인데 코드는 5단계에), `/api/projects/[id]/fundings`·`app/studio/page.tsx`·`lib/queries/studio.ts`(4단계 ✅ 대상).
   - 13주차: `Dashboard.tsx`, `lib/queries/admin.ts`, `lib/env.ts`·`.env.example`(CRON_SECRET), `not-found.tsx`·`Skeleton`·loading 파일들, **`ci.yml`에 `CRON_SECRET`**(없으면 `e2e/ops.spec.ts`의 예약 작업 테스트가 `test.skip(!process.env.CRON_SECRET …)`으로 조용히 건너뜀), `page.tsx`·`projects.module.css`를 `(list)`로 옮기기(R100)와 `app/loading.tsx`·`app/projects/[id]/loading.tsx` 지우기, `e2e/ops.spec.ts`(5단계 명령 대상).
   - 14주차: **`ci.yml`에 `workflow_call`**(cd.yml의 `uses: ./.github/workflows/ci.yml`에 필요, 대신 push·pull_request 트리거 삭제), **`playwright.config.ts`의 `E2E_BASE_URL`·Bypass 헤더**(없으면 연기 테스트가 배포 주소가 아니라 로컬 서버를 띄우려 할 것으로 보임), `vercel.json`의 **`"regions": ["sin1"]`**(교재 블록은 step1 것이라 없음 — 교재 3단계 "Vercel 함수 sin1 과 같은 곳"의 전제), `lib/env.ts`(VERCEL_URL → BETTER_AUTH_URL), `drizzle.config.ts`(`parseDatabaseUrl`), `docs/deploy.md`.
   - 15주차: `db/schema.ts`의 `funnelEvent` + `drizzle/0005_funnel_event.sql`, `app/api/funnel/route.ts`, `lib/validation/funnel.ts`, 상세·FundFlow·startFunding·success 화면에 기록 넣기, **`scripts/ops-check.mts` + package.json `ops:check`**(2단계 명령 `npm run ops:check`의 실체), `sql/week15-ops.sql`, `docs/operations.md`. 4단계: `db/index.ts`가 `createPool`을 쓰게 바꾸는 것(week16-step1) — 교재는 `db/pool.ts`만 보여 줌.
   → 교재 본문에 "이 단계 나머지 파일은 태그에서 가져오라"는 안내 없음(03 B-3 그대로).
4. **설치 명령에 `--save-exact` 없음**(03 B-5와 같음): `npm install zustand@5.0.15`, `npm install @tosspayments/tosspayments-sdk@2.8.1` ↔ 정답 package.json `"zustand": "5.0.15"` 등 고정 값.
5. **발췌 블록 11개**는 그대로 붙이면 동작하지 않음: 예) `lib/funding/confirm.ts`(import·`ConfirmResult`·`messageOf`·`markPaid` 없음), `ConfirmStep.tsx`(결제 부분만), `app/studio/page.tsx`·`app/admin/page.tsx`(일부), `app/layout.tsx`(일부), `lib/env.ts`(HTML `data-lines="70-83"`), `lib/funnel.ts`(기록 부분).
6. **정답 저장소에는 워크플로가 두 벌**: `projects/04-tumblbug-mvp/.github/workflows/{ci,cd,ops-check}.yml`(교재가 보여 주는 것)과 저장소 루트 `.github/workflows/tumblbug-{ci,cd,ops-check}.yml`(`working-directory: projects/04-tumblbug-mvp`, 13주차 5·14주차 2·3·15주차 3 태그에서 함께 바뀜). 두 벌의 나머지 내용이 같은지는 비교하지 않음. 학습자 저장소(`my-moa`가 루트)는 앞쪽 형태.

### C. 원 서비스 이름·로고를 학습자 화면에 쓰게 하는 곳

- **학습자 화면: 없음.** tumblbug-week15-step3에서 `텀블벅|tumblbug|와디즈|wadiz`를 `git grep`(docs 제외)한 결과 화면 코드에는 없음. 10~15주차 교재 본문에도 원 서비스 이름 없음(grep 0건).
- 원 서비스 이름이 남는 곳(화면 밖): cd.yml `database: tumblbug_dev`(미리보기 DB 부모), ci.yml `tumblbug_test`, `.env.example` 주석, 정답 폴더 `04-tumblbug-mvp`. 운영 Neon 프로젝트는 `moa-prod`.
- 메타 제목은 "후원하기 — 모아", "내 찜 — 모아"(교재 코드). 연기 테스트가 `link "모아 홈"`을 찾음.

### D. 비밀 값처럼 보이는 실제 값

- **진짜 비밀 값은 찾지 못함**: tumblbug-week15-step3·week16-step1 태그에 `.env*`는 `.env.example`(빈 값)뿐. `test_gck_…`·`test_gsk_…`·`live_` 키, `npg_`, `sntrys_`, `vercel_blob_rw_…`, 실제 Sentry DSN, `team_…`·`prj_…`, Neon 호스트(`ep-…`), `*.vercel.app` 실제 주소 모양 문자열 없음(`git grep`). 교재 10~15주차의 URL도 공개 주소(api.vercel.com, openapi.vercel.sh, vercel-status.com, neonstatus.com)와 `https://배포주소`·`https://운영주소` 자리 표시뿐.
- 비밀 값 모양의 **가짜·테스트 값**(비밀 값 검사 도구가 경고할 수 있음):
  - 교재 `week11` 1 `.env.local` 블록 `NEXT_PUBLIC_TOSS_CLIENT_KEY=test_gck_...`, `TOSS_SECRET_KEY=test_gsk_...`(자리 표시).
  - ci.yml `CRON_SECRET: ci-only-cron-secret-000000`(13주차 5, 교재엔 없음), `BETTER_AUTH_SECRET: ci-only-secret-not-used-anywhere-else-000`(6주차부터).
  - `e2e/ops.spec.ts` `Bearer wrong-secret-0000000`, `e2e/payment.spec.ts` `paymentKey=tampered`·`forged-key`.
  - `lib/env.test.ts` `test_gsk_example`·`live_gsk_example`·`moa-abc123.vercel.app`.
  - 시드 비밀번호 `moa-dev-1234`(10·11·12주차 e2e가 `login()`으로 계속 사용).
- 학습자가 튜터 대화에 붙일 위험이 있는 곳: 11주차 1(토스 테스트 키 — 교재가 "채팅·저장소에 올리지 않기"라고 적음), 13주차 3(CRON_SECRET), 14주차 3·4(Vercel 토큰, Neon API 키, 운영 DB 주소, Bypass 비밀값, Sentry Auth Token), 14주차 5(운영 DB SQL에 내 이메일).

### E. 강사·수업을 전제한 곳 (혼자 학습자가 막히는 곳)

- **"강의" 전제 문장: 10~15주차에는 없음**(grep 0건 — "강의"는 index·17~20주차에만).
- **다른 사람이 꼭 필요한 과제: 없음.** 12주차 4 ✅ "다른 브라우저에서 그 프로젝트에 테스트 결제"는 혼자 가능. 14주차 운영 배포 "승인자"는 혼자라 합치기로 대신(A-4).
- **사람만 해야 하는 단계(튜터가 대신하면 안 됨)**: `week11` 5 🆘 "외부 결제창의 인증 단계는 자동화 도구나 AI 에게 맡기지 않고 여러분이 직접". 토스·Vercel·Neon·GitHub·Sentry·UptimeRobot 가입·키 발급·설정도 전부 학습자 웹 작업.
- **운영 DB를 학습자가 직접 만지는 곳**: 14주차 5 `update "user" set role = 'admin' where email = '내이메일';`(운영 DB UPDATE, WHERE 확인 안내 없음), 15주차 6 운영 프로젝트 SQL Editor·브랜치 만들기·삭제("기본 브랜치는 지우지 않는다"는 안내 있음).
- **기록이 튜터가 읽을 수 없는 곳에 남음**: 결과 확인이 대부분 외부 화면(GitHub Actions 로그·PR 댓글, Vercel 배포·Cron, Neon Branches·SQL Editor, Sentry History, UptimeRobot, 메일). 회고는 교재 페이지 localStorage(03 E 그대로).

### F. 이해 확인 장치(질문·예측하기)가 없는 주차·단계

모든 주차에 🤔(답 펼치기형)가 1개 이상 있음. 단계 단위로는 **31개 중 18개에 없음**, "예측하고 확인하기"는 **0개**("예측" 단어 grep 0건).

| 주차 | 🤔 있는 단계 (질문 수) | 🤔 없는 단계 | 판단 |
|---|---|---|---|
| 10주차 | 1(2), 2(1), 3(2) | 4 흐름 테스트 | |
| 11주차 | 2(2), 3(1) | 1 결제 시작, 4 내 후원 내역, 5 결제 흐름 테스트 | 돈이 처음 오가는 1단계(결제 대기 후원을 먼저 저장하는 이유)에 확인 없음 — 💡로만 |
| 12주차 | 2(2), 4(1) | 1 찜 API, 3 내 찜, 5 흐름 테스트·prefetch | 5의 "일부러 실패시키기"는 결과를 먼저 알려 줌 |
| 13주차 | 1(1), 3(1), 5(1) | 2 관리자, 4 상태 화면 | "버튼 숨기기만으로는 막은 게 아니다"(2)는 💡로만 |
| 14주차 | 2(2), 5(1) | 1 배포 준비, 3 Neon·Vercel, 4 GitHub | PLAN 피드백 예시 질문 "GitHub Actions 는 어느 컴퓨터에서 도나?" 없음. 비밀값 넣는 곳(3·4)에 Secret vs Config 확인 질문 없음 |
| 15주차 | 4(1) | 1 퍼널, 2 운영 점검, 3 자동 점검, 5 가동 감시, 6 복구 연습, 7 웹훅 등록 | 7단계 중 1개만. PLAN 피드백 대상 주차(14~16주차)인데 가장 적음 |

- ✅ "확인하는 법" 상자도 14주차는 **0/5**, 15주차는 **2/7**(3·5단계)뿐 — 10~13주차는 모든 단계에 있음.
- 모든 🤔는 답이 바로 아래 펼침에 있어, 학습자가 설명했는지 확인할 장치는 없음(튜터가 대신할 자리).
- 회고 칸은 매주 있음.

### G. 깨진 안내, 낡은 화면 안내, 빠진 단계

1. **교재만으로 따라 할 수 없는 단계가 많음** — B-3 참고. 특히 ✅ 대상이 교재에 없는 곳: 10주차 2(배송지·확인 화면), 12주차 1(API가 import하는 파일 3개), 12주차 4(스튜디오 화면·후원 목록 API), 13주차 4(not-found·Skeleton·loading), 13주차 5(`e2e/ops.spec.ts`), 15주차 2(`npm run ops:check` — 스크립트와 package.json 줄이 교재에 없어 명령이 실패할 것으로 보임).
2. **14주차 CD가 교재대로면 멈출 것으로 보이는 곳**(실행해 보지는 않음): `ci.yml`에 `workflow_call` 없음 → cd.yml의 `uses: ./.github/workflows/ci.yml`; `playwright.config.ts`에 `E2E_BASE_URL`·Bypass 없음 → 연기 테스트 대상; `vercel.json`에 `regions` 없음 → 교재의 "Vercel 함수 sin1" 전제가 안 맞음.
3. **Vercel 프로젝트 만들기 단계 없음.** 14주차 3은 "프로젝트 Project ID → VERCEL_PROJECT_ID"부터 시작. 만드는 법(Add New → Project → Import, Root Directory)은 `docs/deploy.md` 2번에만. 4단계 앱을 Vercel에 처음 올리는 곳은 이 범위 안에서 찾지 못함.
4. **`SENTRY_AUTH_TOKEN` 만드는 법 없음.** 14주차 4 표·cd.yml에 이름만. `docs/deploy.md` 3번 "5주차에 .env.local 에 넣은 값과 같다" ↔ 5주차 교재는 next.config 주석 "올리려면 SENTRY_AUTH_TOKEN 이 필요하다"와 `.env.example` 빈 칸뿐.
5. **토스 개발자센터 가입·키 찾기**: "개발자센터 → API 키 → 결제위젯 연동 키" 한 줄. 공용 키(`test_gck_docs_…`)와 내 키의 차이는 🆘에만.
6. **빠진 마이그레이션 명령**: 15주차 1 `funnel_event`(drizzle/0005) — 체크박스엔 "퍼널 기록 (표·마이그레이션·…)"이라 적혀 있지만 `drizzle-kit generate`·`db:migrate` 줄이 없음. 운영 DB는 CD가 하지만 개발 DB는 학습자 몫.
7. **그 시점에 없는 문서를 가리킴**: 11주차 3 "docs/operations.md 0번"(15주차 3 태그에서 생김), 14주차 5 "docs/accounts.md"(2026-09-28 커밋 4ae7596, 15주차 태그에도 없음). 10~15주차 HTML에 문서·양식 링크 0개.
8. **13주차 5 라우트 그룹 옮기기 안내 부족**: `(list)/loading.tsx`만 보여 주고, `app/projects/page.tsx`·`projects.module.css`를 `(list)`로 옮기는 것과 13주차 4에서 만든 `app/loading.tsx`·`app/projects/[id]/loading.tsx`를 지우는 것은 글로 없음(정답 diff는 R100·D).
9. **순서가 뒤바뀐 곳**: 12주차 2 ✅ "헤더의 ♡ 숫자도 함께 +1" ↔ `HeaderLikes.tsx` 코드는 5단계에 나옴. 12주차 2의 `ToastProvider` 블록은 4·5단계에서 고친 모습(표시는 있음).
10. **15주차 4 고친 코드의 출처**: 블록 태그가 `week16-step1`(Docker 파일까지 포함). `db/index.ts`를 `createPool`로 바꾸는 안내가 없어, `db/pool.ts`만 만들고 앱 연결은 그대로 둘 수 있음.
11. **✅ 상자 없는 단계**: 14주차 1~5 전부, 15주차 1·2·4·6·7(F 표 아래).
12. **화면 안내가 바뀔 수 있다고 교재가 인정하거나 자세히 적은 곳**: Sentry "Monitors → Alerts → + Create Alert (예전 화면의 'Issues 고르기' 단계는 없어졌습니다)", Vercel "Add Environment Variable" 창 4번, "Deployment Protection → Protection Bypass for Automation", "Settings → Cron Jobs", Neon "Branch data and schema from a past point in time (Beta 선택지는 고르지 않는다)", UptimeRobot 가입 화면. 검증 날짜 14·15주차 2026-09-27. 현재 화면과 맞는지 확인 못 함.
13. **공식 문서로 확인하지 못한 사실 문장**(이번에 원문 안 읽음 → 확인 못 함): 토스 웹훅 "200 응답을 못 받으면 최대 7번 다시 보낸다", "일반 결제 웹훅에는 서명이 없어서", Vercel Cron "CRON_SECRET 이 있으면 Authorization: Bearer", "Vercel Cron 은 배포된 운영 환경에서만", GitHub "승인자 지정은 비공개 저장소면 유료", pg `pool.on("error")` "공식 문서가 권하는 방법".
14. **UptimeRobot이 시작 페이지 계정 목록에 없음**(index 107행 "GitHub · Vercel · Neon · Figma · Sentry · 토스페이먼츠 개발자센터 · (16주차) AWS").
15. **흐름 테스트·수동 확인이 개발 DB(Neon)에 데이터를 남김**: `e2e/payment.spec.ts`는 `afterAll`에서 지우지만, 12주차 4 ✅의 수동 테스트 결제는 개발 DB에 결제 완료 후원으로 남음 — 정리 안내 없음(03 G-16과 같은 종류).
