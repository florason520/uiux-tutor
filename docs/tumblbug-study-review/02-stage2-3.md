# tumblbug-study 교재 정리 — 2단계(Buy Me a Coffee 클론)·3단계(동네 마켓, TypeScript 시작)

읽은 것: `tb-text/02-buy-me-a-coffee-clone--{index,week1..4}.md`, `tb-text/03-marketplace-clone--{index,week1..4}.md` 전부, `docs/02-buy-me-a-coffee-clone/PLAN.md`, `docs/03-marketplace-clone/PLAN.md`, 두 단계의 `tutorial/README.md`, `projects/02-buy-me-a-coffee-clone/`·`projects/03-marketplace-clone/`(README·package.json·not-found 등), `git tag`(coffee-* 9개, market-* 13개).
코드 대조: 교재 안 `[코드 경로 태그]` 블록 **전부(79개: 2단계 30개, 3단계 49개)**를 스크립트로 `git show <태그>:projects/<단계>/<경로>`와 비교했습니다. 경로·태그가 없는 블록 6개(기획.md 예시 2, .env.local 3, tsc 결과 1)는 비교 대상이 아닙니다. 결과는 4절 B에 있습니다.

---

## 2단계 Buy Me a Coffee 클론 (4주)

### 1. 주차별 표

활동 종류: 기획 / 디자인 / 구현 / 배포 / 운영 / 회고.

