# 2부 프로덕트 지도 — 단계·step별 재료

2부에서 튜터가 step마다 쓰는 재료다(1부의 [course-map.md](course-map.md)와 같은 역할). 특정 서비스가 아니라 **단계·step** 단위로 적는다. 흐름 이름·화면 같은 서비스별 내용은 학습자의 역설계 기록·PRD에서 가져온다.

## 읽는 법

- **규모**: `작은`(핵심 흐름 1~2개, 전 과정 1바퀴) · `큰`(핵심 흐름 전체, MVP). `작은·큰` 은 둘 다 한다. `큰`만 있는 step은 작은 프로젝트에서 하지 않는다.
- **조건**: 그 기능이 학습자 서비스에 있을 때만 한다(예: 결제가 없는 서비스는 `impl-payment` 를 하지 않는다. 대신 ADR에 "결제 없음"과 대신 배울 기능을 적는다 — SKILL 8-1).
- **배우기**: 새 개념과 재료(공식 문서). 튜터는 이 재료로 설명하고, 그 자리에서 지어내지 않는다. 버전·화면은 쓸 때 공식 문서로 다시 확인한다.
- **선수 개념**: 1부 [course-map.md](course-map.md) "개념 목록"의 ID. 1부를 건너뛰고 2부부터 시작했거나 그 개념이 `start.checked` 에 없으면 SKILL 8-4대로 그 step 앞에서 확인한다. 2부 안의 앞 step은 "앞 step" 칸에 적는다.
- **산출물**: 학습자 저장소 `docs/` 에 남기는 것. 양식은 [templates.md](templates.md).
- **완료 기준**: 튜터가 판정하는 줄. step을 줄 때 진도 파일 `product.steps[].criteria` 에 그대로 저장한다. 학습자 PRD의 완료 기준이 더 구체적이면 그것을 더한다.
- **확인 방법**: 튜터가 실제로 하는 것. 실행하는 명령은 [rules.md](rules.md) "2부" 줄의 것만.
- **사람이 할 일**: 가입·로그인·카드 등록·결제창 인증·배포 버튼·DB 마이그레이션처럼 학습자가 직접 하는 일. 튜터는 순서만 안내한다. 화면이 자주 바뀌는 외부 서비스는 학습자가 "확인해 줘"라고 하면 그때 공식 문서와 학습자 캡처로 안내한다(AWS는 처음부터 지금 공식 문서 기준).

## 단계 한눈에

| 단계 | step | 규모 |
|---|---|---|
| 기획 | `plan-pick` 프로젝트 고르기 → `plan-reverse` 역설계(클론) / `plan-interview` 인터뷰 → `plan-scope` 범위·PRD → `plan-adr` 결정 기록 → `plan-data` 데이터 모델·상태 | 작은·큰 (인터뷰·ADR·상태 전이도는 큰) |
| 디자인 | `design-flow` 흐름도·와이어프레임 → `design-system` 토큰·컴포넌트 → `design-screens` 시안·상태 화면 → `design-test` 사용성 테스트 | 작은: flow·system(색·글자만) / 큰: 전부 |
| 구현 | `impl-setup` 저장소·PR 규칙 → `impl-db` DB → `impl-auth` 로그인·권한 → `impl-flow` 핵심 흐름 → `impl-test` 테스트 → `impl-payment` 결제 → `impl-concurrency` 동시성 → `impl-api` API·인덱스 | 작은: setup·db·auth·flow / 큰: 전부(결제·동시성은 조건) |
| 배포 | `deploy-first` 첫 배포 → `deploy-ci` CI·자동 배포·미리보기 → `deploy-rollback` 롤백 연습 → `deploy-server` Docker·AWS | 작은: first / 큰: 전부(AWS는 건너뜀 가능) |
| 운영 | `ops-users` 실제 사용자 → `ops-monitor` 에러 알림 → `ops-metric` 지표·개선 → `ops-incident` 장애 회고 | 작은: users·metric(1회) / 큰: 전부 |
| 회고 | `retro` 회고(작은) / 케이스 스터디(큰) | 작은·큰 |

## 기획

### plan-pick — 프로젝트 고르기
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | 클론(역설계)과 내 주제의 차이, 규모(작은: 핵심 흐름 1~2개 / 큰: 전체), 큰 프로젝트는 결제·수량 한정·여러 역할이 있으면 배울 것이 많다는 점 |
| 하기 | 클론이면 후보 서비스 1~3개를 말하고 SKILL 6-1(약관·저작권 확인)을 거쳐 하나를 고른다. 내 주제면 주제 한 줄과 사용자 한 줄을 쓴다. 규모를 정한다. 가상 이름과 저장소 이름(`-study`·`-clone`)을 정한다 |
| 산출물 | 진도 파일 `product.kind`·`reference`·`scale`·`name`·`repo` |
| 완료 기준 | 클론: 약관 확인 결과 한 줄(자동 수집 금지 조항 여부) · 고른 서비스가 로그인 없이 핵심 화면 3개 이상 보임 / 내 주제: 주제·사용자 한 줄 · 둘 다: 규모 · 가상 이름 · 저장소 이름이 공부용임이 보임 |
| 확인 방법 | 클론은 Chrome으로 첫 화면·이용약관·저작권 정책을 연다(SKILL 4절·6-1) |
| 이해 질문 | "이 서비스에서 결제·수량 한정·여러 역할 중 무엇이 있나요? 없으면 큰 프로젝트에서 무엇으로 대신 배울까요?" |
| 선수 개념 | `ux-service-analysis`, `ux-copyright` |
| 사람이 할 일 | 서비스·주제 결정 |

