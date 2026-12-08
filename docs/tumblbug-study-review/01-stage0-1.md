# tumblbug-study 교재 정리 — 0단계(기초)·1단계(Linktree 클론)

읽은 것: `tb-text/00-foundations--{index,week1,week2}.md`, `tb-text/01-linktree-clone--{index,week1..4}.md` 전부, `docs/00-foundations/PLAN.md`, `docs/01-linktree-clone/PLAN.md`, `projects/00-foundations/`, `projects/01-linktree-clone/` (README·AGENTS.md 포함), `git tag`.
코드 대조: 교재 안 `[코드 경로 태그]` 블록 **전부(55개)**를 스크립트로 `git show <태그>:projects/<단계>/<경로>`와 비교했습니다. 결과는 4절 B에 있습니다.

---

## 0단계 기초 (2주)

### 1. 주차별 표

| 주차 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 스스로 확인 질문·"방금 무슨 일" 정리 |
|---|---|---|---|---|---|---|---|
| 시작 페이지 | 태그 없음 | — | 클라이언트·서버·DB 큰 그림 | — | — | 체크박스만 | 없음 |
| 1주차 1 도구 설치 | 태그 없음 | 개발 환경 | VSCode, Git Bash, Node.js | VSCode·Git·Node LTS 설치, `git config --global user.name/email` | — | `node -v`가 v22.x(20.9 이상), `git --version` 숫자 | 없음 |
| 1주차 2 웹 동작 원리 | 태그 없음 | 글 한 문단 | 클라이언트/서버, URL, HTML·CSS·JS, DB | — | "클라이언트-서버-DB"를 내 말로 쓴 한 문단 | F12 Network 탭 구경(확인 기준 없음) | 있음: "내 말로 한 문단 써보기" |
| 1주차 3 터미널 | 태그 없음 | `~/dev/about-me` 폴더 | pwd·ls·cd·mkdir·code . | — | — | `pwd`가 `/c/Users/내이름/dev/about-me`, VSCode가 빈 폴더로 열림 | 없음 |
| 1주차 4 HTML (+폼 맛보기) | `foundations-html`, `foundations-form` | `about-me/index.html`, `form.html` | 태그·속성, head/body, a, form·label·input, required·minlength | — | — | 제목·목록 2개·링크 3개 보임 / 폼: 빈칸·`abc` 제출 시 말풍선, 비번 가려짐 | "방금 무슨 일" 비슷한 것: "화면의 검사는 우회할 수 있다" 기억하기 |
| 1주차 5 CSS | `foundations-css` | `style.css`, index.html에 class 추가 | 선택자, class, CSS 변수, flex | — | — | 가운데 정렬, 둥근 버튼, hover 시 파란 테두리 | 실험만: "--primary 색을 바꿔보거나 border-radius를 0으로" (예측 질문 아님) |
| 1주차 회고 | 태그 없음 | — | — | — | 회고 3줄(브라우저 저장) | — | 회고 칸만 |
| 2주차 1 JS 핵심 문법 | `foundations-js-practice` | `js-practice/utils.mjs`, `practice.mjs` | 변수, 템플릿 문자열, 객체, map, if, async/await, try/catch, import/export | — | — | `node practice.mjs` 결과 1~7 줄이 교재와 같음, 6번 사이 0.5초 멈춤 | 있음(유일한 예측형): "titles 를 2개로 줄이면 5번이 어떻게 바뀌나?" |
| 2주차 2 브라우저 JS | `foundations-js` | `script.js`, 인사말·다크 모드 버튼 | DOM, 이벤트, defer | — | — | 시각별 인사말, 버튼으로 다크 모드 켜고 끔 | 없음 |
| 2주차 3 JSX 읽기 | (`linktree-week3-step3`의 일부, 따라 치지 않음) | 없음 | JSX, className, `{}`, map, 조건 렌더, key | — | — | 없음("읽히면 성공") | 표로 HTML↔JSX 비교, 질문 없음 |
| 2주차 4 Git | 태그 없음 | about-me 저장소 | init·add·commit·status·log, .gitignore 미리보기 | — | 커밋 1개 | `git log --oneline` 한 줄, `working tree clean` | 없음 |
| 2주차 5 GitHub | 태그 없음 | GitHub 저장소 about-me (Public) | remote, push | GitHub 가입, `git remote add origin`, `git push -u origin main` | GitHub 저장소 | 저장소에 index.html·style.css·script.js 보임 | 없음 |
| 2주차 6 Vercel 배포 + Neon 계정 | 태그 없음 | `about-me-….vercel.app` | 배포, 자동 배포 | Vercel 가입(Hobby)·Import·Deploy, 수정 후 `git push`, Neon 가입 | 배포 주소 | 휴대폰 데이터로 접속, 고친 뒤 push → 1~2분 뒤 반영 | 없음 |
| 0단계 완료 점검·2주차 회고 | 태그 없음 | — | — | — | 회고 3줄 | 완료 기준 3개 체크 | 회고 칸만 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| 이메일(개인정보) | `00-foundations--week1.md` "1 개발 도구 3개 설치하기" — `git config --global user.email` | "GitHub 가입에 쓸 이메일"을 넣게 함. 커밋에 들어가 Public 저장소로 공개된다는 안내 없음 |
| GitHub 계정 | `00-foundations--week2.md` "5 GitHub에 올리기" | 저장소를 Public으로 만들게 함 |
| Vercel 계정(비용) | `00-foundations--week2.md` "6 Vercel로 첫 배포" | "플랜은 Hobby(무료)" |
| Neon 계정 | `00-foundations--week2.md` "1단계 준비: Neon 계정" | GitHub로 가입만 |

