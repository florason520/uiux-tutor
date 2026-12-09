# 원문 대조 기록 — stages/ 6개 파일 (2026-12-09, Claude가 직접 열어 확인)

`stages/` 에 새로 넣은 공식 문서 주소와 사실만 적는다. 조사 파일·`verify-notes.md` 에 이미 있는 것은 다시 적지 않는다.

## 새로 넣은 공식 문서 주소 (열림 200, 제목으로 내용 확인)

- https://mermaid.js.org/syntax/flowchart.html — "Flowcharts Syntax"
- https://developer.chrome.com/docs/devtools/css — "View and change CSS · Chrome DevTools"
- https://www.nngroup.com/articles/user-interviews/ — "User Interviews 101"
- https://www.postgresql.org/docs/current/tutorial-concepts.html — "2.2. Concepts" (지금 문서 버전 19)
- https://www.postgresql.org/docs/current/tutorial-agg.html — "2.7. Aggregate Functions"
- https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design — "Frames in Figma Design"
- https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma — "Guide to components in Figma"
- https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout — "Guide to auto layout in Figma"
- https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma — "Guide to prototyping in Figma"
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design — "Responsive web design"
- https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties — "Using CSS custom properties (variables)"
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises — "How to use promises"
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form — "Your first form"
- https://tailwindcss.com/docs/theme — "Theme variables"
- https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests — "Pull requests"
- https://nextjs.org/docs/app/getting-started/installation — "Installation"
- https://nextjs.org/docs/app/getting-started/server-and-client-components — "Server and Client Components"
- https://nextjs.org/docs/app/guides/environment-variables — "How to use environment variables in Next.js"
- https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes — "Dynamic Route Segments"
- https://nextjs.org/docs/app/getting-started/metadata-and-og-images — "Metadata and OG images"
- https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html — "TypeScript for JavaScript Programmers"
- https://react.dev/learn/state-a-components-memory — "State: A Component's Memory"
- https://react.dev/learn/conditional-rendering — "Conditional Rendering"
- https://code.claude.com/docs/en/memory — "How Claude remembers your project"
- https://code.claude.com/docs/en/mcp — "Connect Claude Code to tools via MCP"
- https://support.google.com/analytics/answer/9322688 — "About events"

v1 `product-map.md` 의 공식 문서 주소와 조사 파일의 사례 주소도 같은 날 모두 다시 열어 200을 확인했다. 당근 실험 문화 글은 한글 주소 그대로는 404, 퍼센트 인코딩한 주소로는 200이라 인코딩한 주소를 넣었다.

## 새로 넣은 사실

- Google DESIGN.md README (raw, 200): Windows/PowerShell에서는 `npx @google/design.md lint` 가 출력 없이 끝나거나 Markdown 편집기를 열 수 있어 `npx -p @google/design.md designmd lint DESIGN.md` 를 쓰라고 함 — 맞음. **이 명령을 Windows에서 실제로 실행하지는 않음(확인 못 함).**
- 같은 README: 절 순서 Overview · Colors · Typography · Layout · Elevation & Depth(별칭 Elevation) · Shapes · Motion & Micro-interaction(별칭 Motion) · Voice & Content Strategy · Components · Do's and Don'ts, 절은 빼도 되지만 있는 절은 이 순서 — 맞음.
- 같은 README: `lint` 규칙 11개 중 `broken-ref` 만 error, `contrast-ratio` 는 **warning** 이고 컴포넌트 `backgroundColor`/`textColor` 쌍만 4.5:1로 봄 — 그래서 본문 대비는 따로 확인하게 적음.
- 같은 README: `export --format css-tailwind` 가 Tailwind v4 `@theme { … }` 블록을 냄, 상태(hover 등)는 별도 컴포넌트 항목으로 씀, 버전 alpha — 맞음.
- Claude Code 메모리 문서 (200): CLAUDE.md 한 파일은 200줄 안쪽을 목표로 하라 — 맞음. CLAUDE.md는 맥락일 뿐 강제 설정이 아니고, 꼭 막아야 하면 PreToolUse hook을 쓰라 — 맞음(`impl-setup` 배우기·이해 질문에 씀).
- 우아한형제들 에러 분석 에이전트 글 (200, techblog.woowahan.com/28592): 에이전트가 원인을 추정하면 담당자는 대응 여부만 결정, Jira 티켓은 초안을 쓰고 사람이 확인하고 생성 버튼을 누름 — 맞음. 조사 파일의 "판단·Jira 확정은 사람"을 이 문장에 맞게 고쳐 씀.
- 토스 핫픽스 글 (200, toss.tech/article/qa_hotfix): AI 봇이 사후기록 초안을 채움, 판정은 AI 추측에 맡기지 않고 규칙을 정해 AI는 정리만 함 — 맞음.
- 오늘의집 메트릭 글 (200): 지표를 관측된 사실(Event)과 해석 방법(Metric)으로 나눠 설계 — 맞음. 프로젝트 시작부터 실험을 준비하게 PRD 템플릿에 A/B Test 항목을 넣음 — 맞음.
- 당근 실험 문화 글 (200, 인코딩한 주소): 가드레일 지표를 정하고 살핌 — 맞음.
