# tumblbug-study 교재 정리 — 4단계(모아, 텀블벅 클론 20주) 마지막: 16~20주차

읽은 것: `tb-text/04-tumblbug-mvp--week16.md` ~ `--week20.md` 전부(5개, 2,514행), `docs/04-tumblbug-mvp/PLAN.md` 전체(HEAD, 229행), `docs/04-tumblbug-mvp/templates/README.md`·`06-case-study.md`·`08-incident-review.md`·`09-ops-log.md`, `docs/04-tumblbug-mvp/tutorial/index.html`(완료 기준·계정 줄)·`week16~20.html`(href·`data-tag`·`data-lines`만), `projects/04-tumblbug-mvp/docs/` 의 `docker.md`·`aws.md`·`load-test.md`·`launch.md`·`accounts.md`·`case-study/`(README·week17~20 4개 전부)·`operations.md`(4~6번·운영 루프)·`explain.md`(숫자 줄), `scripts/simulate-ops.mts` 전체(HEAD), `.github/workflows/ops-check.yml`, `package.json` scripts, 태그 사이 diff(`compose.yaml`·`lib/env.ts`·`.env.example`·`app/layout.tsx`·`e2e/smoke.spec.ts`·`scripts/ops-check.mts`·`simulate-ops.mts`·`rules.ts`·`FundFlow.module.css`·`e2e/fund.spec.ts`·`(list)/page.tsx`), 저장소 루트 `.gitattributes`·`.github/workflows/tumblbug-ec2.yml`(정답 ec2.yml과 diff), `git log`(tumblbug-week15-step3 → HEAD 전부), `git tag`(접두어 없는 `week16-step1~4`, `week17-step1~2`, `week18~20-step1` 9개).
코드 대조: 교재 안 `[코드 경로 태그]` 블록 **전부(24개)** 를 스크립트로 `git show <태그>:projects/04-tumblbug-mvp/<경로>`와 비교했습니다. 이 범위에도 경로·태그가 없는 블록은 없습니다. 태그마다 바뀐 파일과 교재 블록의 대응은 `digest-scripts/tagfiles5.py`(`tagfiles4.py`에서 주차 범위 `range(16,21)`과 태그 목록 한 줄만 바꿈, 결과 `tagfiles5.txt`)로 셌습니다. 결과는 5절 B에 있습니다.
범위 밖: 1~15주차 교재(03·04 정리본 참고), `.env` 파일(열지 않음), 외부 서비스 화면(AWS·GitHub·Neon·Vercel·Google 설문지·UptimeRobot — 가입·로그인하지 않음), 스크립트 실행(`ops:simulate`·`ops:check`·`ops:end`·k6·Lighthouse·테스트·빌드를 돌리지 않음 — git 명령과 대조용 Python만).

---

## 4단계 모아 (16~20주차)

### 1. 주차별 표

활동 종류: 기획 / UX / 디자인 / 구현 / 배포 / 운영 / 회고. **16·17주차는 태그 step 번호 ≠ 교재 단계 번호**, 18~20주차는 태그 1개가 그 주 전체(5절 B-1).
"이해 확인 장치"의 🤔 = "스스로 확인"(질문을 펼치면 답이 나옴, 답을 적는 칸·채점은 없음).

| 주차 | 활동 | step(태그) | 학습자가 만드는 것 | 새 개념 | 학습자가 실행하는 명령(설치·DB·외부 서비스·배포만) | 남기는 문서·산출물 | ✅ 확인 방법 요약 | 이해 확인 장치 |
|---|---|---|---|---|---|---|---|---|
| 16주차 1 Docker 준비 | 배포(설치) | 태그 없음 (정답 안내서 `docs/docker.md`@`week16-step1` — 교재가 가리키지 않음) | — | 가상화 → 가상 머신 플랫폼 → WSL 2 → Docker Desktop 사슬 | `winver`, `wsl --install --no-distribution`(관리자), `wsl --update`, `wsl --status`, Docker Desktop 설치(약관 Accept, 로그인 Skip) | — | `wsl --status` 기본 2·경고 없음, Engine running, `docker version` Server, `wsl -l -v` docker-desktop Running 2 | 🤔 1개 |
| 16주차 2 Dockerfile | 배포 | `week16-step1` | `next.config.ts`(일부, `output: "standalone"`), `Dockerfile`, `.dockerignore` | multi-stage(deps·migrator·builder·runner), 캐시, 비밀값은 이미지에 넣지 않기, `NEXT_PUBLIC_`는 빌드 인자, `HOSTNAME=0.0.0.0`, `USER node`, HEALTHCHECK | — | — | **✅ 상자 없음**(체크박스만) | 🤔 2개 |
| 16주차 3 compose로 띄우기 | 배포 | `week16-step1` | `compose.yaml` | db → migrate → app 순서(depends_on 조건), 볼륨, restart | `docker compose up --build`, `docker compose down (-v)` | — | localhost:3000 목록, `/api/health` ok, `docker ps` healthy | 없음 |
| 16주차 4 AWS 요금 안전장치 | 배포(계정) | 블록 없음 (태그 `week16-step2` = `docs/aws.md`만, 교재가 안 씀) | 루트 MFA, Budgets 2개(`moa-zero-spend`, `moa-monthly-5usd`), IAM `moa-admin`+MFA | 무료 요금제 크레딧, 루트 vs 작업용 사용자 | **AWS 가입·카드 등록(직접)**, 웹 콘솔 설정 | — | 오른쪽 위 `moa-admin @ 12자리`, 예산 2개, 서울 리전 | 없음 |
| 16주차 5 EC2 + 고정 IP | 배포 | 태그 없음 | `moa-ec2`(Ubuntu 24.04, t3.micro, 16GiB gp3, 보안 그룹 `moa-ec2-sg`, 크레딧 Standard), 키 페어 `.pem`, 탄력적 IP | 요금이 붙는 것(인스턴스·공인 IPv4·EBS), 중지 vs 종료 | AWS 콘솔 | — | 실행 중·2/2 검사 통과, 퍼블릭 IPv4 = 탄력적 IP | 🤔 1개 |
| 16주차 6 서버 준비·HTTPS | 배포 | `week16-step3` | `deploy/ec2-setup.sh`, `deploy/compose.prod.yaml`, `deploy/Caddyfile` | 스왑, Docker 공식 저장소, 로그 크기 제한, 리버스 프록시(Caddy), sslip.io + Let's Encrypt | `ssh -i ~/.ssh/moa-ec2-key.pem ubuntu@탄력적IP 'bash -s' < deploy/ec2-setup.sh` | — | Docker·Compose version, `/swapfile … 1024M` | 없음 |
| 16주차 7 자동 배포 | 배포 | `week16-step3` | `deploy/deploy.sh`, `.github/workflows/ec2.yml`(158줄) | GHCR, 이미지 태그 = 커밋 SHA, `workflow_run`, healthy 기다린 뒤 바꿔 끼우기, 자동 롤백, GITHUB_TOKEN 잠깐 빌려주기 | GitHub Environment `ec2`(Secret 2·Variable 1) + `EC2_ENABLED=true`, 보안 그룹 SSH "위치 무관", PR 합치기 | — | Actions EC2 build·deploy ✅, `https://IP를-로-이은.sslip.io/api/health` commit | 🤔 2개 |
| 16주차 8 롤백 연습 | 운영 | 태그 없음 | — | 수동 롤백(image_tag) vs 자동 롤백 | Actions → EC2 → Run workflow(image_tag = 첫 버전 SHA) | — | **✅ 상자 없음**(작성자 기록 [실제]만). 체크 "두 번째 버전 배포 → 첫 번째 복귀" | 없음 |
| 16주차 9 부하 테스트 | 운영 | `week16-step4` | `lib/load-test.ts`(일부), `load/oversell.js` (라우트 3개·환경 변수 코드 없음) | k6 VU·thresholds·p95, 토스만 가짜, 이중 잠금(`VERCEL`), `timingSafeEqual`, 정확성 vs 성능 | `docker run … grafana/k6:2.3.0 run - < load/oversell.js`(**코드 주석 안에만**), (선택) EC2 | — | **✅ 상자 없음**(작성자 결과 [실제] 표). 체크 "초과 판매 0" | 🤔 2개 |
| 16주차 10 실습 후 정리 | 운영 | 태그 없음 | — | 종료 vs 중지, 다음 날 요금 확인 | AWS 인스턴스 종료·탄력적 IP 릴리스·볼륨·SG·키 페어 삭제, GitHub `EC2_ENABLED=false`·Environment `ec2` 삭제, Neon `ec2` 브랜치 삭제 | — | 체크 "다음 날 Billing 요금이 늘지 않는지 (작성자: 0)". ✅ 상자 없음 | 없음 |
| 16주차 회고 | 회고 | — | — | — | — | 회고("그림의 어느 고리였나?") | — | 회고 칸 |
| 17주차 1 실제 사람을 받기 전 세 가지 | 운영(구현) | `week17-step1` | `components/layout/StudyNotice.tsx`, `AppFooter.tsx`, `app/privacy/page.tsx` (layout에 넣기·CSS 3개·env 검사 코드 없음) | 학습용 안내, 개인정보 안내는 코드가 실제로 저장하는 것과 같아야, `noopener` | — | `/privacy` 화면 | ✅ [실제] 노란 띠·푸터·`/privacy` 200·`e2e/launch.spec.ts`(코드 없음) | 없음 |
| 17주차 2 의견 보내기 | 운영 | 태그 없음 | Google 설문지 | `NEXT_PUBLIC_` 값은 빌드 때 새겨짐 → Config + 재배포 | forms.google.com(게시·응답자 링크), Vercel `NEXT_PUBLIC_FEEDBACK_URL`(Production·Config), Redeploy | 설문지 | **✅ 상자 없음**(🆘에 시크릿 창 확인) | 없음 |
| 17주차 3 운영 시작 전 점검과 초대 | 운영 | 태그 없음 | 운영 관리자 계정, 테스트 프로젝트 숨김, 알림 확인, 두 번째 계정으로 운영 테스트 결제 1건 | "막혔다고 하면 고쳐 주지 말고 먼저 적기" | 운영 사이트·Sentry·UptimeRobot·Actions 확인, QR 코드 | 창작자·후원자 안내문(`docs/launch.md` 4·5번) | 체크 4개. **✅ 상자 없음** | 없음 |
| 17주차 4 2주 동안 쌓이는 것 [가상] | 운영 | `week17-step2` | `scripts/simulate-ops.mts`(시나리오 부분) | 퍼널, 핵심 지표(결제 완료 ÷ 상세 = 26.2%) | `npm run ops:simulate`, `npm run ops:check -- --project=번호` (스크립트 나머지·package.json 줄·`--project` 코드 없음) | (강의 뒤) 운영 일지 `09-ops-log.md` 1주차 | 퍼널 표 [가상]. **✅ 상자 없음** | 🤔 2개 |
| 17주차 회고 | 회고 | — | — | — | — | 회고("막힌 것 · 사용자가 막힌 것") | — | 회고 칸 |
| 18주차 1 숫자 | 운영(분석) | `week18-step1` | `sql/week18-funnel-paths.sql` | 사람 단위 퍼널(`bool_or`), 건너뛸 수 있는 단계가 있으면 개수 비율은 틀림 | `npm run db:sql -- sql/week18-funnel-paths.sql` (또는 Neon SQL Editor) | — | 표 [가상] 20·10·50%·4·70%(틀림). **✅ 상자 없음** | 없음 |
| 18주차 2 말 묶기 | UX(분석) | (코드 없음) | 설문 묶음 표 | 말을 믿기 전에 코드·화면으로 확인 | — | 묶음 표 | **✅ 상자 없음** | 없음 |
| 18주차 3 줄 세우기 | 기획 | (코드 없음) | 영향·확신·노력 표, 성공 기준(배송지 통과율 50% → 70% 이상) | 한 번에 하나(둘), 기준은 고치기 전에 | — | 우선순위 표 | **✅ 상자 없음** | 🤔 3개 |
| 18주차 4 장애 회고 1건 | 운영 | (코드 없음) | 장애 회고 | 탓하지 않고 구조에서, 할 일까지 | — | `templates/08-incident-review.md` 1건 | "✅ 예시 [가상]"(확인 방법 아님) | 없음 |
| 18주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 19주차 1 테스트 먼저 | 구현 | `week19-step1` | `e2e/shipping-errors.spec.ts` | 고치기 전 실패 확인 = 개선 전 기록, `aria-invalid`, `toHaveAccessibleDescription`, `toBeInViewport` | (테스트 실행 명령 없음) | 개선 전 기록 | ✅ 개선 전 기록 [실제] | 없음 |
| 19주차 2 고치기 | 구현 | `week19-step1` | `lib/funding/rules.ts`(일부), `components/fund/ShippingStep.tsx` (`FundFlow.module.css`·`rules.test.ts`·`e2e/fund.spec.ts` 수정 없음) | 규칙은 한 곳, 첫 틀린 칸 `focus()`, "한 번 누른 뒤부터" 표시 | — | 개선 후 기록 | ✅ 개선 후 기록 [실제] | 없음 |
| 19주차 3 운영 점검에 배송지 통과율 | 운영(구현) | `week19-step1` | `lib/funnel.ts`(`getShippingPass` 일부) (`ops-check.mts`·DB 테스트 코드 없음) | 측정 도구가 먼저 맞아야 재측정 가능 | `npm run ops:check -- --project=번호` | — | ✅ 전후 [실제] | 없음 |
| 19주차 4 PR → CI → CD, 재측정 | 배포·운영 | 태그 없음 | 브랜치·커밋 2개·PR, 재측정 표(빈칸) | 개선마다 커밋 나누기 | PR·합치기 | PR 본문(18주차 근거 + 전후 표), (강의 뒤) 2주 재측정 표 | **✅ 상자 없음** | 🤔 2개 |
| 19주차 회고 | 회고 | — | — | — | — | 회고 | — | 회고 칸 |
| 20주차 1 접근성 | 구현 | `week20-step1` | `components/like/LikeButton.tsx`, `e2e/keyboard.spec.ts` (`(list)/page.tsx`의 h2는 글로만) | Lighthouse heading-order·label-content-name-mismatch, 키보드만으로 흐름 | `npx -y lighthouse@13.5.0 https://운영주소/projects --only-categories=accessibility --form-factor=mobile --view` | — | ✅ 작성자 기록 [실제]. 체크 "90 이상" | 없음 |
| 20주차 2 운영 종료 | 운영 | `week20-step1` | `lib/ops/purge.ts`, `scripts/end-of-service.mts` (package.json `ops:end` 줄 없음) | 세기만이 기본, DB 이름 한 번 더, 한 트랜잭션 | `DATABASE_URL="지울 DB 주소" npm run ops:end [-- --confirm=DB이름]` | — | ✅ 작성자 확인 [실제](연습용 Docker DB) | 🤔 2개 |
| 20주차 3 완료 기준 점검 | 회고 | — | 완료 기준 표 | — | — | 내 완료 기준 표(근거 링크) | — | 없음 |
| 20주차 4 케이스 스터디 | 회고 | — | 케이스 스터디 초안 | [가상]/[실제] 나눠 적기 | — | 케이스 스터디(`templates/06-case-study.md`) | **✅ 상자 없음** | 없음 |
| 20주차 회고 | 회고 | — | — | — | — | 20주차 + 4단계 전체 회고 | — | 회고 칸 |