### 3. PLAN.md 완료 기준 ↔ 교재

| PLAN 완료 기준 | 교재 어디서 | 어떻게 확인 |
|---|---|---|
| 자기소개 페이지가 실제 URL로 접속됨 | 2주차 6 Vercel 배포 | 휴대폰(와이파이 끄고)에서 주소 열기. 교재는 "(휴대폰에서도)"를 덧붙임 |
| 코드가 GitHub 저장소에 있음 | 2주차 5 GitHub | 저장소 페이지에 파일 3개 보임 |
| "클라이언트-서버-DB"를 자기 말로 한 문단 | 1주차 2 웹 동작 원리 | 체크박스 "한 문단 써보기"뿐. 쓴 글을 어디에 남기는지·무엇이 맞는지 기준 없음 |

---

## 1단계 Linktree 클론 (4주)

### 1. 주차별 표

| 주차 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 스스로 확인 질문·"방금 무슨 일" 정리 |
|---|---|---|---|---|---|---|---|
| 시작하기 전 1~3 | 태그 없음 | `~/dev` 폴더 | 클라이언트·서버·DB·API·ORM 큰 그림 | Node·Git 확인, `git config`, GitHub·Neon·Vercel 가입 | — | `node -v` v20.9 이상 | 없음 |
| 1주차 1 경쟁 서비스 3개 써보기 | 태그 없음(코드 없음) | 비교표 | 경쟁 서비스 분석 | Linktree·인포크링크·리틀리 **실제 가입**, 링크 2개 이상 등록 | `~/dev/my-links-plan/기획.md` 비교표, 화면 캡처 | 체크박스만 | 없음 |
| 1주차 2 문제 정의·기능 목록·성공 지표 | 태그 없음 | 기획.md 3절 | 스코프, 스코프 크립, MVP, 성공 지표 | — | 문제 정의 한 문장, 포함/제외 표, 성공 지표(목표 70%) | "제외 칸이 비어 있지 않은지" | 없음(교재 결정 예시 답안을 줌) |
| 1주차 3 와이어프레임 3장 | 태그 없음 | 와이어프레임 3장(종이·excalidraw) | 와이어프레임, 화면 이동 | — | 사진 파일 | 체크박스만 | 있음: "링크가 0개일 때, 3개로 꽉 찼을 때 화면은 어떻게 보이나?" |
| 1주차 4 디자인 결정 | 태그 없음 | 무드보드 3장, 디자인 결정표 | 위계·여백·일관성·대비, 디자인 토큰 | — | 기획.md 디자인 결정표(색 7개·글꼴·모서리·폭) | 내 색이면 WebAIM으로 4.5:1 확인 | 없음 |
| 1주차 5 데이터 구조 + 개념 ERD | 태그 없음 | 데이터 구조 초안, ERD 그림 | 1:N, ERD | — | 기획.md 데이터 구조, ERD 그림 | "네모 2개와 선 1개, 1과 N" | 그리는 순서 4단계(질문형 "사용자 한 명은 링크를 몇 개?") |
| 1주차 회고 | — | — | — | — | 회고 3줄 | — | 회고 칸만 |
| 2주차 1 Next.js 프로젝트 | `linktree-week2-step1` | `my-links` 프로젝트 | Next.js, npm/npx, 개발 서버, app/ 구조 | `npx create-next-app@16.3.6 my-links ...`, `npm run dev` | 커밋 | `✓ Ready`, localhost:3000 시작 화면 | 없음 |
| 2주차 2 Neon DB 연결 | `linktree-week2-step2` | `db/index.js`, `drizzle.config.js`, `/api/health` | 환경 변수, .env.local, 패키지 고정 설치, route.js | Neon New Project(Singapore), `.env.local`에 DATABASE_URL, `npm install --save-exact ...` 4개 | 커밋 | `/api/health`가 `{"ok":true,"dbTime":...}`, `git status`에 .env.local 없음 | 왜 상자만("왜 이런 API를 만드나요?") |
| 2주차 3 로그인 설정 + 테이블 | `linktree-week2-step3` | `lib/auth.js`, `db/auth-schema.js`(생성), `db/schema.js`, auth route | 테이블·기본키·외래키·세션, 해시, 마이그레이션, 비밀키 | 비밀키 생성(`node -e ...`), `npx auth@1.7.6 generate ...`, `npx drizzle-kit generate --name init`, `npm run db:migrate`, `curl` 가입 테스트 | `drizzle/0000_init.sql`, 커밋 | migrate 성공 문구, Neon Tables에 표 5개, curl 응답에 `tester_one`, account.password가 해시 | 있음(정리형): "1주차에 그린 개념 ERD와 무엇이 달라졌나요?" |
| 2주차 4 가입·로그인 화면 | `linktree-week2-step4` | globals.css·layout·page, 서버 액션, /signup·/login, 임시 대시보드 | 쿠키, 서버 액션, "use client", useActionState, redirect | — | 커밋 | 중복 이메일 에러·입력 유지 / 새 가입 → 대시보드 인사 / 틀린 비번 에러 / 로그인 성공 | 흐름도 ①~⑪ 설명, 질문 없음 |
| 2주차 5 비로그인 차단 | `linktree-week2-step5` | `lib/session.js`, 대시보드 보호 | 서버에서 로그인 확인 | — | 커밋 | 시크릿 창 /dashboard → /login | 없음 |
| 2주차 회고 | — | — | — | — | 회고 | — | 있음: "쿠키와 세션을 내 말로 설명하면?" |
| 3주차 1 링크 추가·목록 | `linktree-week3-step1` | `lib/links.js`, createLink, link-form, 대시보드 목록, CSS | CRUD, 서버 검사, revalidatePath, http/https만 허용 | — | 커밋 | `javascript:alert(1)` 거절, 3개 추가, "3 / 3개" 안내 | 없음 |
| 3주차 2 수정·삭제 | `linktree-week3-step2` | updateLink·deleteLink, link-item | 소유자 조건(id AND user_id), useState | — | 커밋 | 잘못된 주소 에러, 수정·삭제, **두 탭 실험**, (도전) 숨은 id 바꿔 남의 링크 수정 시도 | "방금 무슨 일": "화면(탭 B)은 속았지만 서버가 막은 것입니다" |
| 3주차 3 공개 페이지 | `linktree-week3-step3` | `app/[username]/page.js`, not-found, CSS | 동적 주소, notFound, 필요한 칸만 select | — | 커밋 | 시크릿 창에서 보임, 대문자 주소도 됨, 없는 이름 404 | 왜 상자만 |
| 3주차 4 로그아웃 | `linktree-week3-step4` | signOut, 로그아웃 버튼, 첫 화면 분기 | 세션 삭제 | — | 커밋 | 로그아웃 후 /dashboard → /login | 없음 |
| 3주차 5 SQL 미니 수업 | `linktree-week3-step5` | (교재상 파일 없음, 태그엔 `sql/sql-basics.sql`) | SELECT·WHERE·ORDER BY·LIMIT, "user" 함정, JOIN·LEFT JOIN·GROUP BY, INSERT·UPDATE·DELETE | Neon SQL Editor에서 SQL 실행(INSERT/UPDATE/DELETE 포함) | — | 사용자별 링크 수가 보임, INSERT 후 대시보드에 나타나고 DELETE 후 사라짐 | Drizzle↔SQL 대응표, 질문 없음 |
| 3주차 회고 | — | — | — | — | 회고 | — | 있음: "화면에서 막는 것과 서버에서 막는 것의 차이는?" |
| 4주차 1 배포 준비 코드 | `linktree-week4-step1` | `scripts/migrate.mjs`, build 스크립트, `vercel.json`, drizzle.config 수정 | 자동 마이그레이션, VERCEL_ENV, 리전 | `npm run build` | 커밋 | 빌드 첫 줄 "[migrate] … 건너뜁니다", `✓ Compiled successfully` | 없음 |
| 4주차 2 GitHub에 올리기 | 태그 없음 | GitHub 저장소 my-links | remote, push | `git remote add`, `git push -u origin main` | GitHub 저장소 | 폴더 보임, .env.local 없음, 단계별 커밋 보임 | 없음 |
| 4주차 3 개발/운영 DB 나누기 | 태그 없음 | Neon dev 브랜치 | DB 브랜치 | Neon New branch `dev`, .env.local 교체, 기본 브랜치에서 `DELETE FROM "user";` | — | 기본 브랜치 user·link 비어 있음, dev엔 데이터, `/api/health` ok | 왜 상자("user만 지웠는데 링크도 지워지나요?") |
| 4주차 4 Vercel 배포 | 태그 없음 | 운영 서비스 | 운영 비밀키, 환경 변수, Redeploy, 빌드 로그 | 비밀키 생성, Vercel Import + 환경 변수 3개 + Deploy, BETTER_AUTH_URL 고친 뒤 Redeploy | 운영 주소 | `/api/health` ok, 휴대폰으로 가입→링크 3개→공개 페이지, 기본 브랜치에만 1줄 | 없음 |
| 4주차 5 사용량 측정 | `linktree-week4-step2` | Analytics, `sql/success-metric.sql` | 방문 수 측정, 성공 지표 SQL(FILTER·EXISTS·nullif) | `npm install --save-exact @vercel/analytics@2.0.1`, push, Vercel Analytics Enable, 운영 브랜치에서 SQL 실행 | 성공 지표 숫자 | Analytics에 방문 수, SQL 한 줄 결과 | 없음 |
| 4주차 6 운영 루프 | 태그 없음 | — | 로그, 상태 확인 순서, 표 구조 변경 절차 | Vercel Logs 보기 | — | (체크박스만) 404 요청 찾기, localhost 링크가 운영에 안 보임 | 없음 |
| 4주차 7 사용성 테스트 + 접근성 | 태그 없음 | — | 사용성 테스트, 접근성, Lighthouse | 지인에게 부탁, Lighthouse 실행 | 관찰 기록표(과제 4개), 접근성 점검 결과(브라우저 저장 칸) | 키보드만으로 가입~삭제, Lighthouse 90점 이상, 200% 확대 | 없음 |
| 4주차 8 지표 기반 개선 | 태그 없음 | 개선 1개 | 지표→관찰→가설→수정→재측정 | `git push`(배포) | 기록 칸 3개(개선 전 숫자, 관찰·가설, 바꾼 것·개선 후 숫자) | 체크박스만, "며칠 뒤 지표 다시 측정" | 있음(정리형): 가설 한 문장 쓰기 |
| 1단계 완료 점검·회고 | — | — | — | — | 4주차+1단계 회고 | 완료 기준 7개 체크 | 회고 칸만 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| GitHub·Neon·Vercel 가입 | `01-linktree-clone--index.md` "2 서비스 계정 3개 만들기" | 0단계에서 이미 했으면 확인만. "모두 무료입니다" |
| 실제 서비스 가입(개인 이메일) | `01-linktree-clone--week1.md` "1 경쟁 서비스 3개 직접 써보기" | Linktree·인포크링크·리틀리 3곳 가입, 링크 등록, 캡처 |
| DB 비밀번호가 든 접속 주소(비밀 값) | `01-linktree-clone--week2.md` "② 접속 주소를 환경 변수 파일에 넣기" | 공유 금지·유출 시 비밀번호 재설정 안내 있음 |
| 로그인 비밀키 | `01-linktree-clone--week2.md` "② 로그인용 비밀키를 환경 변수에 추가" | 운영용은 4주차 4에서 따로 만듦 |
| 운영 DB에 실제 사람의 이메일 저장 | `01-linktree-clone--week4.md` "4 Vercel로 배포하기" ~ "7 사용성 테스트" | 지인이 실제 이메일로 가입. 개인정보 보관·삭제 안내 없음 |
| 방문 통계 수집 | `01-linktree-clone--week4.md` "① 방문 수 측정 붙이기" | "쿠키를 쓰지 않고" 설명, 개인정보처리방침 문장 권고 |
| 비용 | 위 Neon·Vercel·Analytics 모두 무료라고만 씀 | 무료 한도·카드 등록 여부는 교재에 없음. 현재 요금 정책은 확인 못 함 |