| 주차 | 활동 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 이해 확인 장치 |
|---|---|---|---|---|---|---|---|---|
| 시작 페이지 | — | 태그 없음 | — | PG, 클라이언트 키/시크릿 키, 테스트 모드, 결제 흐름 ①~⑩ | (선택) 토스페이먼츠 개발자센터 가입 | — | 체크박스만("흐름도를 ①~⑩ 순서대로 읽어봤다") | 없음 |
| 1주차 1 경쟁 서비스 | 기획 | 태그 없음 | 비교표 | — | Buy Me a Coffee·Ko-fi·투네이션 둘러보기("결제까지 해볼 필요는 없어요") | 비교표·캡처 | 체크박스만 | 관찰 질문 3개(무엇을 입력하나, 로그인해야 하나, 끝나면 어떤 화면) — 답 확인 없음 |
| 1주차 2 문제·범위·지표 | 기획 | 태그 없음 | 기획.md | 범위 좁히기, 결제 완료율 | — | 문제 정의, 포함/제외 표, 성공 지표 | 체크박스만 | 왜 상자 2개(금액 직접 입력 금지, 이 지표인 이유). 교재 결정 예시를 줌 |
| 1주차 3 와이어프레임·상태도·ERD | 기획 | 태그 없음 | 와이어프레임 3장, 후원 상태 변화도, 개념 ERD | 상태값(pending/paid/failed), 1:N | — | 그림 3종 | 체크박스만 | 왜 상자("후원자는 왜 네모가 아닌가요?") |
| 1주차 4 디자인 재사용 | 디자인 | 태그 없음 | 결정표 복사 | 일관성, 결제위젯은 색 못 바꿈 | — | 디자인 결정표 | 체크박스만 | 없음 |
| 1주차 5 1단계 코드 가져오기 | 구현 | `coffee-week1-step1` | `my-coffee` 프로젝트, 링크 기능 제거 | 코드 재사용(남길 것/지울 것) | `git clone my-links my-coffee`, `rm -rf .git`, `git init`, `npm install`, 파일 삭제, Neon 새 프로젝트 `my-coffee`, 새 비밀키, `npx drizzle-kit generate --name init`, `npm run db:migrate` | 커밋 | `npm run lint` 에러 없음, Neon 표 4개(link 없음), 첫 화면 "☕ Buy Me a Coffee", 가입→대시보드 | 없음 |
| 1주차 6 소개(bio) + 공개 프로필 | 구현 | `coffee-week1-step2` | `lib/auth.js` additionalFields, `profile.js`, `bio-form.js`, `app/[username]/page.js` | 표에 칸 추가(ALTER TABLE), `input: false` | `npx auth@1.7.6 generate ...`, `npx drizzle-kit generate --name add_bio`, `npm run db:migrate` | `drizzle/0001_add_bio.sql`, 커밋 | Neon user 표에 bio, 저장→공개 페이지 반영, (도전) maxlength 지우고 101자 → 서버 거절 | 도전 1개. 회고 예시 "코드를 재사용할 때 무엇을 조심해야 하나?" |
| 1주차 회고 | 회고 | — | — | — | — | 회고 3줄(브라우저 저장) | — | 회고 칸 |
| 2주차 1 support 표 | 구현 | `coffee-week2-step1` | `db/schema.js` support, `lib/support.js` | order_id·payment_key·fail_reason, 금액 목록 한곳에 | `npx drizzle-kit generate --name add_support`, `npm run db:migrate` | 커밋 | Neon에 support 표, status 기본값 pending | 없음 |
| 2주차 2 결제 요청 + 위젯 | 구현 | `coffee-week2-step2` | `actions/support.js` createSupport, `support-form.js`, 공개 페이지·CSS | NEXT_PUBLIC_ vs 시크릿 키, useEffect, ANONYMOUS, requestPayment | `.env.local`에 토스 문서용 테스트 키 2개, `npm install --save-exact @tosspayments/tosspayments-sdk@2.8.1` | 커밋 | 금액 버튼 3개·위젯 보임, 결제창 열고 닫기 → "취소되었습니다.", Neon에 pending 줄 | 왜 상자("왜 결제 전에 저장하나요?") |
| 2주차 3 서버 승인 | 구현 | `coffee-week2-step3` | `lib/toss.js`, `app/support/success/page.js` | Basic 인증, 금액 비교, DB 금액으로 승인, pending일 때만 변경 | 테스트 결제 1회(토스 테스트 결제창) | 커밋 | 감사 화면, Neon paid·payment_key·paid_at, F5해도 한 번만 | 🧪 금액 위조 실습(주소의 amount=100 → AMOUNT_MISMATCH) |
| 2주차 4 실패·취소 | 구현 | `coffee-week2-step4` | `app/support/fail/page.js`, cancelSupport, 폼 catch 수정 | failUrl vs USER_CANCEL | — | 커밋 | 닫기 → failed/USER_CANCEL, 실패 주소 흉내 → REJECT_CARD_COMPANY, PAY_PROCESS_CANCELED 문구 | 없음. 회고 예시 "결제 승인을 왜 서버에서 해야 할까?" |
| 3주차 1 후원 내역 | 구현 | `coffee-week3-step1` | `lib/queries.js`, formatDate, "최근 후원" 카드 | paid만 후원, 공개 목록에 금액 빼기, 시간대(Asia/Seoul) | — | 커밋 | 이름·메시지·날짜 보임, 취소·실패 건 안 보임, 빈 상태 문구 | 왜 상자 2개 |
| 3주차 2 대시보드 | 구현 | `coffee-week3-step2` | getSupportSummary·getPaidSupportsForCreator, 대시보드 | sum·count, 내 것만 조회 | — | 커밋 | 합계 = paid 합, 다른 계정은 0원/0건 | 없음 |
| 3주차 3 내 서비스 공격 | 구현(점검) | 태그 없음(코드 없음) | — | XSS, 위조, 중복 승인 | — | 공격 6개 체크 | 표에 기대 결과가 적혀 있음 | 공격 표(기대 결과를 미리 알려 줌 — 예측형 아님). 회고 예시 "어떤 정보를 누구에게 보여줄지" |
| 4주차 1 배포 준비 | 배포 | 태그 없음 | GitHub `my-coffee`, Neon dev 브랜치 | — | `git push`, Neon dev 브랜치, 기본 브랜치에서 `DELETE FROM "user";` | GitHub 저장소 | 체크박스만 | 없음 |
| 4주차 2 Vercel 배포 | 배포 | 태그 없음 | 운영 서비스 | 환경 변수 5개, NEXT_PUBLIC_는 빌드 때 박힘 | Vercel Import + 환경 변수 5개 + Deploy | 운영 주소 | 빌드 로그 `[migrate] 운영 DB 마이그레이션 완료`, 운영에서 가입·소개·위젯, 휴대폰 테스트 결제 1회 | 없음 |
| 4주차 3 테스트 결제 10회 | 운영 | 태그 없음 | — | 실패도 일부러 만들기 | 운영 주소에서 시나리오 10개 | 체크 | 시나리오별 기대 status/fail_reason 표 | 없음(기대 결과 제시) |
| 4주차 4 측정·실패 추적 | 운영 | `coffee-week4-step1` | `sql/success-metric.sql`, `sql/failed-payments.sql` | 완료율 FILTER·nullif, 실패 이유 GROUP BY, 30분 넘은 pending | Neon SQL Editor(기본 브랜치), Vercel Logs에서 `[결제]` 검색 | SQL 파일, 완료율 숫자 | "시도 11건 이상, 완료 5건 이상, USER_CANCEL 2·AMOUNT_MISMATCH 1" | "실패 이유를 읽는 법" 상자(설명형) |
| 4주차 5 사용성·접근성 | 운영 | 태그 없음 | — | 두 역할(후원자·크리에이터) 테스트 | 지인 2명, Lighthouse | 관찰 기록(브라우저 저장) | Tab만으로 후원 흐름, Lighthouse 90점 이상 | 없음 |
| 4주차 6 지표 기반 개선 | 운영 | 태그 없음 | 개선 1개 | 지표→관찰→가설→수정→재측정 | `git push` | 기록 칸 3개 | 체크박스만, "며칠 뒤 재측정" | 예시 한 바퀴(가설 예시를 줌) |
| 2단계 완료 점검·회고 | 회고 | — | — | 부록 "실제로 돈을 받으려면" | — | 4주차+2단계 회고 | 완료 기준 6개 체크 | 회고 칸 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| 원 서비스 둘러보기 | `02-…week1.md` "1 경쟁 서비스 3개 써보기" | "결제까지 해볼 필요는 없어요". 가입 지시는 없음(1단계와 다름) |
| 토스페이먼츠 개발자센터 가입(선택) | `02-…index.md` "시작하기 전" — "(선택) 토스페이먼츠 개발자센터 가입" | 가입 안 해도 공개 테스트 키로 진행. 가입하면 내 결제 기록·로그를 볼 수 있다고 함 |
| 결제용 키(비밀 값) | `02-…week2.md` "① 키를 어디에 두나" | 교재에 실제 키 문자열 2개가 그대로 있음(4절 D) |
| 테스트 결제창의 입력값 | `02-…week2.md` "첫 테스트 결제!" — "입력할 테스트용 값(휴대폰 번호, 비밀번호 등)이 화면에 안내" | 실제 휴대폰 번호를 넣어야 하는지는 확인 못 함 |
| 새 Neon 프로젝트 | `02-…week1.md` "③ 새 DB 만들고 연결하기" | 1단계 계정 그대로 |
| 후원자 이름·메시지 공개 | `02-…week3.md` "1 공개 페이지에 후원 내역 보여주기" | 금액은 공개 안 함(민감할 수 있어서). 이름·메시지가 공개된다는 안내를 후원 폼에 보여주지는 않음 |
| 운영 DB에 지인 계정·후원 기록 | `02-…week4.md` "5 사용성 테스트" | 지인 A·B가 실제로 가입·후원. 보관·삭제 안내 없음 |
| 비용 | `02-…index.md` "테스트 모드: … 실제 돈이 움직이지 않아요" | Vercel·Neon 무료 여부는 2단계에서 다시 말하지 않음. 실제 결제 준비(사업자등록·통신판매업·PG 심사 등)는 `02-…week4.md` 부록에 "교재 범위 밖"으로만 |