### plan-reverse — 역설계 (클론만)
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 (작은: 고른 흐름 1~2개만 / 큰: 서비스 전체) |
| 배우기 | 역설계 = 서비스를 써 보며 기획을 거꾸로 찾기. 찾은 것은 모두 **추정**이고 근거(화면 주소·캡처 번호·도움말 문장)를 붙인다. 재료: 설계 문서 4절 표, Mermaid 상태도 https://mermaid.js.org/syntax/stateDiagram.html |
| 하기 | 튜터와 함께 원본을 열어 [templates.md](templates.md) "역설계 기록"을 채운다: 화면 목록·흐름(SKILL 6-2 서비스 지도) → 누구의 무슨 문제 → 기능 목록 → 정책·규칙 → 화면-데이터 → 상태 → 디자인 값 |
| 산출물 | `docs/reverse.md` |
| 완료 기준 | 핵심 흐름(작은 1~2개 / 큰 2~3개 이상)이 단계마다 화면·누르는 곳·주소·상태로 적힘 · 문제 정의(추정)에 근거가 붙음 · 기능 목록 · 정책·규칙 3개 이상(근거 붙음) · 화면-데이터 매핑 · 상태가 바뀌는 때 1개 이상(큰) · 디자인 값(색·글자·간격·모서리)과 반복 부품 목록 · 근거 없는 추정 0개 |
| 확인 방법 | 문서를 읽고, 추정 중 2~3개를 골라 원본을 다시 열어 맞는지 본다. 근거 없는 줄은 짚는다 |
| 이해 질문 | "이 규칙(예: 마감 후 취소 불가)이 없으면 서비스에 어떤 문제가 생길까요?" · "이 화면에 보이는 정보 중 서버에 저장돼야 하는 것과 화면에서 계산하는 것은?" |
| 선수 개념 | `ux-service-analysis`, `ux-ia-flow`, `ux-requirements` |
| 앞 step | `plan-pick` |
| 사람이 할 일 | 로그인이 필요한 흐름은 학습자가 로그인(SKILL 6-5). 결제는 직전 화면까지 |

### plan-interview — 인터뷰 (내 주제: 작은·큰 / 클론: 큰)
| 칸 | 내용 |
|---|---|
| 규모 | 내 주제 작은·큰, 클론 큰 |
| 배우기 | 인터뷰는 의견이 아니라 **최근 실제 행동**을 묻는다("지난번에 어떻게 하셨어요?"). 3~5명. 클론이면 역설계한 문제 정의가 맞는지 확인하는 자리. 재료: NN/g 5명 테스트 https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| 하기 | [templates.md](templates.md) "인터뷰 질문지"를 쓰고 → 튜터가 질문지를 리뷰(유도 질문 짚기) → 학습자가 인터뷰 → "인터뷰 정리"를 쓴다 |
| 산출물 | `docs/interviews.md` |
| 완료 기준 | 질문지에 유도 질문 없음 · 인터뷰 3~5명(못 구하면 구한 수와 한계) · 사람마다 행동·불편·인용 한 줄 · 공통 패턴 2개 이상 · 문제 정의가 패턴에서 나옴(클론은 추정과 맞는지/다른지) |
| 확인 방법 | 문서를 읽는다. 개인정보(이름·연락처)가 있으면 가리게 한다 |
| 이해 질문 | "'이 기능 쓰실 건가요?'라는 질문이 왜 나쁠까요?" |
| 선수 개념 | `ux-research`, `ux-persona-journey` |
| 사람이 할 일 | 인터뷰 대상 구하기·인터뷰. 0명이면 SKILL 8-7 |

### plan-scope — 범위·PRD
| 칸 | 내용 |
|---|---|
| 규모 | 작은(한 장짜리 범위표) · 큰(PRD) |
| 배우기 | 문제 → 목표 → 성공 지표(측정할 수 있는 숫자) → 포함·제외 → 요구사항 → 완료 기준. 제외 목록이 범위를 지킨다. 재료: MoSCoW(1부 `ux-moscow`), [templates.md](templates.md) "PRD" |
| 하기 | 작은: 문제 정의·포함·제외 표·성공 지표 1개. 큰: PRD 전체(사용자·흐름·요구사항·비기능·완료 기준·제외) |
| 산출물 | `docs/prd.md` |
| 완료 기준 | 문제 정의에 근거(역설계·인터뷰) · 포함·제외 표(제외 3개 이상) · 성공 지표가 숫자로 측정 가능(무엇을·어디서·언제 잼) · 핵심 흐름 이름이 역설계·인터뷰와 같음 · (큰) 요구사항마다 확인할 수 있는 완료 기준 · (큰) 권한(누가 무엇을 할 수 있나) 표 |
| 확인 방법 | 기획자(PM) 리뷰어로 읽는다(rubric "2부 리뷰어") |
| 이해 질문 | "성공 지표가 좋아졌는데 사용자는 더 불편해질 수 있는 경우는?" · "제외한 것 중 사용자가 가장 아쉬워할 것과 그래도 뺀 이유는?" |
| 선수 개념 | `ux-requirements`, `ux-moscow`, `ux-plan-doc` |
| 앞 step | `plan-reverse` 또는 `plan-interview` |

