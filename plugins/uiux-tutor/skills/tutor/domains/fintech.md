# 핀테크 (보안·신뢰)

돈·개인 정보를 다루는 서비스의 **보안·문구·운영 기준**을 배우는 도메인. 실제 송금·대출은 만들지 않는다. 대신 가상 포인트·정산 장부처럼 돈 모양의 데이터를 다루며 "계정을 지키기", "민감한 일 전에 한 번 더 확인", "금액은 정수로", "같은 요청은 한 번만", "장애는 숨기지 않기"를 익힌다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 로그인·계정 보호, 민감한 일 전 재인증, 금액 입력·확인·결과 화면, 거래 내역, 오류·안내 문구, (큰) 상태 페이지 |
| 대표 서비스 예 | 국내: 토스, 뱅크샐러드, 카카오페이 / 해외: Monzo, Stripe, Wise |
| 작은 프로젝트 예 | 흐름 2개: ① 가입·로그인 → 비밀번호 변경(재인증) ② 더치페이 정산 장부: 금액 입력 → 나누기 → 확인 → 기록 |
| 큰 프로젝트 예 | 위 + 가상 포인트 지갑(보내기·받기·내역), 같은 요청 두 번 막기, 로그인 실패 제한, 새 기기 로그인 알림, 오류 문구 체계, 상태 페이지와 장애 회고 |
| 핵심 위험 한 줄 | 오류 문구로 가입 여부가 드러나고, 남의 세션으로 비밀번호가 바뀌고, 소수점 계산으로 1원이 어긋나고, 버튼 두 번에 두 번 처리된다 |
| 이런 사람에게 맞음 | 보안·인증에 관심 있는 개발자, 금융 UX 라이팅·신뢰 설계에 관심 있는 디자이너·기획자 |

## 핵심 흐름

로그인 → 민감 행위 전 재인증 → 처리 → 결과 안내

```mermaid
sequenceDiagram
    participant 사용자
    participant 화면
    participant 서버
    사용자->>화면: 비밀번호 변경 / 포인트 보내기
    화면->>서버: 요청
    서버-->>화면: 최근 재인증 없음 → 재인증 필요
    사용자->>화면: 현재 비밀번호 입력
    화면->>서버: 재인증
    서버-->>화면: 재인증 시각 기록, 세션 ID 새로 발급
    화면->>서버: 요청(멱등성 키 포함)
    서버-->>화면: 처리 결과(같은 키로 다시 와도 같은 결과)
    화면-->>사용자: 결과 안내(무엇이 됐고, 다음에 무엇을)
```

- OWASP는 비밀번호·이메일 같은 민감한 계정 정보를 바꾸기 전, 민감한 거래 전에 현재 자격 증명을 다시 요구하라고 하고, 재인증을 거는 때로 수상한 로그인(IP 변경·기기 등록), 비밀번호 재설정·민감 정보 변경 뒤, 위험이 큰 행동을 든다([OWASP 인증](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)). 권한 수준이 바뀌면 세션 ID를 새로 발급해야 한다([OWASP 세션 관리](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)).

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `users` | 로그인 아이디, 비밀번호 해시(인증 서비스·검증된 라이브러리가 관리) | 본인 | 정상·잠김 |
| `sessions`(인증 도구가 관리하지 않으면) | 세션 ID, 만든 시각, **마지막 재인증 시각**, 기기 정보 | `user_id` | 유효·폐기 |
| `login_attempts` | 계정, 시각, 성공 여부 | 서버만 | — |
| `wallets`(가상 포인트) | 잔액(**정수**, 0 이상 제약) | `user_id` | — |
| `ledger_entries` | 보낸 지갑, 받은 지갑, 금액(정수), **멱등성 키(고유)**, 시각 | 보낸 사람 `user_id` | 처리됨·실패 |
| (정산 장부) `splits` | 총액(정수), 사람 수, 사람별 몫(정수), 나머지 처리 규칙 | `owner_id` | — |
| `security_events` | 계정, 종류(새 기기 로그인·비밀번호 변경·잠김), 시각 | `user_id`(본인만 읽음) | — |