### 3. PLAN.md 완료 기준 ↔ 교재

| PLAN 완료 기준 | 교재 어디서 | 어떻게 확인 |
|---|---|---|
| 실제 URL로 배포되어 외부에서 접속 가능 | 4주차 4 | 휴대폰(데이터)에서 운영 주소 접속, `/api/health` ok |
| 가입 → 로그인 → 링크 3개 → 공개 페이지 노출 | 2주차 4, 3주차 1·3, 4주차 4 | 로컬 ✅ 확인 + 4주차 4의 휴대폰 실행 |
| 4번째 링크 추가가 막힘(서버에서도) | 3주차 1·2 | 3주차 2 "두 탭 실험"(로컬에서만, 운영에선 확인 안 함) |
| 다른 사람의 링크를 수정/삭제할 수 없음 | 3주차 2 | "🧪 도전"(선택 과제)으로 **수정만** 시도. 삭제는 확인 절차 없음 |
| 지인 1명이 자기 SNS 프로필에 써봄 | 4주차 7 "끝나고 물어볼 것" 끝 문장 | "써봐 달라고 부탁하세요"뿐. 확인 방법 없음(지인 말에 의존) |
| 성공 지표를 운영 DB에서 계산해 기록 | 4주차 5(SQL), 4주차 8(기록 칸) | SQL 결과 한 줄, 기록 칸(브라우저 저장) |
| 키보드만으로 가입~링크 추가 + 주요 색 대비 4.5:1 | 키보드: 4주차 7 ③ / 대비: 1주차 4 ④ | 키보드는 직접 해 보기. 대비는 교재 완료 점검에서 **Lighthouse 90점**으로 바뀜(4절 A 참고). 4주차 7에 "색을 바꿨다면 대비도 다시 확인" 한 줄 |
| (PLAN 학습 목표에만 있음) 지표로 개선 1회 | 4주차 8 | 기록 칸. index 완료 기준엔 있고 PLAN·4주차 완료 점검엔 없음 |