### 3. PLAN.md 완료 기준 ↔ 교재

| PLAN 완료 기준 | 교재 어디서 | 어떻게 확인 |
|---|---|---|
| 테스트 결제가 승인 완료되고 DB에 `paid` | 2주차 3 | Neon support 표 paid·payment_key·paid_at, 운영은 4주차 2·3 |
| 프로필 페이지에서 후원 내역·메시지 노출 | 3주차 1 | 공개 페이지 "최근 후원" |
| 결제 실패(취소 등)도 에러 없이 `failed` | 2주차 4, 4주차 3 시나리오 6~7 | Neon에서 failed/USER_CANCEL, 실패 주소 흉내 |
| 성공 주소 금액을 바꿔도 서버가 거름 | 2주차 3 🧪, 3주차 3, 4주차 3 시나리오 8 | AMOUNT_MISMATCH. 단 2주차 4 이후엔 교재 절차대로 하면 재현되지 않음(4절 G-1) |
| 테스트 결제 10회 이상, 성공 지표 계산 | 4주차 3·4 | 시나리오 표 체크 + `success-metric.sql` 결과 |
| 키보드만으로 후원 흐름 + Lighthouse 접근성 90점 | 4주차 5 | 직접 해 보기. "작성자 검증: … 모두 100점" |
| (PLAN 운영 루프) 실패·취소·조작 시 서버 로그 | 4주차 4 ③ | 로그는 금액 불일치·승인 실패만 남음(4절 A-2) |

---

## 3단계 동네 마켓 (당근마켓 미니 클론, 4주, TypeScript 시작)

### 1. 주차별 표

