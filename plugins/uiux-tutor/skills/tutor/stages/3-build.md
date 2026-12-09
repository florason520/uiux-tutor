# 3 구현

- **리뷰어**: 시니어 개발자 — 보는 것은 [review.md](../review.md) "리뷰어".
- 진행 방식(①~⑦)은 [step-frame.md](../step-frame.md), 판정은 [review.md](../review.md). 아래 표 칸의 뜻은 [step-frame.md](../step-frame.md) "stages/ 의 step 표 읽는 법".
- 모든 구현 step은 **브랜치 → 작업 AI에게 맡기기 → PR → 셀프 리뷰(PR 설명) → (큰: CI) → (팀: 팀원 승인) → 학습자가 합치기**로 한다. 팀 협업 방식은 [tools.md](../tools.md) "협업".
- 튜터가 실행하는 확인 명령과 학습자가 실행할 명령의 구분은 [rules.md](../rules.md) "튜터는 읽기만", 화면이 있는 step은 [review.md](../review.md) "기본 점검".
- 이 단계의 두 원칙이 모든 step 완료 기준에 들어간다: **원칙 3 서버가 최종 판정한다**(권한·입력 검사는 서버에, 화면에서 온 값·권한을 믿지 않음), **원칙 4 실패를 가정해 만든다**(성공 경우만이 아니라 실패 경우 테스트).

## 단계 한눈에

| step | 이름 | 규모 |
|---|---|---|
| `impl-setup` | 저장소·작업 규칙·`CLAUDE.md` | 작은·큰 |
| `impl-db` | DB 연결·스키마 | 작은·큰 |
| `impl-auth` | 로그인·권한 | 작은(로그인·내 것만) · 큰(+ 역할별 권한) |
| `impl-flow` | 핵심 흐름 구현 | 작은(흐름 1~2개) · 큰(전체 + 상태 화면) |
| `impl-test` | 단위·흐름 테스트 | 큰 (작은은 선택) |
| (도메인 step) | 도메인 팩이 더함 — 자리는 그 step 표의 "앞 step" | 도메인 파일대로 |
| `impl-api` | API 규칙·인덱스 | 큰 |

## 이 단계가 만드는 정본

| 정본 | 둘 곳 | 양식 | 진도 파일 `artifacts` |
|---|---|---|---|
| `CLAUDE.md` | 저장소 맨 위 폴더 | [artifacts/claude-md.md](../artifacts/claude-md.md) | `claude_md` |
| 코드·마이그레이션·테스트 | 저장소 | — | `repo` |
| PR 셀프 리뷰와 AI 사용 기록 | GitHub PR 설명 | [artifacts/pr-review.md](../artifacts/pr-review.md) | — |
| (큰) API 규칙 표 | 저장소 `docs/api.md` | — | — |

---

