# 예약·티켓·펀딩

정해진 수량(좌석·객실·시간대·리워드)을 여러 사람이 동시에 노리는 도메인. "잡아 두기 → 결제 → 확정"과 "시간이 지나면 풀기"가 핵심이다. 펀딩은 "마감 뒤에 결제"가 더해진다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 날짜·좌석·시간대 고르기, 잠깐 잡아 두기, 결제(테스트 환경), 예약 확정·취소, (펀딩) 후원 예약과 마감 뒤 결제 |
| 대표 서비스 예 | 국내: 배민 쿠폰 선착순(우아한형제들), 텀블벅, 와디즈, NOL 티켓 / 해외: Ticketmaster, Airbnb, Booking.com, Kickstarter |
| 작은 프로젝트 예 | 흐름 2개: ① 공연 회차 고르기 → 좌석 잡아 두기(10분) → 예약 확정 ② 내 예약 → 취소 |
| 큰 프로젝트 예 | 위 + 결제 연동, 1인 한도, 취소·환불 규칙, 동시 요청·부하 시험, (펀딩이면) 목표 금액·마감 뒤 결제·실패 재시도 |
| 핵심 위험 한 줄 | 동시에 몰리면 남은 수량보다 많이 팔리고, 잡아 둔 자리가 영원히 묶이고, 확정이 두 번 된다 |
| 이런 사람에게 맞음 | 동시성·트랜잭션을 배우고 싶은 백엔드·풀스택 개발자, 정책(한도·취소 규칙)을 설계하는 기획자, 대기·시간 제한 화면을 설계하는 디자이너 |

## 핵심 흐름

가용 확인 → 잡아 두기 → 결제 → 확정, 취소·환불 규칙, (펀딩) 마감 뒤 결제

```mermaid
stateDiagram-v2
    [*] --> 잡아둠: 자리 선택(서버가 남은 수량 확인, 만료 시각 저장)
    잡아둠 --> 확정: 결제 성공(만료 전)
    잡아둠 --> 풀림: 만료 시각 지남 / 사용자가 놓음
    확정 --> 취소: 취소 규칙 안
    풀림 --> [*]
    취소 --> [*]
```