### plan-adr — 결정 기록(ADR)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 (작은은 선택: 기술 선택 1개) |
| 배우기 | ADR = "무엇을, 왜, 다른 길은 무엇이었나"를 한 결정에 한 장. 나중에 바꿀 때 까닭을 잃지 않게. 재료: https://adr.github.io/ |
| 하기 | 원본과 다르게 할 것(범위 줄이기·기술 선택·개선점), 기본 기술 묶음과 다른 기술, 없는 기능을 대신할 기능, AWS 건너뜀 같은 결정을 하나씩 쓴다 |
| 산출물 | `docs/adr/0001-….md` … |
| 완료 기준 | ADR 3개 이상(큰) · 각각 맥락·결정·고른 까닭·다른 길·결과(좋아지는 점·나빠지는 점) · 기본 기술 묶음과 다른 기술을 쓰면 그 ADR이 있음 |
| 확인 방법 | 읽고, "다른 길"이 빈 ADR을 짚는다 |
| 이해 질문 | "이 결정을 6개월 뒤 뒤집는다면 어떤 신호가 보였을 때일까요?" |
| 앞 step | `plan-scope` |

### plan-data — 데이터 모델·상태 전이도
| 칸 | 내용 |
|---|---|
| 규모 | 작은(데이터 모델) · 큰(데이터 모델 + 상태 전이도) |
| 배우기 | 표(테이블)·열·기본 키·외래 키·1:N·N:M, 제약 조건(NOT NULL·UNIQUE·CHECK·FOREIGN KEY)으로 잘못된 데이터를 DB가 막게 하기. 상태 전이도 = 상태와 바뀌는 때(누가·무엇을 하면). 재료: Postgres 제약 조건 https://www.postgresql.org/docs/current/ddl-constraints.html, Mermaid ERD https://mermaid.js.org/syntax/entityRelationshipDiagram.html |
| 하기 | 화면-데이터 매핑(역설계 기록)에서 표를 뽑아 ERD를 그리고, 표마다 제약 조건을 적는다. (큰) 주문·신청처럼 상태가 있는 것은 상태 전이도를 그린다 |
| 산출물 | `docs/data-model.md`(ERD·제약 조건), (큰) `docs/states.md` |
| 완료 기준 | 핵심 흐름의 화면에 보이는 정보가 모두 어느 표·열에서 오는지 매핑됨 · 기본 키·외래 키 · 제약 조건 표마다 1개 이상 · 소유자(누구 것인지) 열이 있어 권한 검사가 가능 · (큰) 상태 전이도: 모든 상태·바뀌는 때·누가 바꾸나·되돌릴 수 없는 전이 표시 |
| 확인 방법 | ERD와 PRD 흐름을 맞춰 본다(흐름 단계마다 필요한 데이터가 있나) |
| 이해 질문 | "UNIQUE 제약을 빼면 어떤 버그가 생길 수 있나요?" · "(큰) 이 상태에서 저 상태로 바로 가면 안 되는 까닭은?" |
| 선수 개념 | `ts-basic` |
| 앞 step | `plan-scope` |

## 디자인

### design-flow — 흐름도·와이어프레임
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | 흐름도(화면·선택·분기·끝)와 와이어프레임(색 없이 배치·우선순위). 클론이면 원본 흐름을 따르고, 바꾼 곳은 ADR |
| 하기 | Figma(학습자 파일)에 핵심 흐름의 흐름도 → 화면마다 와이어프레임(모바일 먼저) |
| 산출물 | Figma 링크 → `product.artifacts.figma` |
| 완료 기준 | PRD의 핵심 흐름이 빠짐없이 흐름도에 있음(분기·실패 경로 포함) · 흐름도 화면마다 와이어프레임 · 모바일 폭 와이어프레임 · 클론이면 단계 수·진입점이 원본과 같음(다르면 ADR) |
| 확인 방법 | SKILL 8-5(Figma 읽기). 연결 전이면 캡처 |
| 이해 질문 | "이 흐름에서 사용자가 가장 많이 떨어질 것 같은 단계와 까닭은?" |
| 선수 개념 | `ux-ia-flow`, `ux-wireframe` |
| 앞 step | `plan-scope` |
| 사람이 할 일 | Figma 계정·파일 만들기, Figma MCP 연결(SKILL 8-5) |

