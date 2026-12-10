# 진도 파일 v3 — `.tutor/progress.json`

학습 폴더(학습자가 Claude Code를 연 폴더)의 `.tutor/progress.json`. 튜터와 상태 줄(`hooks/status.tsx`)이 함께 읽는다. 이름·연락처·이메일·키는 넣지 않는다. 고칠 때는 파일 전체를 다시 써서 JSON이 깨지지 않게 하고 `updated_at` 을 고친다.

```json
{
  "version": 3,
  "started_at": "2026-12-10T10:00:00+09:00",
  "updated_at": "2026-12-10T11:20:00+09:00",
  "title": "대한민국 구석구석 클론",
  "kind": "clone",
  "start": "react",
  "site": {
    "name": "대한민국 구석구석",
    "url": "https://korean.visitkorea.or.kr",
    "field": "",
    "terms": "이용약관 확인: … (2026-12-10)",
    "clone_name": "가상 이름: 여행 노트"
  },
  "project_dir": "travel-note-clone",
  "docs": {
    "prd": "docs/PRD.md",
    "ia": "docs/IA.md",
    "spec": "docs/feature-spec.md",
    "design": "DESIGN.md",
    "compare": "docs/clone-compare.md"
  },
  "chapters": [
    { "name": "기획", "features": [], "status": "done" },
    { "name": "준비", "features": [], "status": "done" },
    { "name": "디자인 시스템", "features": [], "status": "done" },
    { "name": "머리글·푸터", "features": ["F1", "F2"], "status": "doing", "pieces": ["F1 로고와 메뉴"] },
    { "name": "배포", "features": ["F18"], "status": "todo" }
  ],
  "current": 3,
  "features": { "done": 1, "total": 18 },
  "learned": ["터미널", "npm", "JSX", "컴포넌트", "flex"],
  "tutor_wrote": [],
  "skipped": []
}
```

## 항목

- `title`: 상태 줄에 보일 이름(클론이면 "원본 이름 클론", 내 주제면 가상 이름).
- `kind`: `"clone"` | `"own"`. `start`: 출발점 `"html"` | `"js"` | `"react"` | `"next"` ([teach.md](teach.md) 1번).
- `site`: 클론만. `terms` 는 약관 확인 한 줄([rules.md](rules.md) "저작권"), `clone_name` 은 화면에 쓰는 가상 이름. 내 주제면 `null`.
- `project_dir`: 학습 폴더 **안에** 만든 프로젝트 폴더. 학습 폴더에는 `.tutor/` 가 있어 `create-next-app` 이 그 자리에는 만들지 못하고, 진도 파일이 저장소에 섞이지 않게 하려는 것이다. 명령은 이 폴더에서 친다.
- `docs`: 문서 위치(`project_dir` 안, `DESIGN.md` 는 맨 위). 없는 문서는 빼 둔다.
- `chapters`: 교재 목차([teach.md](teach.md) 3번) 순서대로. `features` 는 기능명세서 번호, `status`: `todo` | `doing` | `done` | `skipped`, `pieces`: 끝낸 조각.
- `current`: 지금 장의 `chapters` 번호(0부터).
- `features`: 기능명세서 기능 수(`total`)와 ✅ 수(`done`).
- `learned`: 설명한 지식 이름. 여기 있으면 다시 설명하지 않는다.
- `tutor_wrote`: "이건 써 줘"나 건너뛰기로 튜터가 쓴 조각. `skipped`: 건너뛴 장·조각.

## 첫 줄과 상태 줄

- 모양: `📚 <title> · <current+1>/<장 수>장 <지금 장 이름> · 기능 <done>/<total> · 배운 것 <learned 수>개`
  - 예: `📚 대한민국 구석구석 클론 · 4/11장 머리글·푸터 · 기능 1/18 · 배운 것 5개`
  - 목차를 정하기 전이면 장·기능 칸을 뺀다. 모든 장이 `done`(또는 `skipped`)이면 `11/11장 끝`.
- 상태 줄은 같은 앞부분에 대화·5시간·주간 사용량을 붙인다(`hooks/status.tsx`).

## 예전 진도 파일

`version` 이 3이 아니면 2.x 이하 튜터의 파일이다. 처음 읽을 때 한 번만:

1. 그 파일을 `.tutor/progress-old.json` 으로 옮긴다(지우지 않는다).
2. 예전 파일에 클론 원본 주소(`projects[].reference.url` 또는 `site.url`)가 있으면 그 사이트로 시작하고, 출발점만 묻는다. 없으면 [teach.md](teach.md) 1번부터.
3. 학습자에게 두 줄로 알린다: "튜터가 3.0으로 바뀌어, 만들 것을 정하면 PRD·기능명세서를 만들고 그대로 가르치는 교재 방식이 됐어요. 예전 기록은 `.tutor/progress-old.json` 에 그대로 두었어요."
