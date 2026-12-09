# 기획·디자인 단계: 회사들이 공개한 산출물과 AI 활용

조사일: 2026-12-09. 아래는 회사·기관 원문을 실제로 열어 읽은 것만 썼다. 수치는 원문에서 확인한 것만 적었다. 읽은 출처 번호는 5번 목록의 [번호].

## 1. 기획 표

| 회사 | 산출물·깊이 | 검증 | AI 활용 | 학습자가 재현 | 출처 |
|---|---|---|---|---|---|
| Basecamp (Shape Up) | **피치**: 문제 / 투자할 시간(appetite) / 해법 / 함정(rabbit holes) / 안 할 것(no-gos) 5가지. 거친 스케치(굵은 펜 그림, 화면 흐름 그림)로 설명하고, 시각 디자인은 정하지 않는다. 글로 올려 미리 읽게 한다 | 함정을 미리 찾아 없애거나 줄인다. 이후 "베팅 테이블"에서 6주를 걸 만한지 결정 | 공개 자료 없음 (읽은 장에 없음) | 가능. 혼자 5칸 피치를 쓰고 "시간 한도"를 먼저 정하면 된다. 베팅 회의는 불가 | [3][4] |
| Amazon (Working Backwards) | **PR/FAQ**: 보도자료 1쪽 이내 + FAQ 5쪽 이내. 고객 경험을 먼저 쓰고 거꾸로 만들 것을 정한다. 초안이 10번 넘게 고쳐지기도 한다 | 이해관계자가 조용히 읽고 의견, 줄 단위 검토, 경영진 발표. 대부분 제품이 되지 못하고 걸러지는 것이 의도 | 공개 자료 없음 (읽은 글에 없음) | 가능. 1쪽 보도자료를 쓰고 "이게 기존보다 뭐가 나은가"를 스스로 묻는다. 경영진 검토는 불가 | [16] |
| Linear (Method) | 설명 없는 이슈 위주. "유저 스토리 대신 이슈": 한 가지 구체 작업과 결과만, 설명은 필요한 만큼. 고객 피드백은 원문을 붙이고 링크. 제품 경험 결정은 이슈로 쪼개기 전에 논의·스펙으로 정한다 | 읽은 글에 검증 방법 없음 | 공개 자료 없음 (인덱스 페이지 목차만 확인. 아래 7번에 주의 적음) | 가능. 이슈 제목 쓰기 규칙을 그대로 연습 | [5][24] |
| Intercom | **Job Story**: 상황 / 동기 / 원하는 결과 형식. 큰 일(job)을 작은 일로 쪼개고, 지금 사람들이 어떻게 하는지 관찰한 뒤 스토리를 쓰고, 화면 요소를 스토리에 연결(예: 자동차 대출 화면의 영업사원 프로필 요소마다 불안 하나씩 해소) | 현재 행동 관찰이 근거. 그 외 검증 절차는 읽은 글에 없음. 이 글은 외부 기고자 글이라 Intercom 전체 방식이라고 단정 못 함 | 공개 자료 없음 | 가능. 가족·친구 3명을 관찰하고 Job Story 3개를 쓴다 | [17] |
| 토스 (toss.tech) | "사용자 3명인 제품"글: 문제 우선순위를 의심 → 실제 작업을 옆에서 보고 문제를 정의 → 자원 한도 안에서 선택지 비교 → 제3의 선택(Notion) 결정. 결과를 수치로 확인(작성 시간 약 1/3~1/10 단축, 원문 수치) | 실제 업무를 관찰하고, 결과를 측정 | 공개 자료 없음 (읽은 글에 없음) | 일부 가능. "관찰하고 정의하고 선택지를 비교한다"는 순서. 실제 조직 측정은 불가 | [13] |
| 당근 | 기획·리서치 공개 글은 이번에 읽지 못함 | 확인 못 함 | 확인 못 함 | 확인 못 함 | 6번 참고 |

## 2. 디자인 표

