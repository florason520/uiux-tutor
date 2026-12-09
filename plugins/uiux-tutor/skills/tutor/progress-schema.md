# 진도 파일 모양 — `.tutor/progress.json`

학습자가 Claude Code를 연 폴더의 `.tutor/progress.json`. 튜터와 상태 줄(`hooks/status.ts`, 예전 방식은 `scripts/statusline.*`)이 함께 읽는다.

```json
{
  "version": 1,
  "started_at": "2026-12-08T10:00:00+09:00",
  "updated_at": "2026-12-08T11:20:00+09:00",
  "part": 1,
  "course": {
    "path": "C:/dev/uiux-frontend-course",
    "source": "git",
    "commit": "440cef3",
    "checked_at": "2026-12-08"
  },
  "start": {
    "at": 20,
    "skipped": { "from": 1, "to": 19 },
    "made": ["W19 examples/ → my-shop-season"],
    "checked": ["css-box", "css-flex-align", "html-semantic"]
  },
  "concept_only": ["css-flex-align"],
  "diagnosis": "flex·grid 사용, @media 없음 → W14 제안",
  "range": { "from": 20, "to": 29 },
  "current": { "unit": 20, "mission": "20-②" },
  "weak": ["미디어쿼리 표기"],
  "reviews": [{ "date": "2026-12-09", "topics": ["gap", "미디어쿼리 표기"], "score": "3/5" }],
  "deploys": [{ "unit": 47, "tool": "GitHub Pages", "url": "https://아이디.github.io/js-practice/js-day08/" }],
  "units": [
    {
      "no": 20,
      "title": "W20. 퍼블리싱 ③",
      "learned": true,
      "workspace": "C:/dev/web/my-shop-season",
      "exercise_workspace": "C:/dev/uiux-frontend-course/00-web/w20-publishing-3/exercises",
      "missions": [
        { "id": "20-①", "kind": "follow", "title": "README 따라 치기 Step 1~5 + 품질 점검 A~F", "criteria": ["…"], "status": "done", "optional": false, "done_at": "2026-12-08", "hints": 0, "attempts": 1, "answer_seen": false, "feedback": [] },
        { "id": "20-②", "kind": "basic", "title": "내 페이지 마무리와 점검표", "criteria": ["…"], "status": "doing", "optional": false, "done_at": null, "hints": 1, "attempts": 2, "answer_seen": false, "feedback": ["시도 1: 포커스 표시 보완"] },
        { "id": "20-③", "kind": "challenge", "title": "한 걸음 더", "criteria": ["…"], "status": "todo" }
      ]
    }
  ]
}
```

## 항목

- `part`: 지금 어느 부에 있는지. `1`(1부 기초, 강의 1~79회차) | `2`(2부 프로덕트 — 아래 "2부 — `product`").
- `course.path`: 학습자 컴퓨터의 강의 폴더. `source`: `"git"` | `"zip"`. `commit`: `git -C <path> rev-parse --short HEAD` 결과(ZIP이면 `"zip"`). `checked_at`: 확인한 날.
- `start`: 원하는 진도부터 시작했을 때의 기록. 1회차부터 시작했으면 `{ "at": 1, "skipped": null, "made": [], "checked": [] }`.
  - `at`: 시작한 회차 번호.
  - `skipped`: 건너뛴 회차 범위 `{ "from", "to" }`. 진도 바꾸기로 앞으로 건너뛰면 넓히고, 뒤로 돌아가 직접 하는 회차는 뺀다. 범위가 끊기면 배열로 둔다(`[{ "from": 1, "to": 9 }, { "from": 14, "to": 19 }]`).
  - `made`: 시작할 때 학습자가 강의 파일을 복사해 대신 마련한 앞 결과(예: `"W19 examples/ → my-shop-season"`). 2부에서는 짧게 먼저 만든 앞 산출물(범위표·데이터 모델 등)을 적는다.
  - `checked`: 확인을 마친 선수 개념 ID([course-map.md](course-map.md) "개념 목록"의 ID). 맞혔거나, 짧은 수업을 했거나, 학습자가 건너뛰자고 한 개념. 여기 있는 개념은 다시 묻지 않는다.