### design-system — 토큰·컴포넌트
| 칸 | 내용 |
|---|---|
| 규모 | 작은(색·글자 결정) · 큰(토큰·컴포넌트 상태) |
| 배우기 | 토큰 두 층(원시 값 → 쓰임 이름), 컴포넌트 변형·상태(기본·눌림·비활성·오류·포커스). Figma 변수 이름과 코드 토큰 이름을 같게. 재료: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma, 대비 https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| 하기 | 클론이면 역설계 기록의 디자인 값으로 시작. Figma 변수(색·간격·모서리·글자)와 반복 부품 컴포넌트를 만든다 |
| 산출물 | Figma 변수·컴포넌트 |
| 완료 기준 | 작은: 색(배경·글자·강조)·글자 크기 단계 결정, 본문 대비 4.5:1 이상 / 큰: 변수(색·간격·모서리·글자) 컬렉션 · 버튼·입력칸 등 반복 부품이 컴포넌트이고 상태 변형(기본·비활성·오류·포커스) · 쓰임 이름 규칙이 하나 · 대비 4.5:1 · 클론이면 값이 원본과 같음(1px 이하 차이) |
| 확인 방법 | SKILL 8-5: `get_variable_defs`·`get_metadata` 로 변수·컴포넌트 이름과 값 읽기 |
| 이해 질문 | "`blue-500` 대신 `color/action` 같은 쓰임 이름을 쓰면 무엇이 쉬워지나요?" |
| 선수 개념 | `fig-variables`, `fig-variants-props`, `css-contrast`, `fig-to-code-tokens` |
| 앞 step | `design-flow` |

### design-screens — 시안·상태 화면 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 한 화면에는 여러 상태가 있다: 로딩·빈·에러·성공·권한 없음. 시안은 컴포넌트·변수로만 만든다 |
| 하기 | 핵심 흐름 화면의 모바일·데스크톱 시안, 화면마다 상태 화면 |
| 산출물 | Figma 시안 |
| 완료 기준 | 핵심 흐름 화면 모두 모바일·데스크톱 · 화면마다 로딩·빈·에러 상태 · 직접 그린 색·간격 없이 변수 사용 · 시안 프레임 이름에 주소 표기(예: `/items/[id]`) · 흐름도와 화면이 일치 |
| 확인 방법 | SKILL 8-5: 메타데이터 1번 + 판정에 필요한 화면만 스크린샷 |
| 이해 질문 | "빈 상태 화면에서 사용자가 다음에 할 일을 알 수 있나요?" |
| 선수 개념 | `fig-autolayout`, `fig-variables` |
| 앞 step | `design-system` |

### design-test — 프로토타입 사용성 테스트 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 과제를 주고 소리 내어 생각하게 한 뒤 관찰만 한다(도와주지 않기). 재료: https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/ |
| 하기 | Figma 프로토타입 연결 → 과제 2~3개 → 1명 이상 테스트 → 문제와 고칠 것 기록 → 시안 고치기 |
| 산출물 | `docs/usability-test.md` |
| 완료 기준 | 프로토타입이 핵심 흐름을 끝까지 누를 수 있음 · 과제 2~3개 · 참가자 1명 이상(0명이면 SKILL 8-7) · 문제마다 심각도와 고친 것/안 고친 까닭 |
| 확인 방법 | 기록을 읽고, 고쳤다는 화면을 Figma에서 본다 |
| 이해 질문 | "참가자가 막혔을 때 바로 알려 주면 왜 안 될까요?" |
| 선수 개념 | `fig-prototype`, `ux-usability-test` |
| 앞 step | `design-screens` |
| 사람이 할 일 | 참가자 구하기·테스트 진행 |

## 구현

모든 구현 step은 **브랜치 → PR → 셀프 리뷰 → (CI) → 합치기**로 한다. 튜터는 PR 설명·셀프 리뷰([templates.md](templates.md) "PR 셀프 리뷰")와 코드를 시니어 개발자 리뷰어로 본다.

### impl-setup — 저장소·PR 규칙
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | Next.js(App Router)·TypeScript 프로젝트, 브랜치·PR로만 main에 합치기, `.gitattributes`(Windows 줄바꿈), `.gitignore` 에 `.env*`. (큰) main 보호 규칙 https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches |
| 하기 | 저장소 만들기 → 첫 PR(README·`.gitattributes`·`.gitignore`) → 합치기. (큰) lint·타입 검사·단위 테스트 명령을 `package.json` 에 |
| 산출물 | GitHub 저장소, 첫 PR |
| 완료 기준 | `npm run build`·`npm run lint` 통과 · `.gitignore` 에 `.env*` · `.gitattributes` · README에 프로젝트 한 줄·실행 방법 · main에 PR로 합친 기록 1개 이상 · 저장소 이름이 공부용임이 보임 · (큰) `npx tsc --noEmit` 통과, `npm test` 명령 있음 |
| 확인 방법 | `npm run build`·`npm run lint`·`git log --oneline`·`gh pr list --state merged`(읽기) |
| 이해 질문 | "main에 바로 push하지 않고 PR로 합치면 무엇을 지킬 수 있나요?" |
| 선수 개념 | `git-branch`, `git-pr-review`, `git-commit-convention`, `next-setup-routing`, `ts-error-build` |
| 사람이 할 일 | 저장소 만들기·push·PR 합치기 |