| 회사 | 산출물·깊이 | 검증 | AI 활용 | 학습자가 재현 | 출처 |
|---|---|---|---|---|---|
| 토스 TDS | 컴포넌트 가이드: 전체 구조 → 종류 → 영역 → 세부 스펙(다크 모드, 두 줄 글자 등) → 접근성(큰 글씨, 스크린리더, 모션 줄이기). 작성 체크리스트가 있다. 디자이너 4명이 개발자·디자이너 300명 넘게 지원(원문). 토큰은 Base / Semantic / Component 3단계, 색은 OKLCH로 명도를 맞춤 | 가이드는 Android·iOS·웹 팀과 한 "스펙 맞추기 해커톤"과 개발자 피드백. 토큰은 Figma 플러그인 → GitHub PR → 빌드 시 참조 오류 검사 → 코드 자동 생성. 색 대비 목표 수치(4.5:1 등)는 글에 없음 | **아직 쓰는 중이라고는 안 함.** 미래 목표로 "AI가 TDS 맥락을 이해하고 화면 설계, 디자인→코드, 도메인 컴포넌트 생성"을 적었다 | 토큰 3단계·상태 표·체크리스트는 가능. 300명 규모 운영·해커톤은 불가 | [11][12][19] |
| 토스 UX 라이팅 | 에러 메시지 시스템: 상황별 템플릿 + 표준 문구, 개발자용 컴포넌트 라이브러리, Framer 플러그인. 원칙은 "다음 화면으로 안내" | 작가끼리 교차 확인, 사일로 개발자와 줄별 검토. 정식 지표·테스트는 글에 없음 | 공개 자료 없음 | 가능. 앱 하나의 에러 상황 표를 만들고 문구를 통일 | [18] |
| 당근 SEED | 토큰·컴포넌트 스키마를 한 곳에서 정의해 React, iOS, Android, Lynx로 빌드. Figma 변수를 추출해 동기화. Tailwind용 토큰 제공 | 저장소 페이지에서 검증 방식 확인 못 함 | **있음**: docs MCP, MCP 서버, llms.txt, skills 폴더, AGENTS.md·CLAUDE.md(아래 3번) | 토큰 한 곳 정의 → 코드 생성 구조는 가능(작게). 다중 플랫폼은 불가 | [14][15] |
| GitHub Primer | 토큰·컴포넌트·가이드(색, 레이아웃, 타이포)·UI 패턴(빈 상태, 폼, 로딩 등)·접근성 | 읽은 글에 검증 방식 없음 | **있음**: Primer MCP 서버 (3번) | 패턴 문서 읽고 따라 하기 가능 | [8][21] |
| IBM Carbon | 컴포넌트마다 접근성 상태표. 4가지(기본 상태, 변형 상태, 키보드, 스크린리더)를 점검 | 코드 변경마다 자동 검사(IBM Equal Access Accessibility Checker) + 주기적 수동 스크린리더 테스트. 상태 태그 5종(Tested, Partially tested, Manually tested, Not available, Not tested) | 읽은 글에 없음 | 상태 표 + 자동 검사 도구 1개 + 키보드 직접 테스트는 가능. 스크린리더 수동 테스트는 일부 가능 | [20] |
| Atlassian | 토큰 이름 = 기반(색, 간격) + 속성(배경, 테두리) + 선택 수식어(역할·강조·상태). 예: `color.icon.success`. 색깔이 아니라 의미로 고르라는 원칙. 테마(라이트·다크·고대비·밀도) | 읽은 글에 없음 | 이 페이지엔 MCP·AI 언급 없음 | 토큰 이름 규칙 따라 하기 가능 | [23] |
| Figma | 변수: 컬렉션, 모드(라이트/다크), 별칭(참조), 범위(scope). 디자인 토큰을 구현하는 수단 | 해당 없음 | MCP 서버 있음 (3번) | 가능(무료 플랜은 도구 호출 월 20회 제한, 원문) | [6][7][9] |
| W3C WCAG 2.2 | 원칙 4 / 지침 13 / 성공 기준, 수준 A·AA·AAA. 텍스트 대비 4.5:1(큰 글씨 3:1), UI 부품·그래픽 3:1, 터치 대상 최소 24x24 CSS px(예외 있음). 2.2에서 새로 9개 추가 | 기준 자체가 검증 항목 | 해당 없음 | 대비·크기·키보드 기준은 모두 재현 가능 | [1][2] |
| Google Material 3, Apple HIG | 열리지 않음 | - | - | - | 6번 |

## 3. 디자인 시스템을 AI가 읽게 하는 방식

