# 2 디자인

- **리뷰어**: 프로덕트 디자이너 — 보는 것은 [review.md](../review.md) "리뷰어".
- 진행 방식(①~⑦)은 [step-frame.md](../step-frame.md), 판정은 [review.md](../review.md). 아래 표 칸의 뜻은 [step-frame.md](../step-frame.md) "stages/ 의 step 표 읽는 법".
- 튜터가 Figma를 읽는 방법과 조건(Figma MCP·캡처)은 [tools.md](../tools.md) "Figma 읽기". 화면이 있는 step은 [review.md](../review.md) "기본 점검"을 더한다.

## 단계 한눈에

| step | 이름 | 규모 |
|---|---|---|
| `design-flow` | 흐름도·와이어프레임 | 작은·큰 |
| `design-system` | 디자인 시스템 — Figma 변수·컴포넌트 → `DESIGN.md` | 작은(색·글자·간격) · 큰(+ 컴포넌트 상태) |
| `design-screens` | 시안·상태 화면 | 큰 |
| `design-test` | 프로토타입 사용성 테스트 | 큰 |

## 이 단계가 만드는 정본

| 정본 | 둘 곳 | 양식 | 진도 파일 `artifacts` |
|---|---|---|---|
| 흐름도·와이어프레임·시안·프로토타입, 변수·컴포넌트 | Figma (학습자 파일) | — | `figma` |
| `DESIGN.md` | 저장소 맨 위 폴더 | [artifacts/design-md.md](../artifacts/design-md.md) | `design_md` |
| 사용성 테스트 결과 | Notion (비공개 공간) | [artifacts/usability-test.md](../artifacts/usability-test.md) | — (PRD에서 링크) |

원칙 2 "디자인은 시스템으로": **Figma 변수 → `DESIGN.md` → 코드 토큰이 같은 값**이어야 한다. `DESIGN.md` 는 3단계에서 `CLAUDE.md` 가 가리켜, 작업 AI가 화면을 만들 때마다 읽는다.

---