| 주차 | 활동 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 이해 확인 장치 |
|---|---|---|---|---|---|---|---|---|
| 시작 페이지 | — | 태그 없음 | — | 사진 업로드 흐름 ①~⑥, 파일 저장소 vs DB | — | — | 체크박스만 | 왜 상자("왜 3단계에서 TypeScript를?") |
| 1주차 1 경쟁 서비스 | 기획 | 태그 없음 | 비교표 | 카드 정보 순서 | 당근(앱)·번개장터·중고나라 둘러보기 | 비교표 | 체크박스만 | 없음 |
| 1주차 2 문제·범위·지표 | 기획 | 태그 없음 | 기획.md | 거래완료율 | — | 문제 정의·포함/제외·지표 | 체크박스만 | 왜 상자("왜 사진은 1장만?") |
| 1주차 3 와이어프레임 + 관계도 | 기획 | 태그 없음 | 와이어프레임 4장, user–product 관계도 | 1:N 다시, 사진 "주소" 저장 | — | 그림 | 체크박스만 | 없음 |
| 1주차 4 카드 디자인 | 디자인 | 태그 없음 | 카드 위계 결정 | 4:3 자르기, 나눔 표시, alt=제목 | — | 결정 | 체크박스만 | 없음 |
| 1주차 5 1단계 코드 가져오기 | 구현 | `market-week1-step1` | `my-market`, 링크 기능 제거, 첫 화면 "🥕 동네 마켓" | — (2단계와 같음) | `git clone my-links my-market` … 삭제, Neon 새 프로젝트 `my-market`, 새 `.env.local`, `drizzle-kit generate --name init`, `db:migrate` | 커밋 | 첫 화면 "🥕 동네 마켓", 가입→"내 판매 상품" | 없음 |
| 1주차 6 JS → TS 전환 | 구현 | `market-week1-step2` | tsconfig·next.config.ts·eslint, 16개 파일 이름 변경, `lib/env.ts`, 4개 파일 타입 수정 | 타입, .ts/.tsx, strict, any, `string \| undefined`, unknown, Record, Promise<T> | `npm install --save-exact -D typescript@5.9.3 @types/node@20.19.43 @types/react@19.3.0 @types/react-dom@19.3.0`, `git mv` 16개, `git rm jsconfig.json`, `npx tsc --noEmit`, `npm run build` | 커밋 | tsc 출력 없음, lint·build 통과, `drizzle-kit generate` → "No schema changes", 로그인 동작 같음 | 에러 번역 표(설명형) |
| 1주차 7 연락 방법 칸 | 구현 | `market-week1-step3` | `lib/auth.ts` contact, `profile.ts`, `contact-form.tsx`, 대시보드 | props 타입, Better Auth 타입 추론 | `npx auth@1.7.6 generate --config lib/auth.ts …`, `drizzle-kit generate --name add_contact`, `db:migrate` | 커밋 | tsc 0개, 저장·새로고침 유지 | (실험) `currentContact={123}` → 빨간 줄(결과를 미리 알려 줌). 회고 예시 "TS가 잡아준 실수 중 가장 인상적인 것" |
| 1주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 2주차 1 product 표 | 구현 | `market-week2-step1` | `db/schema.ts` product, `lib/product.ts` | enum, `$inferSelect`, as const, 타입 가드 | `drizzle-kit generate --name add_product`, `db:migrate` | 커밋 | (✅ 상자 없음. 🆘 "enum 은 DB를 지켜주지 않아요") | 없음 |
| 2주차 2 사진 업로드 + 등록 + 상세 | 구현 | `market-week2-step2` | next.config(bodySizeLimit·remotePatterns), `lib/image.ts`, `actions/products.ts`, `product-form.tsx`, 등록·상세 페이지 | Vercel Blob, canvas로 줄이기, 판별 유니온 결과, startTransition | Vercel Storage → Blob `my-market-dev`(Public), 토큰을 `.env.local`에, `npm install --save-exact @vercel/blob@2.8.0` | 커밋 | 큰 사진 → 작은 파일, image_url엔 주소만, 사진 없이·가격 -5 서버 거절 | 없음 |
| 2주차 3 상품 목록 | 구현 | `market-week2-step3` | `lib/queries.ts`, `product-card.tsx`, 첫 화면 | `Awaited<ReturnType<…>>[number]`, minmax(0,1fr) | — | 커밋 | 최신순 2열, 나눔 표시, 휴대폰 폭에서 안 넘침 | 없음 |
| 2주차 4 수정·삭제 | 구현 | `market-week2-step4` | updateProduct·deleteProduct, 수정 화면, 삭제 버튼 | 소유자 조건, 옛 사진 정리 순서, CDN 캐시 | — | 커밋 | 남의 상품엔 버튼 없음·수정 화면 404, 사진 교체·삭제 후 저장소에서 옛 파일 사라짐 | 🧪 도전(숨은 id 바꿔 남의 상품 수정). 회고 예시 "사진 파일과 주소를 왜 따로?" |
| 3주차 1 제목 검색 | 구현 | `market-week3-step1` | listProducts({q}), 검색 폼 | GET 폼, ILIKE, LIKE 이스케이프, SQL 주입 | — | 커밋 | 검색어 4개 표(패드, switch, %, `'; drop table…`) | 기대 결과 표(작성자 결과와 비교) |
| 3주차 2 카테고리·판매중 필터 | 구현 | `market-week3-step2` | 조건 배열, 필터 폼 | 주소에 상태 담기, 주소값 검사 | — | 커밋 | 조합, 주소 공유, `?category=해킹` 무시 | 없음 |
| 3주차 3 판매 상태 변경 | 구현 | `market-week3-step3` | isProductStatus, changeStatus, 상태 버튼 | `Object.hasOwn` vs `in` | — | 커밋 | 뱃지·버튼 전환, 목록 흐림, `toString`·`deleted` 거부 | 없음 |
| 3주차 4 연락 방법 권한 | 구현 | `market-week3-step4` | 상세 연락 방법 영역 | "숨기기"와 "안 보내기", 서버 컴포넌트 | — | 커밋 | 비로그인 Ctrl+U에 연락처 없음, 로그인 시 보임 | 없음 |
| 3주차 5 내 판매 상품 | 구현 | `market-week3-step5` | listMyProducts, 대시보드 | filter로 세기 | — | 커밋 | 개수 일치, 내 것만 | 없음. 회고 예시 "브라우저가 보내는 값 중 서버가 검사한 것을 모두 적어보면?"(정리형) |
| 4주차 1 운영용 저장소 나누기 | 배포 | 태그 없음 | GitHub `my-market`, Neon dev 브랜치, Blob `my-market-prod` | 개발/운영 저장소 분리 | push, Neon dev 브랜치, 기본 브랜치 정리, Blob 저장소 생성 | — | 체크박스만 | 없음 |
| 4주차 2 Vercel 배포 | 배포 | 태그 없음 | 운영 서비스 | Storage 연결 시 토큰 자동 주입, 빌드 타입 검사 | Vercel Import + 환경 변수 3개 + Deploy, Connect Store, Redeploy | 운영 주소 | 빌드 로그 Finished TypeScript·마이그레이션 3개, 휴대폰 사진 상품 등록, prod 저장소에 올라감 | 없음 |
| 4주차 3 거래완료율 | 운영 | `market-week4-step1` | `sql/success-metric.sql` | 카테고리별 집계 | Neon SQL Editor(기본 브랜치) | 숫자 | 작성자 값 "7개 중 1개 → 14.3%" | "거래완료율이 낮다면" 상자(측정의 함정) |
| 4주차 4 고아 사진 점검 | 운영 | `market-week4-step1` | `scripts/check-orphan-images.mjs` | 고아 사진, cursor 페이지 넘기기 | `node --env-file=.env.local scripts/check-orphan-images.mjs [--delete]`, `.env.production.local`로 운영 점검 | — | 7/7/0개 → 파일 1개 올리고 1개 → --delete → 0개 | 없음 |
| 4주차 5 사용성·접근성 | 운영 | `market-week4-step1`(globals.css `--primary`) | 대비 수정 | 대비는 "글자색+배경색" 짝 | Lighthouse, 지인 | 관찰 기록 | 과제 4개, Lighthouse 90점, alt, Tab 흐름 | "배운 점" 상자(설명형) |
| 4주차 6 개선 + 4단계 준비 | 운영·기획 | 태그 없음 | 개선 1개, 텀블벅 기능 짝짓기 | — | push | 기록 칸 3개 | 체크박스만 | 짝짓기 표(정답이 표에 이미 채워져 있음) |
| 3단계 완료 점검·회고 | 회고 | — | — | — | — | 4주차+3단계 회고 | 완료 기준 6개 | 회고 칸 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| 원 서비스 둘러보기 | `03-…week1.md` "1 경쟁 서비스 3개 써보기" | 당근은 "(앱)" — 앱 설치가 필요할 수 있음. 가입 지시는 없음 |
| 판매자 연락 방법(개인정보) | `03-…week1.md` "7 판매자 연락 방법 칸" — "전화번호보다 오픈채팅 링크를 추천해요" | 로그인한 누구에게나 공개됨. 가입은 누구나 할 수 있으니 사실상 공개에 가깝다는 설명은 없음 |
| Vercel Blob 저장소 + 토큰(비밀 값) | `03-…week2.md` "① Vercel Blob 저장소 만들기" | "이 토큰도 비밀번호예요" 안내 있음. Public 저장소 |
| 사진 공개 | `03-…week2.md` ①("상품 사진은 누구나 봐야 하니까"), `03-…week4.md` 2("휴대폰 카메라 사진으로 상품 등록") | 사진 속 위치 정보(EXIF)나 개인 물건 노출 안내 없음. canvas로 줄이면 위치 정보가 빠지는지는 교재에 설명 없음(확인 못 함). 서버는 줄이지 않은 파일도 받음 |
| 운영 DB 주소·운영 토큰을 내 컴퓨터 파일에 | `03-…week4.md` "4 운영 루프" — `.env.production.local` | 운영 토큰을 어디서 얻는지 안내 없음(4절 G) |
| 비용 | `03-…week4.md` "저장 용량은 … 무료 사용량을 넘기 전에 알 수 있게 가끔 확인" | 무료 한도 숫자·카드 등록 여부는 교재에 없음. PLAN에는 "카드 등록 없이 시작할 수 있어"라고만. 현재 요금 정책은 확인 못 함 |
| 운영 DB에 지인 계정 | `03-…week4.md` "5 사용성 테스트" | 2단계와 같음. 보관·삭제 안내 없음 |