---

## 4. 문제 (튜터 설계에 영향)

### A. PLAN.md와 교재가 다른 곳 / 교재 안에서 서로 다른 곳

1. **1단계 완료 기준이 세 곳에서 다름.**
   - PLAN: "주요 색 조합의 명도 대비가 4.5:1 이상". 교재 index·4주차: "Lighthouse 90점 이상" (대비 기준 없음).
   - `01-…index.md` "이 단계를 끝냈다는 기준": "그걸 바탕으로 개선을 한 번 해본다". `01-…week4.md` "1단계 완료 기준 점검"과 PLAN에는 개선이 빠짐.
   - index "키보드만으로도 쓸 수 있고" ↔ 4주차·PLAN "가입~링크 추가가 가능하고" ↔ 4주차 7 본문은 "가입 → 링크 추가 → 수정 → 삭제".
   - 튜터가 어느 목록을 기준으로 완료를 판정할지 정해야 함.
2. **3주차 단계 수**: `01-…week3.md` 머리에 "3주차 · 4단계"인데 실제 5단계(5 SQL 미니 수업). index "이번 단계에서 배우는 것" 3주차 줄에도 SQL이 없음(PLAN 체크리스트에는 있음).
3. **SQL 수업 범위**: PLAN "제외: 인덱스·트랜잭션·서브쿼리 (4단계 6주차에서)". 교재 4주차 5의 `success-metric.sql`은 `EXISTS (SELECT 1 …)` 서브쿼리를 씀(설명은 "SQL 읽는 법" 한 줄). PLAN "각 SQL 옆에 같은 일을 하는 Drizzle 코드" ↔ 교재는 SELECT·UPDATE 2곳만 나란히 둠.
4. **잘못된 단계 번호 참조**
   - `01-…week2.md` "② 로그인용 비밀키…" .env.local 예시: "DATABASE_URL=postgresql://...(1단계에서 넣은 그대로)" → 실제로는 2주차 **2단계**에서 넣음.
   - `01-…week3.md` "③ 함정 하나": "1주차에 order 대신 position을 쓴 것과 같은 이유" → 1주차 초안은 "순서"라고만 썼고, position으로 바꾼 것은 2주차 3단계 ⑤.
   - `01-…week3.md` "5 SQL 기초": "4단계에서는 이 위에 인덱스·트랜잭션" ↔ PLAN "4단계 6주차". 같은 페이지에서 "4단계"가 3주차 4단계(로그아웃)와도 겹쳐 헷갈림.
   - `01-…week3.md` ✅ "④의 결과에 내 사용자 이름과 링크 개수" → 사용자별 링크 수는 SQL 주석 ⑤(GROUP BY) 결과. 소제목 ④에 JOIN(④)·GROUP BY(⑤)가 함께 있어 번호가 어긋남.