### design-flow — 흐름도·와이어프레임

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 색·모양을 먼저 정하면 흐름의 빈 곳(실패했을 때, 되돌아갈 때)이 늦게 드러나 고칠 것이 많아진다. |
| 배우기 | 흐름도(화면 · 선택 · 분기 · 끝)와 와이어프레임(색 없이 배치와 우선순위만). 실패 경로(입력 오류·권한 없음·빈 결과)도 흐름이다. Shape Up은 거친 스케치(굵은 펜 그림, 화면 흐름 그림)로 해법을 설명하고 시각 디자인은 정하지 않는다([Shape Up 6장](https://basecamp.com/shapeup/1.5-chapter-06)). 모바일 폭(375px)부터. |
| 처음 쓰는 기초 | `fig-frames` — Figma 프레임 — https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design<br>`diagram-flowchart` — 흐름도 그리기 — https://mermaid.js.org/syntax/flowchart.html |
| 맡길 것 | PRD 핵심 흐름으로 흐름도 초안(Mermaid나 FigJam), 화면마다 와이어프레임 초안(Figma AI, 또는 Figma MCP를 쓰는 작업 AI). 사양에 PRD 링크, "PRD 흐름 단계 그대로, 단계를 더하거나 빼지 않기", "실패 경로 포함", "375px 먼저, 색 없이 회색 상자"를 넣는다. |
| 학습자가 할 것 | 흐름 **결정**. 초안을 PRD 흐름과 단계마다 대조해 빠진 단계·실패 경로 찾기. 화면마다 가장 중요한 것 하나 정하기. |
| 정본 산출물 | 흐름도·와이어프레임 — Figma (링크를 진도 파일 `artifacts.figma` 에) |
| 완료 기준 | PRD 핵심 흐름이 빠짐없이 흐름도에 있음(분기·실패 경로 포함) · 흐름도의 화면마다 와이어프레임 · 모바일 폭 와이어프레임 · 흐름도와 PRD의 흐름 이름·단계가 같음 · 클론이면 단계 수·진입점이 원본과 같음(다르면 ADR) |
| 검증 | 튜터가 Figma를 읽거나 캡처를 보고([tools.md](../tools.md)), PRD 흐름 단계와 한 줄씩 대조한다 |
| 이해 질문 | "이 흐름에서 사용자가 가장 많이 떨어질 것 같은 단계와 까닭은?" · "입력이 틀렸을 때 사용자는 어느 화면으로 가나요?" |
| 사람이 할 일 | Figma 계정·파일 만들기, 튜터 창의 Figma 연결([tools.md](../tools.md)) |
| 클론이면 | 흐름도는 진도 파일 `reference.flows` 의 **원본 흐름**을 따른다. 바꾼 곳은 ADR. 흐름 닮음 판정은 [review.md](../review.md) "클론" |
| 앞 step | `plan-scope` |

### design-system — 디자인 시스템: Figma 변수·컴포넌트 → `DESIGN.md`

| 칸 | 내용 |
|---|---|
| 규모 | 작은(색·글자·간격 변수 + `DESIGN.md` 기본 절) · 큰(+ 컴포넌트와 상태 변형, `DESIGN.md` 전체) |
| 왜 | 화면마다 색·간격을 따로 고르면 화면이 늘수록 어긋난다. 디자인 값이 Figma에만 있으면 작업 AI는 그 값을 모르고 비슷한 색을 지어낸다 — AI가 읽는 문서로 남겨야 코드가 같은 값을 쓴다. |
| 배우기 | **토큰**(이름 붙인 디자인 값)은 여러 단계로 쌓는다: 기본값 → 의미(쓰임) → 컴포넌트. Atlassian은 토큰 이름을 기반(색·간격) + 속성(배경·테두리) + 수식어(역할·상태)로 짓고 "색깔이 아니라 의미로 고르라"고 한다(예 `color.icon.success`, [Atlassian](https://atlassian.design/foundations/tokens/design-tokens)). Figma 변수: 컬렉션·모드(라이트/다크)·별칭(다른 변수 참조)([Figma 변수](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma)). 컴포넌트 문서에는 상태와 접근성을 넣는다 — IBM Carbon은 컴포넌트마다 기본 상태·변형·키보드·스크린리더 점검 상태를 공개한다([Carbon](https://carbondesignsystem.com/components/overview/accessibility-status/)). 대비: 본문 글자 4.5:1([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).<br>**AI가 읽는 디자인 시스템**: GitHub Primer는 AI 에이전트에게 토큰·컴포넌트·패턴을 알려 주는 MCP 서버를 낸다([Primer MCP](https://primer.style/product/getting-started/foundations/mcp/)). 당근 SEED는 AI용 문서 색인 `llms.txt` 를 둔다([seed-design.io/llms.txt](https://seed-design.io/llms.txt)). Figma MCP는 변수·컴포넌트 정보를 작업 AI에게 준다([Figma MCP](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)). 학습자 규모에서는 **`DESIGN.md` + Figma MCP**로 같은 일을 한다.<br>**`DESIGN.md`** — [Google DESIGN.md 규격](https://github.com/google-labs-code/design.md)(버전 alpha, 바뀔 수 있음): 맨 위 `---` 사이 YAML 토큰(`colors`, `typography`, `rounded`, `spacing`, 필요하면 `motion`, `components`) + 이유를 적은 본문. 절(`##`)은 빼도 되지만 있는 절은 이 순서: Overview · Colors · Typography · Layout · Elevation · Shapes · Motion · Voice · Components · Do's and Don'ts. 토큰 참조는 `{colors.primary}`. 버튼 눌림처럼 상태는 `button-primary-hover` 같은 별도 컴포넌트 항목. 검사 `lint`(깨진 참조는 오류, 컴포넌트 배경·글자 대비 4.5:1 미만은 경고), Tailwind 4 `@theme` 로 내보내기 `export --format css-tailwind`. YAML 키·절 제목 언어는 [rules.md](../rules.md) "언어". |
| 처음 쓰는 기초 | `fig-variables` — Figma 변수 — https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma<br>`fig-components` — Figma 컴포넌트·변형 — https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma<br>`css-contrast` — 글자 대비 — https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html<br>`css-custom-properties` — CSS 변수 — https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties<br>`tailwind-theme` — Tailwind `@theme` 토큰 — https://tailwindcss.com/docs/theme |
| 맡길 것 | ① (큰) 반복 부품의 컴포넌트·상태 변형 초안(Figma AI 등). ② **Figma 변수 값으로 `DESIGN.md` 초안** — 작업 AI가 Figma MCP로 변수를 읽게 한다. 사양에 양식 [artifacts/design-md.md](../artifacts/design-md.md), "Figma 변수에 없는 값은 만들지 않기, 확인 못 한 값은 비워 두고 적기", "절 순서는 규격대로, YAML 키·절 제목은 영어, 본문은 한국어로 이 값을 고른 이유", 검사 "`npx -p @google/design.md designmd lint DESIGN.md` 를 돌려 출력을 그대로 보여 줘, 오류 0이 될 때까지". ③ `export --format css-tailwind` 로 `@theme` 블록 만들기(코드에 넣는 것은 3단계). |
| 학습자가 할 것 | 색·글자·간격 값과 의미 이름 규칙 **결정**. 본문 글자·배경 대비 확인. Figma 변수와 `DESIGN.md` 토큰을 **하나씩 대조**. 본문의 "이유"가 내 결정과 같은지 확인(AI가 지어낸 이유 지우기). (큰) 컴포넌트 상태 결정. |
| 정본 산출물 | Figma 변수·컴포넌트 — Figma. `DESIGN.md` — 저장소 (양식 [artifacts/design-md.md](../artifacts/design-md.md)) |
| 완료 기준 | 작은: Figma 변수로 색(배경·글자·강조·오류)·글자 크기 단계·간격 · `DESIGN.md` 에 YAML `colors`·`typography`·`spacing`(쓰면 `rounded`) + Overview·Colors·Typography 절에 이유 · **Figma 변수 값 = `DESIGN.md` 토큰** · `lint` 오류 0 · 본문 글자·배경 대비 4.5:1 이상 / 큰: 위에 더해 변수 컬렉션(색·간격·모서리·글자) · 의미 이름 규칙 하나 · 버튼·입력칸 등 반복 부품이 컴포넌트이고 상태 변형(기본·눌림·비활성·오류·포커스) · `DESIGN.md` `components` 에 상태별 항목과 Components·Do's and Don'ts 절 · `lint` 의 대비 경고 0 · 클론이면 값이 역설계 기록의 디자인 값과 같음(1px 이하 차이) |
| 검증 | 학습자가 `npx -p @google/design.md designmd lint DESIGN.md` 를 실행해 출력을 보여 준다(설치가 따르는 명령이라 튜터는 실행하지 않음 — [rules.md](../rules.md) "튜터는 읽기만". Windows에서 이 명령을 실제로 실행해 보지는 못했다 — 확인 못 함. 규격 문서는 Windows에서 `npx @google/design.md …` 대신 이 `-p … designmd` 형태를 쓰라고 한다). 튜터는 Figma 변수를 읽어([tools.md](../tools.md)) 저장소 `DESIGN.md` 토큰과 표로 대조한다. 본문 대비는 `lint` 가 컴포넌트 쌍만 보므로 배경·본문 글자 값으로 따로 계산한다. |
| 이해 질문 | "`blue-500` 대신 `color/action` 같은 의미 이름을 쓰면 무엇이 쉬워지나요?" · "`DESIGN.md` 가 없으면 작업 AI는 버튼 색을 어디서 정할까요?" |
| 사람이 할 일 | — (저장소가 아직 없으면 `DESIGN.md` 를 먼저 만들어 두고 `impl-setup` 에서 저장소에 넣는다) |
| 클론이면 | 역설계 기록의 **디자인 값**(개발자 도구로 읽은 색·간격·모서리·글자 크기)으로 시작한다. 글꼴·아이콘 파일은 가져오지 않는다([rules.md](../rules.md) "저작권·약관 — 클론"). 다른 회사 `DESIGN.md` 는 대조용으로만 |
| 앞 step | `design-flow` |

### design-screens — 시안·상태 화면

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 잘 될 때의 화면만 그리면 로딩·빈 결과·오류 화면은 구현할 때 작업 AI가 즉석에서 지어낸다. |
| 배우기 | 한 화면에는 여러 상태가 있다: 로딩 · 빈 결과 · 오류 · 성공 · 권한 없음. GitHub Primer는 빈 상태·폼·로딩 같은 UI 패턴을 문서로 둔다([Primer](https://primer.style/product/getting-started/)). 오류 문구는 "다음에 무엇을 하면 되는지" 안내한다 — 토스는 상황별 오류 문구 틀과 표준 문구를 만들어 쓴다([토스 에러 메시지 시스템](https://toss.tech/article/introducing-toss-error-message-system)). 시안은 변수·컴포넌트로만 만든다. 화면 폭은 [standards.md](../standards.md) 브레이크포인트. |
| 처음 쓰는 기초 | `fig-autolayout` — Figma 오토 레이아웃 — https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout<br>`css-responsive` — 반응형 화면(모바일 먼저) — https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design |
| 맡길 것 | 와이어프레임을 시안으로, 화면마다 상태 화면 초안(Figma AI 등). 사양에 "`DESIGN.md`·Figma 변수와 컴포넌트만 쓰기, 직접 넣은 색·간격 없이", "상태 화면: 로딩·빈·오류(+ 권한 없음)", "프레임 이름에 주소(예 `/items/[id]`)", "오류 문구는 비워 두기(학습자가 씀)"를 넣는다. |
| 학습자가 할 것 | 상태마다 사용자가 다음에 할 일 정하기, 오류·빈 화면 문구 쓰기. 시안에 변수가 아닌 값이 섞였는지 확인. |
| 정본 산출물 | 시안·상태 화면 — Figma |
| 완료 기준 | 핵심 흐름 화면 모두 모바일·데스크톱 · 화면마다 로딩·빈·오류 상태 · 직접 넣은 색·간격 없이 변수 사용 · 시안 프레임 이름에 주소 · 흐름도와 화면이 일치 · 오류 문구가 다음 할 일을 알려 줌 · 클론이면 원본 닮음([review.md](../review.md) "클론") |
| 검증 | 튜터가 Figma 메타데이터를 한 번 읽고 판정에 필요한 화면만 본다([tools.md](../tools.md)). 변수 연결이 빠진 레이어를 짚는다 |
| 이해 질문 | "빈 결과 화면에서 사용자가 다음에 할 일을 알 수 있나요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본의 그 화면을 같은 폭(375·1280px)으로 열어 원본 값을 완료 기준 끝 줄에 넣는다([review.md](../review.md) "클론"). 원본에 상태 화면이 있으면 그 모양을 따른다 |
| 앞 step | `design-system` |

### design-test — 프로토타입 사용성 테스트

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 만든 사람은 어디를 눌러야 하는지 이미 알아서 막히는 곳을 못 본다. 코드로 만들기 전에 고치는 것이 가장 싸다. |
| 배우기 | 과제(목표만 말하고 방법은 말하지 않기)를 주고 소리 내어 생각하게 한 뒤 관찰만 한다 — 도와주지 않기([NN/g 생각 말하기](https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/)). 문제마다 심각도를 매기고 고칠 것을 고른다. |
| 처음 쓰는 기초 | `fig-prototype` — Figma 프로토타입 연결 — https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma |
| 맡길 것 | ① 과제 2~3개 초안 — 사양에 PRD 핵심 흐름, "목표만, 버튼 이름·방법은 말하지 않기". ② 테스트 뒤 학습자 메모를 결과 표로 — 사양에 "P1, P2…", "메모에 없는 말·행동은 만들지 않기". AI에게 참가자 역할을 시킨 결과는 사용성 테스트로 치지 않는다. |
| 학습자가 할 것 | 프로토타입 연결. 참가자 구하기·테스트 진행·관찰 메모. 문제 심각도와 고칠 것 **결정**, 시안 고치기. |
| 정본 산출물 | 사용성 테스트 결과 — Notion 비공개 공간 (양식 [artifacts/usability-test.md](../artifacts/usability-test.md)) |
| 완료 기준 | 프로토타입으로 핵심 흐름을 끝까지 누를 수 있음 · 과제 2~3개 · 참가자와 한계([step-frame.md](../step-frame.md) "사람이 필요한 과제") · 문제마다 심각도와 고친 것 / 안 고친 까닭 · 높음 심각도 문제는 시안에 반영 |
| 검증 | 튜터가 결과를 읽고, 고쳤다는 화면을 Figma에서 본다 |
| 이해 질문 | "참가자가 막혔을 때 바로 알려 주면 왜 안 될까요?" |
| 사람이 할 일 | 참가자 구하기·테스트 진행 |
| 클론이면 | 원본 흐름을 따른 곳에서 막혔다면 원본에도 같은 문제가 있는지 적고, 고칠지는 ADR로 |
| 앞 step | `design-screens` |

---

도메인이 더하는 것: [domains/](../domains/) 그 도메인 파일의 "단계별로 더하는 것" 중 "2 디자인" 절과, 이 단계에 끼우는 "도메인 step"을 함께 읽는다.