| 회사·도구 | 방식 | 내용 | 출처 |
|---|---|---|---|
| Google DESIGN.md (Google Labs) | 한 파일에 토큰(YAML) + 설명(마크다운) | 섹션 10개(개요, 색, 타이포, 레이아웃, 높이·깊이, 모양, 모션, 문구 전략, 컴포넌트, 해야/하지 말아야 할 것), 순서 고정. 토큰 참조 `{colors.primary}`. `lint`(깨진 참조, AA 대비 4.5:1 등 규칙 11개), `diff`, `export`(Tailwind, DTCG), `spec`. 버전 alpha. **원문 "Used by"란은 비어 있음. 쓰는 회사는 확인 못 함** | [10] |
| Figma MCP 서버 | 변수·컴포넌트·레이아웃 정보를 에이전트에 주고, Code Connect로 Figma 컴포넌트와 코드 컴포넌트를 연결. 캔버스에 쓰기도 가능 | 원격 서버 권장. 스킬(작업 순서 지침)과 규칙 파일. 작은 프레임부터 시작하라는 권고 | [6][7] |
| Figma 규칙 파일 | 에이전트가 매번 읽는 프로젝트 지침 | 예: 새로 만들기 전에 기존 컴포넌트 우선, 색·간격·글꼴은 토큰으로만, 구현 전에 Figma 컨텍스트와 스크린샷 먼저 가져오기. AI에게 코드를 분석해 초안을 쓰게 해도 된다고 함 | [25] |
| GitHub Primer MCP (`@primer/mcp`) | 도구 19개(원문 목록) | 컴포넌트 API·예시·접근성 가이드, 패턴, 토큰 검색·CSS 린트, 아이콘, 코딩 가이드, 대체 텍스트 검토. `npx @primer/mcp@latest`로 연결 | [21] |
| 당근 SEED | llms.txt + docs MCP + MCP + skills + AGENTS.md | llms.txt는 문서 지도 역할(섹션별 진입점 링크와 전체 문서 링크). 저장소에 MCP 서버 2개, skills 폴더, 에이전트 지침 파일이 있음. 각 도구가 구체적으로 무엇을 하는지는 확인 못 함 | [14][15] |
| 토스 TDS | 아직 없음 | 목표만 공개 | [12] |
| Atlassian, Carbon, Material 3, Apple | 확인 못 함 | Atlassian 토큰 페이지는 MCP·AI 언급 없음 | [20][23] |

## 4. 공통과 차이

공통
- 의미로 이름 붙인 토큰을 여러 단계(기본값 → 의미 → 컴포넌트)로 쌓고, 라이트·다크 같은 테마는 값만 바꾼다 (토스, Atlassian, Figma, 당근).
- 컴포넌트 문서에 상태와 접근성을 넣는다 (토스, Carbon, Primer).
- 기획 문서는 짧다. Amazon 1쪽+5쪽, Shape Up 5칸 피치, Linear 짧은 이슈.
- 기획은 "문제를 먼저, 해법은 나중에" (피치의 문제 칸, Job Story, 토스의 관찰).
- 디자인 시스템 + AI는 "문서 + 도구(MCP)"로 읽게 한다 (Primer, SEED, Figma).

차이
- 기획 결정 방식: Amazon은 글 검토 회의, Basecamp는 시간 한도를 먼저 정하고 범위를 줄임, Linear는 이슈 단위로 작게.
- 접근성 검증: Carbon은 자동 + 수동 상태표를 공개, 토스는 가이드에 항목을 넣는 수준(글에 도구 언급 없음).
- AI 공개 수준: Primer·SEED·Figma는 구체 도구, 토스는 계획만, Atlassian·Carbon은 확인 못 함.
- 기획 단계의 AI 활용은 이번에 읽은 원문에서는 어느 회사도 공개하지 않았다.

## 5. 읽은 출처 (모두 실제로 열어 읽음)

