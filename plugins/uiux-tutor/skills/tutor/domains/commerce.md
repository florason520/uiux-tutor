# 이커머스

상품을 고르고 결제해 주문이 확정되기까지를 만드는 도메인. 돈과 재고가 걸려 있어 "서버가 최종 판정"과 "같은 요청 두 번"을 가장 먼저 배운다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 상품 목록·상세, 장바구니, 주문서, 결제(테스트 환경), 주문 내역과 취소 |
| 대표 서비스 예 | 국내: 컬리, 오늘의집, 무신사 / 해외: Shopify 상점, Amazon |
| 작은 프로젝트 예 | 흐름 2개: ① 상품 목록 → 상세 → 장바구니 → 주문서 → 테스트 결제 → 주문 완료 ② 내 주문 내역 → 결제 전 취소 |
| 큰 프로젝트 예 | 위 + 수량 한정 상품(재고 동시 차감), 결제 뒤 취소·환불, 웹훅, 관리자 주문 현황, 운영 지표 |
| 핵심 위험 한 줄 | 화면에서 바꾼 금액으로 결제되거나, 같은 주문이 두 번 결제되거나, 재고보다 많이 팔린다 |
| 이런 사람에게 맞음 | 결제·주문 흐름을 다루는 프론트엔드·풀스택 개발자, 전환율을 보는 기획자, 주문서·오류 화면을 설계하는 디자이너 |

## 핵심 흐름

목록·상세 → 장바구니 → 주문서 → 결제 → 서버 승인 → 재고 차감 → 취소·환불

주문 상태는 서버만 바꾼다. 학습자 데이터 모델의 상태 전이도는 아래에서 시작한다(이름은 학습자가 정함).

```mermaid
stateDiagram-v2
    [*] --> 결제대기: 주문서 제출(서버가 금액 계산·저장)
    결제대기 --> 결제완료: 서버 승인 성공(금액 일치)
    결제대기 --> 결제실패: 승인 실패·금액 불일치
    결제대기 --> 만료: 승인 시간 초과
    결제완료 --> 취소: 결제 취소 성공
    결제완료 --> 배송준비: (큰) 다음 처리
    결제실패 --> [*]
    만료 --> [*]
    취소 --> [*]
```

