# 진도 파일 v2 — `.tutor/progress.json`

학습자가 Claude Code를 연 폴더의 `.tutor/progress.json`. 튜터와 상태 줄(`hooks/status.ts`)이 함께 읽는다. 개인정보(이름·연락처·이메일), 비밀 키, 운영 DB 내용은 넣지 않는다.

```json
{
  "version": 2,
  "started_at": "2026-12-10T10:00:00+09:00",
  "updated_at": "2026-12-10T11:20:00+09:00",
  "plan": {
    "goal": "중고 거래 앱을 만들어 실제 사용자 5명으로 운영",
    "kind": "goal",
    "answers": { "knows": "HTML·CSS 조금, React 처음", "time": "하루 2시간", "deadline": "3개월", "career": "프론트엔드" },
    "recommended": [],
    "diagnosis": "flex·grid 사용, 서버 코드 없음",
    "made_at": "2026-12-10"
  },
  "foundations": {
    "checked": ["js-async", "react-state"],
    "lessons": [{ "concept": "react-state", "date": "2026-12-11", "step": "impl-flow" }],
    "weak": ["authz-server"]
  },
  "current": 0,
  "projects": [
    {
      "kind": "clone",
      "scale": "small",
      "domain": "marketplace",
      "domains_extra": [],
      "team": false,
      "name": "가상 이름: 동네 장터",
      "repo": "C:/dev/dongne-market-study",
      "notion": "https://www.notion.so/…",
      "start": { "at": "plan-pick", "skipped": [], "made": [] },
      "stage": "3 구현",
      "step": "impl-auth",
      "artifacts": {
        "prd": "https://www.notion.so/…",
        "adr": ["https://www.notion.so/…"],
        "reverse": "https://www.notion.so/…",
        "data_model": "docs/data-model.md",
        "design_md": "DESIGN.md",
        "figma": "https://www.figma.com/design/…",
        "claude_md": "CLAUDE.md",
        "ops_log": null,
        "case_study": null
      },
      "reference": {
        "url": "https://example.com",
        "terms": "이용약관 확인: 자동 수집 금지 조항 없음 (2026-12-10)",
        "checked_with": "chrome",
        "pages": [{ "name": "목록", "url": "/list", "areas": ["거르기", "카드 격자"] }],
        "flows": [
          {
            "name": "물건 찾기",
            "steps": [
              { "screen": "홈", "action": "카드 누르기", "url": "/", "states": [] },
              { "screen": "상세", "action": "채팅 버튼", "url": "/items/…", "states": [], "login": true }
            ],
            "status": "덜 됨",
            "gaps": ["상세 주소에 id 없음"]
          }
        ],
        "map": [{ "area": "머리글", "layout": "가로 flex", "moving": "모바일 메뉴", "status": "완성", "gaps": [] }]
      },
      "steps": [
        { "id": "plan-pick", "stage": "1 기획", "status": "done", "criteria": ["…"], "learned": true, "spec_checked": false, "hints": 0, "attempts": 1, "answer_seen": false, "feedback": [], "ai_log": "", "done_at": "2026-12-10" },
        { "id": "impl-auth", "stage": "3 구현", "status": "doing", "criteria": ["…"], "learned": true, "spec_checked": true, "hints": 1, "attempts": 1, "answer_seen": false, "feedback": ["시도 1: 삭제 서버 액션에 소유자 검사 없음"], "ai_log": "소유자 검사 맡김 / 테스트 이름 고침 / 예" },
        { "id": "deploy-first", "stage": "4 배포", "status": "todo" }
      ],
      "flows": [{ "name": "물건 올리기", "designed": true, "built": true, "tested": false }],
      "tests": [{ "name": "marketplace-ownership", "passed": true, "date": "2026-12-12" }],
      "deploys": { "preview": false, "production": null, "server": false, "rollback_practiced": false },
      "ops": { "users": 0, "metrics": [], "incidents": [] },
      "dod": { "done": 6, "total": 17, "skipped": [{ "item": "사용성 테스트", "why": "사람 없음" }] },
      "done_at": null
    }
  ],
  "reviews": [{ "date": "2026-12-13", "topics": ["서버 입력 검사"], "score": "3/5" }],
  "v1": null
}
```

## 항목