- Ticketmaster는 대기열에서 차례가 오면 **10분** 동안 자리를 잡아 준다([Smart Queue 안내](https://discover.ticketmaster.com.au/guide-to/ticketmasters-guide-to-smart-queue-15286)). 학습자는 잡아 두는 시간을 PRD에 숫자로 정한다.
- 펀딩은 후원 때 결제하지 않는다. 텀블벅은 목표 금액을 달성한 경우에만 종료일 다음 날부터 7일간 결제하고, 무산되면 결제 예약을 취소한다([텀블벅 안내](https://docs.channel.io/tumblbug/ko/articles/%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%9B%84%EC%9B%90%EC%9D%80-%EB%AC%B4%EC%97%87%EC%9D%B8%EA%B0%80%EC%9A%94-4ffebff2)). Kickstarter는 후원 때 카드 승인만 하고 성공하면 청구하며, 결제가 실패하면 7일 안에 고치게 하고 그동안 48시간마다 메일을 보낸다([Kickstarter 결제 도움말](https://help.kickstarter.com/hc/en-us/articles/115005126434)).

```mermaid
stateDiagram-v2
    direction LR
    [*] --> 예약됨: 후원(결제 안 함)
    예약됨 --> 결제대기: 마감·목표 달성
    예약됨 --> 취소됨: 마감·목표 미달
    결제대기 --> 결제됨: 결제 성공
    결제대기 --> 재시도중: 결제 실패
    재시도중 --> 결제됨: 고친 뒤 성공
    재시도중 --> 탈락: 기한 지남
```

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `events`(또는 `slots`) | 이름, 일시, 전체 수량, 1인 한도 | — (수정은 관리자만) | 판매전·판매중·마감 |
| `seats`(좌석이 있으면) | 회차, 좌석 번호(회차 안에서 고유) | — | — (상태는 `holds`·`bookings` 로 계산) |
| `holds` | 회차, 좌석 또는 수량, **만료 시각** | `user_id` | 잡아둠·풀림·확정됨 |
| `bookings` | 회차, 좌석 또는 수량, 결제 키, 확정 시각 | `user_id` | 확정·취소 |
| (펀딩) `pledges` | 프로젝트, 금액(정수), 결제 예정일, 재시도 기한 | `user_id` | 예약됨·결제대기·결제됨·재시도중·탈락·취소됨 |

- 같은 좌석에 확정 예약이 둘 생기지 않게 **고유 제약**(회차 + 좌석, 확정 상태만)을 둔다.
- "남은 수량" 은 저장한 숫자를 믿지 말고 `확정 + 아직 만료 안 된 잡아둠` 으로 계산하거나, 숫자를 둘 거면 같은 트랜잭션 안에서만 바꾼다.

## 필수 시험

### booking-oversell — 동시 요청에 초과 판매 없음

- **무엇을**: 남은 자리 N개인 회차에 N보다 많은 잡아 두기·확정 요청을 동시에 보내도 성공은 N건이고, 같은 좌석이 두 사람에게 가지 않는다.
- **왜**: 원칙 4. 우아한형제들은 쿠폰 그룹 행에 `SELECT … FOR UPDATE` 로 잠금을 걸고 `CountDownLatch` 로 동시 요청을 보내 성공·실패 수를 셌다([프로모션 시스템 글](https://techblog.woowahan.com/10795/)).
- **어떻게**: 학습자가 직접 실행(개발용 DB만 — [../rules.md](../rules.md)).
  1. 예측을 먼저 말한다.
  2. 남은 자리 3개로 만든 뒤 시험 스크립트에서 서로 다른 시험 사용자 10명으로 잡아 두기를 `Promise.all` 로 보낸다 → 성공 3 · 실패 7. 좌석제면 같은 좌석에 10명 → 성공 1.
  3. `SELECT` 로 확정·잡아둠 수가 전체 수량을 넘지 않음을 보여 준다. 3번 되풀이.
- **통과해야 할 step**: `booking-hold`

### booking-limit — 1인 한도 지키기

- **무엇을**: 1인 한도가 2장이면 같은 사람이 동시에 여러 요청을 보내도 2장까지만 성공한다.
- **왜**: 원칙 3·4. 우아한형제들 글에서 사용자당 카드 2개 제한이 한 건씩일 때는 지켜졌지만 **동시 20건**에서는 한 사용자에게 20개가 생겼다([MySQL 분산락 글](https://techblog.woowahan.com/2631/)). 화면·코드의 "개수 세고 막기"는 동시 요청에서 깨진다.
- **어떻게**: 학습자가 직접 실행. 한 시험 사용자로 1장씩 잡아 두기를 동시 10건 → 성공 2 · 실패 8, DB에서 그 사용자의 유효한 잡아둠+확정이 2. 한도 검사가 잠금이나 트랜잭션 안에 있는지 튜터가 파일:줄로 본다.
- **통과해야 할 step**: `booking-hold`

### booking-expire — 잡아 둔 자리가 시간 지나면 풀림

- **무엇을**: 만료 시각이 지난 잡아둠은 남은 수량에 다시 잡히고, 다른 사람이 잡을 수 있으며, 원래 사람은 그 잡아둠으로 확정할 수 없다.
- **왜**: 원칙 4. 사람이 결제하다 떠나도 자리가 영원히 묶이면 안 된다(Ticketmaster 10분 유지).
- **어떻게**:
  1. Vitest 단위: "지금 유효한 잡아둠인가" 판정 함수에 `vi.useFakeTimers()` 로 시각을 옮겨 가며(만료 1초 전·정각·1초 뒤) 넣는다.
  2. 학습자가 직접 실행: 개발용 DB에서 잡아둠의 만료 시각을 과거로 바꾼 뒤 → 다른 계정으로 같은 자리 잡기 성공, 원래 계정으로 확정 시도 거절.
- **통과해야 할 step**: `booking-hold`

### booking-confirm-once — 확정 처리를 두 번 해도 한 번만

- **무엇을**: 같은 잡아둠에 확정 요청(결제 성공 알림·새로고침·웹훅 재전송)이 두 번 와도 `bookings` 는 하나, 결제도 하나다.
- **왜**: 원칙 4. Airbnb Skipper는 동작이 드물게 두 번 이상 실행될 수 있으니(at-least-once) 멱등이어야 한다고 적었다([Skipper 글](https://airbnb.tech/infrastructure/skipper-building-airbnbs-embedded-workflow-engine/)).
- **어떻게**:
  1. Vitest 단위: 확정 함수를 결제 확인을 가짜로 바꿔 같은 잡아둠 id로 `Promise.all` 두 번 → 예약 1, 두 번째는 첫 결과를 돌려줌.
  2. 학습자가 직접 실행: 확정 성공 화면 새로고침 → `SELECT count(*) FROM bookings WHERE hold_id = …` 가 1.
- **통과해야 할 step**: `booking-confirm`

## 볼 지표

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 예약 전환율 | 확정 ÷ 잡아 두기 | 초과 판매 0건 |
| 잡아둠 만료 비율 | 풀림(만료) ÷ 잡아 두기 — 높으면 결제 단계가 어렵거나 시간이 짧음 | 예약 전환율 |
| 취소율 | 취소 ÷ 확정 | — |
| 초과 판매 건수 | 같은 좌석 확정 2건 이상, 확정 수 > 전체 수량 — 0이어야 함 | — |
| (펀딩) 결제 실패 뒤 복구율 | 재시도중 → 결제됨 ÷ 재시도중 | 탈락 수 |

- 예약 전환율·초과 판매 건수를 회사가 공개한 원문은 이번 조사에서 찾지 못했다(`booking.md`). 위 지표는 학습용 제안이다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 대규모 대기열(Ticketmaster 대기실, 봇 차단) | 동시 요청 시험, (큰) k6 부하 시험. 대기열 화면은 그려 볼 수 있지만 만들지 않아도 됨 |
| 실결제 | 이커머스 팩의 [`commerce-payment`](commerce.md#commerce-payment--결제웹훅) (토스페이먼츠 테스트 환경) |
| (펀딩) 카드 승인 후 나중 청구·자동 재시도 | 결제를 가짜로 바꾼 "결제 처리기" 함수로 상태만 움직이기. 실제 자동결제는 토스페이먼츠 리스크 검토·추가 계약이 필요하다([자동결제 이해하기](https://docs.tosspayments.com/guides/v2/billing)) |
| 다중 서버 분산락(Redis) | 한 DB의 행 잠금·조건부 수정·고유 제약 |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: 전체 수량, **잡아 두는 시간**, 1인 한도, 취소 가능 기한과 환불 비율, 마감·판매 시작 시각, (펀딩) 목표 금액·마감일·결제일·실패 시 기한.
- ADR로 정할 것: 동시성 방법(행 잠금 / 조건부 수정 / 고유 제약), 만료 처리 방법(조회할 때 시각으로 판정 / 주기 작업으로 정리 / 둘 다), 좌석제인지 수량제인지.
- `plan-data`: 위 상태도(예약, 펀딩이면 후원도)를 저장소에 그린다.

### 2 디자인
- 꼭 그릴 상태 화면: 매진, 남은 수량 적음, 잡아 둔 시간 카운트다운, 시간 만료 안내(다시 고르기), 다른 사람이 먼저 잡음, 1인 한도 넘음, 결제 실패, 확정 완료, 취소 규칙 안내·취소 완료, (펀딩) 목표 미달로 결제 취소 안내, 결제 실패 고치기 화면.

### 3 구현
- 도메인 step `booking-hold` → `booking-confirm` → (큰) `booking-cancel`, 펀딩이면 `booking-funding`.
- `impl-api`(큰): 남이 이미 잡은 자리는 409, 한도 넘음은 409 또는 PRD 규칙대로 — 응답 규칙 표에 넣는다.

### 4 배포
- 만료 정리를 주기 작업으로 하면 Vercel Cron Jobs 같은 예약 실행을 쓴다([Vercel Cron Jobs](https://vercel.com/docs/cron-jobs)). 실행 주기·요금 조건은 그때 공식 문서로 확인한다. 조회할 때 시각으로 판정하면 주기 작업이 늦어도 초과 판매는 없다.

### 5 운영
- `ops-metric`: 위 "볼 지표"에서 하나 + 초과 판매 0건 확인.
- 판매 시작 시각에 몰림이 예상되면 운영 일지에 그 시간의 오류·응답 시간을 적는다.

### 6 회고
- 케이스 스터디에 "동시 요청 시험을 어떻게 설계했고 결과가 어땠나"(예측과 실제가 달랐던 점 포함)를 넣는다.

## 도메인 step

### booking-hold — 가용 확인·잡아 두기·만료

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | "남은 수량 읽고 잡기"가 동시에 일어나면 초과 판매가 나고, 만료가 없으면 떠난 사람의 자리가 묶인다 |
| 배우기 | 트랜잭션과 행 잠금(`SELECT … FOR UPDATE`), 조건부 수정, 고유 제약으로 마지막 방어, 만료 시각 저장과 판정, 낙관적·비관적 잠금의 차이. 재료: [우아한형제들 프로모션 시스템](https://techblog.woowahan.com/10795/), [MySQL 분산락 글](https://techblog.woowahan.com/2631/), [Ticketmaster Smart Queue](https://discover.ticketmaster.com.au/guide-to/ticketmasters-guide-to-smart-queue-15286), [PostgreSQL 명시적 잠금](https://www.postgresql.org/docs/current/explicit-locking.html) |
| 처음 쓰는 기초 | `db-transaction`, `row-lock`, `unique-constraint`, `time-expiry`, `fake-timers`, `concurrency-test` |
| 맡길 것 | 잡아 두기 서버 액션, 남은 수량 계산, 만료 판정 함수, 시험 스크립트. 사양에 `booking-oversell`·`booking-limit`·`booking-expire` 를 완료 기준으로 |
| 학습자가 할 것 | 잠금 방식·만료 처리 결정(ADR), 예측 뒤 동시 요청 시험 실행, 결과 기록 |
| 정본 산출물 | PR, 저장소 `docs/load-test.md`(동시 요청 시험 결과) |
| 완료 기준 | 고르기 → 잡아 두기 → 카운트다운 화면 · `booking-oversell` 통과 · `booking-limit` 통과 · `booking-expire` 통과 · 남이 잡은 자리 요청 시 안내 화면 |
| 검증 | 튜터: 잠금·한도 검사·만료 판정 위치를 파일:줄로, `npm test`. 학습자: 동시 요청 시험 출력과 DB 집계 |
| 이해 질문 | 예측: "남은 1자리에 두 사람이 0.01초 차이로 누르면?" · "만료를 주기 작업으로만 처리하면, 작업이 5분 늦을 때 무슨 일이 생기나요?" |
| 사람이 할 일 | 동시 요청 시험 실행(개발용 DB만) |
| 클론이면 | 원본은 좌석 선택 화면까지 읽기만 하고 실제로 잡지 않는다([../rules.md](../rules.md)). 잡아 두는 시간 안내 문구 위치·카운트다운 모양을 기준으로 |
| 앞 step | `impl-flow`, `plan-data` |

### booking-confirm — 결제·확정 한 번만

| 칸 | 내용 |
|---|---|
| 규모 | 작은(결제가 없으면 "확정 버튼"만) · 큰(결제 연동) |
| 왜 | 결제 성공 알림은 늦거나 두 번 온다. 확정이 두 번 되면 좌석이 이중으로 잡히거나 두 번 청구된다 |
| 배우기 | 잡아둠 → 확정을 한 트랜잭션으로, 만료된 잡아둠은 확정 거절, 같은 확정 두 번은 첫 결과 돌려주기. 결제는 이커머스 팩 [`commerce-payment`](commerce.md#commerce-payment--결제웹훅)을 그대로 따른다. 재료: [Skipper 글](https://airbnb.tech/infrastructure/skipper-building-airbnbs-embedded-workflow-engine/) |
| 처음 쓰는 기초 | `idempotency`, 결제가 있으면 이커머스 팩의 `payment-flow`·`webhook-signature` |
| 맡길 것 | 확정 서버 액션(또는 결제 승인 뒤 확정), 시험. 사양에 `booking-confirm-once`, "만료된 잡아둠은 확정 거절", 결제가 있으면 이커머스 팩 `commerce-amount`·`commerce-webhook` 을 완료 기준으로 |
| 학습자가 할 것 | 결제와 확정 순서 결정(ADR: 결제 승인 뒤 확정 / 확정 뒤 결제 대기), 시험 실행 |
| 정본 산출물 | PR, 상태 전이도에 확정 |
| 완료 기준 | 잡아둠 → 확정 → 내 예약에 보임 · `booking-confirm-once` 통과 · 만료된 잡아둠 확정 거절 · 결제가 있으면 `commerce-amount`·`commerce-webhook` 통과 |
| 검증 | 튜터: 트랜잭션·중복 막기 위치. 학습자: 새로고침 두 번 결과와 DB 집계 |
| 이해 질문 | "결제는 성공했는데 그사이 잡아둠이 만료됐다면 어떻게 처리할까요?" |
| 사람이 할 일 | 결제가 있으면 테스트 키 발급·결제창 인증([../rules.md](../rules.md)) |
| 클론이면 | 결제 버튼 바로 전 화면까지만 원본을 본다 |
| 앞 step | `booking-hold` (결제가 있으면 `commerce-payment` 도) |

### booking-cancel — 취소·환불 규칙 (큰)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 취소 규칙(언제까지·얼마 돌려주나)은 정책이고, 서버가 그 규칙으로 판정해야 한다. 취소된 자리는 다시 팔 수 있어야 한다 |
| 배우기 | 취소 기한·환불 비율을 함수 하나로, 시각 비교, 결제 취소(이커머스 팩 `commerce-refund`), 자리 되돌리기. 재료: [토스페이먼츠 결제 취소](https://docs.tosspayments.com/guides/v2/cancel-payment) |
| 처음 쓰는 기초 | `time-expiry` |
| 맡길 것 | 환불 금액 계산 함수와 단위 시험(기한 직전·직후·당일), 취소 서버 액션. 사양에 PRD 취소 규칙 표를 그대로 |
| 학습자가 할 것 | 취소 규칙 결정(PRD), 경계 시각 시험 목록 만들기 |
| 정본 산출물 | PR |
| 완료 기준 | 규칙 표의 경우마다 환불 금액이 표대로(단위 시험) · 취소 뒤 자리가 다시 팔림 · 남의 예약 취소 거절 · 기한 지난 취소 안내 화면 |
| 검증 | 튜터: `npm test`, 계산 함수 읽기. 학습자: 취소 뒤 다른 계정으로 같은 자리 잡기 결과 |
| 이해 질문 | "취소 기한 '공연 하루 전'은 정확히 몇 시까지인가요? 시간대(한국 시각)를 어디서 정하나요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본의 취소 규칙 안내(공개 화면)를 기준으로 표를 만든다 |
| 앞 step | `booking-confirm` |

### booking-funding — 펀딩: 마감 뒤 결제 (펀딩일 때만)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 펀딩 서비스일 때만 |
| 왜 | 펀딩은 후원과 결제 시점이 다르다. 목표 달성 여부로 결제·취소가 갈리고, 결제 실패를 고칠 기한이 있다 |
| 배우기 | 후원 상태표, 마감 처리(목표 달성 → 결제대기, 미달 → 취소됨), 실패 → 재시도 기한 → 탈락, 같은 마감 처리를 두 번 돌려도 한 번만. 재료: [텀블벅 안내](https://docs.channel.io/tumblbug/ko/articles/%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%9B%84%EC%9B%90%EC%9D%80-%EB%AC%B4%EC%97%87%EC%9D%B8%EA%B0%80%EC%9A%94-4ffebff2), [Kickstarter 결제 도움말](https://help.kickstarter.com/hc/en-us/articles/115005126434) |
| 처음 쓰는 기초 | `state-machine`, `idempotency`, `time-expiry` |
| 맡길 것 | 마감 처리 함수(가짜 결제 처리기 사용), 상태 전이 시험. 사양에 "마감 처리 두 번 실행 → 상태·결제 시도 한 번", "기한 지난 재시도중 → 탈락"을 완료 기준으로 |
| 학습자가 할 것 | 결제일·재시도 기한 결정(PRD), 가짜 결제 처리기로 성공·실패 섞어 돌려 보기 |
| 정본 산출물 | PR, `docs/data-model.md` 의 후원 상태 전이도 |
| 완료 기준 | 목표 달성·미달 두 경우가 상태표대로 · 실패 → 재시도 → 결제됨/탈락이 표대로 · 마감 처리 두 번에도 한 번만 · 후원자에게 결제 예정일·실패 안내 화면 |
| 검증 | 튜터: 전이 함수와 `npm test`. 학습자: 마감 처리를 두 번 돌린 DB 집계 |
| 이해 질문 | "마감 처리 도중 서버가 꺼지면 다시 돌렸을 때 어떤 후원은 두 번 결제될 수 있나요? 어떻게 막았나요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본의 결제 예정일 안내 문구 위치·내용 구조를 기준으로(글은 다시 씀) |
| 앞 step | `booking-hold`(후원 수량 한정이면), `impl-flow` |

## 새로 필요한 기초

- `db-transaction` — 트랜잭션 — https://www.postgresql.org/docs/current/tutorial-transactions.html
- `row-lock` — 행 잠금(`FOR UPDATE`) — https://www.postgresql.org/docs/current/explicit-locking.html
- `unique-constraint` — 고유 제약 — https://www.postgresql.org/docs/current/ddl-constraints.html
- `time-expiry` — 시각 저장·비교(시간대 포함) — https://www.postgresql.org/docs/current/functions-datetime.html
- `concurrency-test` — 동시 요청·부하 시험 — https://grafana.com/docs/k6/latest/
- `idempotency` — 멱등성 — https://docs.tosspayments.com/reference/using-api/idempotency-key
- `state-machine` — 상태 전이표로 처리 절차 만들기 — https://techblog.woowahan.com/19491/
- `fake-timers` — 시험에서 시각 옮기기 — https://vitest.dev/guide/mocking/timers

## 대표 서비스 원문

- 우아한형제들 MySQL 분산락(1인 2개 제한이 동시 20건에 깨짐): https://techblog.woowahan.com/2631/
- 우아한형제들 프로모션 시스템(비관적 락, 동시성 시험): https://techblog.woowahan.com/10795/
- 우아한형제들 자동 승인 10분 → 10초(락과 기본 DB 다시 읽기): https://techblog.woowahan.com/27678/
- 우아한형제들 에이전틱 코딩(작업 전 캔버스와 사람 승인): https://techblog.woowahan.com/28696/
- Ticketmaster Smart Queue(10분 자리 유지): https://discover.ticketmaster.com.au/guide-to/ticketmasters-guide-to-smart-queue-15286
- Ticketmaster 대기열(봇 차단, 새로고침 금지): https://discover.ticketmaster.com/how-ticketmaster-queue-works/
- Airbnb Skipper(멱등·보상): https://airbnb.tech/infrastructure/skipper-building-airbnbs-embedded-workflow-engine/
- Kickstarter 결제(승인 후 청구, 7일·48시간): https://help.kickstarter.com/hc/en-us/articles/115005126434
- 텀블벅 후원(종료 다음 날부터 7일간 결제): https://docs.channel.io/tumblbug/ko/articles/%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%9B%84%EC%9B%90%EC%9D%80-%EB%AC%B4%EC%97%87%EC%9D%B8%EA%B0%80%EC%9A%94-4ffebff2

## 확인하지 못한 것

- Ticketmaster가 동시에 쇼핑하는 인원을 제한한다는 조사 파일 내용은 이번에 연 쪽에서 찾지 못해 쓰지 않았다.
- 예약 전환율·초과 판매 건수를 공개한 회사 원문은 찾지 못했다.
- 우아한형제들 27678·28696 글, 와디즈 정산 안내의 숫자는 원문 대조하지 않아 넣지 않았다.
- Airbnb 「Avoiding Double Payments」는 열리지 않았다(`booking.md`).
- `state-machine` 기초 링크는 공식 문서가 아니라 우아한형제들 글이다.
- 토스페이먼츠 테스트 환경에서 자동결제(빌링)를 계약 없이 시험할 수 있는지는 확인 못 함.