### impl-db — DB 연결·스키마
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | Postgres, 마이그레이션(스키마 바꾸기를 파일로 남기기), 개발용·운영용 DB 분리, 연결 주소는 비밀 값. 재료: 제약 조건 문서(위), Next.js 데이터 보안 https://nextjs.org/docs/app/guides/data-security |
| 하기 | DB 서비스 고르기(ADR) → 개발용 DB → 마이그레이션으로 `data-model.md` 의 표·제약 조건 만들기 → 서버 컴포넌트에서 목록 읽기 |
| 산출물 | 마이그레이션 파일, PR |
| 완료 기준 | 스키마가 `data-model.md` 와 같음(표·열·제약) · 마이그레이션 파일이 저장소에 있음 · DB 주소가 저장소·코드에 없음(`.env.local`) · DB 읽기가 서버에서만 일어남(클라이언트 코드에 DB 코드 없음) · 화면에 DB 데이터가 보임 |
| 확인 방법 | 마이그레이션 파일과 `data-model.md` 대조, 코드에서 DB를 쓰는 파일이 서버 쪽인지 확인, `npm run build` |
| 이해 질문 | "DB 주소를 `NEXT_PUBLIC_` 으로 시작하는 변수에 두면 어떻게 될까요?" |
| 선수 개념 | `next-server-client`, `next-env`, `js-fetch-async`, `js-try-catch` |
| 앞 step | `plan-data`, `impl-setup` |
| 사람이 할 일 | DB 서비스 가입, 연결 주소를 `.env.local` 에, 마이그레이션 실행 |

### impl-auth — 로그인·권한
| 칸 | 내용 |
|---|---|
| 규모 | 작은(로그인·내 것만 고치기) · 큰(+ 역할별 권한) |
| 배우기 | 인증(누구인가)과 인가(무엇을 할 수 있나), 권한 검사는 **서버에서**(화면에서 버튼을 숨기는 것은 검사가 아님). 재료: https://nextjs.org/docs/app/guides/authentication, https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html |
| 하기 | 로그인 → 데이터를 바꾸는 모든 서버 코드에 "로그인했나·내 것인가" 검사 → (큰) PRD 권한 표대로 역할 검사 |
| 산출물 | PR |
| 완료 기준 | 로그인·로그아웃 동작 · 데이터를 바꾸는 서버 코드(서버 액션·라우트 핸들러) **모두**에 서버 쪽 소유자 검사 · 남의 데이터 id로 요청하면 거절됨 · 비밀번호를 직접 저장하지 않음(인증 서비스·검증된 라이브러리) · (큰) PRD 권한 표의 역할마다 허용·거절이 표대로 |
| 확인 방법 | 데이터를 바꾸는 서버 코드를 전부 찾아(`'use server'`, `app/**/route.ts`) 줄마다 검사 위치를 표로 적는다. 학습자 화면을 열어 로그인 흐름 확인. "남의 id로 요청" 실험은 학습자가 하고 결과를 보여 준다(예측하고 확인하기) |
| 이해 질문 | "삭제 버튼을 남에게 안 보이게만 하면 왜 안전하지 않을까요?" — 예측: "다른 계정의 id로 삭제 요청을 보내면 어떻게 될까요?" |
| 선수 개념 | `next-server-client`, `html-form-label`, `js-form-validation` |
| 앞 step | `impl-db` |
| 사람이 할 일 | 인증 서비스 설정, 시험 계정 2개 만들기 |

### impl-flow — 핵심 흐름 구현
| 칸 | 내용 |
|---|---|
| 규모 | 작은(흐름 1~2개) · 큰(전체 + 상태 화면) |
| 배우기 | 흐름 하나 = 화면들 + 서버 읽기·쓰기 + 상태. 입력 검사는 서버에서 다시. 에러 경계·로딩: https://nextjs.org/docs/app/getting-started/error-handling, 데이터 바꾸기 https://nextjs.org/docs/app/getting-started/mutating-data |
| 하기 | 흐름 하나마다 브랜치·PR. 시안·토큰 이름 그대로 코드에 |
| 산출물 | PR(흐름마다) |
| 완료 기준 | PRD 핵심 흐름이 처음부터 끝까지 끊김 없이 동작 · 서버에서 입력 검사(빈 값·길이·형식) · (큰) 화면마다 로딩·빈·에러 상태 · 토큰 이름이 Figma 변수와 같음 · 클론이면 흐름 닮음(SKILL 6-3: 단계 수·진입점·상태가 원본과 같음) · 기본 점검(rubric: 접근성·표준·SEO) · `npm run build`·`lint` 통과 |
| 확인 방법 | 학습자 `npm run dev` 주소를 튜터 탭에 열어 흐름을 처음부터 끝까지 눌러 본다(SKILL 4절). 클론은 원본과 같은 순서로 눌러 단계별 표. 코드에서 입력 검사 위치 확인 |
| 이해 질문 | "방금 '저장'을 누른 뒤 요청이 어디를 거쳐 화면이 바뀌었는지 순서대로 말해 보세요" |
| 선수 개념 | `next-dynamic`, `next-loading`, `react-controlled`, `react-conditional`, `next-metadata` |
| 앞 step | `impl-auth`, `design-flow`(큰: `design-screens`) |