- `plan`: 시작 인터뷰 결과([start.md](start.md)). `kind`: `"goal"`(만들고 싶은 것을 말함) | `"recommend"`(추천에서 고름). `recommended`: 추천할 때 보여 준 도메인 목록(고른 것 포함). `diagnosis`: 폴더 진단 한 줄.
- `foundations`: 기초 기록([foundations.md](foundations.md)).
  - `checked`: 확인을 마친 기초 개념 ID(맞혔거나, 짧은 수업을 했거나, 학습자가 "다 알아요"라고 한 것). 여기 있으면 다시 묻지 않는다. ID는 [foundations.md](foundations.md) "개념 ID" 규칙.
  - `lessons`: 짧은 수업 기록(복습 재료).
  - `weak`: 리뷰·이해 질문·복습에서 보완이 나온 개념이나 기본 점검 항목.
- `current`: 지금 하는 프로젝트의 `projects` 번호.
- `projects[]`: 프로젝트마다 하나. 끝낸 프로젝트도 지우지 않는다(`done_at` 이 있음).
  - `kind`: `"clone"`(역설계) | `"own"`(내 주제). `scale`: `"small"` | `"large"`.
  - `domain`: `commerce` · `marketplace` · `booking` · `content` · `b2b-saas` · `fintech` · `realtime-ops` ([domains/](domains/) 파일 이름). `domains_extra`: 두 도메인에 걸칠 때 함께 쓰는 팩(필수 시험만 고른 것).
  - `name`: 화면에 쓰는 가상 이름. `repo`: 저장소 경로(튜터는 읽기만). `notion`: 프로젝트 Notion 팀스페이스(또는 첫 페이지) 링크.
  - `team`: 팀으로 하면 `true`(정하는 때와 쓰임은 [step-frame.md](step-frame.md) "사람이 필요한 과제").
  - `start`: 시작 step(`at`), 건너뛴 step 이름 목록(`skipped`), 짧게 먼저 만든 앞 산출물(`made`).
  - `stage`·`step`: 지금 단계와 step ID([stages/](stages/)·[domains/](domains/)의 step ID).
  - `artifacts`: 정본 위치. Notion 문서는 링크, 저장소 파일은 저장소 안 경로.
  - `reference`: **클론만**. 원본 주소, 약관 확인 한 줄, 서비스 지도(`pages`·`flows`·`map`). `flows[].steps[].login: true` 는 로그인이 필요한 단계. `status`: `완성` | `덜 됨` | `안 함`, `gaps`: 원본과 다른 점([review.md](review.md) "클론").
  - `steps[]`: 이 프로젝트 계획. `status`: `todo` | `doing` | `done` | `skipped`. `criteria`: step을 줄 때 보여 준 완료 기준 그대로. `learned`: 배우기를 끝냈나. `spec_checked`: 사양 점검을 받았나. `ai_log`: AI 사용 기록 한 줄 요약. 나머지는 이름 그대로.
  - `flows[]`: PRD 핵심 흐름. `designed`(시안), `built`(끝까지 동작), `tested`(흐름 테스트 또는 사용성 테스트).
  - `tests[]`: 도메인 필수 시험 결과. `name` 은 도메인 팩 "필수 시험"의 ID.
  - `deploys`: `preview`(PR 미리보기를 켰나, true/false), `production`(배포 주소), `server`(서버 배포), `rollback_practiced`.
  - `ops`: `users`(실제 사용자 수만), `metrics`(`{ "name", "before", "after", "period" }`), `incidents`(장애 회고 링크).
  - `dod`: 완료 기준 `done`/`total`, `skipped`(`{ "item", "why" }`, why = `원하지 않음` · `사람 없음` · `앞에서 건너뜀` · `서비스에 없음`).
- `reviews`: 복습 기록([learn-more.md](learn-more.md)).
- `v1`: 1.x 진도 파일에서 옮겨 온 원래 기록(아래). 1.x를 쓰지 않았으면 `null`.

## 계산 (매 답변 첫 줄과 상태 줄)