### 3. PLAN.md 완료 기준 ↔ 교재

| PLAN 완료 기준 | 교재 어디서 | 어떻게 확인 |
|---|---|---|
| 사진 포함 등록 후 검색·필터로 조회 | 2주차 2, 3주차 1·2 | 검색어 4개 표, 필터 조합·주소 공유 |
| 판매 상태 변경이 목록·상세에 즉시 반영 | 3주차 3 | 뱃지·목록 흐림·판매중 필터에서 빠짐 |
| 본인 상품만 수정/삭제(서버 검사) | 2주차 4 | 버튼 숨김, 수정 화면 404, 🧪 숨은 id 조작(**수정만**). 삭제 조작은 확인 절차 없음 |
| 연락 방법은 로그인한 사람에게만 | 3주차 4 | 시크릿 창 Ctrl+U에 연락처 없음 |
| 삭제·사진 교체 시 옛 사진도 지워짐 | 2주차 4, 4주차 4 | 저장소 목록에서 사라짐 확인, 고아 사진 스크립트. 4주차 완료 점검은 "(고아 사진 0개)"를 덧붙임 |
| 키보드로 등록·검색, 사진 대체 텍스트, Lighthouse 90점 | 1주차 4(alt 결정), 4주차 5 | Tab 흐름 직접 해 보기, Lighthouse. "수정 후 … 모두 100점"(작성자) |
| (PLAN 운영 루프) Vercel Analytics + SQL 지표 | 4주차 3 | SQL만. Analytics 확인 단계 없음(4절 A) |

---

## 4. 문제 (튜터 설계에 영향)

### A. PLAN.md와 교재가 다른 곳 / 교재 안에서 서로 다른 곳

1. **"N단계"가 두 뜻으로 쓰임(단계=과정 / 단계=주차 안의 step).** 같은 페이지에서 과정 이름(2단계·3단계·4단계)과 섞여 헷갈림.
   - `02-…week2.md` createSupport 아래: "위조를 알아챌 수 있어요(3단계)" → 2주차 3단계(서버 승인).
   - `02-…week3.md`: "금액은 크리에이터 본인만 보는 대시보드(2단계)에서 보여요" → 3주차 2단계. 2단계는 이 과정 이름이기도 함.
   - `02-…week4.md` 시나리오 10: "4단계 SQL에서 '중간에 사라진 주문'으로 잡힘", 측정 ✅: "3단계 시나리오를 다 했다면" → 4주차 4·3단계. 같은 페이지 회고는 "3단계(당근마켓 미니)".
   - `03-…week2.md` 상품 폼: "2단계 이후 수정 화면에서도 같은 폼을 씁니다" → 실제는 2주차 4단계.
   - `03-…week4.md` 🆘: "4단계의 점검 스크립트로 정리해도 됩니다" → 4주차 4단계(고아 사진). 같은 페이지에 "4단계 준비: 텀블벅"이 있어 과정 4단계로 읽힘.
2. **PLAN 2단계 운영 루프 "결제 실패·취소·금액 조작 시도 시 … 서버 로그 남기기"** ↔ 코드는 금액 불일치(`[결제] 금액 불일치`)와 승인 실패(`[결제] 승인 실패`)만 `console.error`. 실패 주소(`app/support/fail/page.js`)와 `cancelSupport`는 로그 없음. `02-…week4.md` ③도 "승인 실패·금액 불일치 때 남긴 로그"라고만 함 → 교재는 코드와 맞고 PLAN과 다름.
3. **PLAN 3단계 운영 루프 "Vercel Analytics + SQL 지표"** ↔ `03-…week4.md`에는 Analytics 확인 단계 없음(코드에 `<Analytics />`는 남아 있음).
4. **PLAN 3단계 기능 범위의 행 "내 판매 상품 목록 + 연락 방법 수정 | 페이지 나누기(최신 60개까지만)"**가 교재 `03-…week1.md` 기획.md 예시 표에 없음(5행만). 기능 자체는 3주차 5에서 만들고, 60개 제한은 `lib/queries.ts` 주석에만 나옴.
5. **2단계 1주차 2 체크박스 "성공 지표와 목표 숫자 정하기"** ↔ 교재 기획.md 예시에는 목표 숫자가 없음(1단계는 "목표 70%"를 줬음).
6. **2단계 측정 ✅ 숫자가 시나리오와 안 맞음**: `02-…week4.md` "결제 시도 11건 이상, 완료 5건 이상, 실패 이유에 USER_CANCEL 2건과 AMOUNT_MISMATCH 1건". 4주차 2의 휴대폰 결제 1회 + 시나리오 1~8·10에서 생기는 주문을 세면 10건(완료 6건)이고, 시나리오 8을 교재대로 하면 AMOUNT_MISMATCH가 아니라 USER_CANCEL이 하나 더 생김(G-1). 실제 실행 결과는 확인 못 함.
7. **3단계 이름**: 교재 제목·PLAN 제목은 "당근마켓 미니 클론", 학습자 화면·코드는 "동네 마켓", 2단계 회고 칸은 "3단계(당근마켓 미니)". 3단계 마지막 링크는 "4단계 모아(텀블벅 클론)".
8. **완료 기준 문구 차이(작음)**: 3단계 PLAN "삭제하거나 사진을 바꾸면 옛 사진도 지워짐" ↔ `03-…week4.md` 완료 점검 "(고아 사진 0개)", "(숨은 id 조작도 차단)"을 덧붙임. 2단계 PLAN "에러 없이 처리되고 failed" ↔ index "이유와 함께 failed".
9. **프로젝트 이름**: 교재는 `my-coffee`·`my-market`, 정답 `package.json` name은 `"02-buy-me-a-coffee-clone"`·`"03-marketplace-clone"`, 경로는 `projects/<단계>/` 아래. 튜터 비교 시 경로 접두어를 빼야 함(1단계와 같음).

