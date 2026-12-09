# 도메인 팩 원문 대조 기록 (Claude가 직접 열어 확인)

2026-12-09. `curl` 로 원문 HTML을 받아 글자만 꺼낸 뒤 해당 문장을 찾아 읽었다(요약 도구를 거치지 않음). 도메인 팩(`plugins/uiux-tutor/skills/tutor/domains/`)에 쓴 숫자·사례는 이 파일과 [verify-notes.md](verify-notes.md)에 있는 것만이다.

## 이커머스·결제
- https://docs.tosspayments.com/guides/v2/payment-widget/integration (200): 결제 요청 전에 orderId·amount를 서버에 임시 저장, 결제 요청 완료 뒤 10분 안에 승인해야 함(지나면 NOT_FOUND_PAYMENT_SESSION) — 맞음.
- https://docs.tosspayments.com/guides/v2/webhook (200): 10초 안에 200 응답, 실패하면 최대 7회(최초 전송부터 3일 19시간 뒤까지) 재전송, 모든 웹훅 이벤트에 서명 헤더 `tosspayments-webhook-signature`, 서명 검증 실패면 거부, `tosspayments-webhook-transmission-time` 이 수신 시각과 5분 넘게 차이 나면 처리하지 않기를 권장, 결제 웹훅은 서명 검증 뒤에도 결제 조회 API로 금액·상태 재확인 — 맞음. 서명 계산 방법은 "웹훅 이벤트 - 웹훅 헤더" 문서로 넘김(그 문서는 읽지 않음).
- https://docs.tosspayments.com/reference/using-api/idempotency-key (200): 요청 헤더 `Idempotency-Key`, 최대 300자, 처음 요청한 날부터 15일 유효, 같은 요청이 두 번 와도 첫 응답과 같은 응답 — 새로 확인.
- https://docs.tosspayments.com/guides/v2/billing (200): 자동결제는 리스크 검토·추가 계약 뒤 사용, 결제 주기에 따른 승인은 가맹점이 직접 스케줄링, 구독 취소는 다음 결제일에 승인 API를 부르지 않으면 됨, 빌링키 삭제 API — 맞음(b2b-saas.md 와 같음).
- https://helloworld.kurly.com/blog/distributed-redisson-lock/ (200): 쿠폰 100개에 100명 동시 요청, 락 없으면 남은 쿠폰 79개, 락은 트랜잭션 커밋 뒤에 풀어야 함(재고 10개 예시로 설명) — 맞음.
- https://helloworld.kurly.com/blog/쿠폰과-할인으로-앞다리살-하나-더-판매한-이야기/ (200): 주문서 단계와 결제 단계 사이에 상품 가격이 바뀌어(30,080원 → 28,930원) 쿠폰 사용 조건이 깨짐, traceId로 호출 기록을 찾음 — 맞음. 조사 파일의 "약 6분"은 원문 로그 시각(22:05:07, 22:12:51)과 맞지 않음 → 다름, 시간 숫자는 쓰지 않음.
- https://shopify.engineering/building-resilient-payment-systems (200): 결제 시도마다 고유한 멱등성 키, 키는 다시 시도할 수 있는 기간 동안 고유해야 하며 보통 24시간 이하, 결제 파트너 기록과 대사(reconciliation) — 맞음.
- https://docs.stripe.com/api/idempotent_requests (200): 같은 작업을 두 번 하지 않고 안전하게 다시 시도하려고 멱등성 지원, 키는 24시간 이상 지나면 지울 수 있음, 같은 키에 다른 파라미터면 오류 — 새로 확인.

## 마켓플레이스
- https://careers.daangn.com/blog/post/interview-trust-safety-team/ (200): 검수·게시 뒤 모니터링·신고·이의신청 기준을 정함, "AI와 함께 검수, 모니터링, 이의신청 절차를 설계", AI 에이전트와 함께 공고·신고·활동 이력을 살핌, 막는 대신 수정 요청을 보내고 AI가 질문·선택지를 만듦, 노쇼는 "신고만으로 제재하면 억울한 유저가 생길 수 있어" 먼저 약속잡기 기록을 만듦, 신분증·본인 명의 계좌·얼굴 인증을 마치면 배지 — 대체로 맞음. 조사 파일의 "정책상 명확한 신고를 AI 에이전트가 1차 검토"는 원문에서 그 문장을 찾지 못함 → 다름, 쓰지 않음.
- https://careers.daangn.com/blog/post/당근-채팅팀-채용-비전-문화/ (200): 개인 연락처 공유가 망설여져 채팅창에서 전화번호 교환 없이 통화하는 당근전화를 만듦, 개발자 3명이 개발부터 지표 설정까지 3주 만에 검증 — 맞음.
- https://careers.daangn.com/blog/post/당근-실험-문화-pm-데이터/ (200): 광고 구좌 확장 실험에서 주요 지표·보조 지표·가드레일 지표를 두고 중고거래 재방문 경험을 해치지 않는지 확인 — 맞음.
- https://engineering.mercari.com/en/blog/entry/20221222-fraud-how-do-we-handle-it (200): 피싱으로 인증 코드를 중계해 접근한 경우 안심 결제 기능으로 구매 한도를 0엔으로 바꾸고, 한도를 올리려면 SMS 인증을 다시 해야 함 — 맞음.

