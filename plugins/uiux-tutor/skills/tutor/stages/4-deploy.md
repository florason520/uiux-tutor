# 4 배포

- **리뷰어**: 운영 담당 — 보는 것은 [review.md](../review.md) "리뷰어".
- 진행 방식(①~⑦)은 [step-frame.md](../step-frame.md), 판정은 [review.md](../review.md). 아래 표 칸의 뜻은 [step-frame.md](../step-frame.md) "stages/ 의 step 표 읽는 법".
- 모든 배포 step은 [review.md](../review.md) "배포 점검"을 완료 기준에 더한다(클론 점검 포함). 배포·클라우드 명령은 학습자가 실행한다([rules.md](../rules.md) "튜터는 읽기만"). 비용은 [rules.md](../rules.md) "비밀 값·비용·운영 데이터".
- 원칙 5 **목표 숫자를 먼저 정하고 조금씩 넓혀 내보낸다**: 대표 서비스는 작게 먼저 내보내고, 문제가 보이면 바로 되돌린다. Amazon은 일부 서버에 먼저 배포하고 경보가 울리면 자동으로 이전 배포로 되돌린다([Amazon](https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments)). Vinted는 기능 플래그·A/B로 새 기능을 일부 사용자에게만 먼저 보인다([Vinted](https://vinted.engineering/2016/04/13/life-embetterment-with-hundreds-of-deployments-a-day/)). 우아한형제들은 기능 플래그로 작은 비율에서 시작해 단계적으로 넓혔다([우아한형제들](https://techblog.woowahan.com/28589/)). 학습자 규모에서는 **미리보기 배포 → 운영 배포 → 롤백 연습**으로 같은 습관을 들인다.

## 단계 한눈에

| step | 이름 | 규모 |
|---|---|---|
| `deploy-first` | 첫 배포 | 작은·큰 |
| `deploy-ci` | CI·미리보기 배포 | 큰 |
| `deploy-rollback` | 롤백 연습 | 큰 |
| `deploy-server` | Docker·AWS 서버 배포 | 큰 (원하지 않으면 건너뜀 — [review.md](../review.md) "건너뜀") |

## 이 단계가 만드는 정본

| 정본 | 둘 곳 | 양식 | 진도 파일 |
|---|---|---|---|
| 배포 주소 | — | — | `deploys.production`·`deploys.preview` |
| 배포·롤백 기록, (서버) 자원 정리 기록 | Notion 운영 일지 | [artifacts/ops-log.md](../artifacts/ops-log.md) | `artifacts.ops_log`, `deploys.rollback_practiced`·`deploys.server` |
| CI 설정 `.github/workflows/ci.yml`, `Dockerfile` | 저장소 | — | — |

---

### deploy-first — 첫 배포

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 내 컴퓨터에서만 되는 것은 아무도 쓸 수 없다. 개발용 DB를 운영에 그대로 쓰면 시험 데이터와 실제 데이터가 섞이고, 실수로 실제 데이터를 지울 수 있다. |
| 배우기 | 환경 변수(개발·미리보기·운영)([Vercel 환경 변수](https://vercel.com/docs/environment-variables)), 운영용 DB 따로, 비밀 값은 배포 서비스 설정에만. 배포 뒤 오류는 서버 로그에서 찾는다 — Vercel은 함수가 남긴 로그(`console.log` 포함)를 Logs 탭에서 보여 준다([Vercel 런타임 로그](https://vercel.com/docs/logs/runtime)). 작은 프로젝트도 실제 사용자를 받으므로 어디서 보는지 알아 둔다. |
| 처음 쓰는 기초 | `deploy-env-vars` — 배포 환경 변수 — https://vercel.com/docs/environment-variables |
| 맡길 것 | 배포에 필요한 환경 변수 **이름** 목록(값 없이)과 README 배포 절 초안, 빌드 오류 원인 찾기. 사양에 "값·키는 쓰지 않기, 이름만", 검사 "`npm run build` 출력"을 넣는다. |
| 학습자가 할 것 | 배포 서비스 가입·프로젝트 연결, 운영용 DB 만들기, 운영 DB에 마이그레이션 실행(개발 DB에서 먼저 확인한 것), 환경 변수 넣기, 배포. 배포 주소에서 흐름을 끝까지 눌러 보기(375px·PC 폭). |
| 정본 산출물 | 배포 주소(진도 파일 `deploys.production`), 운영 일지에 첫 배포 한 줄 — Notion (양식 [artifacts/ops-log.md](../artifacts/ops-log.md)) |
| 완료 기준 | 배포 주소에서 핵심 흐름 동작 · 운영 DB 스키마가 저장소 마이그레이션 파일과 같음 · 주소가 공부용임이 보임 · 운영 일지에 배포 날짜·주소 · 서버 로그를 열어 본 적 있음(배포 주소에서 흐름을 누른 뒤 그 요청의 로그) · 배포 점검([review.md](../review.md)) |
| 검증 | 튜터: 배포 주소를 브라우저로 열어 흐름을 끝까지 눌러 본다. 운영 DB 분리는 학습자가 환경 변수 **이름**과 설정 화면(값 가린 캡처)을, 운영 DB 스키마는 쓰는 마이그레이션 도구의 상태 명령 출력을 보여 준다 |
| 이해 질문 | "운영 DB를 개발 때도 쓰면 어떤 사고가 날 수 있나요?" |
| 사람이 할 일 | Vercel 가입·프로젝트·환경 변수 등록, 운영 DB 만들기·마이그레이션, 배포 |
| 클론이면 | "교육용 클론" 표시와 클론 점검([review.md](../review.md) "배포 점검") |
| 앞 step | `impl-flow` |

### deploy-ci — CI·미리보기 배포

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 작업 AI가 PR을 자주 만들수록 사람이 매번 검사를 돌리기 어렵다. 검사를 통과해야만 합칠 수 있어야 깨진 코드가 운영에 가지 않는다. |
| 배우기 | CI(Continuous Integration, PR마다 자동 검사), 검사 통과해야 합치기(main 보호), PR 미리보기 배포. CD(Continuous Delivery·Deployment, 자동 배포)는 `deploy-first` 에서 Vercel을 저장소에 연결할 때 이미 켜졌다 — 운영 브랜치(`main`)에 합칠 때마다 운영 배포, 다른 브랜치는 미리보기 배포([Vercel Git 연결](https://vercel.com/docs/git)). 그래서 main 보호(검사 통과 전 합치기 막기)와 롤백(`deploy-rollback`)이 운영을 지키는 장치다. Slack은 테스트를 합치기 전(가장 중요한 것) · 합친 뒤 · 주기 회귀로 나눠 돌린다([Slack CI/CD](https://slack.engineering/balancing-safety-and-velocity-in-ci-cd-at-slack/)). 흐름 테스트는 DB가 필요하므로 CI 안에 시험용 Postgres를 띄운다([GitHub Actions Postgres 서비스 컨테이너](https://docs.github.com/en/actions/tutorials/use-containerized-services/create-postgresql-service-containers)) — 운영·개발 DB 주소를 CI에 넣지 않는다. PR 미리보기 배포도 운영 DB에 붙지 않게, 배포 서비스의 미리보기(Preview) 환경 변수에 미리보기용 DB 주소를 따로 넣는다([Vercel 미리보기 환경 변수](https://vercel.com/docs/environment-variables)). 재료: [GitHub Actions Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs), [Vercel 배포 환경](https://vercel.com/docs/deployments/environments), [main 보호](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). |
| 처음 쓰는 기초 | `ci-actions` — GitHub Actions — https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs<br>`branch-protection` — main 보호 규칙 — https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches<br>`deploy-preview` — 미리보기 배포 — https://vercel.com/docs/deployments/environments |
| 맡길 것 | `.github/workflows/ci.yml` — 사양에 `CLAUDE.md` 의 검사 명령(lint·타입 검사·단위 테스트·빌드, 흐름 테스트), 의존성 점검 `npm audit --audit-level=high`, "비밀 값은 저장소 시크릿 **이름**만", 검사 "일부러 타입 오류를 넣은 시험 PR에서 CI가 실패하는 것을 보여 줘"를 넣는다. |
| 학습자가 할 것 | main 보호 규칙에 필수 검사 지정(팀이면 승인 리뷰 1개 이상도). 시험 PR로 CI가 정말 막는지 확인. 미리보기 주소 열어 보기. |
| 정본 산출물 | `.github/workflows/ci.yml` — 저장소, PR |
| 완료 기준 | 모든 PR에서 CI가 돈다(lint·타입 검사·단위 테스트·흐름 테스트·빌드·`npm audit --audit-level=high`) · 최근 PR CI 모두 통과 · main 보호: 검사 실패면 합치기 안 됨(시험 PR로 확인) · (팀) 승인 없는 PR은 합치기 안 됨 · PR마다 미리보기 주소 · 미리보기 배포의 DB 주소가 운영 DB와 다름(환경 변수 이름·적용 환경 캡처, 값 가림) · 배포 점검([review.md](../review.md)) |
| 검증 | 튜터: `gh run list`·`gh pr view --json statusCheckRollup`·워크플로 파일 읽기, 미리보기 주소 열기 |
| 이해 질문 | 예측: "타입 오류가 있는 PR을 올리면 무슨 일이 생기나요?" |
| 사람이 할 일 | 저장소 설정(보호 규칙·시크릿 등록) |
| 클론이면 | — |
| 앞 step | `impl-test`, `deploy-first` |

### deploy-rollback — 롤백 연습

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 장애가 났을 때 처음 되돌려 보면 늦고 실수한다. 미리 해 봐야 몇 분 안에 되돌릴 수 있다. |
| 배우기 | 롤백 = 바로 전의 정상 배포로 되돌리기([Vercel 즉시 롤백](https://vercel.com/docs/instant-rollback)). Vercel은 롤백하면 운영 도메인 자동 연결을 끈다 — 고친 코드를 push해도 운영에 올라가지 않으므로 **롤백 풀기**(문서 "Undo a rollback")를 해야 한다. Hobby 요금제는 바로 전 배포로만 되돌릴 수 있다. DB 변경은 코드 롤백으로 돌아오지 않는다. 되돌리는 방법을 한 쪽짜리 절차(런북)로 적어 둔다 — Shopify는 실패 경우·복구 목표 시간·런북·담당을 한곳에 기록한다([Shopify](https://shopify.engineering/bfcm-readiness-2025)). |
| 처음 쓰는 기초 | `deploy-rollback` — 롤백 — https://vercel.com/docs/instant-rollback |
| 맡길 것 | 롤백 절차(런북) 초안 — 사양에 배포 서비스·DB 마이그레이션 방식, "되돌릴 수 없는 것(DB 변경)을 따로 적기", "공식 문서 링크 붙이기". 일부러 고장 낼 작은 변경(예: 한 화면 깨짐)을 만드는 PR. |
| 학습자가 할 것 | 고장 배포 → 알아채기 → 롤백 → 고친 PR → 롤백 풀기 → 고친 배포가 운영에 올라갔는지 확인. 걸린 시간 재기. 운영 일지에 기록. |
| 정본 산출물 | 롤백 기록·런북 — Notion 운영 일지 (양식 [artifacts/ops-log.md](../artifacts/ops-log.md)) |
| 완료 기준 | 롤백 1회 이상(언제 · 무엇이 깨졌나 · 몇 분 만에 되돌렸나) · 되돌린 뒤 흐름 정상 확인 · 고친 PR · 롤백을 풀고 고친 배포가 운영 주소에 있음 · 롤백 절차(런북) 한 쪽, 되돌릴 수 없는 것 표시 |
| 검증 | 튜터: 운영 일지 읽기, 배포 주소 확인, 고친 PR(`gh pr view`) |
| 이해 질문 | 예측: "마이그레이션으로 열을 지운 배포를 롤백하면 데이터가 돌아올까요?" |
| 사람이 할 일 | 고장 배포·롤백 버튼 |
| 클론이면 | — |
| 앞 step | `deploy-ci` |

### deploy-server — Docker·AWS 서버 배포

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 학습자가 원하지 않으면 이 step만 건너뜀(원하지 않음) |
| 왜 | 배포 서비스가 해 주던 일(실행 환경·포트·비밀 값)을 직접 해 봐야 그 일이 무엇인지 안다. 클라우드는 지우지 않은 자원에 요금이 계속 나간다. |
| 배우기 | Docker 이미지(앱을 어디서나 같은 모양으로 실행)([Docker 시작](https://docs.docker.com/get-started/)), 서버에 올리기([ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started.html) 또는 [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html), 그때 공식 문서 기준), **요금 알림 먼저**([AWS 예산](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)), 실습 뒤 자원 정리. |
| 처음 쓰는 기초 | `docker-basics` — Docker 이미지·컨테이너 — https://docs.docker.com/get-started/<br>`aws-budgets` — 클라우드 요금 알림 — https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html |
| 맡길 것 | `Dockerfile` 과 로컬 실행 방법, 배포 순서 초안. 사양에 "비밀 값을 이미지·저장소에 넣지 않기", "AWS 명령은 실행하지 않고 순서만 적기(학습자가 실행)", "만들 자원 목록과 지우는 방법을 함께", 검사 "로컬에서 이미지를 실행한 출력"을 넣는다. |
| 학습자가 할 것 | 요금 알림 설정(서버를 만들기 **전**). 로컬 실행 확인, AWS 배포, 주소 확인, 자원 정리와 기록. |
| 정본 산출물 | `Dockerfile` — 저장소. 배포·자원 정리 기록 — Notion 운영 일지 (양식 [artifacts/ops-log.md](../artifacts/ops-log.md)) |
| 완료 기준 | 요금 알림(예산) 설정 확인 — **서버를 만들기 전에** · `Dockerfile` 로 로컬 실행 · 서버 주소에서 흐름 동작 · 비밀 값이 저장소·이미지에 없음 · 실습 뒤 자원 정리 기록(무엇을 지웠나) · 배포 점검([review.md](../review.md)) |
| 검증 | 튜터: 요금 알림은 학습자 캡처(계정 번호 가림), `Dockerfile` 읽기, 서버 주소 열기. AWS 명령은 실행하지 않는다 |
| 이해 질문 | "자원 정리를 안 하면 무엇이 계속 나가나요?" |
| 사람이 할 일 | AWS 가입·카드 등록·MFA·요금 알림, 모든 AWS 명령, `.pem` 다루기 |
| 클론이면 | — |
| 앞 step | `deploy-first` |

---

도메인이 더하는 것: [domains/](../domains/) 그 도메인 파일의 "단계별로 더하는 것" 중 "4 배포" 절과, 이 단계에 끼우는 "도메인 step"을 함께 읽는다.