### impl-test — 단위·흐름 테스트 (큰, 작은은 선택)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 단위 테스트(함수 하나), 흐름 테스트(브라우저로 흐름 끝까지). 재료: https://nextjs.org/docs/app/guides/testing/vitest, https://nextjs.org/docs/app/guides/testing/playwright |
| 하기 | 계산·검사 함수 단위 테스트, 핵심 흐름마다 흐름 테스트 1개 |
| 산출물 | 테스트 파일, PR |
| 완료 기준 | `npm test` 통과 · 계산·검사 함수마다 단위 테스트(성공·실패 경우) · 핵심 흐름마다 흐름 테스트 1개 · 권한 거절 경우 테스트 1개 이상 |
| 확인 방법 | `npm test`(단위만) 실행. 흐름 테스트는 DB를 쓰므로 학습자가 실행하고 결과를 보여 준다 |
| 이해 질문 | 예측: "검사 함수에서 길이 검사를 지우면 어느 테스트가 실패할까요?" |
| 선수 개념 | `tool-test-scenario` |
| 앞 step | `impl-flow` |

### impl-payment — 결제·웹훅 (큰, 결제가 있을 때)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 조건: 결제 |
| 배우기 | 결제 흐름(주문 만들기 → 결제창 → 승인 요청 → 결과), 금액은 **서버의 주문 금액**과 비교(화면에서 온 금액을 믿지 않기), 웹훅(결제사가 서버에 알려 줌)과 같은 알림이 두 번 와도 한 번만 처리. 재료: https://docs.tosspayments.com/guides/v2/payment-widget/integration, https://docs.tosspayments.com/guides/v2/webhook (PG사 테스트 키는 그때 공식 문서로 확인) |
| 하기 | **테스트 환경**으로 결제 붙이기 → 승인·실패·취소 처리 → 웹훅 |
| 산출물 | PR, 상태 전이도에 결제 상태 |
| 완료 기준 | 테스트 결제 승인 → 주문 상태 바뀜 · 실패·취소 화면 · 서버가 승인 전에 주문 금액과 결제 금액을 비교(다르면 거절) · 웹훅 처리, 같은 알림 두 번에도 한 번만 반영 · 결제 키가 저장소에 없음 · 실제 키·실제 카드 안 씀 |
| 확인 방법 | 코드에서 금액 비교·웹훅 처리 위치 확인. 예측하고 확인하기: 학습자가 금액을 바꿔 보내고 결과를 보여 준다 |
| 이해 질문 | 예측: "결제 요청 금액을 100원으로 바꿔 보내면 어떻게 될까요?" · "웹훅이 두 번 오면?" |
| 선수 개념 | `js-fetch-async`, `next-env` |
| 앞 step | `impl-flow`, `plan-data`(상태 전이도) |
| 사람이 할 일 | PG사 테스트 키 발급, 결제창 인증 |

### impl-concurrency — 트랜잭션·동시성 (큰, 수량 한정이 있을 때)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 조건: 수량 한정(재고·좌석·선착순) |
| 배우기 | 트랜잭션(전부 되거나 전부 안 되거나), 동시에 두 요청이 남은 1개를 사면 생기는 일, 잠금·조건부 수정으로 막기, 부하 테스트. 재료: https://www.postgresql.org/docs/current/tutorial-transactions.html, https://www.postgresql.org/docs/current/explicit-locking.html, k6 https://grafana.com/docs/k6/latest/ |
| 하기 | 수량을 줄이는 코드를 트랜잭션 + 잠금(또는 조건부 수정)으로 → 동시 요청 실험 → 부하 테스트 |
| 산출물 | PR, `docs/load-test.md`(결과) |
| 완료 기준 | 수량 줄이기와 주문 만들기가 한 트랜잭션 · 남은 수량 N에 동시 요청 N+α개 → 성공 정확히 N개, 수량 음수 없음 · 부하 테스트 결과(요청 수·성공·실패·초과 판매 0) 기록 |
| 확인 방법 | 코드에서 트랜잭션·잠금 위치 확인, 학습자가 보여 준 부하 테스트 결과와 DB 집계(학습자가 실행) 대조 |
| 이해 질문 | 예측: "두 탭에서 마지막 1개를 동시에 사면?" (먼저 말하고 실제로 해 보기) |
| 앞 step | `impl-flow` |
| 사람이 할 일 | 부하 테스트 실행(개발용 DB에서만) |

### impl-api — API 규칙·인덱스 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 응답 코드(200·201·400·401·403·404·409·429), 요청 수 제한, 목록 쿼리 인덱스와 실행 계획. 재료: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status, https://www.postgresql.org/docs/current/using-explain.html, 라우트 핸들러 https://nextjs.org/docs/app/getting-started/route-handlers |
| 하기 | API 응답 규칙 표 → 맞추기 → 로그인·쓰기 API에 요청 수 제한 → 가장 많이 쓰는 목록 쿼리 `EXPLAIN ANALYZE` 전후 |
| 산출물 | `docs/api.md`(규칙 표), PR |
| 완료 기준 | 경우마다 응답 코드가 규칙 표대로(입력 오류 400, 로그인 안 함 401, 남의 것 403, 없음 404, 중복 409) · 요청 수 제한과 429 · 인덱스 전후 실행 계획 비교(방식·시간) 기록 |
| 확인 방법 | 코드와 규칙 표 대조, 학습자가 보여 준 실행 계획 결과 읽기 |
| 이해 질문 | "401과 403은 언제 다르게 써요?" |
| 앞 step | `impl-flow` |

