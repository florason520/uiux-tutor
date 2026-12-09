# 1 기획

- **리뷰어**: 기획자(PM) — 보는 것은 [review.md](../review.md) "리뷰어".
- 진행 방식(①~⑦)은 [step-frame.md](../step-frame.md), 판정은 [review.md](../review.md). 아래 표 칸의 뜻은 [step-frame.md](../step-frame.md) "stages/ 의 step 표 읽는 법".
- 기획 단계의 AI 활용을 공개한 대표 서비스는 조사에서 찾지 못했다. 이 단계에서 작업 AI에게 초안을 맡기는 방법은 [Claude Code 공식 모범 사례](https://code.claude.com/docs/en/best-practices)("인터뷰로 사양 쓰기", "통과/실패 검사 주기", "증거 요구")를 근거로 한다. **결정과 사람을 만나는 일은 학습자 몫이다.**

## 단계 한눈에

| step | 이름 | 규모 |
|---|---|---|
| `plan-pick` | 프로젝트 정하기 | 작은·큰 |
| `plan-reverse` | 역설계 (클론만) | 작은·큰 (작은: 고른 흐름 1~2개 / 큰: 서비스 전체) |
| `plan-interview` | 사용자 인터뷰 | 내 주제: 작은·큰 / 클론: 큰 |
| `plan-scope` | PRD 1쪽 — 범위·목표 숫자 | 작은·큰 (큰은 비기능·정책을 더함) |
| `plan-adr` | 결정 기록(ADR) | 큰 (작은은 선택: 기술 선택 1개) |
| `plan-data` | 데이터 모델·상태 전이도 | 작은(데이터 모델, 상태가 있는 도메인이면 + 상태 전이도) · 큰(+ 상태 전이도) |

순서: `plan-pick` → (클론) `plan-reverse` / (내 주제) `plan-interview` → `plan-scope` → `plan-adr` → `plan-data`. 클론의 큰 프로젝트는 `plan-reverse` 뒤에 `plan-interview` 도 한다.

## 이 단계가 만드는 정본

| 정본 | 둘 곳 | 양식 | 진도 파일 `artifacts` |
|---|---|---|---|
| 역설계 기록 (클론) | Notion | [artifacts/reverse.md](../artifacts/reverse.md) | `reverse` |
| 인터뷰 질문지·정리 | Notion (비공개 공간) | [artifacts/interviews.md](../artifacts/interviews.md) | — (PRD에서 링크) |
| PRD 1쪽 | Notion | [artifacts/prd.md](../artifacts/prd.md) | `prd` |
| ADR | Notion | [artifacts/adr.md](../artifacts/adr.md) | `adr` |
| 회의록 (팀이면) | Notion | [artifacts/meeting.md](../artifacts/meeting.md) | — |
| 데이터 모델·상태 전이도 | 저장소 `docs/data-model.md` | [artifacts/data-model.md](../artifacts/data-model.md) | `data_model` |

---

### plan-pick — 프로젝트 정하기

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 무엇을 어느 크기로 만들지 정하지 않으면 범위가 끝없이 커진다. 클론은 약관을 먼저 보지 않으면 시작한 뒤에 멈춰야 할 수 있다. |
| 배우기 | 클론(실제 서비스를 써 보며 기획을 거꾸로 찾기)과 내 주제의 차이. 규모(작은: 핵심 흐름 1~2개로 전 과정 한 바퀴 / 큰: MVP 전체). 시작 인터뷰에서 고른 도메인 팩([domains/](../domains/))의 핵심 흐름·필수 시험을 미리 본다 — 큰 프로젝트에서 무엇을 배우게 되는지 알 수 있다. 문서를 둘 곳(Notion · 저장소 · PR 설명)과 까닭. |
| 처음 쓰는 기초 | — |
| 맡길 것 | (클론) 후보 서비스 2~3개의 비교 표 초안 — 사양에 "도메인 팩 핵심 흐름이 로그인 없이 몇 단계까지 보이는가, 약관 주소" 칸을 넣고 "확인 못 한 칸은 비워 두기"를 적는다. (내 주제) 주제 한 줄을 여러 표현으로 다듬기. |
| 학습자가 할 것 | 서비스(또는 주제)·규모 결정. 가상 이름과 저장소 이름 정하기. Notion에 프로젝트 공간(팀스페이스나 첫 페이지) 만들기. |
| 정본 산출물 | 진도 파일 `projects[]` 의 `kind`·`scale`·`domain`·`name`·`repo`·`notion`, (클론) `reference.url`·`reference.terms` |
| 완료 기준 | 클론: 약관 확인 결과 한 줄(자동 수집 금지 조항이 있나) · 고른 서비스가 로그인 없이 핵심 화면 3개 이상 보임 / 내 주제: 주제 한 줄 · 사용자 한 줄 / 둘 다: 규모 · 도메인 · 가상 이름 · 저장소 이름이 공부용임이 보임(`-study`·`-clone`) · Notion 프로젝트 공간 링크 |
| 검증 | (클론) 튜터가 브라우저로 첫 화면·이용약관·저작권 정책을 연다. Notion 링크는 Notion MCP로 열리는지 본다([tools.md](../tools.md)). |
| 이해 질문 | "이 서비스(주제)에 결제·수량 한정·여러 역할 중 무엇이 있나요? 없으면 큰 프로젝트에서 무엇으로 대신 배울까요?" |
| 사람이 할 일 | 서비스·주제 결정. Notion 가입·프로젝트 공간 만들기, 튜터 창의 Notion 연결([tools.md](../tools.md)) |
| 클론이면 | 약관·저작권 확인과 원본 열기는 [rules.md](../rules.md) "저작권·약관 — 클론"·"원본 서비스 열기"대로 |
| 앞 step | 시작 인터뷰([start.md](../start.md)) |

### plan-reverse — 역설계 (클론만)

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 (작은: 고른 흐름 1~2개만 / 큰: 서비스 전체) |
| 왜 | 원본이 왜 그렇게 생겼는지 모르고 따라 만들면 화면만 닮고 규칙·데이터가 빠진다. 거꾸로 찾은 기획이 PRD와 데이터 모델의 근거가 된다. |
| 배우기 | 역설계 = 서비스를 써 보며 기획을 거꾸로 찾기. 찾은 것은 모두 **추정**이고 근거(화면 주소·캡처 번호·도움말 문장)를 붙인다. 순서: 서비스 지도(구역·대표 화면·핵심 흐름·로그인이 필요한 단계) → 누구의 무슨 문제 → 기능 목록 → 정책·규칙 → 화면 → 데이터 → 상태 → 디자인 값. 흐름 그리기: [Mermaid 흐름도](https://mermaid.js.org/syntax/flowchart.html), [Mermaid 상태도](https://mermaid.js.org/syntax/stateDiagram.html). |
| 처음 쓰는 기초 | `diagram-flowchart` — 흐름도 그리기 — https://mermaid.js.org/syntax/flowchart.html<br>`diagram-state` — 상태도 그리기 — https://mermaid.js.org/syntax/stateDiagram.html<br>`devtools-css` — 개발자 도구로 화면 값(색·간격·글자 크기) 읽기 — https://developer.chrome.com/docs/devtools/css |
| 맡길 것 | 튜터가 만든 서비스 지도(진도 파일 `reference`)와 학습자의 화면 메모로 역설계 기록 초안 정리 — 기능 목록·화면 → 데이터 표·상태 표. 사양에 "모든 줄에 근거 칸, 근거가 없으면 '확인 못 함'으로 두고 지어내지 않기", 양식 [artifacts/reverse.md](../artifacts/reverse.md)를 넣는다. |
| 학습자가 할 것 | 원본을 직접 써 보기. 추정마다 근거 붙이기, 근거 없는 추정 지우기. 이번 범위에 넣을 흐름과 뺄 것 결정. 로그인이 필요한 흐름이면 직접 로그인. |
| 정본 산출물 | 역설계 기록 — Notion (양식 [artifacts/reverse.md](../artifacts/reverse.md)). 서비스 지도는 진도 파일 `reference`(튜터가 씀) |
| 완료 기준 | 핵심 흐름(작은 1~2개 / 큰 2~3개 이상)이 단계마다 화면·누르는 곳·주소·상태로 적힘 · 문제 정의(추정)에 근거가 붙음 · 기능 목록 · 정책·규칙 3개 이상(근거 붙음) · 화면 → 데이터 표 · (큰) 상태가 바뀌는 때 1개 이상 · 디자인 값(색·글자·간격·모서리)과 반복 부품 목록 · 근거 없는 추정 0개 |
| 검증 | 튜터가 문서를 읽고, 추정 2~3개를 골라 원본을 다시 열어 맞는지 본다. 근거 없는 줄을 짚는다. 원본 값과 다른 디자인 값은 같은 폭으로 다시 연다. |
| 이해 질문 | "이 규칙(예: 마감 뒤 취소 불가)이 없으면 서비스에 어떤 문제가 생길까요?" · "이 화면의 정보 중 서버에 저장되는 것과 화면에서 계산하는 것은?" |
| 사람이 할 일 | 로그인이 필요한 흐름의 가입·로그인. 기록이 남는 동작(찜·담기 등) 누르기 |
| 클론이면 | 이 step이 클론의 시작이다. 튜터가 브라우저로 원본을 열어 서비스 지도를 만들어 진도 파일 `reference`(`pages`·`flows`·`map`)에 적고, 학습자가 그것으로 역설계 기록을 쓴다. 원본 열기·로그인·개인정보는 [rules.md](../rules.md) "원본 서비스 열기" |
| 앞 step | `plan-pick` |

### plan-interview — 사용자 인터뷰

| 칸 | 내용 |
|---|---|
| 규모 | 내 주제: 작은·큰 / 클론: 큰 |
| 왜 | 내가 상상한 문제를 풀면 아무도 쓰지 않는 기능이 생긴다. 사람들이 지금 실제로 어떻게 하는지가 문제 정의의 근거다. |
| 배우기 | 인터뷰는 의견("쓰실 건가요?")이 아니라 **최근 실제 행동**("지난번에 어떻게 하셨어요?")을 묻는다. 토스는 문제를 정하기 전에 실제 작업을 옆에서 보고 문제를 정의했다([토스 "사용자 3명인 제품"](https://toss.tech/article/only-3-users-product)). Intercom의 Job Story(상황 / 동기 / 원하는 결과)는 지금 사람들이 어떻게 하는지 관찰한 뒤 쓴다([Intercom](https://www.intercom.com/blog/using-job-stories-design-features-ui-ux/)). 인원은 [NN/g 5명](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/). 클론이면 역설계한 문제 정의가 맞는지 확인하는 자리. |
| 처음 쓰는 기초 | `user-interview` — 사용자 인터뷰 — https://www.nngroup.com/articles/user-interviews/ |
| 맡길 것 | ① 질문지 초안 — 사양에 확인할 가설 한 줄, "최근 실제 행동을 묻기, 유도 질문·예/아니오 질문 없이", 양식 [artifacts/interviews.md](../artifacts/interviews.md). ② 인터뷰 뒤 학습자 메모를 정리 표로 — 사양에 "이름·연락처는 빼고 P1, P2…", "메모에 없는 말은 만들지 않기", "인용은 메모의 말 그대로". **AI에게 사용자 역할을 시킨 '가상 인터뷰'는 인터뷰로 치지 않는다.** |
| 학습자가 할 것 | 가설 정하기. AI 질문지에서 유도 질문 고치기. 사람 구하기·인터뷰·메모. 정리 표에서 공통 패턴을 찾아 문제 정의 결정. |
| 정본 산출물 | 인터뷰 질문지·정리 — Notion 비공개 공간 (양식 [artifacts/interviews.md](../artifacts/interviews.md)) |
| 완료 기준 | 질문지에 유도 질문 없음 · 인터뷰 인원과 한계([step-frame.md](../step-frame.md) "사람이 필요한 과제") · 사람마다 상황·한 행동·불편·인상적인 말 한 줄 · 공통 패턴 2개 이상 · 문제 정의가 패턴에서 나옴(클론은 역설계 추정과 맞는지·다른지) · 이름·연락처 없음 |
| 검증 | 튜터가 질문지를 먼저 읽고 유도 질문을 짚는다(인터뷰 전). 정리를 읽고 패턴 → 문제 정의가 이어지는지 본다. 개인정보는 [rules.md](../rules.md) "개인정보" |
| 이해 질문 | "'이 기능 쓰실 건가요?'라는 질문이 왜 나쁠까요?" · "가장 의외였던 대답은 무엇이고, 그것이 문제 정의를 어떻게 바꿨나요?" |
| 사람이 할 일 | 인터뷰 대상 구하기·인터뷰 진행 |
| 클론이면 | 역설계 기록 "누구의 무슨 문제(추정)"를 가설로 쓴다 |
| 앞 step | `plan-pick` (클론은 `plan-reverse`) |

### plan-scope — PRD 1쪽

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 (둘 다 1쪽 PRD. 큰은 비기능·정책·권한 표를 덧붙인다) |
| 왜 | 무엇을 하지 **않을지**와 성공을 무엇으로 잴지가 없으면 디자인·구현 내내 범위가 흔들리고, 끝났는지 판단할 수 없다. 이 PRD가 뒤 단계 모든 완료 기준의 기준이다. |
| 배우기 | 원칙 1 "기획은 짧게, 문제 먼저". Basecamp Shape Up 피치는 문제 / 시간 한도 / 해법 / 함정 / 안 할 것을 쓰고, 시간 한도를 먼저 정해 범위를 맞춘다([Shape Up 6장](https://basecamp.com/shapeup/1.5-chapter-06)). Amazon은 고객 경험을 1쪽 보도자료로 먼저 쓰고 거꾸로 만들 것을 정한다([Amazon](https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes)). Linear는 긴 유저 스토리 대신 한 가지 작업과 결과만 쓴 짧은 이슈를 쓴다([Linear Method](https://linear.app/method/write-issues-not-user-stories)). 원칙 5 "목표 숫자를 먼저": 오늘의집은 PRD 양식에 A/B 테스트 항목을 넣어 기획 때부터 실험을 준비한다([오늘의집](https://www.bucketplace.com/post/2026-02-06-%EC%8B%A0%EB%A2%B0%ED%95%A0-%EC%88%98-%EC%9E%88%EB%8A%94-%EB%A9%94%ED%8A%B8%EB%A6%AD%EA%B3%BC-%EC%8B%A4%ED%97%98-%ED%94%8C%EB%9E%AB%ED%8F%BC/)). 당근은 주 지표와 함께 나빠지면 안 되는 지표(가드레일 지표)를 정해 살핀다([당근 실험 문화](https://careers.daangn.com/blog/post/%EB%8B%B9%EA%B7%BC-%EC%8B%A4%ED%97%98-%EB%AC%B8%ED%99%94-pm-%EB%8D%B0%EC%9D%B4%ED%84%B0/)). |
| 처음 쓰는 기초 | — |
| 맡길 것 | PRD 초안 — 작업 AI에게 "PRD를 쓸 수 있을 때까지 나를 인터뷰하고 양식대로 초안을 써 줘"라고 맡긴다(공식 모범 사례). 사양에 양식 [artifacts/prd.md](../artifacts/prd.md), 근거 문서 링크(역설계 기록·인터뷰 정리), 도메인 팩의 핵심 흐름, "근거 문서에 없는 문제·숫자는 만들지 말고 빈칸으로 두기", "1쪽을 넘기지 않기"를 넣는다. |
| 학습자가 할 것 | 목표 숫자·안 할 것·시간 한도 **결정**. 초안에서 근거 없는 문장 지우기. 초안을 Notion PRD 페이지에 옮기고 고치기(작업 AI가 Notion 문서를 바꾸는 방법은 [tools.md](../tools.md) "협업"). |
| 정본 산출물 | PRD — Notion (양식 [artifacts/prd.md](../artifacts/prd.md)) |
| 완료 기준 | 1쪽에 6칸: 문제 · 사용자 · 목표 숫자 · 핵심 흐름 · 안 할 것 · 시간 한도 · 문제에 근거 링크(역설계·인터뷰) · 목표 숫자가 측정 가능(무엇을 · 어디서 · 언제 재나)하고, 나빠지면 안 되는 지표 1개 · 핵심 흐름 이름이 역설계·인터뷰와 같고 흐름마다 확인할 수 있는 완료 기준 · 안 할 것 3개 이상(까닭 포함) · 시간 한도(주 단위) · 도메인 팩의 핵심 흐름 중 이번에 하는 것과 안 하는 것이 적힘 · (큰) 비기능(접근성·보안·성능) · 정책·규칙 · 권한 표(역할마다 할 수 있는 것·없는 것) |
| 검증 | 튜터가 Notion MCP로 PRD와 **댓글까지** 읽는다. 목표 숫자마다 "어디서 어떻게 재나"를 학습자에게 묻는다. 협업 기준은 [review.md](../review.md) "협업 리뷰 기준" |
| 이해 질문 | "목표 숫자가 좋아졌는데 사용자는 더 불편해질 수 있는 경우는?" · "안 할 것 중 사용자가 가장 아쉬워할 것과 그래도 뺀 까닭은?" |
| 사람이 할 일 | 목표 숫자·범위 결정 |
| 클론이면 | 문제·흐름의 근거는 역설계 기록. 원본에 있는 기능 중 이번에 뺀 것을 "안 할 것"에 적는다 |
| 앞 step | `plan-reverse` 또는 `plan-interview` |

### plan-adr — 결정 기록(ADR)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 (작은은 선택: 기술 선택 1개) |
| 왜 | 나중에 바꾸려 할 때 "왜 이렇게 했지?"를 잃으면 같은 고민을 반복하거나 이유 있는 결정을 모르고 뒤집는다. |
| 배우기 | ADR = 결정 하나에 한 장: 배경 · 고른 것 · 대안 · 버린 까닭 · 결과(좋아지는 점·나빠지는 점). 재료: https://adr.github.io/ . 회의·댓글에서 정한 것도 ADR 한 곳에 모은다. |
| 처음 쓰는 기초 | — |
| 맡길 것 | 대안 비교 표 초안 — 사양에 결정할 질문 한 줄, PRD·제약(시간 한도·비용), "장단점마다 공식 문서 링크, 확인 못 한 것은 '확인 못 함'"을 넣는다. |
| 학습자가 할 것 | 무엇을 ADR로 남길지 고르기, **결정**과 버린 까닭 쓰기. 팀이면 회의록에서 정한 것을 ADR로 옮기기. |
| 정본 산출물 | ADR — Notion (양식 [artifacts/adr.md](../artifacts/adr.md)). 팀이면 회의록 — Notion (양식 [artifacts/meeting.md](../artifacts/meeting.md)) |
| 완료 기준 | ADR 3개 이상(큰) · 각각 배경 · 고른 것 · 대안 · 버린 까닭 · 결과 · 기본 기술 묶음([standards.md](../standards.md))과 다른 기술을 쓰면 그 ADR이 있음 · (클론) 원본과 다르게 할 것마다 ADR |
| 검증 | 튜터가 읽고 "대안"이나 "버린 까닭"이 빈 ADR을 짚는다. 댓글의 결정이 ADR에 옮겨졌는지 본다 |
| 이해 질문 | "이 결정을 6개월 뒤 뒤집는다면 어떤 신호가 보였을 때일까요?" |
| 사람이 할 일 | 결정 |
| 클론이면 | 원본과 다르게 할 것(범위 줄이기·기술 선택·바꾼 흐름)이 ADR 후보 |
| 앞 step | `plan-scope` |

### plan-data — 데이터 모델·상태 전이도

| 칸 | 내용 |
|---|---|
| 규모 | 작은(데이터 모델, 도메인 핵심 흐름에 상태가 있으면 + 그 상태 전이도) · 큰(데이터 모델 + 상태 전이도) |
| 왜 | 작업 AI가 DB·API를 만들 때 따를 정본이 없으면 화면마다 다른 표·열을 지어낸다. 누구 것인지 적는 열이 없으면 권한 검사(원칙 3)를 할 수 없다. |
| 배우기 | 표·열·기본 키·외래 키·1:N·N:M. 제약 조건(NOT NULL·UNIQUE·CHECK·FOREIGN KEY)으로 잘못된 데이터를 DB가 막게 하기([Postgres 제약 조건](https://www.postgresql.org/docs/current/ddl-constraints.html)). ERD 그리기([Mermaid ERD](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)). 상태 전이도 = 상태와 바뀌는 때(누가 무엇을 하면). 도메인 팩의 데이터 모델 초안을 출발점으로 쓴다. |
| 처음 쓰는 기초 | `db-table-key` — 표·행·열과 키 — https://www.postgresql.org/docs/current/tutorial-concepts.html<br>`db-constraints` — 제약 조건 — https://www.postgresql.org/docs/current/ddl-constraints.html<br>`diagram-erd` — ERD 그리기 — https://mermaid.js.org/syntax/entityRelationshipDiagram.html<br>(큰) `diagram-state` — 상태도 그리기 — https://mermaid.js.org/syntax/stateDiagram.html |
| 맡길 것 | `docs/data-model.md` 초안 — 사양에 PRD 링크, 역설계 "화면 → 데이터" 표, 도메인 팩 데이터 모델 초안, 양식 [artifacts/data-model.md](../artifacts/data-model.md), "PRD 흐름 단계마다 화면에 보이는 것을 표.열로 매핑", "누구 것인지 적는 열", "PRD에 없는 기능의 표는 만들지 않기"를 넣는다. 검사: "흐름 단계 → 표.열 매핑에 빈칸이 없는지 표로 보여 줘". |
| 학습자가 할 것 | 표·관계·제약 **결정**. 흐름 단계를 하나씩 따라가며 필요한 데이터가 다 있는지 대조. (큰) 되돌릴 수 없는 상태 전이 정하기. |
| 정본 산출물 | 데이터 모델·(큰) 상태 전이도 — 저장소 `docs/data-model.md` (양식 [artifacts/data-model.md](../artifacts/data-model.md)) |
| 완료 기준 | 핵심 흐름 화면에 보이는 정보가 모두 어느 표·열에서 오는지 매핑됨 · 기본 키·외래 키 · 표마다 제약 조건 1개 이상 · 누구 것인지 적는 열이 있어 권한 검사가 가능 · 도메인 팩 데이터 모델에서 필요한 표·열이 있음(뺐으면 까닭) · 상태 전이도(작은 프로젝트도 결제·예약·신고처럼 상태가 바뀌는 흐름이 있으면 — 도메인 팩 "핵심 흐름"; 큰은 모두): 모든 상태 · 바뀌는 때 · 누가 바꾸나 · 되돌릴 수 없는 전이 표시 |
| 검증 | 튜터가 저장소 파일을 읽고 ERD와 PRD 흐름을 맞춰 본다(흐름 단계마다 필요한 데이터가 있나). mermaid가 깨지지 않는지 본다 |
| 이해 질문 | "UNIQUE 제약을 빼면 어떤 버그가 생길 수 있나요?" · "(큰) 이 상태에서 저 상태로 바로 가면 안 되는 까닭은?" |
| 사람이 할 일 | — (저장소가 아직 없으면 이 파일만 먼저 두고 `impl-setup` 에서 저장소에 넣는다) |
| 클론이면 | 역설계 기록 "화면 → 데이터"·"상태"가 출발점 |
| 앞 step | `plan-scope` |

---

도메인이 더하는 것: [domains/](../domains/) 그 도메인 파일의 "단계별로 더하는 것" 중 "1 기획" 절과, 이 단계에 끼우는 "도메인 step"을 함께 읽는다.
