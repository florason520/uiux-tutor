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
    "commit": "a9bd857",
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

- `part`: 지금 어느 부에 있는지. `1`(1부 기초, 강의 1~79회차) | `2`(2부 프로덕트). 2부의 `product` 기록은 2부 단계별 진행을 더할 때 이 파일에 더한다(설계 문서 8절). 지금 튜터는 `1` 만 쓴다.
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
- `range.from`·`to`: curriculum.md 의 회차 번호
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

## 예전 진도 파일 (0.11 이전) — `mode`·`setting`

0.11 이전 진도 파일에는 `part`·`start` 가 없고 아래가 있다. 튜터는 처음 읽을 때 SKILL 2-1대로 옮기고 이어 간다.

- `mode`: `"site"`(사이트 모드) | `"course"`(강의 모드). 없으면 사이트 모드로 만든 파일이다.
- `setting`: `"solo"`(혼자) | `"class"`(강사 수업).
- 사이트 모드 파일에는 `site`·`workspace`(최상위, 예: `"clone"`)가 있고 미션에 `area`·`kind` 가 없을 수 있다. 미션 `criteria` 의 마지막 줄은 보통 "원본 닮음: …"이다.
- 옮긴 뒤 모양: `part: 1`, `legacy: { "mode": "site", "setting": "class", "moved_at": "2026-12-08" }`, `start` 를 새로 만들고, 나머지는 그대로 둔다.