5. **0단계 태그 순서 안내가 셋 다 다름**: 교재 순서 html → form → css → js-practice → js / `projects/00-foundations/README.md` "foundations-html, foundations-css, foundations-form, …" / 실제 커밋 순서 html → css → js-practice → js → form.
6. **Node 버전 표기**: 0단계 1주차 "v22.x.x처럼(20.9 이상)", 1단계 index "v20.9.0 이상 (작성자 검증 환경: v22.14.0)" — 서로 맞음. 다만 "LTS 설치"만 지시하므로 학습자 버전은 22가 아닐 수 있음(현재 LTS 번호는 확인 못 함).
7. **프로젝트 이름**: 교재는 `my-links`로 만들게 하고, 정답 `package.json` name은 `"01-linktree-clone"`. 경로도 정답은 `projects/01-linktree-clone/` 아래(학습자 저장소는 최상위). 튜터 비교 시 경로 접두어를 빼야 함.

### B. 교재 코드와 `projects/` 정답·태그가 다른 곳

교재 코드 블록 55개를 해당 태그 파일과 비교한 결과, **코드 내용은 전부 일치**(전체 일치 또는 "맨 아래에 추가"·"scripts 부분"·"이미 만든 코드" 같은 부분 블록은 정답에 그대로 포함). 0단계 2주차 3의 JSX 미리보기(`../01-linktree-clone/app/[username]/page.js`, `linktree-week3-step3`)도 일치. 대신 **태그 구조**에 문제가 있습니다.