- `concept_only`: 건너뛴 범위의 개념 중 **짧은 수업으로만** 본 개념 ID. 복습(SKILL 5-10) 재료가 된다. 진행률에는 넣지 않는다. (0.11 진도 파일은 회차 번호가 들어 있을 수 있다 — 그 회차의 개념으로 읽는다.)
- `units[].workspace`: 그 회차 따라 치기 폴더(이어 쓰는 프로젝트면 앞 회차와 같은 경로). `units[].exercise_workspace`: 기본·도전 과제 폴더(강의 `exercises/` 를 그대로 열었으면 그 경로, 복사했으면 복사한 곳).
- `missions[].kind`: `"follow"`(① 따라 치기) | `"basic"`(② 기본) | `"challenge"`(③ 도전) | `"check"`(점검 문제) | `"card"`(75·76 하루 카드) | `"project"`(78·79 프로젝트 단계).
- `status`: `todo` | `doing` | `done`
- `criteria`: 미션을 줄 때 보여 준 완료 기준 그대로(평가 때 빠짐없이 판정). 1부는 보통 마지막 줄이 "기준 닮음: …", 78 클론은 "원본 닮음: …(원본 값)"
- `optional`: `true` 면 마무리 미션·선택 미션 — 진행률 계산에서 뺀다
- `learned`: 그 회차의 배우기를 끝냈는지
- `weak`: 평가에서 보완이 나온 개념(상태에서 복습 추천에 씀)
- `deploys`: 배포한 주소 기록
- `reviews`: 복습 기록(날짜·주제·점수)
- `done_at`: 미션을 끝낸 날(복습할 회차 고를 때 씀)
- `range.from`·`to`: curriculum.md 의 회차 번호. 맞춤 학습 길(`plan`)이면 `plan.units` 의 첫·마지막 회차
- `plan`: 목표 인터뷰로 짠 맞춤 학습 길(SKILL 5-12, [paths.md](paths.md)). 없으면 회차를 번호 순서대로 한다.

```json
"plan": {
  "goal": "영상편집 신입 지원용 포트폴리오를 Next.js로 만들어 배포",
  "kind": "goal",
  "path": null,
  "answers": { "must_have": ["작품 영상 목록", "영상 상세", "연락처"], "knows": "HTML 조금", "time": "하루 2시간 · 3개월", "light": ["HTML", "CSS", "JS"] },
  "units": [
    { "no": 4, "depth": "light", "why": "페이지 구조" },
    { "no": 30, "depth": "concept", "why": "변수" },
    { "no": 63, "depth": "deep", "why": "포트폴리오 뼈대" }
  ],
  "outside": ["<video>·유튜브 영상 넣기 (2부 impl-flow 앞에서)"],
  "then": { "part": 2, "kind": "own", "scale": "small", "topic": "영상편집 포트폴리오" },
  "made_at": "2026-12-09"
}
```

- `plan.kind`: `"goal"`(목표를 말함) | `"recommend"`(추천 길에서 고름). `path`: 고른 추천 길(`"A"`~`"D"`, 목표형이면 `null`).
- `plan.units[].depth`: `"deep"`(깊게: 미션 3개) | `"light"`(간단히: ① 만) | `"concept"`(개념만: 짧은 수업, 미션 없음). 빼는 회차는 넣지 않는다. 순서는 이 배열 순서다.
- `plan.outside`: 강의에 없는 개념과 가르칠 곳. `plan.then`: `plan.units` 를 끝낸 뒤 갈 곳(대개 2부 내 주제 작은 프로젝트).
- 맞춤 학습 길이면 `start.skipped` 는 연속 범위 대신 **빼기·개념만 회차 번호 배열**(예: `[1, 2, 3, 5, 30]`)로 둔다. 5-2는 이 목록 안 회차에서 배운 개념을 "건너뛴 개념"으로 본다.
- 진행률 = 모든 `units[].missions[]` 중 `optional` 이 아닌 미션에서 `done` 수 ÷ 전체 수
- 개인정보(이름·연락처·이메일), 비밀 키는 넣지 않는다.