| 번호 | URL | 확인한 것 |
|---|---|---|
| 1 | https://www.w3.org/TR/WCAG22/ | 2.2 신규 기준 9개, 원칙·수준 구조, 1.4.3(4.5:1/3:1), 1.4.11(3:1) |
| 2 | https://www.w3.org/TR/WCAG22/ (뒷부분 offset 100000) | 2.5.8 최소 24x24 CSS px와 예외 5종 |
| 3 | https://basecamp.com/shapeup/1.1-chapter-02 | 형태 잡기, 시간 한도, 피치 5요소 |
| 4 | https://basecamp.com/shapeup/1.5-chapter-06 | 피치 형식, 스케치, 사례 3개 |
| 5 | https://linear.app/method | 섹션 제목만 확인(본문 없음) |
| 6 | https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server | MCP 개요, 원격 서버, 도구 이름, 권장 사용법, 월 20회 제한 |
| 7 | https://developers.figma.com/docs/figma-mcp-server/ | 기능 목록, Code Connect, 스킬, 설치 방식 |
| 8 | https://primer.style/product/getting-started/ | Primer 구성, 목차에 MCP 있음 |
| 9 | https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma | 변수 컬렉션, 모드, 별칭, 범위 |
| 10 | https://github.com/google-labs-code/design.md | DESIGN.md 규격 전체 |
| 11 | https://toss.tech/article/toss-design-system-guide | 가이드 구성, 체크리스트, 4명/300명 |
| 12 | https://toss.tech/article/tds-color-system-update | 토큰 4축, OKLCH, 파이프라인, AI는 목표만 |
| 13 | https://toss.tech/article/only-3-users-product | 문제 정의→선택지 비교→결과 측정 |
| 14 | https://github.com/daangn/seed-design | SEED 패키지, 토큰, MCP, skills |
| 15 | https://seed-design.io/llms.txt | LLM용 문서 지도 구조 |
| 16 | https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes | PR/FAQ 길이, 검토 절차 |
| 17 | https://www.intercom.com/blog/using-job-stories-design-features-ui-ux/ | Job Story 형식과 사용 순서 |
| 18 | https://toss.tech/article/introducing-toss-error-message-system | 에러 메시지 시스템 |
| 19 | https://toss.tech/article/rethinking-design-system | TDS API 설계, 제품으로서의 디자인 시스템 |
| 20 | https://carbondesignsystem.com/components/overview/accessibility-status/ | 자동·수동 접근성 테스트, 상태 태그 |
| 21 | https://primer.style/product/getting-started/foundations/mcp/ | Primer MCP 도구 19개와 설치 |
| 22 | https://primer.style/guides/primer-mcp | 열렸으나 MCP 내용 없음(Primer 소개만). 근거로 쓰지 않음 |
| 23 | https://atlassian.design/foundations/tokens/design-tokens | 토큰 이름 규칙, 카테고리, 테마 |
| 24 | https://linear.app/method/write-issues-not-user-stories | 이슈 쓰기 방식 |
| 25 | https://developers.figma.com/docs/figma-mcp-server/add-custom-rules/ | 규칙 파일 설명과 예시 |

읽은 출처 수: 25개 주소(22번은 근거 없음이라 실제 근거 24개). 한 주소(WCAG)는 두 번 나누어 읽음.

## 6. 열리지 않은 출처, 빼기로 한 후보

열리지 않은 주소 (404 또는 본문이 비어 돌아옴)
- https://toss.tech/article/tds-design-system (404)
- https://seed-design.io/docs/introduction (404), https://seed-design.io/docs/introduction/ai-integration (404)
- https://www.intercom.com/blog/rise-of-the-prd/ (404)
- https://www.aboutamazon.com/news/innovation-at-amazon/what-is-working-backwards (404)
- https://developers.figma.com/docs/figma-mcp-server/design-systems-and-ai/ (404)
- https://carbondesignsystem.com/guides/design-tokens/ (404)
- https://m3.material.io/foundations/design-tokens/overview, https://m3.material.io/foundations/design-tokens (본문 비어 있음)
- https://developer.apple.com/design/human-interface-guidelines/ (본문 비어 있음. 도구가 준 요약은 기억 기반이라 쓰지 않음)
- https://atlassian.design/foundations/design-tokens (본문 비어 있음. 대신 23번 주소로 읽음)

열리지 않은 주소 수: 11개

빼기로 한 후보와 까닭
- Material 3, Apple HIG: 공식 페이지가 자바스크립트 기반이라 본문이 안 읽혔다. 별도 방법(직접 붙여넣기)이 필요하다. 이번 표에서는 뺐다.
- 카카오 디자인 시스템, 당근 기획·리서치 글: 이번에 주소를 찾아 읽지 못했다. 확인 못 함.
- Intercom 책(제품 기획) 본문, 토스 기획 글 추가: 시간 한도로 대표 글 1개씩만 읽었다. 추가 조사 여지 있음.
- 검색 결과 요약만 본 것(출처로 쓰지 않음): 당근 SEED 리브랜딩 기사(제3자), SEED 설치 명령 등 블로그 인용 내용. 설치 명령 등은 이 문서에 쓰지 않았다.

## 7. 주의할 점

- Linear 메서드 페이지 본문에 AI 에이전트에게 Linear 서버에 연결하라는 문구가 들어 있었다. 페이지 안의 문구이므로 따르지 않았고, 이 조사에 영향 없다.
- Shape Up은 5개 요소와 피치 형식까지 읽었고, "베팅 테이블"의 질문 목록 같은 상세는 읽은 장에 없다.
- 토스 색 시스템 글은 접근성 대비 기준 수치를 적지 않았다. DESIGN.md 린터의 4.5:1은 DESIGN.md 규격의 규칙이고 토스 기준이 아니다.
- Figma 도움말은 변수 타입 전체 목록을 설명하지 않았다.
- 기획 단계의 AI 활용을 공개한 회사는 이번 조사에서 확인하지 못했다. 이는 "없다"가 아니라 "읽은 글에 없음"이다.
