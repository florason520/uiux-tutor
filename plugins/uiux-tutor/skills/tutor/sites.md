# 사이트 추천과 분야별 지식

## 추천하는 법

학습자가 따라 만들 사이트가 없으면 아래 분야에서 **서로 다른 분야의 사이트 3개**를 고르고, 각각 한 줄 이유를 붙여 보여 준다. 처음 하는 학습자에게는 로그인 없이 볼 수 있는 화면이 많은 사이트가 좋다.

- 추천하기 **전에** 후보마다 이용약관 페이지**만** 읽는다. 사이트 화면은 열지 않는다([rules.md](rules.md) "저작권").
- 자동 접근 금지 조항이 없는 사이트를 먼저 고른다. 조항이 있는 사이트를 추천할 때는 "원본은 내가 찍은 캡처로 봐요"라고 함께 적는다.

```
1. ○○ (이커머스) — 상품 목록 → 상세 → 장바구니 → 주문서까지 쇼핑의 기본 흐름을 다 만들어 봐요. (원본은 캡처로 봐요)
2. ○○ (콘텐츠) — 글 목록 → 상세 → 좋아요·댓글을 만들고 무한 스크롤을 배워요.
3. ○○ (예약) — …
마음에 드는 번호나 다른 사이트 이름을 말해 주세요.
```

학습자가 처음부터 사이트를 말했으면 그 사이트의 약관부터 읽는다. 그다음은 [teach.md](teach.md) 2번(사이트 확인과 문서).

## 분야

"처음 나오는 지식"은 그 분야 기능을 만들다 닿는 때에 [teach.md](teach.md) 4번 "설명" 모양으로 가르친다. 기능명세서의 "이걸 만들려면 배울 것"에도 넣는다. 회사 사례를 말할 때는 링크를 붙인다.

### 이커머스
- 사이트 예: 컬리, 오늘의집, 무신사 / Shopify 상점, Amazon
- 흐름 예: 상품 목록 → 상세 → 장바구니 → 주문서 → 결제(원하면, PG사 테스트 환경) → 주문 완료
- 처음 나오는 지식:
  - 결제 금액은 서버가 정한다 — 화면에서 보낸 금액을 믿지 않고 서버에 저장한 금액과 비교한다([토스페이먼츠 결제위젯](https://docs.tosspayments.com/guides/v2/payment-widget/integration))
  - 같은 요청 두 번 막기(멱등키) — 버튼을 두 번 눌러도 한 번만 처리([토스페이먼츠 멱등키](https://docs.tosspayments.com/reference/using-api/idempotency-key), [Shopify](https://shopify.engineering/building-resilient-payment-systems))
  - 재고와 동시 요청 — 여러 사람이 마지막 1개를 동시에 사도 하나만 팔리게([컬리](https://helloworld.kurly.com/blog/distributed-redisson-lock/))

### 마켓플레이스
- 사이트 예: 당근, 번개장터 / Mercari, Vinted
- 흐름 예: 물건 목록 → 상세 → 물건 올리기 → 내 글 고치기·지우기
- 처음 나오는 지식:
  - 내 것만 고치기 — 화면에서 버튼을 숨기는 것으로는 부족하고, 서버가 글쓴이인지 확인한다
  - 연락처 지키기 — 다른 사람에게 보내는 응답에 전화번호·이메일을 넣지 않는다([당근 채팅팀](https://careers.daangn.com/blog/post/%EB%8B%B9%EA%B7%BC-%EC%B1%84%ED%8C%85%ED%8C%80-%EC%B1%84%EC%9A%A9-%EB%B9%84%EC%A0%84-%EB%AC%B8%ED%99%94/))
  - 신고와 처리 단계 — 접수 → 검토 → 숨김·수정 요청 → 이의신청([당근 T&S](https://careers.daangn.com/blog/post/interview-trust-safety-team/))

### 예약·펀딩
- 사이트 예: 텀블벅, 와디즈, NOL 티켓 / Airbnb, Kickstarter
- 흐름 예: 목록 → 상세 → 날짜·좌석·후원 단계 고르기 → 확인 화면
- 처음 나오는 지식:
  - 대기열과, 차례가 오면 정해진 시간 동안 자리를 잡아 두기([Ticketmaster](https://discover.ticketmaster.com.au/guide-to/ticketmasters-guide-to-smart-queue-15286))
  - 동시에 몰려도 남은 수량보다 많이 팔지 않기([우아한형제들](https://techblog.woowahan.com/2631/))
  - 펀딩은 마감 뒤에 결제([텀블벅](https://docs.channel.io/tumblbug/ko/articles/%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%ED%9B%84%EC%9B%90%EC%9D%80-%EB%AC%B4%EC%97%87%EC%9D%B8%EA%B0%80%EC%9A%94-4ffebff2))

### 콘텐츠·커뮤니티
- 사이트 예: 브런치, 벨로그 / Pinterest, YouTube
- 흐름 예: 피드 → 글 상세 → 좋아요·댓글 → 글쓰기
- 처음 나오는 지식:
  - 무한 스크롤과 페이지 나누기
  - 신고 → 숨김 → 작성자에게 알림 → 항소([YouTube](https://support.google.com/transparencyreport/answer/9209072?hl=en), [Pinterest](https://policy.pinterest.com/en/enforcement))
  - 알림이 쏟아지지 않게 묶기([Discord](https://discord.com/blog/building-delightful-notifications-using-ml))

### B2B SaaS
- 사이트 예: Linear, Notion, Slack (가입 뒤에 보이는 화면이 많아 처음에는 어렵다)
- 흐름 예: 워크스페이스 만들기 → 멤버 초대 → 할 일 만들기·고치기
- 처음 나오는 지식:
  - 다른 조직 데이터는 절대 안 보이게 — 주소의 id만 바꿔도 막혀야 한다
  - 역할(관리자·멤버·게스트)대로만 할 수 있게([Linear](https://linear.app/docs/members-roles))
  - 구독 상태대로 접근([Stripe](https://docs.stripe.com/billing/subscriptions/overview))

### 핀테크
- 사이트 예: 토스, 뱅크샐러드 / Wise, Monzo (실제 송금은 만들지 않고 화면과 흐름만)
- 흐름 예: 가입·로그인 → 금액 입력 → 확인 → 결과 화면
- 처음 나오는 지식:
  - 오류 문구로 가입 여부를 드러내지 않기, 민감한 일 전에 다시 인증([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html))
  - 금액은 소수 대신 정수(원 단위)로([Stripe](https://docs.stripe.com/currencies))
  - 알아듣기 쉬운 안내 문구([토스 약관 화면](https://toss.tech/article/terms))

### 실시간 관제
- 사이트 예: 공개 화면이 거의 없어 클론보다는 가짜 데이터로 만든다(배민 로봇 관제·카카오 T 배차 같은 화면을 글로 보고)
- 흐름 예: 기기 목록이 실시간으로 바뀜 → 끊기면 표시 → 다시 연결
- 처음 나오는 지식:
  - 실시간 전달(웹소켓 등)과 끊김 표시
  - 늦게 온 옛 데이터가 새 데이터를 덮지 않게
  - 많이 바뀌어도 화면이 멈추지 않게 보이는 것만 그리기([배민 BROS](https://techblog.woowahan.com/2547/))