### 2. 외부 계정·비용·개인정보가 처음 나오는 곳

| 무엇 | 처음 나오는 곳 | 비고 |
|---|---|---|
| Docker Desktop 약관 | `04-…week16.md` 1 ⑤ "약관 Accept → 로그인·가입은 Skip (… Docker 계정이 필요 없어요)" | 요금 언급 없음. 정답 `docs/docker.md`에만 "개인 학습용은 무료". 약관 원문은 확인 못 함 |
| 메모리 8GB·64비트 요구 | `04-…week16.md` 1 ① "Docker 공식 문서 … 2026-09-27 확인. 64비트, 메모리 8GB 이상" | 공식 문서 원문은 이번에 읽지 않음 — 확인 못 함 |
| **AWS 계정·카드 등록** | `04-…week16.md` 4 📌 "계정 만들기와 카드 등록은 직접 합니다" | 가입 절차 안내 없음. PLAN 134행 "계정 생성·결제 수단 등록은 독자가 직접". 시작 페이지 계정 목록에 "(16주차) AWS" 있음(index 112행). PLAN 26행 "AWS(16주차, 소액 과금 가능)" |
| **AWS 비용 조건** | `04-…week16.md` 4 📌 "무료 요금제는 크레딧(최대 200달러·6개월)으로 쓰고, 크레딧을 넘어도 청구되지 않습니다 (6개월 뒤나 크레딧을 다 쓰면 계정이 닫힘)" | 정답 `docs/aws.md` 0번은 "가입 즉시 100달러 + 활동하면 최대 100달러 더"(2026-09-27 확인이라고 적힘). AWS 공식 페이지는 확인 못 함 |
| 요금이 붙는 자원 | `04-…week16.md` 5 표 "공인 IPv4 … 시간당 0.005달러 ≈ 한 달 3.6달러", "디스크(EBS) 존재하는 동안", 크레딧 사양 "Unlimited 면 … 추가 요금", AMI "Ubuntu Pro(유료 지원), … with SQL Server(라이선스 요금 — 비쌈)" | 금액은 AWS 공식 페이지로 확인 못 함 |
| 요금 알림 메일(Budgets) | `04-…week16.md` 4 ② 표 | Budgets 만드는 화면 경로는 교재에 없음(정답 `aws.md`에 "검색창 Budgets → 예산 생성 → 템플릿 사용(간소화)") |
| 휴대폰 인증 앱(MFA) | `04-…week16.md` 4 ① "Google/Microsoft Authenticator" | 휴대폰을 잃었을 때 안내(백업)는 `aws.md`에만 |
| IAM 사용자 비밀번호·콘솔 로그인 URL(12자리 계정 번호) | `04-…week16.md` 4 ③ | 계정 번호를 화면 캡처·대화에 올리지 말라는 안내 없음 |
| **SSH 열쇠 파일 `.pem`** | `04-…week16.md` 5 키 페어 "비밀번호 대신 쓰는 열쇠 파일 → 내 사용자 폴더의 .ssh 로 옮긴다", 7 `EC2_SSH_KEY` ".pem 파일 내용 전체" | 교재에는 "채팅·저장소에 올리지 말 것" 경고 없음(정답 `aws.md` 3-1에만 "⚠️ `.pem` 파일은 채팅·GitHub 저장소·스크린샷에 올리지 않는다") |
| 서버를 인터넷에 열기 | `04-…week16.md` 7 "보안 그룹 SSH(22) 소스를 '위치 무관'으로 … 작성자 서버에는 … 접속 시도가 7번" | |
| 도메인 | `04-…week16.md` 6 💡 "sslip.io 는 … 무료 서비스라, 도메인을 사지 않고도 이름이 생깁니다" | **커스텀 도메인(비용)은 16~20주차 교재에 없음** — PLAN 17·142·172행과 정답 `docs/operations.md` 6번에만 |
| GHCR(GitHub 이미지 보관소) 비공개 이미지 | `04-…week16.md` 7 ec2.yml "비공개 이미지" | 보관 비용·용량 한도 언급 없음 — 확인 못 함. 삭제는 `aws.md` 4번 "(선택) GitHub Packages → moa-app" 에만 |
| Neon `ec2` 브랜치 | `04-…week16.md` 7 ec2.yml "개발 DB(tumblbug_dev)를 복사한 Neon 브랜치" | 무료 한도 언급 없음. 정리는 10단계 |
| 부하 테스트 비밀값 | `04-…week16.md` 9 load-test.ts "LOAD_TEST_SECRET" | 값을 어디에 넣는지는 교재에 없음(5절 G-1) |
| 실습 뒤 요금 확인 | `04-…week16.md` 10 "다음 날 Billing 에서 요금이 더 늘지 않는지 (작성자: 0)" | |
| **실제 사람의 개인정보 수집 시작** | `04-…week17.md` 1 💡 "이제 실제 사람의 이메일·이름·배송지를 받게 되며" | `/privacy` 표: 가입 정보, 로그인 기록(IP·브라우저), 배송지, 후원 메시지, 방문자 쿠키·화면 테마, 요청 수 제한용 IP("하루가 지나면 지워요" — 정답 `lib/cron/daily.ts`가 1일 지난 `rate_limit` 줄을 지움, 확인). 로그인 기록 IP·브라우저는 `db/auth-schema.ts` `ip_address`·`user_agent`로 확인. "학습용 안내문이며 법률 검토를 받은 약관이 아니에요" — 법 요건은 확인 못 함 |
| Google 설문지(Google 계정) | `04-…week17.md` 2 "forms.google.com → 새 설문지 … (선택) 연락처" | 이메일 수집 끔·로그인 없이 응답. **선택 연락처 질문으로 받는 개인정보는 `/privacy` 표·"어디에 보관하나요"(Neon·Vercel·Sentry·토스만)에 없음** |
| 창작자 1명 + 지인 3~5명 모집 | `04-…week17.md` 머리 "창작자 1명의 프로젝트를 올리고 지인 3~5명이 테스트 결제로 후원" | 정답 `docs/launch.md` "이 교재의 작성자는 오프라인 스터디에서 사용자를 모집했다" |
| 운영에서 테스트 결제 | `04-…week17.md` 3 "관리자가 아닌 두 번째 계정으로 운영에서 테스트 결제 1건" | 결제창 인증은 사람이 직접(11주차) |
| 사용자 데이터 삭제 약속 | `04-…week17.md` 1 `/privacy` "스터디가 끝나면 모든 계정과 후원 기록을 지워요", "아직 '탈퇴' 버튼이 없어서 운영자에게 알려 주세요" | 지우는 도구는 20주차 2. "스터디가 끝나면"이 혼자 학습자에게는 언제인지 없음 |
| Lighthouse 내려받기 | `04-…week20.md` 1 `npx -y lighthouse@13.5.0` | |
| **운영 DB 주소를 내 컴퓨터 명령줄에** | `04-…week20.md` 2 `DATABASE_URL="지울 DB 주소" npm run ops:end` | 15주차 3 "운영 DB 주소는 내 컴퓨터에 두지 않음"과 반대(5절 A-7). 명령 기록(셸 history)에 남는다는 안내 없음 |
| 백업 브랜치 보관 기간 | `04-…week20.md` end-of-service 주석 "(그 브랜치도 약속한 기간이 지나면 지운다)" | "약속한 기간"이 어디에도 정해져 있지 않음(`/privacy`에도 없음) |
| Vercel Blob 사진 삭제 | `04-…week20.md` 2 `BLOB_READ_WRITE_TOKEN` 이 있으면 함께, 없으면 Vercel → Storage → Blob | 토큰을 어디서 얻는지 안내 없음 |
| 비용 정리 | 16주차: AWS(무료 요금제 크레딧 안, 청구 0이 작성자 기록), 공인 IPv4·EBS·Unlimited·유료 AMI 경고. 17~20주차: 돈을 내는 단계 없음 | 커스텀 도메인 비용은 교재에 없음 |