## 예약·티켓·펀딩
- https://techblog.woowahan.com/2631/ (200): 사용자당 카드 2개 제한이 한 건씩 요청하면 지켜지지만 동시 20건 요청에서 한 사용자에게 20개가 생김 → 분산락 적용 — 맞음.
- https://techblog.woowahan.com/10795/ (200): 쿠폰 그룹 행에 `SELECT … FOR UPDATE`(비관적 락), `CountDownLatch` 로 동시 요청을 보내 성공·실패 수를 셈, 낙관적 락은 실패 때 직접 다시 시도해야 함 — 맞음.
- https://discover.ticketmaster.com.au/guide-to/ticketmasters-guide-to-smart-queue-15286 (200): 차례가 오면 10분 동안 자리를 잡아 줌 — 맞음.
- https://discover.ticketmaster.com/how-ticketmaster-queue-works/ (200): 대기열은 봇을 막는 가상 줄, 새로고침하면 봇으로 표시돼 쫓겨날 수 있음 — 맞음. 조사 파일의 "동시에 쇼핑하는 인원을 수백 명으로 제한"은 이 쪽에서 찾지 못함 → 쓰지 않음.
- https://help.kickstarter.com/hc/en-us/articles/115005126434 (200): 후원할 때 카드 승인만 하고 프로젝트가 성공하면 청구, 결제 실패 시 7일 안에 고쳐야 하고 그동안 48시간마다 메일 — 맞음.
- https://docs.channel.io/tumblbug/ko/articles/프로젝트-후원은-무엇인가요-4ffebff2 (200): 목표 금액을 달성한 경우에만 종료일 다음 날부터 7일간 결제, 무산되면 결제 예약 취소 — 맞음.
- https://airbnb.tech/infrastructure/skipper-building-airbnbs-embedded-workflow-engine/ (200): 동작이 드물게 두 번 이상 실행될 수 있으니(at-least-once) 멱등이어야 함, 오류 때 보상(compensation) — 맞음.

## 콘텐츠·커뮤니티
- https://blog.youtube/inside-youtube/policy-development-at-youtube/ (200): 새 정책 집행은 사람과 머신러닝이 함께, 가장 경험 많은 모더레이터부터 시작해 넓힘, 같은 기간 560만 개 이상 삭제·약 27만 1천 건 항소·약 2만 9천 건 복구, VVR 0.10~0.11% — 맞음.
- https://support.google.com/transparencyreport/answer/9209072?hl=en (200): 위반이면 삭제·제한하고 이메일로 알리며 항소 기회를 줌(개인정보 사유 삭제는 예외), 항소는 다시 검토해 최종 결정 — 맞음.
- https://policy.pinterest.com/en/enforcement (200): 자동·수동·하이브리드(사람이 위반으로 판정하면 자동 시스템이 비슷한 것까지 넓힘), 항소는 제품 안·도움말·알림 메일 링크로, 한 결정에 대한 항소 횟수를 제한할 수 있음, 삭제 대신 노출 제한(올린 사람과 직접 링크로만 보임) — 맞음.
- https://www.kakaocorp.com/page/detail/8795?lang=KOR (200): 2020년 2월 신고 항목에 '차별/혐오' 추가, '덮어두기'·'접기' 기능 신설, 3월 신고 건수 약 2배·삭제 65% 증가 — 맞음.
- https://navercorp.com/story/storyDetail?seq=32284 (200): 2019년 4월 AI로 악성 댓글을 찾아 자동 숨김하는 클린봇 — 맞음. 조사 파일의 "클린봇이 숨긴 댓글" 안내 문구는 이번에 그 문장을 찾지 않음(확인 못 함).
- https://discord.com/blog/building-delightful-notifications-using-ml (200): 알림마다 버릴지 보낼지, 보내면 어느 채널로 보낼지 정하는 결정 장치를 가운데 둠 — 맞음.
- https://canary.discord.com/blog/discord-patch-notes-february-3-2025 (200): @everyone으로 2천만 명에게 15분 안에 알림 — 맞음(팩에는 쓰지 않음).