- **완료 기준 수** `dod`: `total` = 계획(`steps`)에 넣은 step들의 `criteria` 줄 수 합. 한 줄 = step 표 완료 기준 칸에서 ` · ` 로 나뉜 항목 하나(괄호 안의 `·` 는 한 항목 안의 목록이라 나누지 않는다). 칸이 `작은: … / 큰: …` 이면 그 프로젝트 규모 쪽만 센다. `(큰)`·`(팀)` 은 바로 뒤 한 항목에만 붙고, 그 프로젝트가 큰·팀일 때만 센다. "기본 점검"·"배포 점검"은 한 줄로 세고, 칸에 이미 있으면 다시 더하지 않는다. 시작 step보다 앞이라 건너뛴 step(`start.skipped`)은 넣지 않는다. step을 아직 주지 않아 `criteria` 가 없으면 [stages/](stages/)·[domains/](domains/) 그 step 완료 기준 줄 수로 센다. `done` = 그중 ✅ 로 판정된 줄 수. 건너뜀 줄은 `total` 에 두고 `skipped` 로 따로 보여 준다.
- **흐름 구현** = `flows` 중 `built: true` 수 / 전체 수.
- **구역 완성**(클론) = `reference.map` 중 `완성` 수 / 전체 수.
- 첫 줄 모양: `📚 작은 프로젝트(클론 · 마켓플레이스) · 3 구현 · 로그인·권한 · 완료 기준 6/17 · 흐름 구현 1/2 · 구역 완성 3/8`
- 상태 줄은 같은 모양이되 step 이름 자리에 step ID(`impl-auth`)를 보인다(`hooks/status.ts`).
- 프로젝트가 아직 없으면(시작 인터뷰 중): `📚 시작 인터뷰 중`

## 1.x 진도 파일 옮기기

`version` 이 없거나 1이면 1.x(또는 그 이전) 파일이다. **처음 읽을 때 한 번** 옮기고 저장한다. 끝낸 기록은 하나도 지우지 않는다.

1. 옮기기 전 파일을 `.tutor/progress.v1.json` 으로 그대로 복사해 둔다(튜터가 쓰는 파일이라 튜터가 한다).
2. 새 파일을 만든다: `version: 2`, `started_at` 은 그대로, `v1` 에 옛 파일의 `part`·`course`·`start`·`range`·`current`·`units`·`plan`·`legacy`·`mode`·`setting`·`deploys`·`diagnosis` 를 그대로 넣는다(보관용, 다시 쓰지 않음).
3. **기초**: 옛 `units` 에서 `done` 미션이 있는 회차와 옛 `start.checked`·`concept_only` 의 개념을 `foundations.checked` 에 넣는다. 옛 개념 ID는 그대로 둔다(회차 개념 ID도 기초 개념 이름으로 읽는다). 옛 `concept_only` 는 `foundations.lessons` 에도 넣는다(날짜 모르면 `null`). 옛 `weak` 은 `foundations.weak` 로, `reviews` 는 그대로.
4. **2부 프로젝트**: 옛 `product` 가 있으면 `projects[0]` 으로 옮긴다. `kind`·`scale`·`name`·`repo`·`flows`·`deploys`·`ops`·`dod` 는 그대로. `reference` 는 옛 `product.reference`(주소)와 옛 최상위 `site` 를 합쳐 만든다. `artifacts` 는 옛 경로 그대로(저장소 `docs/…`) 두고, 학습자가 Notion으로 옮기면 그때 링크로 바꾼다. `steps` 는 옛 step 그대로 옮기고, 끝낸 step은 끝난 채로 둔다. 다음 step부터 새 틀([step-frame.md](step-frame.md))을 쓴다. `domain` 은 비어 있으므로 다음 요청 때 [start.md](start.md) "도메인 정하기"만 한다. 옛 `products_done` 도 `projects` 뒤에 `done_at` 을 붙여 옮긴다.
5. **77·78 클론(또는 예전 사이트 모드)** — 옛 `product` 없이 `site` 만 있으면: 클론 작은 프로젝트를 `projects[0]` 으로 만들고 `site` 를 `reference` 로 옮긴다(`url`·`terms`·`checked_with`·`pages`·`flows`·`map` 그대로). 78에서 만든 화면이 있는 폴더(옛 `units` 의 78 `workspace`)를 `start.made` 에 "78에서 만든 화면: (경로)"로 적는다. 시작 step은 학습자와 정한다([start.md](start.md) 4번).
6. **1부 회차 미션을 하던 중**이었으면(옛 `part: 1`, `doing` 미션이 있음): 강의 회차 미션은 v2에서 더 주지 않는다. 학습자에게 한 번 알린다: "튜터가 2.0으로 바뀌어 강의 회차 미션 대신, 만들고 싶은 프로덕트를 AI와 함께 기획부터 운영까지 해 보는 방식이 됐어요. 지금까지 끝낸 회차에서 익힌 개념은 '확인한 기초'로 그대로 남겼어요. 강의를 계속 따로 공부하고 싶으면 강의 저장소(https://github.com/joona0306/uiux-frontend-course)를 그대로 쓰면 돼요." 그리고 [start.md](start.md) 시작 인터뷰로 간다(폴더 진단·`v1` 기록으로 "할 줄 아는 것"은 묻지 않고 채운다).
7. 옮긴 뒤 무엇이 어디로 갔는지 3줄 이내로 알린다.