## 77·78 클론에서 더하는 것 — `site`

77에서 사이트를 고르고 78에서 클론할 때(SKILL 6절) 만든다. 2부 클론 역설계의 재료로 남긴다.

```json
{
  "site": {
    "url": "https://example.com",
    "name": "가상 이름: 여행 노트",
    "checked_with": "chrome",
    "terms": "이용약관 확인: 자동 수집 금지 조항 없음 (2026-11-25)",
    "pages": [
      { "name": "축제 목록", "url": "/list?type=festival", "areas": ["거르기", "카드 격자", "페이지 번호"] },
      { "name": "상세", "url": "/detail?id=…", "areas": ["큰 사진", "제목·기간", "지도", "찜 버튼"] }
    ],
    "flows": [
      {
        "name": "축제 찾기",
        "steps": [
          { "screen": "홈", "action": "축제 카드 누르기", "url": "/", "states": [] },
          { "screen": "상세", "action": "찜 버튼", "url": "/detail?id=…", "states": ["찜 켜짐"], "login": true }
        ],
        "status": "덜 됨",
        "gaps": ["상세 주소에 id 없음"]
      }
    ],
    "map": [
      { "area": "머리글", "layout": "가로 flex", "moving": "모바일 메뉴", "status": "완성", "gaps": [] },
      { "area": "여행지 목록", "layout": "카드 격자(1280px 4장)", "moving": "", "status": "덜 됨", "gaps": ["1280px 3장(원본 4장)"] }
    ]
  }
}
```

- `site.map[].status`: `완성` | `덜 됨` | `안 함` — 원본과 같은 폭으로 나란히 보고 정한 구역 완성 상태. `gaps` 는 원본과 다른 점. 구역 완성 = `완성` 인 구역 수 ÷ 전체 구역 수(진행률과 따로 보여 줌)
- `site.pages`: 로그인 없이 본 대표 화면 목록. `site.flows`: 핵심 유저플로우 2~3개(단계마다 화면·누르는 곳·주소·상태, 로그인이 필요한 단계는 `login: true`). `status`·`gaps` 는 구역과 같은 뜻. 흐름 완성 = `완성` 인 흐름 수 ÷ 전체 흐름 수
- `site.terms`: 이용약관 확인 결과 한 줄
- 로그인한 화면에서 본 개인정보는 어디에도 적지 않는다(구조만)
- 상태 줄(`hooks/status.ts`)은 `site.map`·`site.flows` 가 있으면 구역·흐름 칸을 더하고, 없으면 진행률과 사용량만 보여 준다.

## 2부 — `product`

2부를 시작하면(SKILL 7절·8-1) `part: 2` 로 바꾸고 `product` 를 더한다. 1부 기록(`units` 등)은 그대로 둔다(복습 재료). 2부부터 바로 시작한 학습자는 `units` 가 없어도 된다.

```json
{
  "part": 2,
  "product": {
    "kind": "clone",
    "reference": "https://example.com",
    "scale": "small",
    "name": "가상 이름: 모임 노트",
    "repo": "C:/dev/moim-note-study",
    "stage": "구현",
    "step": "impl-auth",
    "start": { "at": "plan-pick", "skipped": null, "made": [] },
    "artifacts": { "reverse": "docs/reverse.md", "prd": "docs/prd.md", "data_model": "docs/data-model.md", "figma": "https://www.figma.com/design/…", "case_study": null },
    "steps": [
      { "id": "plan-pick", "stage": "기획", "status": "done", "criteria": ["…"], "done_at": "2026-12-09", "hints": 0, "attempts": 1, "answer_seen": false, "feedback": [] },
      { "id": "impl-auth", "stage": "구현", "status": "doing", "criteria": ["…"], "hints": 1, "attempts": 1, "feedback": ["시도 1: 삭제 서버 액션에 소유자 검사 없음"] },
      { "id": "deploy-first", "stage": "배포", "status": "todo" }
    ],
    "flows": [ { "name": "모임 만들기", "designed": true, "built": true, "tested": false } ],
    "deploys": { "preview": false, "production": null, "server": false, "rollback_practiced": false },
    "ops": { "users": 0, "metrics": [], "incidents": [] },
    "dod": { "done": 6, "total": 17, "skipped": [ { "item": "사용성 테스트", "why": "사람 없음" } ] }
  },
  "products_done": []
}
```