1. **`linktree-week3-step5` 태그가 4주차 이후 시점에 찍힘.** 이 태그는 `linktree-week4-step2`의 후손이라(`git merge-base --is-ancestor` 확인), 3주차 5 시점인데 `scripts/migrate.mjs`, `vercel.json`, `@vercel/analytics`가 든 `package.json`, `sql/success-metric.sql`, 바뀐 `drizzle.config.js`·`layout.js`가 들어 있음. 3주차 5 학습자 코드와 이 태그를 그대로 비교하면 "4주차 파일이 없다"는 엉뚱한 차이가 나옴. 3주차 5의 바른 기준은 `linktree-week3-step4` + `sql/sql-basics.sql`.
2. **`sql/sql-basics.sql`은 태그에만 있고 교재는 파일을 만들라고 하지 않음**("SQL Editor"에 붙여 넣으라고만 함). 반대로 `sql/success-metric.sql`은 교재가 "프로젝트에 파일로 저장해 두고"라고 함.
3. **`foundations-form` 태그가 0단계 마지막 커밋**(23:28, `foundations-js` 뒤). 1주차 4(폼) 시점인데 태그 안의 about-me는 2주차 다크 모드까지 끝난 상태(`theme-button` 있음).
4. **form.html 위치**: 교재 `00-…week1.md` "폼(form) 맛보기": "같은 폴더에 form.html을 만들어"(= about-me) ↔ 정답 `html-practice/form.html`. 교재대로 하면 form.html이 about-me 저장소에 커밋·배포됨(2주차 5 ✅는 파일 3개만 언급).
5. **0단계 1주차 HTML 단계에 정답 링크 없음**: `foundations-html` 태그는 있으나 교재 4단계 끝엔 `🔎 정답 코드: foundations-form`만 있음.
6. **4주차 태그 번호 ≠ 교재 단계 번호**: 교재 4주차는 8단계, 태그는 `step1`(= 교재 1단계), `step2`(= 교재 **5단계** 사용량 측정) 둘뿐. 2·3·4·6·7·8단계는 코드 없음(태그 없음). 2·3주차는 태그 번호 = 교재 단계 번호.
7. **태그는 저장소 전체(모노레포) 커밋**이라 `git diff 태그A 태그B`에 다른 단계 파일·문서가 섞임(예: `linktree-week4-step2..linktree-week3-step5` 사이에 coffee·market·docs 커밋 40여 개). 비교는 반드시 `-- projects/01-linktree-clone`처럼 경로를 좁혀야 함.
8. 태그 사이 파일 변경 목록과 교재 안내는 위 1·2를 빼면 맞음(`linktree-week2-step4`에서 `app/page.module.css` 삭제 = 교재 `rm app/page.module.css`).
9. 참고: `drizzle.config.js`가 `@next/env`를 불러오지만 `package.json`에 직접 적혀 있지 않음(next를 통해 `package-lock.json`에 `node_modules/@next/env`로 들어옴). 작성자 검증에서는 동작했다고 되어 있음. 다른 npm 버전에서 되는지는 확인 못 함.