### impl-setup — 저장소·작업 규칙·`CLAUDE.md`

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 작업 AI는 세션마다 처음부터 시작한다. 따라야 할 PRD·ADR·`DESIGN.md`, 검사 명령, 하면 안 되는 일을 매번 읽을 곳이 없으면 정본과 다른 코드를 만들거나 사람만 해야 할 일에 손댄다. main에 바로 넣으면 확인 안 된 AI 코드가 쌓인다. |
| 배우기 | Next.js(App Router)·TypeScript 프로젝트, 브랜치·PR로만 main에 합치기, `.gitattributes`(Windows 줄바꿈), `.gitignore` 에 `.env*` 와 `.tutor/`(튜터 진도 파일 — 사람마다 다르므로 저장소에 올리지 않음). (큰) main 보호 규칙([GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)).<br>**`CLAUDE.md`** = 작업 AI가 매 세션 읽는 프로젝트 안내 파일. 무엇을 쓰고 왜 짧게 두는지, 왜 막는 장치가 아닌지는 양식 [artifacts/claude-md.md](../artifacts/claude-md.md).<br>**Notion MCP**: 작업 AI가 Notion의 PRD·ADR을 직접 읽게 연결한다([Notion MCP 시작](https://developers.notion.com/guides/mcp/get-started-with-mcp)).<br>대표 서비스는 AI 코드를 사람 관문 뒤에 둔다: Shopify는 사내 AI 에이전트 River가 병합 PR 8개 중 1개를 함께 쓴다([Shopify](https://shopify.engineering/under-the-river)). Figma는 AI의 PR 리뷰를 2주 동안 정밀도 70% 이상을 넘긴 뒤에야 개발자에게 보였다([Figma](https://www.figma.com/blog/how-figma-stays-ahead-of-vulnerabilities-with-agents/)). |
| 처음 쓰는 기초 | `next-setup` — Next.js 프로젝트 만들기·App Router — https://nextjs.org/docs/app/getting-started/installation<br>`ts-basics` — TypeScript 기초 — https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html<br>`git-branch-pr` — 브랜치·PR — https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests<br>`git-conflict` — 충돌 풀기(팀일 때) — https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github<br>`claude-md` — `CLAUDE.md` — https://code.claude.com/docs/en/memory<br>`mcp-connect` — Claude Code에 MCP 연결 — https://code.claude.com/docs/en/mcp |
| 맡길 것 | 프로젝트 뼈대(`create-next-app`)·`.gitignore`·`.gitattributes`·README·`CLAUDE.md` 초안. 사양에 양식 [artifacts/claude-md.md](../artifacts/claude-md.md), PRD·ADR Notion 링크, `DESIGN.md`·`docs/data-model.md` 경로, 금지 사항 = [rules.md](../rules.md) "사람만 하는 일" 목록, "코드를 읽어 알 수 있는 내용(폴더 구조 설명 등)은 넣지 않기", 검사 "`npm run build`·`npm run lint` 를 돌려 출력을 보여 줘"를 넣는다. 프로젝트 폴더를 저장소로 만들면 앞에서 만든 `DESIGN.md`·`docs/data-model.md`·`docs/specs/` 가 그대로 들어간다. |
| 학습자가 할 것 | 저장소 이름·검사 명령·금지 사항 **결정**. `CLAUDE.md` 를 한 줄씩 읽고 코드로 알 수 있는 줄 지우기. 작업 창에서 Notion MCP 연결·로그인. 첫 PR 셀프 리뷰·합치기. |
| 정본 산출물 | GitHub 저장소, 첫 PR, `CLAUDE.md` — 저장소 (양식 [artifacts/claude-md.md](../artifacts/claude-md.md)) |
| 완료 기준 | `npm run build`·`npm run lint` 통과 · `.gitignore` 에 `.env*`·`.tutor/` · `.gitattributes` · README에 프로젝트 한 줄·실행 방법 · `CLAUDE.md` 에 PRD·ADR Notion 링크, `DESIGN.md` 를 따르라는 줄, 검사 명령, 금지 사항([rules.md](../rules.md) "사람만 하는 일") · `DESIGN.md`·`docs/data-model.md` 가 저장소에 있음 · 작업 창에서 PRD를 읽을 수 있음(Notion MCP, 또는 내보낸 `docs/` 파일 — [tools.md](../tools.md) "Notion") · main에 PR로 합친 기록 1개 이상 · 저장소 이름이 공부용임이 보임 · `CLAUDE.md` 에 브랜치 이름·커밋 메시지 약속 · `docs/specs/` 폴더(첫 사양 — 양식 [artifacts/spec.md](../artifacts/spec.md)) · (큰) `npx tsc --noEmit` 통과, `npm test` 명령 있음 · (큰) `.claude/settings.json` 에서 `.env` 읽기 막음([artifacts/claude-md.md](../artifacts/claude-md.md)) · (팀) 팀원 모두 저장소 쓰기 권한, 첫 PR을 팀원이 승인 |
| 검증 | 튜터: `npm run build`·`npm run lint`·`git log --oneline`·`gh pr list --state merged`, `CLAUDE.md` 읽기. Notion 연결은 학습자가 작업 창에서 "PRD 제목과 목표 숫자를 읽어 줘"를 시켜 결과를 보여 준다 |
| 이해 질문 | "main에 바로 push하지 않고 PR로 합치면 무엇을 지킬 수 있나요?" · "`CLAUDE.md` 에 금지 사항을 적었는데도 작업 AI가 그 일을 하려 하면 무엇이 막아 주나요?" |
| 사람이 할 일 | 저장소 만들기·push·PR 합치기. 작업 창에서 Notion MCP 연결([tools.md](../tools.md) "Notion") |
| 클론이면 | 저장소·README에 원 서비스 이름을 쓰지 않는다([rules.md](../rules.md) "저작권·약관 — 클론") |
| 앞 step | `plan-data`, `design-system` (`DESIGN.md`) |

### impl-db — DB 연결·스키마

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 스키마가 데이터 모델과 다르면 권한 검사에 쓸 열이 빠지거나 잘못된 데이터가 들어간다. DB 주소가 저장소나 브라우저 코드에 들어가면 누구나 DB에 접근할 수 있다. |
| 배우기 | Postgres, 마이그레이션(스키마 바꾸기를 파일로 남기기), 개발용·운영용 DB 나누기, 연결 주소는 비밀 값. 제약 조건으로 DB가 잘못된 값을 막게 하기([Postgres 제약 조건](https://www.postgresql.org/docs/current/ddl-constraints.html)). DB는 서버에서만 읽는다([Next.js 데이터 보안](https://nextjs.org/docs/app/guides/data-security)). |
| 처음 쓰는 기초 | `next-server-client` — 서버·클라이언트 컴포넌트 — https://nextjs.org/docs/app/getting-started/server-and-client-components<br>`next-env` — 환경 변수 — https://nextjs.org/docs/app/guides/environment-variables<br>`js-async` — Promise·async/await — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises |
| 맡길 것 | `docs/data-model.md` 대로 마이그레이션 파일, 서버 컴포넌트에서 목록 읽기. 사양에 "`docs/data-model.md` 의 표·열·제약 그대로, 없는 표·열을 더하지 않기", "DB 주소는 `.env.local` 의 변수 이름만 쓰기", "마이그레이션은 파일만 만들고 실행하지 않기(학습자가 실행)", 검사 "마이그레이션 파일과 `data-model.md` 를 표로 대조해 보여 줘, `npm run build` 출력"을 넣는다. |
| 학습자가 할 것 | DB 서비스 **고르기**(ADR). 가입·개발용 DB 만들기·연결 주소 넣기. 마이그레이션 실행. AI가 만든 스키마를 `data-model.md` 와 대조. |
| 정본 산출물 | 마이그레이션 파일, PR |
| 완료 기준 | 스키마가 `docs/data-model.md` 와 같음(표·열·제약) · 마이그레이션 파일이 저장소에 있음 · DB 주소가 저장소·코드에 없음(`.env.local`) · DB 읽기가 서버에서만 일어남(클라이언트 코드에 DB 코드 없음) · 화면에 DB 데이터가 보임 · DB 서비스 선택 ADR |
| 검증 | 튜터: 마이그레이션 파일과 `data-model.md` 대조, DB를 쓰는 파일이 서버 쪽인지(`'use client'` 파일에 DB 코드가 없는지), `npm run build`. 마이그레이션 실행 결과는 학습자가 보여 준다 |
| 이해 질문 | "DB 주소를 `NEXT_PUBLIC_` 으로 시작하는 변수에 두면 어떻게 될까요?" |
| 사람이 할 일 | DB 서비스 가입, 연결 주소를 `.env.local` 에, 마이그레이션 실행 |
| 클론이면 | — |
| 앞 step | `plan-data`, `impl-setup` |

### impl-auth — 로그인·권한

| 칸 | 내용 |
|---|---|
| 규모 | 작은(로그인 · 내 것만 고치기) · 큰(+ PRD 권한 표대로 역할별 권한) |
| 왜 | 버튼을 숨겨도 요청은 누구나 보낼 수 있다. 서버가 "로그인했나 · 내 것인가 · 이 역할이 해도 되나"를 판정하지 않으면 남의 데이터를 바꿀 수 있다(원칙 3). |
| 배우기 | 인증(누구인가)과 인가(무엇을 할 수 있나). 권한 검사는 **서버에서**, 데이터를 바꾸는 모든 곳과 내 것만 봐야 하는 데이터를 읽는 곳에서(남의 주문 상세를 주소만 바꿔 열 수 있으면 안 된다). 화면에서 버튼을 숨기는 것은 검사가 아니다. 거절할 때 라우트 핸들러는 403(존재를 숨기려면 404)을 돌려주고, 서버 액션은 오류 결과를 돌려준다 — Next.js `forbidden()` 은 실험 기능이라 운영에 권하지 않는다([Next.js forbidden](https://nextjs.org/docs/app/api-reference/functions/forbidden)). 대표 서비스: Linear는 팀 삭제·비공개 전환 같은 일을 팀 오너만 하게 역할마다 할 수 있는 일을 나눠 공개한다([Linear 멤버·역할](https://linear.app/docs/members-roles)). 재료: [Next.js 인증](https://nextjs.org/docs/app/guides/authentication), [OWASP 인가](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). |
| 처음 쓰는 기초 | `auth-session` — 쿠키·세션 — https://nextjs.org/docs/app/guides/authentication<br>`next-server-actions` — 서버 액션(서버에서 데이터 바꾸기) — https://nextjs.org/docs/app/getting-started/mutating-data<br>`authz-server` — 서버 권한 검사 — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html<br>`html-form` — 폼·`label` — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form |
| 맡길 것 | 로그인 연결, 데이터를 바꾸는 서버 코드마다 소유자(큰: 역할) 검사, **실패 경우 테스트**. 사양에 PRD 권한 표, `data-model.md` 의 소유자 열, 완료 기준 "다른 사람 것 id로 열기·수정·삭제를 요청하면 거절되고 데이터는 그대로", "비밀번호를 직접 저장하지 않기(인증 서비스·검증된 라이브러리)", 검사 "데이터를 바꾸는 서버 코드 목록과 각 검사 위치(파일:줄)를 표로, 실패 경우 테스트 실행 출력"을 넣는다. |
| 학습자가 할 것 | 인증 방법 **고르기**(ADR). 데이터를 바꾸는 서버 코드를 직접 찾아 AI 표와 대조(빠진 곳 찾기). 시험 계정 2개로 "남의 id로 요청" 실험 — 결과를 먼저 예측하고 해 보기. |
| 정본 산출물 | PR (셀프 리뷰는 PR 설명) |
| 완료 기준 | 로그인·로그아웃 동작 · 데이터를 바꾸는 서버 코드(서버 액션·라우트 핸들러) **모두**에 서버 쪽 로그인·소유자 검사 · 내 것만 봐야 하는 데이터(상세·목록)도 서버에서 소유자로 걸러 읽음 · 남의 데이터 id로 요청하면 거절되고 데이터는 그대로인 **실패 경우 테스트** 1개 이상 · 비밀번호를 직접 저장하지 않음 · (큰) PRD 권한 표의 역할마다 허용·거절이 표대로 · 도메인 필수 시험 중 이 step에 걸린 것(그 도메인 파일의 필수 시험) |
| 검증 | 튜터: 데이터를 바꾸는 서버 코드(`'use server'`, `app/**/route.ts`)와 id로 남의 것을 읽을 수 있는 곳(`app/**/[id]/` 화면·서버 컴포넌트의 읽기 함수)을 전부 찾아 검사 위치를 파일:줄 표로 적고, 학습자 화면에서 로그인 흐름을 확인. "남의 id로 요청" 실험은 학습자가 하고 결과를 보여 준다([review.md](../review.md) "순서" 2의 "예측하고 확인하기") |
| 이해 질문 | "삭제 버튼을 남에게 안 보이게만 하면 왜 안전하지 않을까요?" · 예측: "다른 계정의 id로 삭제 요청을 보내면 어떻게 될까요?" |
| 사람이 할 일 | 인증 서비스 가입·설정·키 발급, 시험 계정 2개 만들기 |
| 클론이면 | 원본에서 로그인이 필요한 단계(`reference.flows[].steps[].login`)와 같은 단계에서 로그인을 요구한다 |
| 앞 step | `impl-db` |

### impl-flow — 핵심 흐름 구현

| 칸 | 내용 |
|---|---|
| 규모 | 작은(흐름 1~2개) · 큰(전체 + 상태 화면) |
| 왜 | 흐름이 끝까지 이어지지 않으면 사용자는 아무것도 해낼 수 없다. 화면 검사만 있고 서버 입력 검사가 없으면 화면을 거치지 않은 요청이 잘못된 값을 넣는다. |
| 배우기 | 흐름 하나 = 화면들 + 서버 읽기·쓰기 + 상태. 입력 검사는 서버에서 다시 한다([데이터 바꾸기](https://nextjs.org/docs/app/getting-started/mutating-data)). 로딩·오류 화면([Next.js 오류 처리](https://nextjs.org/docs/app/getting-started/error-handling)). 화면 값은 `DESIGN.md` 토큰만 쓴다(정본에 없는 색·간격이 섞이면 원칙 2가 깨짐). |
| 처음 쓰는 기초 | `next-dynamic-routes` — 동적 주소 — https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes<br>`next-loading-error` — 로딩·오류 화면 — https://nextjs.org/docs/app/getting-started/error-handling<br>`react-state` — 상태 — https://react.dev/learn/state-a-components-memory<br>`react-conditional` — 조건부 렌더링 — https://react.dev/learn/conditional-rendering<br>`next-metadata` — 페이지 `title`·`description` — https://nextjs.org/docs/app/getting-started/metadata-and-og-images |
| 맡길 것 | 흐름 하나씩(흐름마다 브랜치·PR). 사양에 PRD의 그 흐름과 완료 기준, Figma 화면 링크, "`DESIGN.md` 토큰만 쓰기(새 색·간격 금지)", "서버에서 입력 검사(빈 값·길이·형식)와 실패 시 화면", "로딩·빈·오류 상태", 검사 "`npm run build`·`npm run lint` 출력, 흐름을 처음부터 끝까지 누른 화면, 잘못된 입력을 보냈을 때 결과"를 넣는다. 계획을 먼저 받는다. |
| 학습자가 할 것 | 흐름을 직접 끝까지 눌러 보기(성공·실패 둘 다). 화면 값을 `DESIGN.md` 와 대조. AI 코드에서 서버 입력 검사 위치를 찾아 설명할 수 있는지 확인. |
| 정본 산출물 | PR(흐름마다) |
| 완료 기준 | PRD 핵심 흐름이 처음부터 끝까지 끊김 없이 동작 · **서버에서** 입력 검사(빈 값·길이·형식)와 거절됐을 때 화면 · 잘못된 입력을 서버에 보내는 실패 경우 확인 1개 이상 · (큰) 화면마다 로딩·빈·오류 상태 · 화면 값이 `DESIGN.md` 토큰(정본에 없는 색·간격 없음) · 도메인 필수 시험 중 이 step에 걸린 것 · 클론이면 흐름 닮음·원본 닮음 · 기본 점검 · `npm run build`·`npm run lint` 통과 |
| 검증 | 튜터: 학습자 `npm run dev` 주소를 열어 흐름을 끝까지 눌러 본다. 서버 입력 검사 위치를 파일:줄로, 코드의 색·간격 값을 `DESIGN.md` 와 대조. 클론은 원본과 같은 순서로 눌러 단계별 표([review.md](../review.md) "클론") |
| 이해 질문 | "방금 '저장'을 누른 뒤 요청이 어디를 거쳐 화면이 바뀌었는지 순서대로 말해 보세요" · "화면의 입력 검사를 지우면 서버는 어떻게 되나요?" |
| 사람이 할 일 | — |
| 클론이면 | 흐름 닮음(단계 수·진입점·화면 구성·상태)과 화면 원본 닮음으로 판정([review.md](../review.md) "클론") |
| 앞 step | `impl-auth`, `design-flow` (큰: `design-screens`) |

### impl-test — 단위·흐름 테스트

| 칸 | 내용 |
|---|---|
| 규모 | 큰 (작은은 선택) |
| 왜 | 작업 AI가 코드를 바꿀 때마다 사람이 다 눌러 볼 수 없다. 통과/실패가 나오는 검사가 있어야 AI에게 맡기고 결과를 믿을 수 있다(공식 모범 사례 "Give Claude a check to run"). |
| 배우기 | 단위 테스트(함수 하나), 흐름 테스트(브라우저로 흐름 끝까지). 재료: [Vitest](https://nextjs.org/docs/app/guides/testing/vitest), [Playwright](https://nextjs.org/docs/app/guides/testing/playwright). 실패 경우(거절·잘못된 입력)가 테스트의 절반이다. AI가 만든 테스트도 검증한다: Slack은 AI로 테스트를 옮길 때 통과한 변환만 성과로 셌고 사람이 리뷰한 뒤 합쳤다([Slack](https://slack.engineering/balancing-old-tricks-with-new-feats-ai-powered-conversion-from-enzyme-to-react-testing-library-at-slack/)). |
| 처음 쓰는 기초 | `test-unit` — 단위 테스트(Vitest) — https://nextjs.org/docs/app/guides/testing/vitest<br>`test-e2e` — 흐름 테스트(Playwright) — https://nextjs.org/docs/app/guides/testing/playwright |
| 맡길 것 | 계산·검사 함수 단위 테스트, 핵심 흐름마다 흐름 테스트, 도메인 필수 시험의 자동 테스트. 사양에 "실패 경우(거절·잘못된 입력·남의 것)를 먼저", "테스트를 통과시키려고 테스트를 약하게 고치지 않기", 검사 "`npm test` 출력을 그대로 보여 줘"를 넣는다. |
| 학습자가 할 것 | 어떤 경우를 시험할지 **결정**. 테스트가 정말 실패할 수 있는지 확인 — 검사 코드를 잠깐 지우고 테스트가 실패하는지 보기. 흐름 테스트 실행. |
| 정본 산출물 | 테스트 파일, PR |
| 완료 기준 | `npm test` 통과 · 계산·검사 함수마다 단위 테스트(성공·실패 경우) · 핵심 흐름마다 흐름 테스트 1개 · 권한 거절 테스트 1개 이상 · 이미 끝낸 도메인 step의 필수 시험 중 자동화할 수 있는 것이 테스트로 있음 · 검사 코드를 지우면 실패하는 테스트임을 확인한 기록 1개 |
| 검증 | 튜터: `npm test`(단위만) 실행, 테스트가 실패 경우를 보는지 읽기. 흐름 테스트는 DB를 쓰므로 학습자가 실행하고 결과를 보여 준다 |
| 이해 질문 | 예측: "검사 함수에서 길이 검사를 지우면 어느 테스트가 실패할까요?" |
| 사람이 할 일 | 흐름 테스트 실행(개발용 DB) |
| 클론이면 | — |
| 앞 step | `impl-flow` |

도메인 step은 [domains/](../domains/) 의 그 도메인 파일이 이 자리에 더한다.

### impl-api — API 규칙·인덱스

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 경우마다 응답이 제각각이면 화면이 실패를 구별하지 못한다. 요청 수 제한이 없으면 로그인·쓰기 요청을 마구 보낼 수 있고, 인덱스가 없으면 데이터가 늘수록 목록이 느려진다. |
| 배우기 | 응답 코드(200·201·400·401·403·404·409·429)([MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)), 요청 수 제한, 목록 쿼리 인덱스와 실행 계획([Postgres EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)), [라우트 핸들러](https://nextjs.org/docs/app/getting-started/route-handlers). |
| 처음 쓰는 기초 | `http-status` — HTTP 응답 코드 — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status<br>`next-route-handlers` — 라우트 핸들러 — https://nextjs.org/docs/app/getting-started/route-handlers<br>`db-explain` — 인덱스·실행 계획 — https://www.postgresql.org/docs/current/using-explain.html |
| 맡길 것 | 응답 규칙 표 초안과 코드 맞추기, 요청 수 제한, 인덱스 마이그레이션. 사양에 "경우마다 응답 코드(입력 오류 400, 로그인 안 함 401, 남의 것 403(존재를 숨기기로 했으면 404 — `impl-auth` 에서 정한 대로), 없음 404, 중복 409, 너무 많음 429)", 검사 "경우마다 요청을 보내 응답 코드를 표로 보여 줘"를 넣는다. 실행 계획 비교는 학습자가 실행한 결과로. |
| 학습자가 할 것 | 응답 규칙 **결정**. 가장 많이 쓰는 목록 쿼리 고르기, `EXPLAIN ANALYZE` 전후 실행·비교. |
| 정본 산출물 | `docs/api.md`(규칙 표) — 저장소, PR |
| 완료 기준 | 경우마다 응답 코드가 규칙 표대로 · 로그인·쓰기 API에 요청 수 제한과 429 · 인덱스 전후 실행 계획 비교(방식·시간) 기록 |
| 검증 | 튜터: 코드와 규칙 표 대조, 학습자가 보여 준 실행 계획 결과 읽기 |
| 이해 질문 | "401과 403은 언제 다르게 써요?" |
| 사람이 할 일 | 인덱스 마이그레이션·`EXPLAIN ANALYZE` 실행(개발용 DB) |
| 클론이면 | — |
| 앞 step | `impl-flow` |

---

도메인이 더하는 것: [domains/](../domains/) 그 도메인 파일의 "단계별로 더하는 것" 중 "3 구현" 절과, 이 단계에 끼우는 "도메인 step"을 함께 읽는다.