## B2B SaaS
- https://linear.app/docs/members-roles (200): 게스트는 팀 오너가 될 수 없음, 팀 삭제·비공개 전환·상위 팀 변경은 팀 오너만, 게스트 추가는 팀 오너만, 정지된 사용자는 접근을 잃음, Free 요금제는 모두 Admin — 맞음.
- https://docs.stripe.com/billing/subscriptions/overview (200): 첫 결제가 필요한 구독은 incomplete → 결제하면 active, 23시간 안에 안 내면 incomplete_expired, 체험은 trialing, 갱신 결제 실패면 past_due, 재시도가 끝나면 설정에 따라 past_due 유지·unpaid·canceled — 맞음.
- https://docs.stripe.com/billing/subscriptions/webhooks (200): invoice.paid 를 받고 구독이 active 면 접근을 열 수 있음 — 맞음.
- https://docs.stripe.com/billing/testing/test-clocks (200): 열림 확인(본문 숫자는 쓰지 않음).
- https://www.notion.com/blog/sharding-postgres-at-notion (200): 480개 논리 샤드·32개 물리 DB, 워크스페이스 ID를 파티션 키로 — 맞음(성능용 샤딩 글. 조직 격리 근거로 쓰지 않음).
- https://www.figma.com/blog/how-figma-stays-ahead-of-vulnerabilities-with-agents/ (200): 2주 기간 정밀도 70%를 넘을 때까지 개발자용 PR 댓글을 보류, 한 달 안에 80% — 맞음(verify-notes.md 와 같음).
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (200): 기본은 거부(Deny by Default), 모든 요청에서 권한 확인 — 맞음.
- https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html (200): 남의 객체를 id로 직접 여는 취약점(IDOR) 문서 — 열림 확인.

## 핀테크
- https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html (200): 로그인·비밀번호 재설정·찾기에서 아이디·비밀번호가 틀렸든, 계정이 없든, 잠겼든 같은 일반 오류 문구, 가입에도 같은 방식 / 재인증을 거는 때: 수상한 로그인·IP 변경·기기 등록, 비밀번호 재설정·민감 정보 변경 뒤, 위험이 큰 행동 — 맞음.
- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html (200): 권한이 바뀌면 세션 ID 갱신, HttpOnly 속성(스크립트가 쿠키를 못 읽게) — 맞음.
- https://docs.stripe.com/currencies (200): 금액은 통화의 최소 단위로(10 USD → 1000, 10 JPY → 10), KRW는 소수 없는 통화 목록에 있음 — 맞음. 조사 파일의 "KRW 최소 50"은 최소 금액 표가 글자로 풀리며 줄이 어긋나 확인 못 함 → 쓰지 않음.
- https://stripe.com/blog/idempotency (200): 멱등성 키, 지수 백오프, 무작위 지터 — 맞음.
- https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents (200): 심각도 critical·major·minor·trivial, 가능하면 처음 15분 안에 정함(정할 때까지 봇이 15분마다 알림), 일부 고객만 영향받아도 상태 페이지를 적극 씀(덜 믿음직해 보일 위험을 알고도 투명성을 기본으로) — 맞음.
- https://monzo.com/blog/2019/09/08/why-monzo-wasnt-working-on-july-29th/ (200): 13:33 공개 상태 페이지 갱신, 앱 배너로도 보임 — 맞음.
- https://toss.tech/article/terms (200): 기존 화면 전환율 약 90%였지만 사용성 테스트에서 대부분 설명을 건너뛰고 버튼만 누름, 누르는 횟수가 4번에서 8번으로 늘었는데 전환율 4.6%p 상승, 한 문장씩 나눈 앞선 안은 기존보다 전환율이 낮았음 — 맞음.
- https://toss.tech/article/qa_hotfix (200): 핫픽스를 "고칠지 말지부터 판단하는 일"로 봄, 흔한 심각도 규칙만으로는 부족했음, 흩어진 핫픽스 기록을 한 틀(버전·증상·원인·원인 종류·고친 것·막을 방법)로 모아 누구나 보게 함, 크래시 재현 경로 정리에 Claude 스킬 사용 — 맞음.
- https://corp.banksalad.com/blog/tech/how-banksalad-safely-deploys-mobile-app/ (200): 이틀간 점진적 배포로 전체의 약 5%만 자동 업데이트, 지표와 특이 고객 문의를 보고 전체 배포 — 맞음.