- `kind`: `"clone"`(역설계) | `"own"`(내 주제). `reference`: 클론 원본 주소(내 주제면 `null`). `scale`: `"small"` | `"large"`.
- `name`: 화면에 쓰는 가상 이름. `repo`: 학습자 프로젝트 저장소 경로(튜터는 읽기만).
- `stage`·`step`: 지금 단계와 [product-map.md](product-map.md)의 step 이름.
- `start`: 2부 시작점. `at` = 시작한 step, `skipped` = 건너뛴 step 이름 목록(처음부터 했으면 `null`), `made` = 짧게 먼저 만든 앞 산출물(예: `"한 장 범위표 docs/scope.md"`). 확인을 마친 개념은 최상위 `start.checked` 에 함께 넣는다(1부 개념 ID와 2부 step 이름). 최상위 `start` 가 없으면(2부부터 시작) `{ "at": null, "skipped": null, "made": [], "checked": [] }` 로 만든다.
- `steps[]`: 이 프로젝트 계획. `status`: `todo` | `doing` | `done` | `skipped`. `criteria`: step을 줄 때 보여 준 완료 기준 그대로. 나머지 칸은 1부 미션과 같은 뜻.
- `flows[]`: PRD 핵심 흐름. `designed`(시안), `built`(구현해 끝까지 동작), `tested`(흐름 테스트 또는 사용성 테스트).
- `deploys`: `preview`(PR 미리보기), `production`(배포 주소), `server`(Docker·AWS 배포), `rollback_practiced`.
- `ops`: `users`(실제 사용자 수만, 개인정보 없이), `metrics`(`{ "name", "before", "after", "period" }`), `incidents`(장애 회고 파일 경로).
- `dod`: 완료 기준 `done`/`total`, `skipped`(`{ "item", "why" }`, why = `원하지 않음`·`사람 없음`·`앞에서 건너뜀`·`서비스에 없음`).
- `products_done`: 끝낸 프로젝트의 `product` 를 그대로 옮겨 둔 목록.
- 상태 줄(`hooks/status.ts`)은 `part: 2` 면 `📚 2부 작은 프로젝트(클론) · impl-auth · 완료 기준 6/17 · 흐름 구현 1/2` 처럼 보여 준다.
- 사용자 개인정보, 운영 DB 내용, 키·토큰·DB 주소·AWS 계정 번호는 넣지 않는다.

## 예전 진도 파일 (0.11 이전) — `mode`·`setting`

0.11 이전 진도 파일에는 `part`·`start` 가 없고 아래가 있다. 튜터는 처음 읽을 때 SKILL 2-1대로 옮기고 이어 간다.

- `mode`: `"site"`(사이트 모드) | `"course"`(강의 모드). 없으면 사이트 모드로 만든 파일이다.
- `setting`: `"solo"`(혼자) | `"class"`(강사 수업).
- 사이트 모드 파일에는 `site`·`workspace`(최상위, 예: `"clone"`)가 있고 미션에 `area`·`kind` 가 없을 수 있다. 미션 `criteria` 의 마지막 줄은 보통 "원본 닮음: …"이다.
- 옮긴 뒤 모양: `part: 1`, `legacy: { "mode": "site", "setting": "class", "moved_at": "2026-12-08" }`, `start` 를 새로 만들고, 나머지는 그대로 둔다.