- 토스페이먼츠는 결제 요청이 끝난 뒤 **10분 안에** 승인해야 하고, 지나면 승인할 수 없다([결제위젯 연동](https://docs.tosspayments.com/guides/v2/payment-widget/integration)). `만료` 상태가 필요한 까닭.
- 컬리는 주문서와 결제 단계 사이에 상품 가격이 바뀌어 쿠폰 조건이 깨진 사례를 공개했다([컬리 쿠폰 글](https://helloworld.kurly.com/blog/%EC%BF%A0%ED%8F%B0%EA%B3%BC-%ED%95%A0%EC%9D%B8%EC%9C%BC%EB%A1%9C-%EC%95%9E%EB%8B%A4%EB%A6%AC%EC%82%B4-%ED%95%98%EB%82%98-%EB%8D%94-%ED%8C%90%EB%A7%A4%ED%95%9C-%EC%9D%B4%EC%95%BC%EA%B8%B0/)). 금액은 주문서 제출 때 서버가 계산해 저장하고, 승인 때 그 값과 비교한다.

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다. 표·열 이름은 학습자 PRD에 맞춰 바꾼다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `products` | 이름, 가격(원, 정수), 재고 수량(0 이상 제약) | — (수정은 관리자만) | 판매중·품절 |
| `cart_items` | 상품, 수량 | `user_id` | — |
| `orders` | 주문 번호(`order_id`, 고유), 서버가 계산한 총액(정수), 만든 시각 | `user_id` | 결제대기·결제완료·결제실패·만료·취소 |
| `order_items` | 주문, 상품, 수량, 주문 당시 가격 | `orders.user_id` 로 | — |
| `payments` | `order_id`(고유), 결제 키(`paymentKey`), 승인 금액, 승인 시각 | `orders.user_id` 로 | 승인·취소 |
| `webhook_events` | 이벤트 종류, 받은 시각, 처리 결과, 중복을 가리는 값(고유) | — (서버만 씀) | 처리함·무시함 |

- 금액은 원 단위 **정수**로 둔다(소수 없음).
- `orders.order_id` 와 `payments.order_id` 의 고유 제약이 "같은 주문 두 번 결제"를 DB에서도 막는다.
- 결제 키는 승인 뒤에도 보관한다(조회·취소에 필요). 비밀 키는 DB에 두지 않는다([../rules.md](../rules.md) 비밀 값).

## 필수 시험

시험 결과는 진도 파일 `tests[]` 에 아래 이름으로 남긴다. 판정은 [../review.md](../review.md) "도메인 필수 시험".

### commerce-amount — 결제 금액을 바꿔 보내면 거절

- **무엇을**: 브라우저에서 결제 금액(`amount`)을 바꿔 승인 요청을 보내면 서버가 거절하고 주문 상태가 그대로다.
- **왜**: 원칙 3(서버가 최종 판정). 토스페이먼츠는 결제 요청 전에 `orderId`·`amount` 를 서버에 임시 저장하고, 돌아온 값이 같은지 확인하라고 한다([결제위젯 연동](https://docs.tosspayments.com/guides/v2/payment-widget/integration)).
- **어떻게**:
  1. Vitest 단위: 금액 비교 함수(예: 저장된 주문 금액과 받은 금액을 견줌)에 같은 값·작은 값·큰 값·문자열을 넣어 같은 값만 통과하는지.
  2. 학습자가 직접 실행(예측하고 확인하기): 주문서까지 간 뒤 개발자 도구에서 승인 요청 금액을 100원으로 바꿔 보낸다 → 오류 응답, `orders` 상태가 `결제대기` 그대로, `payments` 에 행이 없음을 DB 조회로 보여 준다.
- **통과해야 할 step**: `commerce-payment`

### commerce-webhook — 웹훅 서명 검증

- **무엇을**: 서명이 없거나 틀린 웹훅, 전송 시각이 오래된 웹훅은 처리하지 않는다. 서명이 맞아도 결제 조회로 금액·상태를 다시 확인한 뒤 반영한다.
- **왜**: 원칙 3·4. 웹훅 주소는 누구나 요청을 보낼 수 있다. 토스페이먼츠는 모든 웹훅에 서명 헤더 `tosspayments-webhook-signature` 를 붙이고, 검증 실패면 거부, 전송 시각이 수신 시각과 5분 넘게 차이 나면 처리하지 않기를 권하며, 결제 웹훅은 결제 조회 API로 한 번 더 확인하라고 한다([웹훅 연결](https://docs.tosspayments.com/guides/v2/webhook)).
- **어떻게**:
  1. Vitest 단위: 서명 검증 함수에 (맞는 서명 · 한 글자 바꾼 본문 · 서명 없음 · 6분 전 시각)을 넣어 첫 번째만 통과하는지. 서명 계산 방법은 그 문서의 "웹훅 헤더" 절을 따른다.
  2. 학습자가 직접 실행: 웹훅 주소에 서명 없이 `curl` 로 가짜 "결제 완료" 본문을 보낸다 → 거절 응답, 주문 상태가 바뀌지 않음을 보여 준다.
- **통과해야 할 step**: `commerce-payment`

### commerce-double-pay — 같은 주문 두 번 결제 막기

- **무엇을**: 같은 주문의 승인 요청이 두 번(더블 클릭, 성공 페이지 새로고침, 동시에 두 탭) 와도 승인은 한 번, `payments` 행도 하나다. 같은 웹훅이 두 번 와도 한 번만 반영한다.
- **왜**: 원칙 4. 토스페이먼츠는 응답이 없으면 웹훅을 최대 7회 다시 보낸다([웹훅 연결](https://docs.tosspayments.com/guides/v2/webhook)). Shopify는 결제 시도마다 멱등성 키(같은 요청을 여러 번 해도 결과가 한 번과 같게 만드는 키)를 둬 결제사에 요청이 한 번만 가게 한다([Shopify 결제 글](https://shopify.engineering/building-resilient-payment-systems)). 토스페이먼츠 API도 `Idempotency-Key` 헤더를 받는다(처음 요청한 날부터 15일 유효, [멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key)).
- **어떻게**:
  1. Vitest 단위: 승인 처리 함수를 결제사 호출을 가짜로 바꿔 같은 `orderId` 로 `Promise.all` 두 번 부른다 → 가짜 결제사 호출 1회, 두 번째 응답은 첫 결과와 같음.
  2. 학습자가 직접 실행: 결제 성공 페이지를 새로고침하고, 같은 웹훅 본문을 두 번 보낸 뒤 `SELECT count(*) FROM payments WHERE order_id = …` 가 1임을 보여 준다.
- **통과해야 할 step**: `commerce-payment`

### commerce-stock — 재고 동시 요청 시험

- **무엇을**: 남은 재고 N개인 상품에 N보다 많은 주문을 동시에 보내도 성공은 정확히 N건, 재고는 0, 음수가 없다.
- **왜**: 원칙 4. 컬리는 쿠폰 100개에 100명이 동시에 요청하자 락 없이는 79개가 남는(0이어야 함) 결과를 공개했고, 락은 트랜잭션 커밋 뒤에 풀어야 한다고 적었다([컬리 분산 락 글](https://helloworld.kurly.com/blog/distributed-redisson-lock/)).
- **어떻게**: 학습자가 직접 실행(개발용 DB만, DB를 쓰므로 튜터는 실행하지 않음 — [../rules.md](../rules.md)).
  1. 예측: "재고 5개에 동시 20건이면?"을 먼저 말한다.
  2. 재고 5로 만든 뒤 시험 스크립트(Vitest 통합 시험 또는 Node 스크립트)에서 주문 함수를 `Promise.all` 로 20번 부른다 → 성공 5 · 실패 15 · `SELECT stock FROM products WHERE id = …` 가 0.
  3. 같은 시험을 3번 되풀이해 매번 같은지(한 번 통과는 우연일 수 있음).
  4. (큰) k6 부하 시험으로 요청 수·성공·실패·초과 판매 0을 기록.
- **통과해야 할 step**: `commerce-stock`

## 볼 지표

`ops-metric` 에서 하나를 고른다. 가드레일은 개선하다 나빠지면 안 되는 지표.

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 주문 수·주문 금액(일별) | `orders` 에서 `결제완료` 집계 | 결제 실패율 |
| 결제 실패율 | 결제 실패·만료 ÷ 결제 시도 | 주문 수 |
| 장바구니 → 주문 완료 전환율 | 단계별 남는 비율(퍼널) | 취소율 |
| 초과 판매 건수 | 재고 음수·N 초과 성공 건수 — 0이어야 함 | — |

- 컬리는 주문 수·금액·상태를 실시간 대시보드로 본다([컬리 주문 모니터링](https://helloworld.kurly.com/blog/order-monitoring-service/)).
- 오늘의집은 지표를 사건(이벤트)과 집계 규칙으로 나눠 정의한다([오늘의집 실험 플랫폼 글](https://www.bucketplace.com/post/2026-02-06-%EC%8B%A0%EB%A2%B0%ED%95%A0-%EC%88%98-%EC%9E%88%EB%8A%94-%EB%A9%94%ED%8A%B8%EB%A6%AD%EA%B3%BC-%EC%8B%A4%ED%97%98-%ED%94%8C%EB%9E%AB%ED%8F%BC/)). 학습자는 PRD 목표 숫자를 "무엇을 세는가 · 어디서 세는가"로 적는다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 실결제·정산 | 토스페이먼츠 **테스트 환경**([환경 설정](https://docs.tosspayments.com/guides/v2/get-started/environment)). 실제 키·실제 카드는 쓰지 않는다 |
| 결제사 기록과 대사(정산 맞추기) | 하지 않음. `payments` 와 결제 조회 API 결과를 견주는 것까지 |
| 대규모 트래픽(플래시 세일) | 재고 동시 요청 시험, (큰) k6 부하 시험 |
| 로컬에서 웹훅 받기 | 터널링 도구(토스페이먼츠 문서는 ngrok을 예로 듦) 또는 배포한 미리보기 주소 |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: 결제 수단(테스트 환경), 주문 상태 목록, 승인 시간 초과 처리, 취소 가능 조건(결제 전·결제 뒤), 재고가 없을 때 화면, 쿠폰·할인이 있으면 "금액은 서버가 계산".
- ADR로 정할 것: 결제사(토스페이먼츠 결제위젯 등), 재고 차감 시점(결제 승인 뒤 / 주문서 제출 때 잡아 두기), 동시성 방법(행 잠금 / 조건부 수정).
- `plan-data`: 위 데이터 모델과 주문 상태 전이도(큰 프로젝트는 필수, 작은 프로젝트도 결제가 있으면 그림).

### 2 디자인
- 꼭 그릴 상태 화면: 빈 장바구니, 품절, 재고 부족(담은 수량보다 적음), 결제 진행 중, 결제 실패(이유와 다시 하기), 금액 변경 안내, 주문 완료, 취소 완료.
- 입력 오류는 그 칸에 "무엇이 틀렸고 어떻게 고치는지"를 문장으로(배송지·쿠폰).

### 3 구현
- `impl-auth`: 내 장바구니·주문만 보고 바꿀 수 있음(남의 `order_id` 로 요청하면 거절).
- 도메인 step `commerce-payment` → `commerce-stock` → (큰) `commerce-refund`.
- `impl-test`: 필수 시험 4개를 테스트 파일로 남긴다(DB를 쓰는 것은 학습자가 실행).

### 4 배포
- `deploy-first`: 결제 키는 Vercel 환경 변수에만, 미리보기·운영 모두 **테스트 키**. 웹훅 주소를 배포 주소로 등록하는 일은 학습자([../rules.md](../rules.md) 사람만 하는 일).
- `deploy-rollback`: 주문 상태를 바꾸는 마이그레이션이 있으면 코드 롤백으로 돌아오지 않는다는 것을 기록에 적는다.

### 5 운영
- `ops-monitor`: 결제 승인 오류·웹훅 서명 실패가 알림으로 오게.
- `ops-metric`: 위 "볼 지표"에서 하나.
- `ops-incident`(큰): "결제는 됐는데 주문이 결제대기" 같은 상태 불일치를 가상 장애로 회고해도 된다.

### 6 회고
- 케이스 스터디에 "금액·중복·재고를 어떻게 막았고 무엇으로 증명했나"(시험 이름과 결과)를 넣는다.

## 도메인 step

### commerce-payment — 결제·웹훅

| 칸 | 내용 |
|---|---|
| 규모 | 작은(결제가 PRD 핵심 흐름일 때) · 큰 |
| 왜 | 결제는 화면에서 끝나지 않는다. 서버가 금액을 확인하고 승인해야 하고, 결과가 웹훅으로 늦게 오거나 두 번 온다 |
| 배우기 | 결제 흐름(주문 저장 → 결제창 → 성공 주소로 돌아옴 → 서버가 금액 비교 → 승인 API → 결과), 시크릿 키는 서버에만, 웹훅 재전송·서명·재확인, 멱등성 키. 재료: [결제 흐름](https://docs.tosspayments.com/guides/v2/get-started/payment-flow), [결제위젯 연동](https://docs.tosspayments.com/guides/v2/payment-widget/integration), [웹훅 연결](https://docs.tosspayments.com/guides/v2/webhook), [멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key), [Shopify 결제 글](https://shopify.engineering/building-resilient-payment-systems) |
| 처음 쓰는 기초 | `payment-flow`, `idempotency`, `webhook-signature`, `server-only-secret` (아래 "새로 필요한 기초") |
| 맡길 것 | 결제위젯 붙이기, 승인 라우트, 웹훅 라우트, 각 함수의 단위 시험. 사양에 "금액은 `orders` 에 저장한 값과 비교, 다르면 승인하지 않음", "같은 `order_id` 두 번이면 첫 결과를 돌려줌", "서명 실패·5분 넘은 웹훅은 처리하지 않음"을 완료 기준으로 |
| 학습자가 할 것 | 결제 상태 전이 결정(ADR), 작업 AI의 금액 비교·서명 검증 코드를 한 줄씩 읽기, 필수 시험 3개 실행 |
| 정본 산출물 | PR(셀프 리뷰는 PR 설명), 저장소 `docs/data-model.md` 의 결제 상태 전이도 |
| 완료 기준 | 테스트 결제 승인 → 주문 `결제완료` · 실패·취소·시간 초과 화면 · `commerce-amount` 통과 · `commerce-webhook` 통과 · `commerce-double-pay` 통과 · 결제 키가 저장소·클라이언트 코드에 없음 · 테스트 키만 사용 |
| 검증 | 튜터: 금액 비교·서명 검증·중복 막기 코드 위치를 파일:줄로, `npm test`. 학습자: 금액 바꿔 보내기, 서명 없는 웹훅, 새로고침 두 번의 결과와 DB 집계를 보여 줌 |
| 이해 질문 | 예측: "승인 요청 금액을 100원으로 바꾸면?" · "웹훅이 같은 내용으로 두 번 오면?" · "성공 주소로 돌아온 값만 믿고 주문을 확정하면 무엇이 위험한가요?" |
| 사람이 할 일 | 토스페이먼츠 가입·테스트 키 발급·결제창 인증·웹훅 등록([../rules.md](../rules.md)) |
| 클론이면 | 원본은 결제 버튼 바로 전 주문서까지만 본다([../rules.md](../rules.md) 원본 서비스 열기). 주문서 구성·순서는 원본을 따르고, 결제는 테스트 환경으로 |
| 앞 step | `impl-flow`, `plan-data`(결제 상태 전이도) |

### commerce-stock — 재고·동시성

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 수량 한정 상품이 있을 때(작은 프로젝트도 PRD에 있으면) |
| 왜 | "남은 수량 읽기 → 빼기"가 동시에 일어나면 둘 다 같은 수를 읽고 둘 다 판다 |
| 배우기 | 트랜잭션(전부 되거나 전부 안 되거나), 행 잠금(`SELECT … FOR UPDATE`)과 조건부 수정(`UPDATE … SET stock = stock - 1 WHERE stock >= 1`), 락은 커밋 뒤에 풀기, 잠금 순서. 재료: [컬리 분산 락 글](https://helloworld.kurly.com/blog/distributed-redisson-lock/), [PostgreSQL 트랜잭션](https://www.postgresql.org/docs/current/tutorial-transactions.html), [명시적 잠금](https://www.postgresql.org/docs/current/explicit-locking.html), [k6](https://grafana.com/docs/k6/latest/) |
| 처음 쓰는 기초 | `db-transaction`, `row-lock`, `concurrency-test` |
| 맡길 것 | 재고 차감과 주문 만들기를 한 트랜잭션으로, 동시 요청 시험 스크립트. 사양에 "재고 N에 동시 N+α 요청 → 성공 정확히 N, 재고 음수 없음"을 완료 기준으로 |
| 학습자가 할 것 | 잠금 방식 고르기(ADR: 행 잠금 / 조건부 수정과 까닭), 예측 뒤 동시 요청 시험 실행, 결과 기록 |
| 정본 산출물 | PR, 저장소 `docs/load-test.md`(요청 수·성공·실패·초과 판매) |
| 완료 기준 | 재고 차감과 주문 만들기가 한 트랜잭션 · `commerce-stock` 통과(3번 되풀이) · 재고 열에 0 이상 제약 · (큰) 부하 시험 결과 기록 |
| 검증 | 튜터: 트랜잭션·잠금 위치를 파일:줄로. 학습자: 시험 출력과 DB 집계(학습자 실행 결과) |
| 이해 질문 | 예측: "두 탭에서 마지막 1개를 동시에 사면?" · "락을 커밋 전에 풀면 어떤 일이 생기나요?" |
| 사람이 할 일 | 동시 요청·부하 시험 실행(개발용 DB에서만) |
| 클론이면 | 원본에서 품절·수량 제한 안내 화면만 본다. 원본에 수량 한정 상품이 없으면 이 step은 건너뜀(서비스에 없음, [../review.md](../review.md)) |
| 앞 step | `impl-flow`(결제가 있으면 `commerce-payment`) |

### commerce-refund — 취소·환불 (큰)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 결제 뒤 취소는 결제사 취소 API와 우리 DB 상태·재고 복구가 함께 맞아야 한다. 하나만 되면 돈과 기록이 어긋난다 |
| 배우기 | 결제 취소 API, 부분 취소, 취소도 두 번 오지 않게(멱등성 키), 재고 되돌리기. 재료: [결제 취소](https://docs.tosspayments.com/guides/v2/cancel-payment), [멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key) |
| 처음 쓰는 기초 | `idempotency`(이미 확인했으면 건너뜀), `db-transaction` |
| 맡길 것 | 취소 서버 액션, 재고 복구, 시험. 사양에 "결제완료 주문만 취소 가능", "같은 취소 두 번 → 결제사 취소 호출 1회", "취소 실패면 주문 상태 그대로"를 완료 기준으로 |
| 학습자가 할 것 | 취소 가능 조건·부분 취소 여부 결정(PRD·ADR), 결과 확인 |
| 정본 산출물 | PR, 상태 전이도에 취소 상태 |
| 완료 기준 | 결제완료 주문 취소 → 주문 `취소`·재고 복구 · 남의 주문 취소 거절 · 같은 취소 두 번에도 결제사 취소 1회 · 취소 실패 화면 |
| 검증 | 튜터: 상태 조건·멱등성 키 위치. 학습자: 취소 두 번 실험 결과와 DB 집계 |
| 이해 질문 | "결제사 취소는 됐는데 우리 DB 저장이 실패하면 어떻게 알아채고 맞출까요?" |
| 사람이 할 일 | 테스트 결제·취소 실행 |
| 클론이면 | 원본의 취소·환불 안내 화면은 로그인 뒤라 학습자 동의·가린 캡처로([../rules.md](../rules.md)) |
| 앞 step | `commerce-payment` |

## 새로 필요한 기초

- `payment-flow` — 결제 요청·승인 흐름 — https://docs.tosspayments.com/guides/v2/get-started/payment-flow
- `idempotency` — 멱등성(같은 요청을 여러 번 해도 한 번과 같은 결과) — https://docs.tosspayments.com/reference/using-api/idempotency-key
- `webhook-signature` — 웹훅 서명 검증 — https://docs.tosspayments.com/guides/v2/webhook
- `server-only-secret` — 서버에만 두는 비밀 값·환경 변수 — https://nextjs.org/docs/app/guides/data-security
- `db-transaction` — 트랜잭션 — https://www.postgresql.org/docs/current/tutorial-transactions.html
- `row-lock` — 행 잠금(`FOR UPDATE`) — https://www.postgresql.org/docs/current/explicit-locking.html
- `concurrency-test` — 동시 요청·부하 시험 — https://grafana.com/docs/k6/latest/
- `hmac` — 메시지 서명(HMAC) 계산 — https://nodejs.org/api/crypto.html

## 대표 서비스 원문

- 토스페이먼츠 결제위젯 연동(금액 서버 저장·비교, 10분 승인): https://docs.tosspayments.com/guides/v2/payment-widget/integration
- 토스페이먼츠 웹훅(재전송·서명·재확인): https://docs.tosspayments.com/guides/v2/webhook
- 토스페이먼츠 멱등키: https://docs.tosspayments.com/reference/using-api/idempotency-key
- 컬리 분산 락(동시 요청 시험 79개): https://helloworld.kurly.com/blog/distributed-redisson-lock/
- 컬리 쿠폰·가격 변동 사례: https://helloworld.kurly.com/blog/%EC%BF%A0%ED%8F%B0%EA%B3%BC-%ED%95%A0%EC%9D%B8%EC%9C%BC%EB%A1%9C-%EC%95%9E%EB%8B%A4%EB%A6%AC%EC%82%B4-%ED%95%98%EB%82%98-%EB%8D%94-%ED%8C%90%EB%A7%A4%ED%95%9C-%EC%9D%B4%EC%95%BC%EA%B8%B0/
- 컬리 주문 모니터링: https://helloworld.kurly.com/blog/order-monitoring-service/
- Shopify 결제 시스템(멱등성 키·대사): https://shopify.engineering/building-resilient-payment-systems
- Shopify BFCM 준비(부하 시험·Game Day): https://shopify.engineering/bfcm-readiness-2025
- Amazon 단계 배포·자동 롤백: https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments
- Etsy 비난 없는 회고 진행 안내서(PDF): https://extfiles.etsy.com/DebriefingFacilitationGuide.pdf
- 오늘의집 지표·실험 플랫폼: https://www.bucketplace.com/post/2026-02-06-%EC%8B%A0%EB%A2%B0%ED%95%A0-%EC%88%98-%EC%9E%88%EB%8A%94-%EB%A9%94%ED%8A%B8%EB%A6%AD%EA%B3%BC-%EC%8B%A4%ED%97%98-%ED%94%8C%EB%9E%AB%ED%8F%BC/

## 확인하지 못한 것

- 토스페이먼츠 웹훅 서명의 계산 방법("웹훅 헤더" 절)은 읽지 않았다. 학습자가 구현할 때 그 절을 직접 연다.
- 토스페이먼츠 **테스트 환경**에서도 웹훅이 서명 헤더와 함께 오는지는 확인 못 함.
- 오늘의집 글의 숫자, Amazon·Shopify BFCM 글의 숫자는 원문 대조를 하지 않아 이 팩에 넣지 않았다.
- 무신사·29CM·쿠팡 기술 블로그는 열리지 않았다(`ecommerce.md`). 대표 서비스 예로 이름만 든다.