### C. 원 서비스 이름·로고를 학습자 화면에 쓰게 하는 곳

- **없음.** 학습자 앱 화면 글자는 "My Links"(`app/layout.js` metadata, `app/page.js` 제목). 로고·이미지를 쓰게 하는 곳 없음.
- "Linktree"는 교재 제목, 0단계 CSS 주석(`/* 4. 링크 목록을 Linktree 처럼 둥근 버튼 모양으로 */` — 주석이라 화면엔 안 나옴), 1주차 비교표에만 나옴.
- 대신 1주차 1단계는 Linktree·인포크링크·리틀리 **실제 가입**과 화면 캡처를 시킴(개인 이메일 제공).

### D. 비밀 값처럼 보이는 실제 값

- **없음.** 교재·모든 linktree/foundations 태그에서 `postgresql://`, `npg_`, 긴 base64 문자열, `.env*` 커밋을 찾아봤으나 실제 값 없음. 교재 예시는 `postgresql://사용자:비밀번호@ep-xxxx-pooler…`처럼 자리표시.
- 테스트 값: `test1@example.com` / `password123`(curl 가입 테스트) — 시험용 값.
- 정답 저장소 GitHub(`github.com/joona0306/tumblbug-study`)가 공개인지는 확인 못 함(교재 정답 링크는 모두 이 저장소의 `tree/<태그>/projects/...`).

### E. 강사·수업을 전제한 곳 (혼자 학습자가 막히는 곳)

- 강사·수업을 직접 전제한 문장은 없음. 막히면 "정답 코드와 비교하세요"뿐이라 질문할 곳이 없음.
- **다른 사람이 꼭 필요한 과제**: 4주차 7 사용성 테스트("지인 1명 이상"), 완료 기준 "지인 1명이 실제로 자기 SNS 프로필에 이 링크를 써본다". 혼자 학습자는 완료 불가 → 튜터가 대체 방법을 정해야 함.
- 4주차 8 "며칠 뒤 지표 다시 측정": 실제 사용자 여러 명이 있어야 숫자가 의미 있음(교재도 "숫자가 크게 의미 없더라도"라고 인정).
- 3주차 2 "🧪 도전"은 다른 계정이 필요하지만 시크릿 창으로 혼자 가능.
- 회고·관찰 기록·기획 칸 일부는 "이 브라우저에 저장"되는 교재 페이지 입력칸이라 튜터가 읽을 수 없음(기획.md·SQL 결과처럼 파일로 남는 것과 구분 필요).

### F. 이해 확인 장치(질문·예측하기)가 없는 주차