### 3. PLAN.md 완료 기준 ↔ 교재 (최종: 1~20주차 전체)

PLAN.md `## 완료 기준 (Definition of Done)` 192~208행, 체크박스 **17개**. 03(1~9주차)·04(10~15주차)에서 남긴 칸을 이 범위로 채운 최종 표입니다. "20주차 교재 판정"은 `04-…week20.md` 3 완료 기준 표(15줄 — #6·#12, #10·#11을 한 줄로 합침)의 값입니다.

| # | PLAN 완료 기준 | 교재 어디서 (1~20주차) | 어떻게 확인 | 20주차 교재 판정 (근거) | 남은 문제 |
|---|---|---|---|---|---|
| 1 | 등록 → 목록 → 리워드 선택 → 배송지 → 결제 → 진행률·남은 수량 반영 | 7주차 3(등록), 8주차 2~4(리워드·목록·상세·진행률), 9주차(무한 스크롤), 10주차 1~4(리워드·배송지·확인), 11주차 1·2·4(결제·승인·재고 차감·내 후원 내역) | 등록 ✅, 상세 숫자 ✅, 10주차 e2e, 11주차 "직접 테스트 결제 1건", `/me/fundings` | ✅ (흐름 테스트) | **결제 뒤 상세의 진행률·남은 수량이 바뀌는지 보는 ✅는 교재 어디에도 없음.** 재고 차감 자동 검사는 `e2e/payment.spec.ts` "토스 테스트 결제 … 재고 1개 차감"(토스 키가 있을 때만 — 04 정리) |
| 2 | 후원 단계 새로고침 유지, 결제 후 초기화 | 유지: 10주차 1·2·4. 초기화: 교재에 단계·코드 없음(정답 `ClearDraft.tsx`, tumblbug-week11-step2) | 유지 ✅ + e2e `page.reload()` | ✅ (e2e/fund) | **`e2e/fund.spec.ts`에 결제 뒤 초기화 검사가 없음**(HEAD에서 `ClearDraft`·`reset`·`sessionStorage`를 grep — fund.spec 59행 "새로고침해도 … 그대로"뿐). 정답 예시 문서는 근거로 `ClearDraft`도 적음 |
| 3 | 초과 판매 없음(동시 결제 50건 부하 테스트) | 6주차 2·7(제약·조건부 차감), 11주차 2(주문 선점 트랜잭션), **16주차 9(k6 50명)** | `tests/db/confirm.test.ts`, k6 checks(판매 ≤ 한정, 성공 1, 품절 49) | ✅ (k6, 16주차) | 16주차 9는 라우트 3개·`LOAD_TEST_SECRET` 설정이 교재에 없어 교재만으로는 k6를 돌릴 수 없을 것으로 보임(5절 G-1, 실행해 보지 않음) |
| 4 | API 응답 코드 규칙, 요청 수 제한 | 9주차 1·2(`/api/projects` 400·429), 11주차 3·5(웹훅), 12주차 1·5(찜 201/200/401/400/403), 14주차 1(연기 테스트), 16주차 9 🤔(부하 테스트 주소 404 — 코드는 교재·태그 밖, B-4) | e2e likes·payment·smoke, `tests/db/rate-limit` | ✅ (연기 테스트·DB 테스트) | 찜(사용자별 30/분)·퍼널(IP별 60/분) 제한은 정답에만(04 정리) |
| 5 | 인덱스 전후 EXPLAIN ANALYZE | 6주차 6 | 전후 계획·시간 | ✅ (`docs/explain.md` 118배·257배) | 숫자는 `docs/explain.md` 11·12행(12.146→0.103ms, 40.930→0.159ms)과 맞음(직접 대조) |
| 6 | Docker·EC2·HTTPS 동작 기록, 리소스 정리 | **16주차 1~7(Docker·EC2·HTTPS), 10(정리)** | 16-3 ✅ healthy, 16-7 ✅ HTTPS health commit, 16-10 체크 "다음 날 Billing" | ✅ (16주차, 다음 날 요금 0) | "기록이 있다" — 학습자가 기록을 어디에 남기는지 교재가 정하지 않음. 정리 목록이 정답 `aws.md` 4번보다 짧음(스냅샷·AMI·GHCR 이미지·다른 리전 확인 빠짐) |
| 7 | 찜 즉시 반영·실패 시 되돌림 | 12주차 2·3·5 | ✅ 하트·헤더 +1, e2e "서버가 실패하면 되돌아감" | ✅ (e2e/likes) | — |
| 8 | 마감 후 성공/실패, 예약 작업이 DB에 확정 | 8주차 1·3, 13주차 3, 15주차 2·3 | `tests/db/cron.test.ts`, 매일 아침 Ops check | ✅ (DB 테스트) | 운영에서 Cron이 실제로 도는지 보는 ✅ 없음(04 정리) |
| 9 | 권한 분리 | 7주차 2~4, 8주차 2, 10주차 2~4, 11주차 5, 12주차 5, 13주차 1·2·5 | e2e fund·payment·likes·ops | ✅ (e2e·DB 테스트) | — |
| 10 | 모든 PR에서 CI 통과 | 5주차 5, 6주차 1, 이후 계속, 19주차 4 | Checks 탭 | ✅ (14주차, #11과 한 줄) | 19주차 2 화면을 바꾸면 10주차 `e2e/fund.spec.ts`의 `getByRole("alert")` 검사가 깨질 것으로 보이는데 고치는 안내가 없음(5절 G-6, 실행 안 함) |
| 11 | CI 통과 코드만 배포, PR 미리보기 주소·DB | 14주차 1~5 | 14주차 5 체크(미리보기 댓글·health commit·Neon 브랜치 삭제) | ✅ (14주차) | 04 정리 G-2(ci.yml `workflow_call` 등 교재 밖) 그대로 |
| 12 | EC2 배포 GitHub Actions 자동화, 롤백 연습 | **16주차 7(ec2.yml·deploy.sh), 8(롤백 연습)** | 16-7 ✅ Actions EC2 build·deploy, 16-8 체크 "image_tag 로 첫 번째 버전 복귀" | ✅ (#6과 한 줄) | 학습자는 **수동 롤백만** 함. 자동 롤백(고장 난 이미지)은 작성자 기록뿐 — PLAN 221행 "예측하고 확인하기 (고장 난 이미지 → 자동 롤백 확인)" 실습 없음 |
| 13 | 운영 에러가 Sentry에 기록되고 알림 | 5주차 6, 11주차 3, 13주차 3·4, 14주차, 15주차 4 | 15주차 4 History·메일 | ✅ (15주차, 실제로 Fatal 을 잡음) | — |
| 14 | Figma 디자인 시스템과 코드 토큰·**컴포넌트 이름** 일치 | 4주차 1·2, 5주차 1~3, 코드 주석("Figma LikeButton: Default / Liked" 등) | `tests/tokens.test.ts` | ✅ (tests/tokens.test.ts) | **과장**: `tests/tokens.test.ts`의 describe는 "Figma 색 토큰 = CSS 변수", "간격·모서리 토큰", "다크 색 두 곳"뿐 — 컴포넌트 이름은 비교하지 않음(HEAD 직접 확인) |
| 15 | 실제 창작자 1명 운영, 개선 1회 이상 전후 지표 | 17주차(가상 사례), 18주차(가상 분석), 19주차(실제 코드 개선, 재측정 빈칸), 실제 운영은 "강의 뒤" | 19주차 4 재측정 표(빈칸) | **⏳ 여러분** (교재는 가상 사례로 시연) | 교재 순서대로 하면 개선을 먼저 합치게 되어 "개선 전 2주" 실제 값을 잴 수 없음(5절 A-1·E) |
| 16 | 케이스 스터디(상태 관리 도구 선택 이유 포함) | 20주차 4, 양식 `06-case-study.md`, 예시 `docs/case-study/week20-case-study.md` | — | ✅ 예시 (4단계 — 여러분은 자기 것을) | 교재 20-4 표(6칸)에 **상태 관리 칸이 없음**(예시 문서 4번 ADR 표에는 "상태 관리" 줄 있음). PLAN 180행 "데모 영상"·양식 "데모 영상 1분" — 교재 언급 없음, 예시 문서에도 없음 |
| 17 | 키보드 조작, Lighthouse 접근성 90 이상 | 5주차 2·4, 8주차 4, 9주차 3, 10주차 4, 12주차 2, 13주차 5, **20주차 1** | `e2e/keyboard.spec.ts`(데스크톱만, `isMobile`이면 skip), Lighthouse 명령 | ✅ (1단계) | 작성자 측정은 "운영: 홈·목록·로그인·가입·개인정보 100 · 로컬 운영 빌드: 상세 100, 필터 목록 98"로 두 곳에서 섞여 있음 |

- 17개 전부 교재 어딘가에 대응이 있음. 다만 **#15는 강의 뒤로 미뤄졌고**, #2·#14는 20주차 판정의 근거 파일이 그 기준을 실제로 검사하지 않음, #1은 "진행률·남은 수량 반영"을 확인하는 절차가 없음.
- 시작 페이지(`tutorial/index.html` "이 단계를 끝냈다는 기준")는 8줄로 줄여 적고, PLAN에 없는 "사이트가 멈추면 가동 감시 알림"을 넣음(5절 A-10).

### 4. 이 범위에서 쓰는 양식 (`docs/04-tumblbug-mvp/templates/`)

"README 쓰는 때"는 `templates/README.md` 표, "교재에서 쓰는 곳"은 16~20주차 교재에서 직접 확인한 곳입니다. week16~20.html의 href는 17주차 코드 안 `/privacy` 1개뿐 — **양식·문서 링크는 0개**(경로는 글자로만 적힘).

| 파일 | 이름 | 무엇을 채우나 | README 쓰는 때 | 교재에서 쓰는 곳 |
|---|---|---|---|---|
| `09-ops-log.md` | 주간 운영 일지 | 숫자(퍼널 5단계 표·핵심 지표·가장 많이 빠진 단계·점검 4가지), 알림과 장애, 사용자의 말(그대로), 이번 주 고친 것, 다음 주 할 것 | 17~20주차 | 17주차 4 🔁 "운영 일지(templates/09-ops-log.md)에 옮겨 적습니다", 체크 "(강의 뒤) 실제 2주 운영 → 운영 일지 1주차". 양식은 `week17-step1` 커밋에서 추가. **채운 예시 없음**(정답 `week17-operate.md` 6번은 "옮겨 적는다"만). 양식에 **배송지 통과율 칸이 없음**(5절 A-8) |
| `08-incident-review.md` | 장애 회고 | (04 정리 그대로) | 15주차~ | 18주차 4 "templates/08-incident-review.md 로, 알림이 온 날마다 1건씩" + 예시 [가상]. 예시의 항목(시간 순서·원인·영향·아쉬운 점·할 일)은 양식 칸과 맞음(정답 `week18-prioritize.md` 5번은 양식 칸 이름대로 채움) |
| `06-case-study.md` | 케이스 스터디 | 1 문제와 사용자 ~ 7 배운 것, 데모 영상·스크린샷 3장·Figma 링크·구조도·CI/CD 그림 | 20주차 | 20주차 4 "양식: docs/04-tumblbug-mvp/templates/06-case-study.md · 예시 답안: projects/04-tumblbug-mvp/docs/case-study/week20-case-study.md". 교재 표는 6칸(문제와 사용자·결정·숫자·운영 개선·한계·배운 것) — 양식 7절과 이름·수가 다름(디자인·무엇을 만들었나 없음) |
| `04-adr.md` | 결정 기록 | — | 2주차~ | 16~20주차에 새 ADR 쓰는 단계 없음. 20주차 예시 문서 4번이 ADR 요약 표 |
| `05-pr-checklist.md` | PR 셀프 리뷰 | — | 5주차~ | 19주차 4 "PR 본문에 18주차 근거와 위 전후 표" — 양식 언급 없음 |
| `01~03`·`07` | — | — | — | 언급 없음 (20주차 예시 문서 1번이 `02-interview-synthesis-example.md`를 가리킴) |

교재가 가리키는 양식 밖 문서(정답 `projects/04-tumblbug-mvp/docs/`):

| 문서 | 교재에서 가리키는 곳 | 정답에 처음 생긴 때 |
|---|---|---|
| `docs/docker.md` | **가리키지 않음** (PLAN 223행만 "실제 화면 기준으로 (`…/docs/docker.md`)") | `week16-step1` |
| `docs/aws.md` | 16주차 7 ec2.yml **주석 안에만** "docs/aws.md 4번", "docs/aws.md 에 만드는 방법" | `week16-step2`(교재가 안 쓰는 태그), step3·17-1·17-2에서 바뀜 |
| `docs/load-test.md` | **가리키지 않음** (EC2에서 k6 하는 법은 여기에만) | `week16-step4` |
| `docs/accounts.md` | 17주차 3 체크, 20주차 end-of-service 주석 | 커밋 4ae7596 → `week17-step2` 태그에 처음 포함 |
| `docs/launch.md` | 17주차 3 "docs/launch.md 4·5번", 20주차 end-of-service 주석 "7번" | `week17-step1` |
| `docs/case-study/week17-operate.md` | 17주차 4 "전체 기록" | `week17-step2` |
| `docs/case-study/week18-prioritize.md`·`week19-improve.md` | **가리키지 않음** | `week18-step1`·`week19-step1` |
| `docs/case-study/week20-case-study.md` | 20주차 4 "예시 답안" | `week20-step1` |
| `docs/operations.md` | 20주차 end-of-service 주석 "5번처럼 Neon 에서 지금 시점의 브랜치" | 15주차 (16-1·18·19에서 바뀜) |
| `docs/explain.md` | 20주차 3 표 | 6주차 |

### 4-2. PLAN·교재에 적힌 피드백·작성자 경험 기록 (이 범위, 빠짐없이)

PLAN.md에 있는 것:
- **176행 "누가 하나 (2026-09-28 결정)"**: "실제 사용자 운영은 교재를 마친 학습자가 강의 뒤에 직접 … 정답 코드는 가상 사례(`npm run ops:simulate`, `…/docs/case-study/`)로 18~20주차 흐름을 끝까지 시연". `week17-step2` 커밋에서 추가. 누가 결정했는지는 문서에 없음 — 확인 못 함.
- **217~224행 "HTML 교재로 옮길 때 지킬 것"**(`week17-step1` 커밋에서 PLAN에 추가, 날짜 2026-09-27): 14~16주차를 마친 작성자의 말 "시키는 대로 따라 했지만 이해하고 한 것은 아니다". 예시 질문 3개와 "예측하고 확인하기" — 16주차 반영 여부는 5절 F.
- 132~134행 요금 안전장치 "(16주차 첫 단계)" — 교재는 4단계(5절 A-6).

교재에 있는 것(작성자 경험 상자·기록):
- `week16` 1 🆘 "작성자가 실제로 겪은 문제" — "가상화가 활성화되지 않은…" (가상 머신 플랫폼 빠뜨림)
- `week16` 2 🆘 "작성자가 미리 막은 함정" — 빈 `public` 폴더 → `mkdir -p public`
- `week16` 6 ✅ "작성자 검증: Docker 29.8.1, Compose v5.5.1, Let's Encrypt 인증서 발급 확인"
- `week16` 7 "작성자 서버에는 문을 넓힌 지 몇 시간 만에 … 접속 시도가 7번", 🆘 "작성자는 보안 그룹을 고치기 전에 PR 을 합쳐서 이 실패를 겪었어요"
- `week16` 8 "✅ 작성자 기록 [실제]" 수동 롤백 d8ace9b → 553d87c, 자동 롤백 17초
- `week16` 9 "✅ 작성자 결과 [실제]" 로컬 p95 1.0초 / EC2 4.37초(기준 3초 ❌), 원인 "DB 까지 쿼리 1번 왕복 180ms, 연결은 5개뿐"
- `week16` 10 "(작성자: 0)"
- `week17` 1 "✅ 확인하는 법 [실제]", 2 🆘 "작성자가 실제로 막힌 곳" 3개(게시 버튼, …/edit 주소, Secret으로 넣으면 링크 안 보임)
- `week18` 4 예시 [가상] 끝 "할 일: 운영 안내서에 Vercel·Neon 상태 페이지 주소 추가 — [실제] 반영함"(정답 `operations.md` 91행 확인)
- `week19` 1~3 "개선 전/후 기록 [실제]", "전후 [실제]"
- `week20` 1 "✅ 작성자 기록 [실제]" Lighthouse, 2 "✅ 작성자 확인 [실제] — 연습용 Docker DB" 계정 135개 → 관리자 1개
- 꼬리 "마지막 검증": 16주차 2026-09-27(Windows 11 Home 10.0.26200 · WSL 2.7.14 · Docker Desktop 4.92.0 · Ubuntu 24.04.4 · Caddy 2.10 · k6 2.3.0), 17~20주차 2026-09-29.

---

## 5. 문제 (튜터 설계에 영향)

### A. PLAN.md와 교재가 다른 곳 / 교재 안에서 서로 다른 곳

1. **개선과 "개선 전 측정"의 순서가 맞지 않음.** 17주차 머리 "17~20주차는 강의 뒤에 여러분이 직접", 19주차 4 체크 "PR(커밋 둘) → CI 통과 → 합치기 → 운영 배포" + "(강의 뒤) 2주 재측정" 표 "개선 전 2주 / 개선 후 2주". 교재대로 19주차에 개선을 운영에 합치고 실제 운영은 강의 뒤에 시작하면 **"개선 전 2주"의 실제 값이 생길 수 없음**. 18주차 성공 기준 "50% → 70%"도 가상 사례 숫자에서 나온 것이라 학습자 데이터의 출발점이 아님. PLAN 완료 기준 #15 "개선 1회 이상의 전후 지표"와 직결.
2. **단계 수 머리말이 맞지 않음**: `week17` "17주차 · **5단계**"(실제 4단계), `week18` "**5단계**"(4단계), `week20` "**5단계**"(4단계). `week16` "10단계"·`week19` "4단계"는 맞음. 회고를 단계로 세면 16·19주차가 틀리므로 어느 쪽으로도 일관되지 않음.
3. **20주차 완료 기준 표의 근거가 기준을 검사하지 않음**: "후원 단계 새로고침 유지, 완료 뒤 초기화 | ✅ | e2e/fund"(초기화 검사 없음), "Figma 토큰·컴포넌트 이름 = 코드 | ✅ | tests/tokens.test.ts"(컴포넌트 이름 비교 없음). 3절 #2·#14.
4. **20주차 "완료 기준 점검 17개"**(그림 "17개, 근거와 함께") ↔ 표는 15줄(#6·#12, #10·#11 합침). 학습자가 자기 표를 만들 때 17개를 다 쓰는지 15줄인지 정해져 있지 않음.
5. **케이스 스터디 칸이 세 곳에서 다름**: 양식 `06-case-study.md` 7절(문제와 사용자·무엇을 만들었나·디자인·기술과 설계 결정·운영과 개선·한계·배운 것) ↔ 교재 20-4 표 6칸(문제와 사용자·결정·숫자 [실제]·운영·개선·한계·배운 것) ↔ PLAN 180행 "README, 구조도, 결정 기록, 개선 전후 지표, 데모 영상". 교재 표에는 PLAN #16이 요구하는 **상태 관리 도구 선택 이유 칸이 없음**. 양식 4번 "CI/CD 파이프라인 그림 (PR → CI → 미리보기 → **승인** → 운영)" ↔ 14주차는 승인 없이 합치기가 관문(04 A-4).
6. **요금 안전장치 위치**: PLAN 132행 "요금 안전장치(**16주차 첫 단계**)" ↔ 교재 16주차 **4단계**(Docker 1~3단계 뒤, 서버 만들기 전). 교재 4단계 머리 "서버를 만들기 전에"라 실질적 위험은 없음.
7. **운영 DB 주소를 내 컴퓨터에 두는가**: 15주차 3(04 정리 1절) "운영 DB 주소는 내 컴퓨터에 두지 않음", 정답 `launch.md` 6번 "`npm run ops:check` 대신 GitHub Actions → Ops check" ↔ 20주차 2 `DATABASE_URL="지울 DB 주소" npm run ops:end`(정답 예시 문서는 `"운영 DB 주소"`라고 적음). 같은 정답 안에서도 `operations.md` 운영 루프 "금: `npm run ops:check` 퍼널 기록" ↔ `launch.md` 6번 "`npm run ops:check` 대신 Actions".
8. **18주차가 틀렸다고 한 비율을 양식이 그대로 씀**: 18주차 1 💡 "70% 가 틀린 이유 … 건너뛸 수 있는 단계가 있으면 개수끼리 나눈 비율을 믿으면 안 됩니다" ↔ `09-ops-log.md` 1번 표는 "앞 단계의 %"만 있고 **배송지 통과율 칸이 없음**(HEAD 확인 — 19주차 이후 양식이 안 바뀜). `operations.md` 4번은 19주차에 "↳ 배송지 통과율로 본다"를 추가함.
9. **가상 설문 1번과 "실제 재현"**: 19주차 1 "데스크톱(1280×720)에서 그 문장이 하단 고정 바에 완전히 가려짐 — 가상 설문 1번 '다음을 눌러도 아무 일도 안 일어나는 줄'이 실제로 재현" ↔ 정답 `week17-operate.md` 설문 1번은 **기기 "휴대폰"**, `week19-improve.md` 표 "휴대폰에서 이유가 보이나: 보이지만 맨 아래 한 줄". 18주차 2 💡도 "(19주차에 실제로 재 보니 데스크톱에서 정말 가려져 있었습니다)"라고 기기를 바꿔 말함. 작음.
10. **완료 기준 목록이 세 벌**: PLAN 17개 ↔ 시작 페이지 8줄("사이트가 멈추면 가동 감시 알림이 온다" — PLAN 완료 기준에 없음) ↔ 20주차 표 15줄 ↔ 정답 예시 문서 17줄.
11. **18주차 PLAN 내용 일부 없음**: PLAN 178행 "지표·**Sentry 에러**·피드백 수집" ↔ 18주차 교재에 Sentry 에러를 보는 단계 없음(가상 사례 `week17-operate.md` 4번 "Sentry 새 에러 없음" 한 줄).
12. **가상 사례 실행 조건 문장**: 17주차 4 "이름이 _dev 로 끝나는 DB 에서만 돈다" ↔ `simulate-ops.mts` 24행 `/_(dev|test)$/` (`_test`도 허용). 작음.
13. **설문지 화면 말이 두 벌**: 17주차 2 "게시 → 응답자 링크" ↔ 정답 `.env.example` 주석 "Google 설문지의 '보내기 → 링크' 주소"(17-1 태그·HEAD 모두). 교재 🆘가 "예전 안내의 '보내기 → 링크'와 같은 일"이라고 설명은 함.
14. **회고 칸 문구가 주마다 다름**(03 A-4·04 A-13 그대로): 16주차 "그림의 어느 고리였나?", 17주차 "사용자가 막힌 것", 18·19주차 질문 없음, 20주차 "4단계 전체 회고". PLAN 226~229행 독자 회고 양식(한 것·새로 이해한 것·막혔던 것과 해결 방법)과도 다름.

### B. 교재 코드와 `projects/` 정답·태그가 다른 곳

교재 코드 블록 **24개**를 해당 태그 파일과 비교한 결과 **코드 내용은 전부 일치**(전체 일치 19개, 발췌 5개는 정답에 그대로 포함, 불일치 0). 주차별: 16주차 11(전체 9 — 발췌 `next.config.ts`·`lib/load-test.ts`), 17주차 4(3 — 발췌 `simulate-ops.mts`), 18주차 1(1), 19주차 4(2 — 발췌 `rules.ts`·`funnel.ts`), 20주차 4(4). 대신 아래를 알아야 함.

1. **태그와 교재 단계의 대응** (태그 이름에 `tumblbug-` 접두어 없음. 9개 태그는 한 줄로 이어짐 — 조상 관계 확인):
   | 태그 | 커밋 | 교재 단계 |
   |---|---|---|
   | `week16-step1` | ebc2d34 "16주차 1단계 - Docker 준비 안내서 … + compose" | 16주차 1~3 (그리고 **15주차 4의 `db/pool.ts`·`tests/db/pool.test.ts`** — 04 B-1). tumblbug-week15-step3 → 여기까지 커밋 15개 |
   | `week16-step2` | 4eaec53 "16주차 2단계 - AWS 요금 안전장치" | **교재가 안 씀**(tb-text·HTML `data-tag` 모두 0건, 직접 grep). 바뀐 파일은 `docs/aws.md` 하나(+83줄) — 교재 16주차 4단계의 원문. 코드 변화 없음 |
   | `week16-step3` | d8ace9b "Merge pull request #12 … rollback-doc" | 16주차 6·7 (그 안에 e2bc787 "16주차 3단계 - EC2 배포 파이프라인", 553d87c Merge #11, 649fbed). 16주차 5·8은 태그 없음 |
   | `week16-step4` | 38288d6 "16주차 4단계 - k6 부하 테스트" | 16주차 9. 10은 태그 없음 |
   | `week17-step1` | 0343302 "17주차 1단계 - 운영 시작 준비 …" | 17주차 1 (2·3은 코드 없음) |
   | `week17-step2` | 655c99f "17주차 2단계 - 가상 사례로 운영 시연" | **17주차 4** (태그 step2 ≠ 교재 4단계) |
   | `week18-step1` | 07c6330 | 18주차 1~4 전부 |
   | `week19-step1` | 9d5410b "19주차 개선 한 바퀴 기록" (그 안에 7d10340 개선 ①, df3750a 개선 ②) | 19주차 1~4 전부 |
   | `week20-step1` | 8f97475 (그 안에 4ba2ec4 접근성, d99b75e 운영 종료) | 20주차 1~4 전부 |
   → 튜터가 "N주차 M단계 정답"을 태그 이름으로 찾으면 16·17주차에서 틀림. 교재 HTML의 `data-tag` 값으로 찾아야 함. `week20-step1` 뒤(HEAD faf8d59까지)는 `docs/04-tumblbug-mvp/tutorial/` 25개 파일만 바뀜 — 정답 코드는 `week20-step1`이 마지막.
2. **교재가 안 쓰는 태그 `week16-step2`** — 있음(확인). 위 표처럼 `docs/aws.md` 문서만 담은 태그라, 쓰지 않아도 코드가 빠지지는 않음. 다만 `week16-step3`이 "16주차 3단계" 커밋이 아니라 그 뒤의 문서 PR 합치기(#12)를 가리킴.
3. **교재가 보여 주지 않지만 태그에서 생기거나 바뀌는 파일.** 9개 태그에서 바뀐 파일 **75개**(drizzle/meta·lock 제외, `projects/04-tumblbug-mvp/` 안) 중 그 태그의 교재 블록에 없는 파일 **49개**(스크립트 결과 51개에서 15주차 교재가 `week16-step1`로 보여 준 `db/pool.ts`·`tests/db/pool.test.ts` 2개를 뺌). 종류: 문서 21(aws.md 4번, case-study README 4번, operations.md 3번, launch.md 3번, docker·load-test·accounts·case-study 4개), 설정·환경 8(`.env.example` 3번, `lib/env.ts` 2번, `compose.yaml`, `package.json` 2번), 테스트 7, CSS 4, 화면·로직 코드 9. 교재대로만 하면 막힐 것으로 보이는 대표(실행해 보지는 않음):
   - 16주차: `db/index.ts`가 `createPool`을 쓰게 바꾸기(15주차 4의 고친 코드를 앱에 연결 — 04 G-10). **`app/api/load-test/{setup,confirm,result}/route.ts` 3개**(oversell.js가 부르는 주소), **`compose.yaml`의 `LOAD_TEST_SECRET: local-load-test-secret-000`**(교재 compose 블록은 step1 것이라 없음), `lib/env.ts`·`.env.example`의 `LOAD_TEST_SECRET`, 테스트 2개.
   - 17주차: **`app/layout.tsx`에 `<StudyNotice />`·`<AppFooter />` 넣기**, CSS 모듈 3개, `lib/env.ts`의 `NEXT_PUBLIC_FEEDBACK_URL`(`z.url`), `e2e/launch.spec.ts`(1단계 ✅가 가리킴), `e2e/smoke.spec.ts`의 부하 테스트 주소 404 검사(커밋 fe4f32e — 16주차 9 🤔 답 "연기 테스트가 배포마다 404 를 확인"의 실체인데 `week16-step4` 태그에는 없음). **`package.json`의 `ops:simulate`, `scripts/ops-check.mts`의 `--project=` 처리**(4단계 명령 두 줄의 실체), `simulate-ops.mts`의 나머지(1·3·4번 — 교재는 2번 시나리오만).
   - 19주차: **`e2e/fund.spec.ts` 수정**(10주차 검사 `expect(main.getByRole("alert")).toContainText("연락처")` → `toHaveAccessibleDescription` — 안 고치면 CI가 깨질 것으로 보임), `FundFlow.module.css`의 `scroll-margin-bottom`(교재 표에 이름만), `lib/funding/rules.test.ts` 3개, `tests/db/funnel.test.ts`(3단계 "DB 테스트를 먼저 썼습니다"의 실체), `scripts/ops-check.mts`의 `↳ 배송지 통과율` 출력(3단계 ✅의 실체), `simulate-ops.mts` 출력 2줄.
   - 20주차: `app/projects/(list)/page.tsx`의 `<h2 className="sr-only">프로젝트 목록</h2>`(지적 ① 수정 — 글로만), **`package.json`의 `ops:end`**(2단계 명령의 실체).
   - 저장소 루트(`projects/` 밖): **`.gitattributes` "`*.sh text eol=lf`"**(`week16-step3`, 주석 "Windows 의 CRLF 면 bash 가 `$'\r': command not found` 로 멈춘다"), `.github/workflows/tumblbug-ec2.yml`(교재 저장소 전용 사본 — diff 결과 다른 점은 이름 "tumblbug EC2"·기다리는 워크플로 "tumblbug CI/CD"·`working-directory`·build `context`·`cache-dependency-path`뿐), PLAN.md(16-1·17-1·17-2), 양식 `09-ops-log.md`·`templates/README.md`(17-1).
   → 교재 본문에 "이 단계 나머지 파일은 태그에서 가져오라"는 안내 없음(03 B-3·04 B-3 그대로).
4. **교재 블록이 그 뒤 태그에서 바뀌는 것**: `compose.yaml`(블록 @week16-step1 → `week16-step4`에서 `LOAD_TEST_SECRET` 추가 — 같은 주 9단계가 바뀐 쪽이 필요), `simulate-ops.mts`(블록 @week17-step2 → `week19-step1`에서 출력 추가, 블록 부분은 그대로). 나머지 22개 블록 파일은 만든 커밋 뒤 `week20-step1`까지 다시 바뀌지 않음(`git log` 파일별 확인).
5. **발췌 블록 5개**는 그대로 붙이면 동작하지 않음: `lib/load-test.ts`(HTML `data-lines="8-43"`, import·`timingSafeEqual`·`TossClient` 없음, 데이터 지우기 함수 앞 주석에서 끊김), `simulate-ops.mts`(`data-lines="71-91"`), `rules.ts`(`47-66`), `funnel.ts`(`55-75`), `next.config.ts`(`4-8`).
6. **설치 명령 없음**: 16주차는 npm 패키지를 새로 설치하지 않음(package.json 의존성 변화 없음 — 바뀐 것은 scripts 줄뿐). k6·Lighthouse는 Docker 이미지·`npx -y`로 실행.

### C. 원 서비스 이름·로고를 학습자 화면에 쓰게 하는 곳

- **학습자 화면: 없음.** `week20-step1`에서 `텀블벅|tumblbug|wadiz|와디즈`를 `git grep`(docs 제외)한 결과 화면 코드에는 없음. 16~20주차 교재 본문의 해당 문자열은 폴더 이름 `projects/04-tumblbug-mvp`, ec2.yml의 `tumblbug_dev`뿐.
- 원 서비스 이름이 남는 곳(화면 밖): ec2.yml `database: tumblbug_dev`(EC2 DB 부모), cd.yml `tumblbug_dev`, ci.yml·`lib/env.test.ts` `tumblbug_test`, `.env.example` 주석, `package.json` name `04-tumblbug-mvp`, `README.md`. 작성자 운영 주소 `tumblbug-study.vercel.app`(정답 `docs/accounts.md` 13행, `case-study/week20-case-study.md` 10행).
- 화면 글: "학습용 서비스예요", 푸터 "모아는 크라우드펀딩 교재의 예시 서비스예요", 메타 제목 "개인정보 처리 안내 — 모아". 이미지 이름 `moa-app`, 운영 Neon `moa-prod`. 가상 사례 프로젝트 "[가상 사례] 손으로 빚은 달항아리 미니 화병", 창작자 "달빛공방 (가상)".

### D. 비밀 값처럼 보이는 실제 값

- **진짜 비밀 값은 찾지 못함**: `week20-step1` 태그의 `.env*`·`.pem` 파일은 `.env.example`(빈 값) 하나뿐(`git ls-tree`). `git grep`으로 토스 키(`test_gsk_` 뒤 실제 값·`live_`), `npg_`, `sntrys_`, `vercel_blob_rw_` 값, AWS 키(`AKIA…`), 개인 키(`BEGIN … PRIVATE`), GitHub 토큰(`ghp_`·`github_pat_`), Neon 호스트(`ep-…`)를 찾은 결과 `lib/env.test.ts`의 `test_gsk_example`·`live_gsk_example`(가짜)와 3단계 교재의 `vercel_blob_rw_...`(자리 표시)뿐.
- **실제일 수 있는 주소(확인 못 함)**:
  - 예시 IP **`3.34.218.244` / `3-34-218-244.sslip.io`** — 교재 16주차 6 compose.prod 주석·💡, 7 ec2.yml 주석, 9 oversell.js 주석, 정답 `docs/aws.md` 140행 "(예: `3.34.218.244`)". 작성자가 실습 때 받은 탄력적 IP인지는 확인 못 함. 실습 뒤 릴리스했다면 지금은 다른 사람의 주소일 수 있어, 학습자가 이 주소로 접속·k6를 보내지 않게 해야 함.
  - 작성자 운영 주소 `https://tumblbug-study.vercel.app`(C 참고) — 공개 주소, 비밀 아님.
  - 롤백 커밋 SHA d8ace9b·553d87c — 공개 저장소 값.
- 비밀 값 모양의 **가짜·연습 값**(비밀 값 검사 도구가 경고할 수 있음): `compose.yaml` `DATABASE_URL: postgresql://moa:moa-local-only@db:5432/moa_dev`, `BETTER_AUTH_SECRET: local-docker-only-secret-not-used-anywhere-else`, `POSTGRES_PASSWORD: moa-local-only`, `LOAD_TEST_SECRET: local-load-test-secret-000`(step4, `docs/load-test.md` 36행 명령에도), `e2e/smoke.spec.ts` `x-load-test-secret: guess-guess-guess-guess`, 시드 비밀번호 `moa-dev-1234`(`docs/docker.md` 116행·`accounts.md` 17행).
- **EC2에서 공개 비밀번호 예시 계정이 열림**: 16주차 7 ec2.yml이 EC2 DB를 "개발 DB(tumblbug_dev)를 복사한 Neon 브랜치"로 만듦 → 시드 계정(관리자 `moa_admin@seed.moa.test` 포함, 비밀번호 `moa-dev-1234` 공개)이 인터넷에 열린 `…sslip.io` 주소에서 로그인될 것으로 보임(실행해 보지 않음). Vercel 미리보기는 Deployment Protection이 있었지만(14주차) EC2 주소에는 보호가 없음. 교재·`aws.md` 모두 언급 없음. 실습 동안만 열리는 연습 환경이라 영향은 작음.
- 학습자가 튜터 대화에 붙일 위험이 있는 곳: 16주차 4(AWS 12자리 계정 번호·콘솔 URL), 5·7(`.pem` 내용 — 교재에 경고 없음), 7(`EC2_BETTER_AUTH_SECRET`), 9(`LOAD_TEST_SECRET`), 17주차 2(설문 응답 — 선택 연락처), 17주차 3(운영 계정 이메일), 20주차 2(**운영 DB 주소가 든 명령줄**).

### E. 강사·수업을 전제한 곳 (혼자 학습자가 막히는 곳)

**"강의" 전제 문장**: `week17` 머리 "운영·개선의 시작 (**강의 뒤 직접**)", 📌 "17~20주차는 강의 뒤에 여러분이 직접", 체크 "(강의 뒤) 실제 2주 운영"; `week18` 머리 "강의 뒤 직접 (교재는 가상 사례로)"; `week19` 그림 "⑥ 운영에서 재측정 — 강의 뒤 여러분이", 4 "(강의 뒤) 운영에서 2주 재측정"; `week20` 2 체크 "(강의 뒤, 운영 종료 때)", 회고 "실제 운영(강의 뒤)에서 가장 먼저 할 것"; 시작 페이지 "운영·개선 (17~20주) — 강의 뒤 직접". 혼자 학습자에게 "강의 뒤"가 언제인지(20주차를 마친 뒤인지) 정의가 없음.

**스터디·진행자 전제가 코드에 박혀 있음**: 17주차 1 `app/privacy/page.tsx` "오프라인 스터디에서 운영을 연습하는 동안만 운영해요", "운영자(**스터디 진행자**)는 …", "**스터디가 끝나면** 모든 계정과 후원 기록을 지워요", "스터디 진행자에게 직접 말하거나". 정답 `docs/launch.md` "이 교재의 작성자는 오프라인 스터디에서 사용자를 모집했다", 3번 "스터디에서 소개하기 (5분)". 혼자 학습자가 그대로 배포하면 없는 "스터디 진행자"를 안내하게 됨 — 튜터가 학습자 상황에 맞게 문장을 바꾸게 해야 함.

**다른 사람이 꼭 필요한 과제**: 17주차 머리 "창작자 1명 … 지인 3~5명이 테스트 결제로 후원"(PLAN 완료 기준 #15). 사람을 못 구했을 때의 대안은 교재에 없음. 16~17주차 3 "관리자가 아닌 두 번째 계정"은 혼자 가능(계정 2개).

**18~20주차 "강의 뒤 학습자가 직접" 부분을 혼자 어떻게 하나 — 단계별**:

| 주차·단계 | 강의 중(교재 안)에 혼자 할 수 있는 것 | 강의 뒤에만 되는 것 | 가상 사례가 대신하는 것 |
|---|---|---|---|
| 17-1 안내 띠·푸터·개인정보 | 전부 (코드) | — | — |
| 17-2 설문지 | 전부 (만들고 시크릿 창으로 확인) | 실제 응답 | 응답 8건 = `week17-operate.md` 5번 **글 표**(DB에 없음) |
| 17-3 점검·초대 | 점검 4개(계정 2개로) | 실제 초대 | — |
| 17-4 2주 운영 | `npm run ops:simulate` → `ops:check -- --project=` (개발 DB) | 실제 2주 운영 + 운영 일지 | 퍼널·후원·결제 실패(DB에 만듦) |
| 18-1 사람 단위 퍼널 SQL | 가상 데이터로 실행 | 내 프로젝트 번호로 다시 | 숫자 20·10·50% |
| 18-2 말 묶기 | 가상 설문 8건으로 | 실제 설문 묶기 | 설문 내용 전부(글) |
| 18-3 줄 세우기 | 가상 근거로 표 | 내 근거로 표 | 후보 A~E와 성공 기준 |
| 18-4 장애 회고 | 가상 예시 읽기(15주차 복구 연습 회고는 실제로 가능) | 실제 알림이 온 날 | UptimeRobot 4분 장애(글) |
| 19-1~3 개선 | **전부 실제로 가능** — 고치기 전 코드에 같은 문제가 있어 테스트 실패 → 통과를 직접 재현 | — | 문제를 찾은 근거(가상) |
| 19-4 PR·재측정 | PR → CI → 합치기 | **2주 재측정**(A-1의 순서 문제로 "개선 전" 값은 생기지 않음) | 없음 — 표가 빈칸 |
| 20-1 접근성 | 전부 | — | — |
| 20-2 운영 종료 | 연습용 Docker DB(16주차 compose)로 세기 → 틀린 이름 → 맞는 이름 | 운영 DB 실제 삭제 | — |
| 20-3 완료 기준 | #15 빼고 | #15 | ⏳ 표시 |
| 20-4 케이스 스터디 | [가상]/[실제] 나눠 초안 | 실제 운영 숫자 | 예시 답안 |

**가상 사례가 무엇을 대신하고 무엇을 대신하지 않나** (`scripts/simulate-ops.mts` 전체를 읽은 결과, 실행은 안 함):
- 만드는 것: `@sim.moa.test` 창작자 1명(비밀번호 없음 — 로그인 불가), 프로젝트 1개("[가상 사례] 손으로 빚은 달항아리 미니 화병", 목표 50만 원, 마감 20일 뒤), 리워드 3개(화병 1개 25,000원 한정 30 · 2개 세트 45,000원 한정 10 · 엽서 5,000원 배송 없음), 방문자 42명의 퍼널 기록(14일에 고르게 퍼뜨림), 결제 요청까지 간 14명의 후원 줄(완료 11·실패 3 — `PAY_PROCESS_CANCELED` 2, `REJECT_CARD_COMPANY` 1)과 판매 수. 무작위 값 없음 → 몇 번을 돌려도 교재 숫자와 같음(코드 7행 주석). 다시 돌리면 이전 가상 데이터를 먼저 지움. DB 이름이 `_dev`·`_test`로 끝날 때만 실행.
- 교재 숫자와 맞는지 직접 셈: 18+10+8+2+3+1=42, 리워드 24, 배송지 20, 결제 요청 14, 완료 11, 모인 금액 175,000+90,000+20,000=285,000원(정답 `case-study/README.md` "285,000원 (목표 50만 원의 57%)")과 맞음.
- **만들지 않는 것**: 설문 응답 8건, UptimeRobot 알림, Sentry 기록, 운영 일지, 장애 회고 — 모두 `docs/case-study/week17~18` **글에만** 있음. 결제 기록 `payment_event` 줄도 만들지 않음. 진짜 사용자 행동(어디서 왜 멈췄는지)은 대신할 수 없고, 시나리오가 "배송지에서 10명 멈춤"을 미리 정해 둔 것이라 18주차 분석은 정해진 답을 다시 찾는 연습임(코드 주석 "← 가장 많이 빠지는 곳 (18주차에 찾는다)").
- 가상 데이터가 들어가는 곳: 학습자의 **개발 DB(Neon `tumblbug_dev`)** — 14주차 PR 미리보기 DB와 16주차 EC2 DB가 이 DB를 복사하므로 가상 프로젝트가 그쪽에도 보일 것으로 보임(실행 안 함). 지우는 명령은 따로 없음(다시 돌리면 지우고 다시 넣음).
- 혼자 학습자가 실제 운영으로 넘어갈 때 막히는 곳: 사람 모집(대안 없음), 기간(실제 2주 운영 + 개선 뒤 2주 = 최소 4주, 교재 일정 밖), 표본 크기(19주차 🆘 "사람이 적으면(10명 미만) 숫자가 크게 흔들리니" — 지인 3~5명이면 배송지 도착이 10명을 넘기 어려워 50%→70% 기준이 의미 있게 판정되기 어려움), 개선 순서(A-1).

**사람만 해야 하는 단계(튜터가 대신하면 안 됨)**: AWS 가입·카드 등록·MFA(16-4 "직접"), `.pem` 다루기, 운영에서 테스트 결제창 인증(11주차부터), 지인 초대, 운영 DB 삭제 `--confirm`(20-2, 되돌릴 수 없음).

**기록이 튜터가 읽을 수 없는 곳에 남음**: AWS 콘솔·Billing, GitHub Actions(EC2·Ops check) 로그, GHCR, Neon, Vercel, Google 설문지 응답, UptimeRobot·Sentry 메일. 운영 일지·장애 회고·케이스 스터디는 학습자 저장소에 남길 수 있음(교재가 어디에 두라는 위치는 정하지 않음).

### F. 이해 확인 장치(질문·예측하기)가 없는 주차·단계

모든 주차에 🤔(답 펼치기형)가 1개 이상 있음. 단계 단위로는 **26개 중 17개에 없음**(있는 단계 9개), "예측하고 확인하기"는 **0개**("예측" 단어 grep 0건).

| 주차 | 🤔 있는 단계 (질문 수) | 🤔 없는 단계 | 판단 |
|---|---|---|---|
| 16주차 | 1(1), 2(2), 5(1), 7(2), 9(2) | 3 compose, 4 요금 안전장치, 6 서버 준비·HTTPS, 8 롤백 연습, 10 정리 | PLAN 220행 예시 질문 3개 중 **0개가 🤔로 들어감**: "이미지와 컨테이너의 차이는?"(용어 표에 뜻만), "GitHub Actions 는 어느 컴퓨터에서 도나?"(없음), "보안 그룹 SSH 를 '내 IP'로 두면 배포가 왜 실패하나?"(🆘 답으로만). PLAN 221행 "예측하고 확인하기 (고장 난 이미지 → 자동 롤백)" — 8단계는 작성자 기록뿐, 학습자가 해 보는 단계 없음. 돈이 걸린 4·10단계에 확인 질문 없음(5단계 🤔 "중지하면 요금 0?" 하나) |
| 17주차 | 4(2) | 1 안내 세 가지, 2 설문지, 3 점검·초대 | 개인정보를 처음 받는 1단계("왜 코드와 같아야 하나")는 💡로만 |
| 18주차 | 3(3) | 1 숫자, 2 말, 4 장애 회고 | 1단계 질문이 3단계 🤔 첫 질문으로 옮겨 있음 |
| 19주차 | 4(2) | 1 테스트 먼저, 2 고치기, 3 배송지 통과율 | |
| 20주차 | 2(2) | 1 접근성, 3 완료 기준, 4 케이스 스터디 | |

- "그림 먼저(🗺️)"(PLAN 219행): 16주차 1·2·3·5·7·9단계와 주차 머리, 17·18·19·20주차 머리, 20주차 2단계. 16주차 4·6·8·10, 17~20주차 대부분 단계에는 없음.
- ✅ "확인하는 법" 상자: 16주차 **6/10**(1·3·4·5·6·7), 17주차 **1/4**(1), 18주차 **0/4**("예시 [가상]"만), 19주차는 "기록 [실제]" 3개(1·2·3), 20주차는 "작성자 기록·확인 [실제]" 2개(1·2). 18~20주차의 ✅는 학습자가 확인하는 방법이 아니라 **작성자 결과**라서, 학습자 결과와 견줄 기준으로만 쓸 수 있음.
- 모든 🤔는 답이 바로 아래 펼침에 있어, 학습자가 설명했는지 확인할 장치는 없음(튜터가 대신할 자리). 정답 case-study 문서의 "스스로 확인" 질문 중 교재에 없는 것: 17주차 "설문 8건 중 배송지에 대한 말은 몇 건? 퍼널의 어느 숫자와 연결?", "결제 실패 3건 중 사용자가 한 행동과 사용자 탓이 아닌 것", 19주차 "배송지 통과율을 사람 한 명씩으로 세야 하는 이유를 친구에게 설명", 20주차 "배운 것 세 가지를 내 경험으로" — 튜터 질문 재료.
- 회고 칸은 매주 있음.

### G. 깨진 안내, 낡은 화면 안내, 빠진 단계

1. **16주차 9 부하 테스트는 교재만으로 돌릴 수 없을 것으로 보임**(실행 안 함): 부르는 주소 `app/api/load-test/{setup,confirm,result}` 코드 없음, `LOAD_TEST_SECRET`을 어디에 넣는지 없음(교재 compose 블록에는 없고 `week16-step4`의 compose에만 `local-load-test-secret-000`), 실행 명령은 `oversell.js` **주석 안**에만 `-e LOAD_TEST_SECRET=…`. 체크 "(선택) EC2 에서 k6, 끝나면 비밀값·시험 데이터 삭제" — 방법(이미지 `docker save | ssh … docker load`, 서버 `.env`에 줄 추가, `deploy.sh moa-app:local`, `DELETE /api/load-test/result`, 404 확인)은 교재가 가리키지 않는 `docs/load-test.md` 41~46행에만. Git Bash 경로 문제(`MSYS_NO_PATHCONV=1`)도 그 문서에만.
2. **Windows 줄바꿈(CRLF)으로 서버 스크립트가 멈출 수 있음**(실행 안 함): 16주차 6 `ssh … 'bash -s' < deploy/ec2-setup.sh`는 학습자 Windows 작업 폴더의 파일을 보냄. 정답 저장소는 루트 `.gitattributes` `*.sh text eol=lf`로 막았지만(B-3) 교재에는 이 파일·이유가 없음.
3. **16주차 10 정리 목록이 정답 `aws.md` 4번보다 짧음**: 교재에 없는 것 — EC2 스냅샷·AMI 확인, (선택) GitHub Packages `moa-app` 이미지 삭제, "다른 리전에 실수로 만든 것이 없나" 확인. 교재 4단계에는 "AWS 프리 티어 알림 수신" 켜기·Budgets 만드는 경로·IAM "사용자 지정 암호", `EC2_BETTER_AUTH_SECRET` 만드는 명령도 없음(모두 `aws.md`에만).
4. **AWS 가입 단계 없음**: 16주차 4는 "계정 만들기와 카드 등록은 직접 합니다"에서 바로 루트 MFA로 감. 무료/유료 요금제를 고르는 화면 안내는 📌 한 상자뿐.
5. **16주차 7 GitHub Environment `ec2` 만들기**: 표 "Environments → ec2 → Secret"만 있고 "New environment"로 만드는 줄은 `aws.md` 3-4에만.
6. **19주차 2를 하면 10주차 흐름 테스트가 깨질 것으로 보임**(실행 안 함): 바뀐 `ShippingStep.tsx`는 맨 아래 `role="alert"` 줄을 없애는데, 10주차 `e2e/fund.spec.ts`의 `expect(main.getByRole("alert")).toContainText("연락처")`를 고치는 안내가 없음. 정답은 `week19-step1`에서 그 줄을 바꿈. 19주차 4 체크 "CI 통과"와 직결.
7. **명령의 실체가 교재에 없는 곳**: 17주차 4 `npm run ops:simulate`(package.json 줄·스크립트 1·3·4번)·`ops:check -- --project=`(인자 처리), 19주차 3 ✅의 `↳ 배송지 통과율` 출력(`ops-check.mts`), 20주차 2 `npm run ops:end`(package.json 줄). 교재대로면 "Missing script" 등으로 실패할 것으로 보임(실행 안 함). 15주차 `ops:check`(04 G-1)와 같은 종류.
8. **17주차 1 화면에 붙이는 곳 없음**: `StudyNotice`·`AppFooter`를 만들기만 하고 `app/layout.tsx`에 넣는 코드·글이 없음 → ✅ "모든 화면 위에 노란 띠, 아래에 푸터"가 안 나올 것으로 보임. CSS 모듈 3개도 없음.
9. **Windows 기본 셸에서 안 되는 명령 모양**: 20주차 2 `DATABASE_URL="지울 DB 주소" npm run ops:end`는 Bash 문법(PowerShell·cmd에서는 안 됨). 16주차는 "Git Bash"라고 적었지만 20주차 명령 상자에는 셸 이름이 없음.
10. **운영 DB 주소를 넣는 위험 안내 부족**: 20주차 2 💡는 "공용 개발 DB 에서 시험하지 않은 이유"만. `end-of-service.mts`는 `DATABASE_URL`을 안 주면 `.env.local`(개발 DB)을 읽음 — 기본이 "세기만"이라 바로 지워지지는 않지만, 개발 DB 이름(`tumblbug_dev`)을 `--confirm`에 적으면 개발 DB가 지워짐. 운영 종료 전 체크리스트(백업 브랜치 → 세기 → 삭제 → 사진·설문)는 체크박스 한 줄.
11. **낡을 수 있는 화면 안내**(현재 화면과 맞는지 확인 못 함): AWS 콘솔 한국어 메뉴("탄력적 IP 주소 연결 버튼 (작업 메뉴 안이 아닙니다)", "모든 세대 토글", 무료 요금제 선택), Docker Desktop 4.92 첫 실행 화면, Google 설문지 "게시 → 응답자 링크"(2026-09 화면), Chrome "공유 → QR 코드 만들기", Vercel "Deployments → Redeploy". 검증 날짜 16주차 2026-09-27, 17~20주차 2026-09-29.
12. **공식 문서로 확인하지 못한 사실 문장**(이번에 원문 안 읽음 → 확인 못 함): AWS 무료 요금제 "크레딧 최대 200달러·6개월, 넘어도 청구되지 않음", 공인 IPv4 "시간당 0.005달러", Docker Desktop 요구 사항(Windows 11 23H2·Windows 10 22H2·8GB), "Ubuntu 는 비밀번호 로그인이 꺼져 있어요", Caddy "인증서 발급·갱신을 알아서", sslip.io 동작, k6 "하나라도 어기면 종료 코드 99", Next.js "public·.next/static 은 standalone 에 들어가지 않아서 따로 복사(Next.js 문서의 안내)", GHCR `GITHUB_TOKEN`으로 비공개 이미지 내려받기.
13. **✅ 상자 없는 단계**: 16주차 2·8·9·10, 17주차 2·3·4, 18주차 1~4, 19주차 4, 20주차 3·4(F 표 아래).
14. **문서가 생기는 때와 가리키는 때**: 16주차 7 ec2.yml 주석 "docs/aws.md 4번" — `aws.md`는 `week16-step2`에 생겨 step3 태그에는 있음(문제 없음). 17주차 3 "docs/accounts.md"는 `week17-step1` 태그에는 없고 `week17-step2`에 처음 들어감(같은 주 안). 18·19주차 정답 사례 문서(`week18-prioritize.md`·`week19-improve.md`)는 교재가 가리키지 않음.
15. **흐름 테스트·가상 사례가 개발 DB에 데이터를 남김**: `ops:simulate`의 가상 프로젝트·계정은 개발 DB에 계속 남음(지우는 명령 없음, 다시 돌리면 갈아 끼움). 16주차 9 부하 테스트 시험 데이터는 setup 때 이전 것을 지움(`docs/load-test.md`). 03 G-16·04 G-15와 같은 종류.