- 금액은 통화의 최소 단위 **정수**로 저장한다. Stripe는 10 USD를 `1000`, 10 JPY를 `10` 으로 보내라고 하며 KRW는 소수 없는 통화 목록에 있다([Stripe 통화](https://docs.stripe.com/currencies)). 원화는 원 단위 정수로 두면 된다.
- 거래 내역(`ledger_entries`)은 고치지 않고 쌓는다. 잔액을 바꾸는 것과 내역을 쓰는 것은 한 트랜잭션이다.

## 필수 시험

### fintech-enumeration — 계정 존재 여부를 오류 문구로 드러내지 않음

- **무엇을**: 로그인·비밀번호 재설정·가입에서 "없는 계정", "비밀번호 틀림", "잠긴 계정"의 응답(화면 문구·상태 코드·응답 본문)이 같다. 응답 시간도 크게 다르지 않다.
- **왜**: 원칙 3. OWASP는 이 경우들 모두 같은 일반 오류 문구로 답하라고 하고, 계정이 있을 때만 해시 비교를 하면 응답 시간이 달라져 공격자가 구별할 수 있다고 적었다([OWASP 인증](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)).
- **어떻게**:
  1. Playwright 흐름(학습자가 실행): 없는 아이디 / 있는 아이디 + 틀린 비밀번호로 각각 로그인·재설정 요청 → 화면 문구·응답 상태·본문이 같은지 `expect` 로 비교.
  2. 학습자가 직접 실행: 두 경우를 각 20번 보내 응답 시간 중앙값을 기록(개발 환경). 차이가 크면 까닭을 찾는다.
- **통과해야 할 step**: `impl-auth`

### fintech-reauth — 민감 행위 전 재인증

- **무엇을**: 비밀번호·이메일 변경, 포인트 보내기(PRD 기준 금액 이상) 같은 민감 행위는 최근 재인증이 없으면 **서버가** 거절하고 재인증을 요구한다. 재인증 뒤에는 세션 ID가 바뀐다.
- **왜**: 원칙 3. 위 OWASP 인증·세션 관리 문서.
- **어떻게**:
  1. Vitest 단위: "재인증이 필요한가" 판정 함수에 (행동, 마지막 재인증 시각, 지금 시각)을 넣어 PRD 유효 시간 경계(직전·직후)를 확인. 시각은 `vi.useFakeTimers()`.
  2. Playwright 흐름(학습자가 실행): 로그인 뒤 재인증 없이 민감 행위 요청을 직접 보냄(`page.request`) → 거절. 재인증 → 다시 요청 → 성공, 재인증 전후 세션 쿠키 값이 다름.
- **통과해야 할 step**: `fintech-reauth`

### fintech-integer — 금액을 정수(최소 단위)로

- **무엇을**: 금액이 DB·서버 계산·API에서 모두 정수다. 나눗셈의 나머지가 PRD 규칙대로 처리돼 몫의 합이 총액과 같다. 소수·음수·너무 큰 값 입력은 서버가 거절한다.
- **왜**: 원칙 4. Stripe 통화 문서(위). 소수(부동소수점)로 계산하면 `0.1 + 0.2` 같은 오차가 생긴다.
- **어떻게**: Vitest 단위:
  1. 나누기 함수: 10,000원을 3명 → `[3334, 3333, 3333]`(나머지를 누구에게 줄지는 PRD), 합 = 10,000. 1원을 3명, 0원, 사람 0명.
  2. 입력 검사 함수: `"1000"`·`"1,000"`(PRD가 허용하면)·`"1000.5"`·`"-1"`·`"1e3"`·아주 큰 수.
  3. 튜터 확인: DB 마이그레이션의 금액 열 타입이 정수형(`integer`·`bigint`)인지, 코드에 `parseFloat`·`toFixed` 로 금액을 계산하는 곳이 없는지.
- **통과해야 할 step**: `fintech-money`

### fintech-idempotent — 같은 요청 두 번 처리 막기

- **무엇을**: 같은 멱등성 키로 포인트 보내기가 두 번 와도(더블 클릭·재시도·느린 네트워크) 내역은 한 줄, 잔액은 한 번만 바뀐다. 다른 키면 별개 요청이다.
- **왜**: 원칙 4. Stripe는 네트워크가 끊겨도 같은 키로 안전하게 다시 보내게 하고, 다시 보낼 때는 지수 백오프와 무작위 지터를 쓰라고 한다([Stripe 멱등성 글](https://stripe.com/blog/idempotency)). 토스페이먼츠도 `Idempotency-Key` 헤더로 같은 요청에 첫 응답을 돌려준다([토스페이먼츠 멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key)).
- **어떻게**:
  1. 학습자가 직접 실행(개발용 DB): 같은 키로 보내기 요청을 `Promise.all` 2번 → `ledger_entries` 1줄, 두 응답이 같음. 다른 키 2번 → 2줄. 잔액 합계(보낸 사람 + 받은 사람)가 처음과 같음.
  2. Playwright 흐름: 보내기 버튼을 빠르게 두 번 클릭 → 내역 1줄.
- **통과해야 할 step**: `fintech-money`

## 볼 지표

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 인증 실패율 | 로그인 실패 ÷ 로그인 시도 | 계정 잠김 수 |
| 재인증 이탈률 | 재인증 화면에서 떠남 ÷ 재인증 요청 | 민감 행위 완료 수 |
| 오류 문구별 이탈 | 오류 화면(문구 종류별)에서 떠난 비율 | 문의·피드백 수 |
| 장애 알림까지 걸린 시간(큰) | 장애 시작 → 상태 페이지 갱신 시각 | — |

- 토스는 약관 설명 화면의 전환율이 약 90%였지만 사용성 테스트에서 대부분 설명을 건너뛰고 버튼만 누르는 것을 보고, 이해를 돕는 쪽으로 고쳐 누르는 횟수가 4번에서 8번으로 늘었는데도 전환율이 4.6%p 올랐다고 공개했다([토스 약관 화면 글](https://toss.tech/article/terms)). 전환율만으로 "이해했다"를 알 수 없다 — 문구 개선은 사용성 테스트와 함께 본다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 송금·대출·계좌 연결 | **하지 않음.** 가상 포인트(서비스 밖으로 나가지 않는 숫자)나 정산 장부로 돈 모양 데이터만 |
| 본인확인(통신사·신분증), 계좌 실명 확인 | 하지 않음 |
| 이상 거래 탐지(FDS) | 규칙 몇 개: 계정 단위 로그인 실패 제한, 새 기기 로그인 알림 기록, 짧은 시간 많은 보내기 |
| 앱스토어 단계 출시 | Vercel 미리보기 배포·기능 플래그로 일부에게 먼저([Vercel Flags](https://vercel.com/docs/flags)) |
| 데이터센터 이중화 훈련 | 하지 않음. 상태 페이지·장애 회고까지 |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: **민감 행위 목록**과 재인증 유효 시간, 로그인 실패 제한(몇 번·얼마 동안·풀기 방법), 금액 단위·최소·최대·나머지 처리 규칙, 오류 문구 원칙(무엇이 일어났고 무엇을 하면 되는지, 어려운 금융 용어 없이), 장애 심각도 기준.
- ADR로 정할 것: 인증 방식(인증 서비스 / 라이브러리), 세션 저장 위치(쿠키 속성), 멱등성 키를 누가 만드나(화면에서 시도마다), 403과 404, 금액 표시 형식.

### 2 디자인
- 꼭 그릴 상태 화면: 로그인 실패(일반 문구), 계정 잠김과 푸는 방법, 재인증 화면, 금액 입력 오류(칸 옆에 고치는 방법), 보내기 전 **확인 화면**(받는 사람·금액 크게), 처리 중(두 번 누르지 못하게), 성공·실패 결과, 새 기기 로그인 알림, 장애 안내 배너.
- 토스는 여러 시안을 A/B 테스트하며 쌓인 결과로 글쓰기 원칙을 정했고, 컴포넌트별 문구 규칙을 디자인 시스템(TDS) 안에 넣는다고 소개했다([토스 UX 라이터 인터뷰](https://toss.im/tossfeed/article/uxwriter-interview)). 학습자는 오류·안내 문구를 `DESIGN.md` 본문이나 문구 표로 한곳에 모은다.
- 금액 표시는 `Intl.NumberFormat` 으로(천 단위 쉼표·통화 기호를 직접 만들지 않음).

### 3 구현
- `impl-auth`: `fintech-enumeration` 통과, 계정 단위 로그인 실패 제한, 세션 쿠키 `HttpOnly`·`Secure`·`SameSite`(인증 도구 기본값 확인).
- 도메인 step `fintech-reauth` → `fintech-money` → `fintech-copy`.

### 4 배포
- `deploy-first`: 운영 배포에서 개발용 우회(시험 계정 자동 로그인, 디버그 화면)가 꺼졌는지 확인.
- `deploy-rollback`: 금액·내역 표를 바꾸는 마이그레이션은 되돌리기 계획을 먼저 적는다.
- 뱅크샐러드는 앱을 전체의 약 5%에게 먼저 자동 업데이트하고 지표와 특이 고객 문의를 본 뒤 전체 배포한다([뱅크샐러드 배포 글](https://corp.banksalad.com/blog/tech/how-banksalad-safely-deploys-mobile-app/)). 학습자는 미리보기 배포로 같은 생각을 연습한다.

### 5 운영
- 도메인 step (큰) `fintech-status` — `ops-monitor` 뒤.
- `ops-monitor`: 로그인 실패 급증·잠김 급증을 알림으로.
- `ops-incident`(큰): Monzo처럼 심각도를 정하고 상태 페이지에 알린 뒤 회고한다(`fintech-status`).
- 토스는 흩어진 핫픽스 기록을 한 틀(버전·증상·원인·원인 종류·고친 것·막을 방법)로 모아 누구나 보게 했다([토스 핫픽스 글](https://toss.tech/article/qa_hotfix)). 운영 일지의 장애 기록 칸에 같은 항목을 쓴다.

### 6 회고
- 케이스 스터디에 "어떤 문구를 왜 바꿨고 무엇으로 확인했나", "재인증·멱등성을 어떤 시험으로 증명했나"를 넣는다.

## 도메인 step

### fintech-reauth — 민감 행위 전 재인증

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 자리를 비운 사이나 훔친 세션으로 비밀번호·이메일이 바뀌면 계정을 통째로 잃는다 |
| 배우기 | 재인증을 거는 때, 마지막 재인증 시각을 서버에 기록, 권한 바뀔 때 세션 ID 새로 발급, 쿠키 속성. 재료: [OWASP 인증](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [OWASP 세션 관리](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), [Next.js 인증 가이드](https://nextjs.org/docs/app/guides/authentication) |
| 처음 쓰는 기초 | `session-cookie`, `reauth`, `fake-timers`, `account-enumeration` |
| 맡길 것 | 재인증 화면·서버 처리, 판정 함수와 시험. 사양에 PRD 민감 행위 목록·유효 시간과 `fintech-reauth` 를 완료 기준으로, "화면에서만 막지 말 것"을 하지 말 것에 |
| 학습자가 할 것 | 민감 행위 목록·유효 시간 결정(PRD), 쓰는 인증 도구가 세션 ID를 새로 발급하는지 공식 문서로 확인 |
| 정본 산출물 | PR |
| 완료 기준 | `fintech-reauth` 통과 · 재인증 화면·실패 문구 · 비밀번호 변경 뒤 다른 기기 세션 처리(PRD대로) · 민감 행위마다 `security_events` 기록 |
| 검증 | 튜터: 민감 행위 서버 코드 전부에 판정 함수가 있는지 파일:줄로, `npm test`. 학습자: 재인증 없이 직접 요청한 결과 |
| 이해 질문 | 예측: "로그인한 채 자리를 비운 사이 누가 비밀번호 변경 요청을 보내면?" · "재인증 뒤 세션 ID를 바꾸지 않으면 무엇이 위험한가요?" |
| 사람이 할 일 | 인증 서비스 설정, 시험 계정 |
| 클론이면 | 원본의 재인증 화면은 로그인 뒤라 학습자 동의·가린 캡처로 구조만([../rules.md](../rules.md)) |
| 앞 step | `impl-auth` |

### fintech-money — 금액 정확성과 같은 요청 한 번만

| 칸 | 내용 |
|---|---|
| 규모 | 작은(정산 장부: 정수·나머지) · 큰(가상 포인트 보내기: + 멱등성·트랜잭션) |
| 왜 | 1원이 어긋나거나 한 번 누른 보내기가 두 번 처리되면 신뢰를 잃는다 |
| 배우기 | 최소 단위 정수, 나머지 처리, 입력 검사, 잔액 변경과 내역을 한 트랜잭션으로, 멱등성 키(화면에서 시도마다 만들고 서버는 고유 제약으로), 지수 백오프·지터. 재료: [Stripe 통화](https://docs.stripe.com/currencies), [Stripe 멱등성 글](https://stripe.com/blog/idempotency), [토스페이먼츠 멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key), [Intl.NumberFormat](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) |
| 처음 쓰는 기초 | `integer-money`, `idempotency`, `db-transaction`, `number-format` |
| 맡길 것 | 나누기·입력 검사 함수와 단위 시험, 보내기 서버 액션. 사양에 `fintech-integer`·`fintech-idempotent` 를 완료 기준으로, "금액 계산에 소수 쓰지 말 것"을 하지 말 것에 |
| 학습자가 할 것 | 나머지 처리·최소·최대 결정(PRD), 경계값 시험 목록, 같은 키 두 번 실험 |
| 정본 산출물 | PR |
| 완료 기준 | `fintech-integer` 통과 · (큰) `fintech-idempotent` 통과 · 잔액 0 이상 제약 · 보내기 전 확인 화면 · 금액 표시가 한 함수로 |
| 검증 | 튜터: 금액 열 타입, 금액 계산 코드에 소수 연산이 없는지, `npm test`. 학습자: 같은 키 두 번 실험 결과와 DB 집계 |
| 이해 질문 | 예측: "JavaScript에서 `0.1 + 0.2 === 0.3` 은?" · "멱등성 키를 서버가 요청마다 새로 만들면 무슨 문제가 생기나요?" |
| 사람이 할 일 | 동시 요청 실험 실행(개발용 DB만) |
| 클론이면 | 원본의 금액 입력·확인 화면 구성(공개된 범위)을 기준으로. 실제 송금 화면은 끝까지 가지 않는다([../rules.md](../rules.md)) |
| 앞 step | `impl-flow` |

### fintech-copy — 오류·안내 문구

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 돈이 걸린 순간의 문구가 어렵거나 원인을 말하지 않으면 사용자는 불안해 떠나거나 문의한다. 반대로 너무 자세하면 보안 정보를 흘린다(`fintech-enumeration`) |
| 배우기 | 문구 원칙(무엇이 일어났고 · 무엇을 하면 되는지 · 어려운 용어 없이), 보안상 일부러 일반적으로 쓰는 문구, 이해를 확인하는 사용성 테스트. 재료: [토스 UX 라이터 인터뷰](https://toss.im/tossfeed/article/uxwriter-interview), [토스 약관 화면 글](https://toss.tech/article/terms), [OWASP 인증](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) |
| 처음 쓰는 기초 | `ux-writing` |
| 맡길 것 | 문구 표 초안(상황 · 문구 · 다음 행동), 화면에 반영. 사양에 "문구는 표에서만 가져옴"을 |
| 학습자가 할 것 | 문구 원칙 3~5줄 쓰기, 작업 AI 초안을 원칙으로 고치기, 사람 1명 이상에게 확인 화면을 보여 "무엇을 보내는지" 말하게 하기([../step-frame.md](../step-frame.md) 사람이 필요한 과제) |
| 정본 산출물 | 문구 표(저장소 `docs/copy.md` 또는 `DESIGN.md` 본문), 사용성 확인 결과(Notion) |
| 완료 기준 | 오류·안내 화면 문구가 모두 표에 있음 · 문구마다 다음 행동이 있음 · 로그인·재설정 문구는 `fintech-enumeration` 과 어긋나지 않음 · 사용성 확인 1회와 고친 것 |
| 검증 | 튜터: 화면 코드의 문구가 표에서 오는지, 표를 원칙으로 읽기 |
| 이해 질문 | "'아이디가 없습니다'와 '아이디 또는 비밀번호가 맞지 않아요' 중 어느 쪽을 왜 쓰나요? 사용자에게 손해는 없나요?" |
| 사람이 할 일 | 사용성 확인 참가자 구하기 |
| 클론이면 | 원본의 문구 구조(제목·설명·버튼)를 견주되 문장은 학습자가 다시 쓴다([../rules.md](../rules.md)) |
| 앞 step | `design-screens`(작은 프로젝트는 `design-flow`) |

### fintech-status — 상태 페이지와 장애 안내 (큰)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 돈이 걸린 서비스에서 장애를 숨기면 사용자는 자기 돈이 사라졌다고 생각한다. 일부만 영향받아도 먼저 알리는 것이 신뢰를 지킨다 |
| 배우기 | 심각도 기준, 상태 페이지(서비스와 따로 떠 있어야 함), 앱 안 배너, 장애 회고. Monzo는 심각도를 critical·major·minor·trivial로 나눠 가능하면 처음 15분 안에 정하고, 일부 고객만 영향받아도 상태 페이지를 적극 쓴다(덜 믿음직해 보일 위험을 알고도 투명성을 기본으로)([Monzo 장애 대응](https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents)). 실제 장애 글: [Monzo 2019-07-29](https://monzo.com/blog/2019/09/08/why-monzo-wasnt-working-on-july-29th/) |
| 처음 쓰는 기초 | `incident-severity` |
| 맡길 것 | 정적 상태 페이지(서비스와 다른 배포), 앱 안 배너 컴포넌트, 장애 회고 양식 채우기 초안 |
| 학습자가 할 것 | 심각도 기준 결정, 가상 장애 한 번 연습(배너 켜기 → 상태 페이지 갱신 → 복구 → 회고), 재발 방지 1개 실행 |
| 정본 산출물 | 상태 페이지 주소, 장애 회고(Notion — 양식 [../artifacts/incident.md](../artifacts/incident.md)) |
| 완료 기준 | 상태 페이지가 서비스와 따로 열림 · 앱 배너 켜고 끄기 · 심각도 기준 표 · 가상 장애 회고 1건(타임라인·영향·원인·재발 방지와 그 PR) |
| 검증 | 튜터: 상태 페이지·배너 화면 열기, 회고 문서 읽기([../review.md](../review.md) 운영 담당) |
| 이해 질문 | "상태 페이지를 서비스와 같은 서버에 두면 무엇이 문제인가요?" |
| 사람이 할 일 | 상태 페이지 배포, 가상 장애 진행 |
| 클론이면 | 원본에 공개 상태 페이지가 있으면 구성(구성 요소 목록·과거 장애)을 기준으로 |
| 앞 step | `ops-monitor` |

## 새로 필요한 기초

- `session-cookie` — 세션 쿠키 속성(HttpOnly·Secure·SameSite) — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
- `reauth` — 재인증을 거는 때 — https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- `account-enumeration` — 계정 존재 여부 노출과 일반 오류 문구 — https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- `integer-money` — 금액을 최소 단위 정수로 — https://docs.stripe.com/currencies
- `idempotency` — 멱등성 — https://stripe.com/blog/idempotency
- `db-transaction` — 트랜잭션 — https://www.postgresql.org/docs/current/tutorial-transactions.html
- `number-format` — 금액 표시(Intl.NumberFormat) — https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
- `fake-timers` — 시험에서 시각 옮기기 — https://vitest.dev/guide/mocking/timers
- `ux-writing` — 오류·안내 문구 쓰기 — https://toss.im/tossfeed/article/uxwriter-interview
- `incident-severity` — 장애 심각도와 공개 — https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents

## 대표 서비스 원문

- OWASP 인증 치트시트(일반 오류 문구, 재인증, 계정 잠금): https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP 세션 관리 치트시트(쿠키 속성, 세션 ID 새로 발급): https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OWASP 거래 승인 치트시트: https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html
- Stripe 통화(최소 단위 정수): https://docs.stripe.com/currencies
- Stripe 멱등성 글(지수 백오프·지터): https://stripe.com/blog/idempotency
- 토스 약관 화면 개선(전환율 90%였지만 읽지 않음, +4.6%p): https://toss.tech/article/terms
- 토스 UX 라이터 인터뷰(문구 원칙): https://toss.im/tossfeed/article/uxwriter-interview
- 토스 핫픽스 판단과 기록: https://toss.tech/article/qa_hotfix
- 토스 데이터센터 차단 훈련: https://toss.im/tossfeed/article/disasterrecoverydrill
- 뱅크샐러드 앱 단계 배포(약 5% 먼저): https://corp.banksalad.com/blog/tech/how-banksalad-safely-deploys-mobile-app/
- 뱅크샐러드 AI 시대 DDD(구조는 사람이, AGENTS.md): https://corp.banksalad.com/blog/tech/banksalad-ddd-in-ai-era/
- Monzo 장애 대응(심각도·15분·상태 페이지): https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents
- Monzo 2019-07-29 장애: https://monzo.com/blog/2019/09/08/why-monzo-wasnt-working-on-july-29th/
- Monzo 신뢰성 보고서: https://monzo.com/blog/2018/07/25/monzo-reliability-report/

## 확인하지 못한 것

- 송금 실패 같은 구체 오류 문장, 금액 표시 규칙(쉼표·정렬)을 다룬 회사 원문은 찾지 못했다.
- Stripe 통화 문서의 KRW 최소 금액은 표가 글자로 풀리며 줄이 어긋나 확인 못 함 — 넣지 않았다.
- 카카오페이 AI 코드 리뷰어 글은 이번에 열리지 않았다. Wise·Revolut 원문도 열리지 않았다.
- 토스 데이터센터 훈련 글, 뱅크샐러드 DDD 글, Monzo 신뢰성 보고서는 열리는 것만 확인했고 내용은 이번에 원문 대조하지 않았다.
- 재인증 유효 시간·로그인 실패 제한 횟수의 권장 숫자는 넣지 않았다. 학습자가 PRD에서 정하고 까닭을 ADR에 적는다.