| 주차 | 있는 것 | 판단 |
|---|---|---|
| 0단계 1주차 | "내 말로 한 문단 써보기"(2단계), F12 실험 | 1~5단계 중 3·4·5단계엔 질문 없음 |
| 0단계 2주차 | 예측형 1개("titles 를 2개로 줄이면…") | Git·GitHub·Vercel 단계엔 없음 |
| 1단계 1주차 | 와이어프레임 자기 질문 3개, ERD 질문 | 정답 확인 없음 |
| 1단계 2주차 | ERD 비교 상자, 회고 예시 "쿠키와 세션을 내 말로" | 단계별 질문 없음 |
| 1단계 3주차 | 두 탭 실험·도전 뒤 설명, 회고 예시 1개 | 단계별 질문·예측 없음 |
| 1단계 4주차 | 없음(회고 칸 "가장 크게 배운 것"뿐) | **이해 확인 장치 없음** |

전 주차에서 "실행 전에 결과를 예측하기"는 0단계 2주차 1곳뿐.

### G. 깨진 안내, 낡은 화면 안내, 빠진 단계

1. **3주차 5에서 아직 없는 dev 브랜치를 고르라고 함.** `01-…week3.md` "① 준비": "개발용(dev) 브랜치를 고릅니다 — 운영 DB에서는 실습하지 마세요!" — dev 브랜치는 4주차 3에서 처음 만듦. 3주차 시점엔 기본 브랜치 하나뿐(PLAN도 "개발용 DB 브랜치에서만"). 정답 `sql-basics.sql` 머리 주석도 dev 브랜치 전제.
2. **약속된 "4주차 백업·복구"가 없음.** `01-…week3.md`: "(실수했을 때 되살리는 법은 4주차 백업·복구에서)" — 4주차 전체에 백업·복구 절 없음.
3. **4주차 8 "기획 문서의 '다음에 할 것'"**: 1주차 기획.md에 그런 절을 만드는 안내가 없음.
4. **작성자가 화면 절차를 직접 확인하지 않았다고 PLAN이 밝힘**: 0단계 PLAN "GitHub·Vercel 화면 절차는 작성자 첫 실행 시 확인 예정", 1단계 PLAN "실제 Vercel 배포·Neon 브랜치 절차는 작성자 첫 실행 시 확인 예정". 교재 4주차 꼬리 "Vercel·Neon 화면 안내는 작성 시점 기준". → 0단계 2주차 5·6, 1단계 2주차 2(Neon New Project·추가 기능 끄기), 2주차 3(Neon Tables), 4주차 2~6이 낡았을 수 있음. 현재 화면과 맞는지는 확인 못 함.
5. 4주차 3 "Parent branch: 기본 브랜치(production 또는 main)" — 이름이 둘 중 무엇인지 모른다는 표현. 확인 못 함.
6. 2주차 1 ✅ "To get started, edit the page.js file." — 정답 `linktree-week2-step1:app/page.js`에 "To get started, edit the" 문구 있음(일치).
7. 2주차 1: 명령에 `--no-agents-md`를 넣으면서 🆘는 "npm run dev를 처음 실행하면… AGENTS.md, CLAUDE.md 파일이 생겼어요"라고 함. 정답 저장소에도 두 파일이 커밋됨. 모순은 아니지만 이 옵션 설명이 없음. 튜터가 학습자 diff에서 이 두 파일을 무시해야 함.
8. 3주차 2 도전은 수정만 시험하고 **삭제의 소유자 검사는 확인 절차 없음**(완료 기준엔 "수정/삭제").
9. 4번째 링크 차단·소유자 검사는 로컬에서만 확인하고 운영 주소에서는 다시 확인하지 않음.
10. 1주차 디자인 결정표에 없는 `--primary-text`가 2주차 globals.css에 처음 나오고, 1주차 대비표의 "버튼 글자 / 메인 색" 값(다크 6.22)은 이 변수 기준 — 결정표만 보고 색을 바꾼 학습자는 버튼 글자색을 놓칠 수 있음.
11. 0단계 1주차 `git config`에 넣은 이메일이 Public 저장소 커밋으로 공개된다는 안내 없음(GitHub 비공개 이메일 설정 안내 없음).
12. 4주차 3 ②에서 운영 브랜치에 `DELETE FROM "user";`를 실행시키는데, 3주차 5가 강조한 "같은 WHERE로 먼저 SELECT" 습관이나 되살리는 법 안내가 없음.