## 배포

### deploy-first — 첫 배포
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | 환경 변수(개발·미리보기·운영), 운영용 DB 따로. 재료: https://vercel.com/docs/environment-variables, [deploy.md](deploy.md) |
| 하기 | Vercel 프로젝트 → 운영용 DB·환경 변수 → 배포 → 배포 주소에서 흐름 확인 |
| 산출물 | 배포 주소 → `product.deploys.production` |
| 완료 기준 | 배포 주소에서 핵심 흐름 동작 · 운영 DB와 개발 DB가 다름 · 비밀 값이 저장소에 없음 · 주소가 공부용임이 보임 · 클론이면 "교육용 클론" 표시와 [deploy.md](deploy.md) 클론 점검 · 375·1280px 확인 |
| 확인 방법 | 배포 주소를 Chrome으로 열어 흐름을 끝까지 눌러 본다. 운영 DB 분리는 학습자가 환경 변수 **이름**과 설정 화면(값 가린 캡처)을 보여 준다 |
| 이해 질문 | "운영 DB를 개발 때도 쓰면 어떤 사고가 날 수 있나요?" |
| 선수 개념 | `next-deploy-vercel`, `next-env` |
| 앞 step | `impl-flow` |
| 사람이 할 일 | Vercel 가입·프로젝트·환경 변수 등록, 운영 DB 만들기 |

### deploy-ci — CI·자동 배포·미리보기 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | CI(PR마다 자동 검사), 검사 통과해야 합치기(main 보호), PR 미리보기 배포. 재료: https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs, https://vercel.com/docs/deployments/environments |
| 하기 | GitHub Actions 워크플로(lint·타입 검사·단위 테스트·빌드, 흐름 테스트) → main 보호 규칙에 필수 검사 → 미리보기 배포 확인 |
| 산출물 | `.github/workflows/ci.yml`, PR |
| 완료 기준 | 모든 PR에서 CI가 돈다(lint·타입 검사·단위 테스트·흐름 테스트·빌드) · 최근 PR CI 모두 통과 · main 보호: 검사 실패면 합치기 안 됨 · PR마다 미리보기 주소 |
| 확인 방법 | `gh run list`·`gh pr view --json statusCheckRollup`(읽기)·워크플로 파일 읽기, 미리보기 주소 열기 |
| 이해 질문 | 예측: "타입 오류가 있는 PR을 올리면 무슨 일이 생기나요?" |
| 앞 step | `impl-test`, `deploy-first` |
| 사람이 할 일 | 저장소 설정(보호 규칙·시크릿 등록) |

### deploy-rollback — 롤백 연습 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 롤백 = 바로 전의 정상 배포로 되돌리기, DB 변경은 코드 롤백으로 안 돌아온다. 재료: https://vercel.com/docs/instant-rollback |
| 하기 | 일부러 고장 난(예: 한 화면 깨짐) 배포 → 알아채기 → 롤백 → 고친 PR → 다시 배포. 기록 |
| 산출물 | `docs/ops-log.md` 에 롤백 기록 |
| 완료 기준 | 롤백 1회 이상(언제·무엇이 깨졌나·몇 분 만에 되돌렸나) · 되돌린 뒤 흐름 정상 확인 · 고친 PR |
| 확인 방법 | 기록 읽기, 배포 주소 확인 |
| 이해 질문 | 예측: "마이그레이션으로 열을 지운 배포를 롤백하면 데이터가 돌아올까요?" |
| 앞 step | `deploy-ci` |
| 사람이 할 일 | 고장 배포·롤백 버튼 |

### deploy-server — Docker·AWS (큰, 건너뜀 가능)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 학습자가 원하지 않으면 이 step만 "건너뜀(원하지 않음)" |
| 배우기 | Docker 이미지(앱을 어디서나 같은 모양으로 실행), 서버에 올리기, **요금 알림 먼저**, 실습 뒤 자원 정리. 재료: https://docs.docker.com/get-started/, https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html, https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started.html 또는 https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html (지금 공식 문서 기준) |
| 하기 | 요금 알림 확인 → Dockerfile → 로컬에서 이미지 실행 → AWS에 배포 → 주소 확인 → 자원 정리 |
| 산출물 | `Dockerfile`, `docs/ops-log.md` 에 배포·정리 기록 |
| 완료 기준 | 요금 알림(예산) 설정 확인 — **서버를 만들기 전에** · Dockerfile로 로컬 실행 · 서버 주소에서 흐름 동작 · 비밀 값은 저장소·이미지에 없음 · 실습 뒤 자원 정리 기록(무엇을 지웠나) |
| 확인 방법 | 요금 알림은 학습자 캡처(계정 번호 가림). Dockerfile 읽기, 서버 주소 열기. AWS 명령은 실행하지 않는다 |
| 이해 질문 | "자원 정리를 안 하면 무엇이 계속 나가나요?" |
| 앞 step | `deploy-first` |
| 사람이 할 일 | AWS 가입·카드 등록·MFA·요금 알림, 모든 AWS 명령, `.pem` 다루기 |

## 운영