### B. 교재 코드와 `projects/` 정답·태그가 다른 곳

교재 코드 블록 79개를 해당 태그 파일과 비교한 결과, **코드 내용은 전부 일치**(전체 일치 68개, "맨 아래에 추가"·"--primary 한 줄" 같은 부분 블록 11개는 정답에 그대로 포함). 두 프로젝트 모두 `HEAD`와 마지막 태그(`coffee-week4-step1`, `market-week4-step1`)의 차이 없음. 태그는 시간 순서대로 한 줄로 이어짐(1단계의 `linktree-week3-step5` 같은 순서 뒤바뀜 없음). 대신 아래를 알아야 함.

1. **태그 번호 ≠ 교재 단계 번호(1·4주차).**
   - 2단계 1주차: `coffee-week1-step1` = 교재 5단계, `step2` = 교재 6단계. 3단계 1주차: `market-week1-step1/2/3` = 교재 5/6/7단계. (커밋 메시지에 "1주차 코드 1단계"라고 적혀 있음)
   - 2단계 4주차: 태그는 `coffee-week4-step1` 하나 = 교재 4단계(측정 SQL). 1·2·3·5·6단계는 코드 없음.
   - 3단계 4주차: `market-week4-step1` 하나에 교재 3단계(SQL), 4단계(점검 스크립트), 5단계(`--primary` 대비 수정)가 함께 들어 있음.
   - 2·3주차는 태그 번호 = 교재 단계 번호. 2단계 3주차 3(공격해보기)은 코드 없음.
2. **3단계 2주차 3의 CSS는 일부러 나중 태그를 보여 줌**: 교재 블록이 `app/globals.css market-week3-step2`이고 "(격자 CSS는 3주차 2단계에서 고친 버전을 보여줍니다)"라고 밝힘. 그래서 교재대로 한 학습자의 2주차 3 시점 코드는 `market-week2-step3` 태그와 `grid-template-columns` 한 줄이 다름(태그는 `repeat(2, 1fr)`). 3주차 2 교재 본문은 이 줄을 다시 언급하지 않음.
3. **3단계 3주차 1→2의 `.search` 블록**: 3주차 1에서 `.search { flex-direction: row; … }`를 맨 아래에 추가하고, 3주차 2에서 `display: flex`로 바꾸게 함. 태그도 같음(정상). 튜터가 3주차 1 시점 비교 시 `flex-direction: row`가 맞는 값.
4. **교재가 코드를 보여 주지 않지만 태그에서 바뀌는 파일**(학습자 diff에 나오는 것이 정상):
   - 자동 생성: `db/auth-schema.*`(auth CLI), `drizzle/000N_*.sql`, `drizzle/meta/*`, `package.json`·`package-lock.json`.
   - 2단계 `coffee-week1-step1`: `app/globals.css`(".link-list {부터 끝까지 지움" — 글로만 안내), `README.md`.
   - 3단계 `market-week1-step1`: `db/schema.js`("2단계 때처럼 link 표를 빼고" — 코드 블록 없음), `globals.css`.
   - 3단계 `market-week1-step2`: `git mv`만 하고 내용이 그대로인 파일 11개(R100). 내용이 바뀐 것은 교재가 보여 준 `auth.ts`·`layout.tsx`·`db/index.ts`·`drizzle.config.ts`와 설정 파일뿐 — 교재 tsc 에러 목록과 맞음.
5. **1단계 → 2·3단계 시작점**: `linktree-week4-step2`와 `coffee-week1-step1`·`market-week1-step1`의 차이는 교재가 말한 삭제·수정 + README·package name뿐. `app/not-found.js`는 1단계 최상위에 있어 남고, 3단계 `git mv app/not-found.js` 명령이 동작함(확인).
6. 2단계 `README.md` "실행하는 법"은 `npm run db:migrate` → `npm run dev`. 교재와 같은 순서.
7. 태그는 저장소 전체 커밋이라 `coffee-week1-step1..market-week4-step1` 사이에 docs 커밋 2개가 끼어 있음. 비교는 `-- projects/<단계>`로 좁혀야 함.

### C. 원 서비스 이름·로고를 학습자 화면에 쓰게 하는 곳