## 실시간 관제
- https://techblog.woowahan.com/2547/ (200): 이벤트가 유실될 때 미수신 이벤트를 한꺼번에 받으면 잘못된 데이터가 반영될 수 있어 재전송 대신 2분에 1번 현재 데이터를 방송하고 화면은 목록을 다시 불러옴, 화면에 보이는 행만 그리기가 성능에 가장 큰 도움 — 맞음.
- https://techblog.woowahan.com/19491/ (200): 배달 로봇 상태 유휴 → 픽업지로 이동 중 → 물품 적재 대기 → 물품 적재 중 → 전달지로 이동 중 → 전달 대기 → 전달 중 → 유휴, 현재 상태가 맞지 않으면 이벤트가 아무 변화도 일으키지 않음 — 맞음.
- https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc (200): 상태(이동중·정지·충전중·점검중·에러·비상정지), 비상정지는 실제 로봇의 물리 버튼으로 걸린 상태, CPU 95% 이상 노랑·배터리 5% 이하 빨강, 통신 상태 정상·끊어짐, 이동 중 적재함을 임의로 열지 않도록 점검중·비상정지 상태에서만 적재함 조작 — 맞음.
- https://waymo.com/blog/2024/05/fleet-response/ (200): 차와 원격 지원은 질문·답변으로 소통, 차가 언제나 운전을 통제하고 원격 지원의 입력을 평가해 스스로 결정 — 맞음.
- https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events (200): `retry` 필드는 연결이 끊겼을 때 다시 연결하기 전 기다리는 시간(밀리초) — 맞음.
- https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming (200): 긴 작업 = 화면 스레드를 50ms 이상 붙잡는 작업, 입력 지연·끊기는 스크롤의 원인 — 맞음.
- https://web.dev/articles/inp (200): INP 200ms 이하 좋음, 500ms 넘으면 나쁨 — 맞음.

## 열리지 않음 (이번 확인)
- https://tech.kakaopay.com/post/multi-agent-ai-code-reviewer-jorgit/ — 응답 없음(시간 초과). 팩에 넣지 않음.
- https://www.uber.com/us/en/blog/atg-dataviz/ — 406. 팩에 넣지 않음.
- https://developer.mozilla.org/ko/docs/Web/API/EventSource — 404. 영어판(en-US) 주소를 씀.

## 팩 작성 중 더 확인한 것
- https://blog.youtube/inside-youtube/policy-development-at-youtube/ (200): 위반 조회율 0.10~0.11%는 "올해 7~9월" 기간 값 — 맞음(content.md 에 기간을 '7~9월 석 달'로 적음).
- https://toss.im/tossfeed/article/uxwriter-interview (200): Writing Principle은 여러 시안 A/B 테스트에서 쌓인 결과로 정의, 컴포넌트별 라이팅 규칙을 TDS 안에 심음 — 맞음.
- https://primer.style/product/getting-started/ (200): UI 패턴(Empty states·Loading·Forms 등)과 Scenario 패턴(Create·Delete·Filter·Search 등) 목록 — 맞음.
- https://policy.pinterest.com/en/enforcement (200): 노출 제한 시 올린 사람과 직접 링크로는 보이지만 검색·홈 피드·추천에는 안 나옴, 하이브리드는 사람이 위반 판정하면 자동이 비슷한 것까지 넓힘, 항소 횟수 제한 가능 — 맞음.
- https://linear.app/docs/members-roles (200): 감사 로그 접근은 워크스페이스 Owner(Owner 역할은 Enterprise 요금제) — 맞음.
- https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents (200): 소수 고객만 영향받아도 상태 페이지를 적극 사용, 덜 믿음직해 보일 위험을 알지만 투명성을 기본으로 — 맞음.
- https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html (200): 계정이 있을 때만 해시 비교하면 응답 시간이 달라져 없는 아이디와 틀린 비밀번호를 구별할 수 있음, 같은 처리를 거치면 비슷한 응답 시간 — 맞음. 같은 문서의 "Require Re-authentication for Sensitive Features": 비밀번호·이메일 같은 민감한 계정 정보 변경 전 현재 자격 증명 요구 — 맞음.
- https://www.kakaomobility.com/contents/taxi-dispatch (200): 대기 15초 뒤 배차 전 취소율 급상승, 15초→18초 9.8%→28.8% — 맞음(회사 집계).
- 7개 팩 안의 링크 109개 전부 200 (이번 확인).
- https://support.google.com/transparencyreport/answer/9209072 의 "항소는 다시 검토해 최종 결정" 문장은 이번에 찾지 않음 — 팩에서 뺌.
