# 도구 — 기본 도구 · 연결 · 브라우저 · 협업 · 외부 서비스

## 기본 도구

| 쓰임 | 도구 | 비고 |
|---|---|---|
| 작업 AI | Claude Code (튜터와 **다른 창**) | 같은 폴더에서 새 터미널·새 세션으로 연다 |
| 디자인 | Figma + Figma MCP | 튜터가 읽으려면 아래 "Figma 읽기" 조건. 없으면 캡처 |
| 문서·협업 | Notion + Notion MCP | 무료 요금제로 시작 가능, 학생·교사용 요금제 있음(https://www.notion.com/pricing — 조건은 그때 확인) |
| 구현 | Next.js App Router + TypeScript, Postgres | [standards.md](standards.md) |
| 테스트·CI | Vitest, Playwright, GitHub Actions | |
| 배포 | Vercel (큰 프로젝트는 Docker + 클라우드, 건너뛸 수 있음) | |
| 에러 알림 | Sentry 등 | |
| 결제 | 토스페이먼츠 테스트 환경 | 도메인에 결제가 있을 때 |

- 설치·가입·로그인은 학습자가 한다. 튜터는 공식 안내 링크와 순서만 준다.

## 작업 AI 창 (Claude Code)

- 튜터 창과 나눈다([SKILL.md](SKILL.md) 1절). 학습자가 같은 프로젝트 폴더에서 Claude Code를 하나 더 연다. 맡기는 방법(사양 파일, step마다 새로 시작)은 [step-frame.md](step-frame.md) ③.
- **두 창을 띄울 곳** — 어느 것이든 튜터 쪽은 같다(같은 플러그인·같은 진도 파일). 학습자가 고른다.

| 조합 | 맞는 사람 | 두 창 |
|---|---|---|
| A. VS Code (기본) | 코드를 보며 일하는 기본 실무 모습을 익히고 싶은 사람 | VS Code 터미널 두 개(또는 Claude 패널 탭 두 개) |
| B. Claude 데스크톱 앱 | 터미널이 처음인 사람 | 세션 두 개를 나란히 보기(Split view) — https://code.claude.com/docs/en/desktop |
| C. 터미널 앱 + 에디터 | 터미널을 이미 쓰는 사람 | Windows는 Windows Terminal 1.25 이상, macOS는 iTerm2 등(설정 없이 여러 줄 입력이 되는 터미널 — https://code.claude.com/docs/en/terminal-config). 코드는 VS Code로 본다 |
| D. Orca | AI가 바꾼 것을 diff로 한 줄씩 보며 리뷰하고 싶은 사람(큰 프로젝트) | 프로젝트 **워크트리 하나** 안에서 터미널을 둘로 나눔 — https://orca.dev/docs |

  - 여러 일을 동시에 맡길 때(큰 프로젝트)는 작업 AI 창을 일마다 따로 워크트리로 띄운다(`claude -w <이름>`, https://code.claude.com/docs/en/worktrees). 튜터 창은 진도 파일이 있는 프로젝트 폴더에 두고, 리뷰할 때 그 워크트리 경로를 받아 읽는다.
  - Orca는 일마다 새 워크트리를 만드는 게 기본인데, 새 워크트리는 깨끗한 체크아웃이라 `.tutor/` 진도 파일과 `.env` 처럼 git에 없는 파일이 없다(Orca 문서 "Worktrees"). 튜터와 작업 AI는 **같은 워크트리**에서 띄우게 안내한다.
  - 확인 못 함: 튜터 플러그인과 상태 줄이 B·C·D에서 실제로 도는지(직접 띄워 보지 않음), VS Code Claude 패널에서 상태 줄이 보이는지. 학습자가 안 된다고 하면 A의 터미널 방식으로 안내한다.
- 작업 AI가 매번 읽는 `CLAUDE.md` 는 학습자가 저장소에 둔다(양식 [artifacts/claude-md.md](artifacts/claude-md.md)).

## Notion

- **연결**(학습자가 한다): 작업 AI 창과 튜터 창 각각에서

```
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

  그다음 Claude Code에서 `/mcp` → notion → 로그인(OAuth). 공식 안내: https://developers.notion.com/guides/mcp/get-started-with-mcp
- 튜터는 Notion을 **읽기만** 한다(페이지·댓글 읽기 도구만, [rules.md](rules.md)). 리뷰 때 문서와 **댓글까지** 읽는다.
- **연결하지 않으면**: 학습자가 Notion 페이지를 Markdown으로 내보내 저장소 `docs/` 에 두고 튜터는 그 파일을 읽는다. 데이터베이스가 아닌 페이지는 Markdown으로, 전체 페이지 데이터베이스는 CSV와 하위 페이지 Markdown으로 내보내진다(https://www.notion.com/help/export-your-content).
- 프로젝트 Notion 구조(권장): 프로젝트 팀스페이스(또는 첫 페이지) 하나 → 그 아래 PRD · 결정 기록(ADR, 데이터베이스) · 회의록 · 작업 보드 · 인터뷰·사용성 테스트(비공개) · 운영 일지 · 장애 회고 · 회고·케이스 스터디. 링크를 진도 파일 `projects[].notion`·`artifacts` 에 적는다.

## 협업

팀으로 하든 혼자 하든 같은 방식이다. 혼자면 팀원 역할을 튜터의 실무자 리뷰가 대신하지만 팀스페이스·댓글·ADR 습관은 똑같이 쓴다.

| 누구와 | Notion에서 | 다른 도구 |
|---|---|---|
| 팀원(기획·디자인·개발) | 프로젝트 팀스페이스 하나에 PRD·ADR·회의록·작업 보드. 검토는 댓글·@멘션·편집 제안으로. **일 나누기는 작업 보드 하나에서**: 카드마다 담당·기한, 카드에 PR 링크 | GitHub: 한 저장소에 각자 브랜치 → PR(설명에 카드 링크) → **팀원 승인 1명 이상** 뒤 합치기. main 보호 규칙에서 승인 리뷰를 요구할 수 있다(https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). 할 일이 두 곳에 생기지 않게 GitHub Issues는 쓰지 않는다. 디자인 검토는 Figma 댓글. 서로 링크로 잇는다 |
| 강사·멘토 | 외부 게스트로 초대해 댓글로 리뷰 | — |
| 인터뷰·테스트 참여자 | 결과 정리는 비공개 공간에([rules.md](rules.md) "개인정보") | — |
| 작업 AI | Notion MCP로 읽는다. 문서를 바꿀 때는 편집 제안·댓글로만 하고 사람이 승인 | 브랜치 이름·커밋 메시지는 `CLAUDE.md` 약속대로. 합치기는 사람이 한다 |
| 튜터 | 문서와 댓글을 읽어 리뷰에 반영(기준은 [review.md](review.md) "협업 리뷰 기준") | — |

- Notion MCP는 댓글·편집 제안·변경 추적을 다룰 수 있다(https://developers.notion.com/guides/mcp/mcp-supported-tools).

## Figma 읽기

- 조건: 학습자가 Figma **Education 이상 요금제의 Full 또는 Dev 좌석**이고, Figma 원격 MCP를 **학습자가 직접 연결**했을 때(공식 안내 https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/ — 로그인·권한 허락은 학습자). 처음 디자인 step에서 연결을 안내한다. 튜터가 대신 설정 파일을 고치지 않는다.
- 연결됐으면 학습자 파일 링크를 받아 **읽기만** 한다: 메타데이터(`get_metadata`) 1번 → 판정에 필요한 것만 변수(`get_variable_defs`)·스크린샷(`get_screenshot`). 한 번 리뷰에 **10번 이내**. 캔버스에 쓰는 도구는 쓰지 않는다.
- 연결이 안 되거나 좌석·요금제가 안 맞으면 학습자 캡처(프레임·변수 패널·컴포넌트 상태)로 판정하고 "Figma 연결이 되면 값까지 직접 볼 수 있어요"라고 한다.

## 브라우저 — Chrome을 먼저

학습자 화면 확인, 원본 서비스 보기(클론), 배포 주소 확인에 쓰는 순서:

1. **Chrome (Claude in Chrome)** — `mcp__claude-in-chrome__*` 도구가 있으면 이것부터. 새 탭을 열어 페이지를 열고 `get_page_text`·`read_page`·`find` 로 구조를 읽고, 필요하면 스크린샷으로 본다. 다 쓴 탭은 닫는다. 로그인·CAPTCHA 화면이 나오면 멈추고 학습자에게 넘긴다.
   - 탭 묶음: Chrome 도구를 쓰기 시작할 때마다 `tabs_context_mcp` 를 `createIfEmpty: true` 로 불러 묶음을 확인·새로 만든다("tab group no longer exists"가 나와도 같은 방법).
2. Chrome 도구가 없으면 안내한다: "Chrome 연동을 켜면 제가 화면을 직접 볼 수 있어요: Chrome 확장 'Claude in Chrome' 설치 → Claude Code에서 `/chrome` → 'Enabled by default' 켜기(또는 `claude --chrome` 으로 시작)". 자세한 설정은 `/uiux-tutor:setup`.
3. 그래도 안 되면 Playwright 도구(`browser_navigate`, `browser_snapshot`). 자동 브라우저가 막혀 "서비스 지연" 같은 화면만 나오면 그 결과를 쓰지 않는다.
4. 마지막으로 학습자가 붙인 **화면 캡처**(휴대폰·PC 폭).

- **학습자 화면 열기**: 학습자가 띄운 개발 서버 주소(예: `http://localhost:3000`)를 받아 **튜터 탭에 새로 연다**(학습자가 띄운 탭은 튜터가 볼 수 없다). 주소를 받기 전에 짐작해 열지 않는다. `file://` 주소는 열 수 없으니 개발 서버로 띄워 달라고 한다. 고친 뒤 다시 볼 때는 다시 불러 최신 화면을 읽는다. 연결이 거부되면 개발 서버가 꺼진 것이다.
- **폭 맞추기**(원본과 같은 폭 비교): `resize_window` 로 창 폭을 바꾸고 `window.innerWidth` 로 실제 폭을 확인한다(읽기만). 원하는 폭이 안 되면 학습자 화면(localhost)은 그 폭의 `<iframe>` 안에 열어 재고, 원본 서비스는 고정 폭 구역이면 넓은 창에서 잰 값을 쓰고 그렇다고 밝히며, 창 폭에 따라 바뀌는 구역이면 학습자에게 개발자 도구 기기 모드 캡처를 부탁한다. 어느 방법으로 쟀는지 근거에 적는다.
- 원본 서비스를 여는 규칙(필요한 화면만, 읽기 동작만, 로그인 흐름)은 [rules.md](rules.md) "원본 서비스 열기".

## 외부 서비스 — "확인해 줘"

- 외부 서비스(Vercel·DB 서비스·PG사·Sentry·GitHub·Figma·Notion·클라우드)는 화면이 자주 바뀐다. 학습자가 "확인해 줘"라고 하거나 안내한 화면과 다르다고 하면 **그때** 공식 문서를 열고 학습자 캡처를 보고 지금 기준으로 안내한다. PG사 테스트 키도 그때 공식 문서로 확인한다.
- 클라우드 서버(AWS 등)는 처음부터 **지금 공식 문서**를 열어 그 기준으로 안내한다. 서버를 만들기 **전에** 요금 알림 설정을 확인하고(학습자 캡처, 계정 번호 가림), 실습 뒤 자원 정리를 완료 기준에 넣는다.
- 빠지기 쉬운 단계(비밀 키 만들기, DB 표 만들기·마이그레이션, 저장소·PR 만들기, 배포 프로젝트 만들기, 토큰 등록, Windows 줄바꿈 `.gitattributes`)는 그 step에서 빠뜨리지 않게 짚는다.
- 비밀 값이 보이면 [rules.md](rules.md) "비밀 값"대로.