- **2단계: 있음.** 학습자가 따라 치는 코드가 원 서비스 이름을 화면 제목·탭 제목으로 씀.
  - `02-…week1.md` `app/page.js`: `<h1>☕ Buy Me a Coffee</h1>` (첫 화면 큰 제목)
  - `02-…week1.md` `app/layout.js`: `title: "Buy Me a Coffee"` (브라우저 탭 제목, 모든 페이지)
  - ✅ 확인 문구도 이를 요구: "첫 화면에 "☕ Buy Me a Coffee""
  - 정답 `coffee-week4-step1`까지 그대로(`git grep` 확인). 학습자가 4주차에 **공개 주소로 배포**하므로 원 서비스 이름을 단 사이트가 인터넷에 올라감.
  - 다른 곳은 원 이름이 아님: 공개 페이지 탭 제목 "○○에게 커피 한 잔 ☕", 후원 카드 "☕ 커피 한 잔 사주기".
- **3단계: 화면엔 없음.** 화면·탭 제목은 "🥕 동네 마켓"/"동네 마켓"(`market-week4-step1`에서 "당근" `git grep` 결과 없음). 다만 교재 제목·탭 제목이 "당근마켓 미니 교재"이고, 당근 상징인 🥕를 화면 제목에 씀, 시작 페이지 미리보기 예시 사용자 이름이 "@carrot_seller". 브랜드 연상이 남음.
- 로고·이미지 파일: 두 단계 모두 없음(`public/`은 create-next-app 기본 svg 5개, 교재 HTML에 `<img>` 없음).

### D. 비밀 값처럼 보이는 실제 값

- **토스페이먼츠 테스트 키 2개가 교재에 실제 문자열로 있음** — `02-…week2.md` ".env.local (추가)":
  `NEXT_PUBLIC_TOSS_CLIENT_KEY=test_gck_docs_Ovk5rk1Ew…`, `TOSS_SECRET_KEY=test_gsk_docs_OaPz8L5K…` (HEAD `docs/02-buy-me-a-coffee-clone/tutorial/week2.html` 156~157행).
  - 교재 설명: "토스페이먼츠 문서에 누구나 쓰라고 공개된 테스트 키". 이름에 `docs`가 들어 있고 `test_`로 시작.
  - 토스 결제위젯 연동 가이드(docs.tosspayments.com/guides/v2/payment-widget/integration)를 열어 봤으나 그 페이지엔 자리표시(`{WIDGET_CLIENT_KEY}`)만 있고 이 문자열은 없었음. "문서용 테스트 키"라는 표현은 있음. **이 두 값이 토스 공식 문서에 실제로 공개된 값인지는 확인 못 함.**
  - 튜터 관점: 시크릿 키 모양의 값을 학습자에게 그대로 복사시키는 유일한 곳. 비밀 값 검사 도구가 경고를 낼 수 있음.
- 그 밖: coffee·market 모든 태그에 `.env*` 파일 없음. `postgresql://…@ep-`, `npg_`, `vercel_blob_rw_` 실제 값 없음(교재는 `vercel_blob_rw_...(복사한 값)` 같은 자리표시).

### E. 강사·수업을 전제한 곳 (혼자 학습자가 막히는 곳)

- 강사·수업을 직접 전제한 문장은 없음. 막히면 "정답 코드와 비교" 또는 🆘 상자뿐.
- **다른 사람이 꼭 필요한 과제**
  - 2단계 4주차 5: 사용성 테스트를 "후원자 (지인 A)", "크리에이터 (지인 B)" **두 명**에게 시킴. 4주차 6 예시 관찰도 "지인 A가 …"를 전제.
  - 3단계 4주차 5: "방법은 1단계 4주차 7단계와 같습니다"(지인 1명 이상).
  - 두 단계 4주차 6 "며칠 뒤 새 후원들로 / 재측정": 실제 사용자가 있어야 숫자가 바뀜. 혼자면 본인 테스트 데이터뿐.
- **기기 전제**: 2단계 4주차 2·3(휴대폰 결제·시나리오 7 "휴대폰 1회"), 3단계 2주차 2("휴대폰으로 찍은 큰 사진"), 4주차 2("휴대폰 카메라 사진"). 휴대폰이 없으면 대체 방법 안내 없음.
- 다른 계정이 필요한 확인(남의 대시보드, 남의 상품 수정)은 시크릿 창으로 혼자 가능하다고 교재가 안내함.
- 회고·관찰 기록·지표 기록 칸은 교재 페이지의 `localStorage` 저장 칸이라 튜터가 읽을 수 없음(`tutorial/app.js`의 `localStorage.setItem`). 기획.md·SQL 파일처럼 파일로 남는 것과 구분 필요.

### F. 이해 확인 장치(질문·예측하기)가 없는 주차

| 주차 | 있는 것 | 판단 |
|---|---|---|
| 2단계 1주차 | 왜 상자 4개, 관찰 질문 3개, (도전) 101자 서버 거절, 회고 예시 | 답을 확인하는 질문 없음 |
| 2단계 2주차 | 🧪 금액 위조 실습, 회고 예시 "결제 승인을 왜 서버에서?" | 실습형 1개. 예측 질문 없음 |
| 2단계 3주차 | 공격 6개 표, 회고 예시 | 표에 기대 결과가 미리 적혀 있어 예측형이 아님 |
| 2단계 4주차 | 시나리오 10개 표(기대 결과 제시), "실패 이유 읽는 법" 설명 | **이해 확인 장치 없음** |
| 3단계 1주차 | 에러 번역 표, (실험) `currentContact={123}`, 회고 예시 | 실험 결과를 미리 알려 줌 |
| 3단계 2주차 | 🧪 숨은 id 조작, 회고 예시 | 실습형 1개 |
| 3단계 3주차 | 검색 기대 결과 표, 조작 값 거부 확인, 회고 예시(정리형 "서버가 검사한 것을 모두 적어보면?") | 정리형 1개(답 확인 없음) |
| 3단계 4주차 | 텀블벅 기능 짝짓기 | 짝이 표에 이미 채워져 있어 **사실상 없음** |