### ops-users — 실제 사용자
| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 배우기 | 실제 사용자 받기, 개인정보 안내(누가 어떤 정보를 언제까지), 피드백 받을 길 |
| 하기 | 개인정보 안내 화면 → 사용자 1명 이상 초대 → 피드백 모으기 |
| 산출물 | 개인정보 안내 화면, `docs/ops-log.md` |
| 완료 기준 | 개인정보 안내 화면(모으는 정보·목적·보관 기간·지우는 방법) · 실제 사용자 1명 이상(0명이면 SKILL 8-7) · 피드백 기록 |
| 확인 방법 | 배포 주소에서 안내 화면 보기, 운영 일지 읽기. 사용자 개인정보·운영 DB는 보지 않는다 |
| 이해 질문 | "꼭 필요하지 않은데 모으고 있는 정보가 있나요?" |
| 앞 step | `deploy-first` |
| 사람이 할 일 | 사용자 초대 |

### ops-monitor — 에러 모니터링·알림 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 에러 모니터링(사용자 화면의 에러를 내가 먼저 알기), 알림 규칙. 재료: https://docs.sentry.io/platforms/javascript/guides/nextjs/ |
| 하기 | 모니터링 연결 → 일부러 에러 1번 → 알림 받기 → 기록 |
| 산출물 | `docs/ops-log.md` |
| 완료 기준 | 서버·브라우저 에러가 모니터링에 잡힘 · 알림 1회 받음(시험 에러) · 키·토큰이 저장소에 없음 |
| 확인 방법 | 학습자가 보여 준 모니터링 화면·알림 캡처 읽기 |
| 이해 질문 | "사용자가 말하기 전에 에러를 알면 무엇이 달라지나요?" |
| 앞 step | `deploy-first` |
| 사람이 할 일 | 모니터링 서비스 가입·연결 |

### ops-metric — 지표·개선
| 칸 | 내용 |
|---|---|
| 규모 | 작은(1회) · 큰(퍼널 + 실제 운영 개선 전후) |
| 배우기 | PRD 성공 지표 재기, 퍼널(단계별 남는 비율), 개선 1개 → 다시 재기. 큰: **운영 2주(개선 전) → 개선 합치기 → 운영 2주(개선 후)** — 개선을 먼저 합치면 "개선 전" 값이 없다 |
| 하기 | 지표 재기(이벤트 또는 DB 집계 — 집계 SQL은 학습자가 실행) → 가장 큰 문제 하나 → 개선 PR → 다시 재기 |
| 산출물 | `docs/ops-log.md` 지표 표 |
| 완료 기준 | 작은: 지표 1개 측정 → 개선 1개 → 다시 측정(전후 숫자) / 큰: 핵심 흐름 퍼널 · 개선 전후 지표(같은 기간 길이) · 실제 운영을 못 하면 가상 사례로 한 바퀴 돌고 이 줄은 "진행 중" |
| 확인 방법 | 학습자가 보여 준 집계 결과·이벤트 화면과 개선 PR 읽기 |
| 이해 질문 | "지표가 좋아진 것이 개선 때문인지 다른 까닭 때문인지 어떻게 구별할까요?" |
| 선수 개념 | `ux-ga4` |
| 앞 step | `ops-users` |

### ops-incident — 장애 회고 (큰)
| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 배우기 | 사람 탓이 아닌 장애 회고: 타임라인 → 영향 → 원인 → 다시 안 생기게 할 일. 재료: https://sre.google/sre-book/postmortem-culture/ |
| 하기 | 실제 장애(없으면 롤백 연습·시험 에러)로 [templates.md](templates.md) "장애 회고"를 쓴다 |
| 산출물 | `docs/incidents/….md` |
| 완료 기준 | 타임라인(알아챈 때·되돌린 때) · 영향(누가·얼마나) · 근본 원인 · 다시 안 생기게 할 일 1개 이상과 그 PR·이슈 |
| 확인 방법 | 문서 읽기, 후속 PR 확인 |
| 이해 질문 | "'다음부터 조심한다'가 왜 좋은 후속 조치가 아닐까요?" |
| 앞 step | `ops-monitor` 또는 `deploy-rollback` |

## 회고

### retro — 회고·케이스 스터디
| 칸 | 내용 |
|---|---|
| 규모 | 작은(회고) · 큰(케이스 스터디) |
| 배우기 | 회고(잘된 것·아쉬운 것·다음에 할 것), 케이스 스터디(문제 → 내 결정과 까닭 → 결과 숫자 → 배운 것) — 포트폴리오 |
| 하기 | [templates.md](templates.md) "케이스 스터디"(작은은 회고 부분만) |
| 산출물 | `docs/retro.md` 또는 `docs/case-study.md` |
| 완료 기준 | 작은: 회고 3칸, 다음 프로젝트에서 바꿀 것 1개 / 큰: 문제·역할·결정 3개(각 ADR 링크와 까닭)·지표 전후 숫자·한계(건너뛴 것 포함)·배운 것 · 사진·글은 내 것만(클론이면 원본 캡처 없음) |
| 확인 방법 | 읽고 "결정의 이유·지표 근거"가 있는지 판정 |
| 이해 질문 | "이 프로젝트를 처음부터 다시 한다면 가장 먼저 바꿀 결정은?" |
| 앞 step | 마지막 운영 step |
