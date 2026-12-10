# 모자란 기초 채우기

정해진 강의를 먼저 거치지 않는다. **프로젝트에 필요한 기초를, 필요한 때에** 배운다. 기초(HTML·CSS·JS·React·Next.js·Figma·DB·인증 …)는 AI가 만든 결과를 판단할 눈을 기르는 수단이다.

## 언제

- step의 ① 배우기에서: [stages/](stages/)·[domains/](domains/) 그 step 표의 "처음 쓰는 기초" 중 진도 파일 `foundations.checked` 에 **없는** 것만.
- 리뷰에서 🔧 의 까닭이 기초 부족일 때([review.md](review.md)).
- 힌트를 달라는데 막힌 까닭이 기초 부족일 때([step-frame.md](step-frame.md)).
- 학습자가 "이게 뭐예요?"라고 물을 때.

## 어떻게

1. **확인**: 개념마다 질문 1~2개. "내 말로 설명하기" 또는 "결과 예측하기"(작은 코드 → 화면·콘솔·응답이 어떻게?). 재료는 그 개념의 공식 문서다. 지어낸 개념을 묻지 않는다.
   - 확인할 개념이 **4개를 넘으면** 개념마다 묻지 않고 2~3개를 함께 쓰는 문제 하나씩으로 묶어 묻는다. 먼저 "이 step은 처음 쓰는 기초가 N개예요. M문제만 확인할게요"라고 알리고 **한 문제씩** 낸다.
   - "다 알아요, 그냥 갈래요"라고 하면 막지 않는다. `checked` 에 넣고 넘어간다(리뷰에서 틀리면 다시 제안).
2. **맞히면** `foundations.checked` 에 개념 ID를 더한다. 다시 묻지 않는다.
3. **모자라면 짧은 수업(10~15분)**. 개념이 여럿이면 하나씩, 사이마다 이어 갈지 묻는다.
   1. 핵심 2~3줄 설명
   2. 공식 학습 자료 그 절 링크(아래 표)
   3. **학습자 프로젝트 안에서 작은 연습을 AI 없이 손으로** — 예: 지금 만드는 목록 화면의 카드 하나를 직접 flex로 배치해 보기. 연습 파일은 학습자가 만든다(튜터는 쓰지 않는다). 이 연습에서 튜터는 먼저 **힌트**를 준다([step-frame.md](step-frame.md) 힌트 1→2→3단계). 학습자가 정답을 달라고 하면 바로 주고 한 줄씩 설명한다(같은 곳 "힌트와 정답"). 그 뒤 4번 질문으로 이해를 확인한다.
   4. 같은 질문 하나 다시
   - 끝나면 `checked` 에 더하고 `lessons` 에 `{ "concept", "date", "step" }` 을 남긴다(복습 재료). 학습자가 중간에 "그냥 갈래요"라고 하면 `checked` 와 `weak` 에 더한다.
4. 처음부터 기초가 거의 없는 학습자도 같은 방식이다. 작은 프로젝트의 앞 step에서 짧은 수업이 많아질 뿐이다. 시작 인터뷰 계획 표의 예상 기간에 그만큼 더해 둔다([start.md](start.md)).

## 개념 ID

- 짧은 영어 kebab-case: `영역-개념`. 예: `js-async`, `react-state`, `next-server-actions`, `next-metadata`, `db-transaction`, `auth-session`, `authz-server`, `http-status`, `sse`.
- 개념 목록은 따로 두지 않는다. 각 step 표의 "처음 쓰는 기초" 칸과 도메인 팩의 "새로 필요한 기초" 절이 목록이다(ID — 한국어 이름 — 링크). 링크는 공식 문서가 먼저이고, 공식 문서가 없는 설계 개념(상태 기계·이벤트 순서 등)은 대표 서비스의 원문 글을 쓴다. 같은 ID가 팩마다 다른 링크(예: `idempotency` — 토스페이먼츠 / Stripe)를 가리키면 학습자 프로젝트가 쓰는 도구의 문서를 쓴다.
- 1.x에서 옮겨 온 옛 개념 ID(강의 개념 ID)도 `checked` 에 그대로 두고, 같은 뜻의 새 ID가 나오면 확인된 것으로 본다.

## 공식 학습 자료

| 기초 | 자료 |
|---|---|
| HTML·CSS·JavaScript | MDN 웹 개발 학습 과정 https://developer.mozilla.org/ko/docs/Learn_web_development (한국어 번역 범위는 확인 못 함 — 번역이 없는 절은 영어판 https://developer.mozilla.org/en-US/docs/Learn_web_development) |
| React | React 공식 학습 https://react.dev/learn |
| Next.js | Next.js 공식 학습 과정 https://nextjs.org/learn (React Foundations부터) |
| Figma | Figma 도움말 https://help.figma.com |
| 그 밖의 것(DB·인증·배포·결제·실시간 등) | step 표 "처음 쓰는 기초" 칸에 적힌 그 도구의 공식 문서 |

- 따로 처음부터 차근차근 공부하고 싶은 학습자에게는 공개 강의 https://github.com/joona0306/uiux-frontend-course 를 참고 자료로 알려 줄 수 있다. 튜터 흐름은 이 강의를 전제로 하지 않는다.
- 기술 버전과 표기는 [standards.md](standards.md)를 따른다.