두 단계 전체에 "실행하기 전에 결과를 예측하기" 질문은 0개.

### G. 깨진 안내, 낡은 화면 안내, 빠진 단계

1. **금액 위조 실습이 2주차 4 이후엔 교재 절차대로 재현되지 않음.** `02-…week2.md` 🧪: "'후원하기' → 결제창에서 <로 닫기 (지금은 pending으로 남음)" → 그 order_id로 `amount=100`. 2주차 4에서 `cancelSupport`가 들어간 뒤에는 닫는 순간 그 줄이 `failed/USER_CANCEL`이 되고, 성공 페이지는 `order.status === "failed"`에서 먼저 "결제가 완료되지 않았어요"를 돌려줌(코드 확인) → AMOUNT_MISMATCH가 안 나옴. 그런데 `02-…week3.md` 공격 표("2주차 3단계 '금액 위조' 실습")와 `02-…week4.md` 시나리오 8("2주차 3단계 실습을 운영 주소로", 기대 AMOUNT_MISMATCH)이 이 절차를 다시 쓰라고 함. 2주차 4 ✅의 "결제창을 띄운 상태에서 다른 탭으로 Neon을 봄" 방식으로 해야 재현됨 — 이 안내가 3·4주차엔 없음. 완료 기준 "성공 주소의 금액을 바꿔도 서버가 걸러낸다" 확인에 직접 걸림.
2. **3단계 검색 ✅에 필요한 상품을 만들라는 안내 없음**: `03-…week3.md` 표의 "아이패드…", "Nintendo Switch…", 제목에 `%`가 든 상품은 작성자 데이터. 학습자는 미리 그런 제목으로 등록해야 확인 가능.
3. **3단계 고아 사진 ✅의 "저장소에 파일 1개를 직접 올린 뒤"** — 올리는 방법(대시보드 업로드인지 스크립트인지) 없음(`03-…week4.md`).
4. **`.env.production.local`에 넣을 운영 저장소 토큰을 어디서 얻는지 없음**: 4주차 2에서 토큰은 "Connect Store … 자동으로 들어갑니다"라서 학습자가 값을 본 적이 없음. 또 운영 DB 주소를 내 컴퓨터 파일에 두는 위험·`--delete`를 운영에 쓰는 위험은 "먼저 --delete 없이 결과를 보고"만.
5. **작성자가 화면 절차를 직접 확인하지 않았다고 밝힘**
   - 2단계 PLAN: "Vercel 배포 절차는 작성자 첫 실행 시 확인 예정". `02-…week4.md` 꼬리: "Vercel·Neon·토스 화면 안내는 작성 시점 기준".
   - 3단계 PLAN: "Vercel 배포·운영용 Blob 연결 절차는 작성자 첫 실행 시 확인 예정". `03-…week4.md` 꼬리 같은 문구.
   - 해당 화면 안내: Vercel "상단 Storage → Create → Blob", "만든 저장소의 .env.local 탭(또는 설정)", "Storage 탭 → Connect Store", 토스 결제창 "왼쪽 위 <", "기본 선택된 퀵계좌이체", 테스트 결제창의 입력값 안내. 현재 화면과 맞는지 확인 못 함. Connect Store가 만드는 환경 변수 이름이 정확히 `BLOB_READ_WRITE_TOKEN`인지도 확인 못 함.
6. 2단계 4주차 2: `BETTER_AUTH_URL`을 "배포 후 실제 주소로 맞추기"만 있고, 그 뒤 Redeploy 안내는 `NEXT_PUBLIC_` 값에만 붙어 있음(1단계 4주차 4에는 있었음).
7. 2단계 4주차 SQL 주석 "운영(production) 브랜치를 선택" ↔ 본문 "Neon SQL Editor(기본 브랜치)". 3단계 4주차 표 "기본 브랜치 (production/main)" — 이름이 둘 중 무엇인지 모른다는 표현(1단계와 같은 문제).
8. 3단계 1주차 1 "당근 (앱)" — 웹으로 볼 수 있는지·앱 설치가 필요한지 안내 없음. 링크도 없음(2단계는 주소 링크 있음).
9. 3단계 2주차 1에 ✅ 상자가 없음(체크박스만). 마이그레이션이 됐는지 확인 기준 없음.
10. 소유자 검사 확인이 **수정만**: 2단계는 해당 없음, 3단계 2주차 4 🧪는 수정만 조작해 보고 삭제(`deleteProduct`)·상태 변경(`changeStatus`)의 남의 id 조작은 확인 절차 없음(코드에는 소유자 조건 있음).
11. (코드 설계 참고, 교재 언급 없음) 2단계 실패 주소 `/support/fail?orderId=…`와 성공 주소는 로그인 없이 누구나 부를 수 있어, 남의 **pending** 주문 번호를 알면 failed로 바꿀 수 있음(`… eq(support.status, "pending")` 조건만). 주문 번호는 `randomUUID`라 추측은 어려움. 3주차 3 공격 표에 이 경우는 없음.
12. 2단계 공개 후원 목록에 이름·메시지가 공개된다는 안내가 후원 폼에 없음(교재는 "금액은 민감할 수 있어서 뺀다"만 설명).
13. 3단계 4주차 1 🆘: 기본 브랜치 정리(`DELETE FROM "user";`)로 dev 저장소에 사진이 남는다고 안내함(좋음). 다만 1단계 G-12와 같이 "먼저 SELECT" 습관·되살리는 법 안내는 없음.
