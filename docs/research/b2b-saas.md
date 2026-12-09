# B2B SaaS·협업 도구 도메인 조사 (회사 공개 원문 기준)

조사일: 2026-12-09. 아래 내용은 직접 열어 읽은 원문만 근거로 한다. 원문은 내 말로 요약했다. 읽지 못한 부분은 "확인 못 함"으로 적었다.

## 1. 단계별 표

| 단계 | 산출물·깊이 | 검증 | AI 활용(공개 내용) | 학습자가 재현 가능? | 출처 |
|---|---|---|---|---|---|
| 기획 | Linear: 프로젝트(책임자 1명 + 짧은 브리프), 짧은 스펙(왜·무엇·어떻게), 아주 작게 쪼갠 이슈(책임자 1명), 2주 사이클, 관리 가능한 크기의 백로그, 이니셔티브·마일스톤·변경 로그. 길고 무거운 문서보다 짧은 스펙을 권함. | 진행은 "실제 작업(코드·디자인 파일의 변경)"으로 잼. 작은 이슈 -> 작은 변경 -> 리뷰 쉬움. | Linear: 대화(Slack·Teams)를 이슈로 정리, 들어오는 이슈의 담당·라벨 제안, 프로젝트 업데이트 초안, 백로그 분석. 모든 에이전트 작업이 기록되고 사람이 개입 가능. (Linear 방법론 글 자체에는 AI 언급 없음) | 가능: 한 쪽짜리 스펙 + 작은 이슈 + 1주 사이클. 불가: 여러 팀 이니셔티브, 고객 요청 연동 | [L1] [L2] |
| 기획(결제) | Toss: 정기결제 흐름(빌링키 발급 -> 서버에 저장 -> 주기마다 승인 호출). Stripe: 구독 상태 표(trialing, active, incomplete, past_due, unpaid, canceled, paused 등)와 청구서·결제 의도 상태 대응표. | 상태 표를 기준으로 "어떤 상태에서 접근을 열고/닫는가"를 정함. | 공개 자료 없음(이 문서들에서는 확인 못 함). Stripe 문서 머리말에 에이전트용 skills·플러그인 안내가 있으나 내용은 읽지 않음 | 가능: 상태 전이표를 그리고 규칙을 글로 정하기. 불가: 실제 카드 결제·계약 심사(토스는 추가 계약과 리스크 검토 필요) | [S1] [T1] |
| 디자인 | GitHub Primer: 컴포넌트(Button, Dialog, DataTable 등), 토큰, React·Rails 가이드, Figma 라이브러리, 기초(색·글자·레이아웃), UI 패턴(로딩·빈 상태·폼), 시나리오 패턴(검색·필터·생성·삭제), 기여 절차. Atlassian: 접근성 기준(명암비 4.5:1·3:1, 키보드, 의미 있는 HTML, 모션 줄이기), 디자이너·개발자별 지침. | 접근성은 실제 장애가 있는 사용자의 사용, 여러 도구(예: Accessibility Insights) 병행. 컴포넌트를 쓰면 기본 접근성이 따라오지만 패턴·내용은 직접 점검. | Primer: 문서 메뉴에 "MCP server" 페이지가 있음(내용은 못 읽음). 그 외 공개 자료 없음 | 가능: 토큰·핵심 컴포넌트 6~8개 + 빈 상태·로딩·삭제 확인 패턴 + 명암비·키보드 점검. 불가: 장애 사용자 실사용 시험, 사내 기여 절차 | [P1] [A1] |
| 구현 | Stripe: 이벤트(웹훅) 기반 구현 - invoice.paid, invoice.payment_failed, customer.subscription.updated 등. 서명 검증, 환불·분쟁 이벤트도 처리. 멱등성 키로 재시도 안전하게. Notion: 워크스페이스 ID로 데이터를 나눈 구조(관련 테이블을 같은 곳에), 이중 쓰기·백필. Slack: PR은 작게, 맥락을 담아. Linear: 역할별 권한(Owner, Admin, Team owner, Member, Guest) | Stripe: 웹훅 재시도(실패 시 최대 3일), 순서가 보장되지 않으니 순서에 의존하지 말 것. Notion: 무작위 표본 비교, dark read(응답은 기존 데이터, 새 데이터는 몰래 읽어 비교), 마이그레이션과 검증을 서로 다른 사람이 구현. Slack: 병합 전 핵심 테스트, 병합 후 단계별 테스트. | Slack: AST 변환 + LLM으로 테스트 약 1만 5천 개 이전. LLM 단독 성공률 40~60%, 하이브리드로 20~30% 개선, 통과한 변환 기준 개발자 시간 22% 절감, 최종은 사람이 리뷰 후 병합. Figma: 모든 PR을 AI 에이전트가 리뷰(아래 운영 참고). Linear: 클라우드 코딩 에이전트가 diff를 내면 사람이 검토. | 가능: 역할·권한 검사, 웹훅 처리 흐름(모의 이벤트로), 멱등성, 조직 ID 필터 테스트. 불가: 샤딩·무중단 이전, 대규모 CI | [L3] [S2] [S3] [S4] [N1] [SL1] [SL2] [F1] |
| 배포 | Slack: 병합 전(핵심 1% 미만) / 병합 후(중간 중요도 10% 미만, 커밋마다) / 회귀(나머지, 2시간마다) 3단계. 같은 테스트 연속 2번 실패 시 경보, 원인 PR 특정. 장애 중에는 신규 배포 전부 중단. Notion: 읽기를 점진적으로 옮긴 뒤 최종 전환(계획 점검 5분). Stripe: 샌드박스에서 먼저, CI용 샌드박스를 개발용과 분리. | Slack 지표: 테스트 결과 대기(p95) 40% 이상 감소(18분 미만), PR당 불안정 테스트 비율 90% 이상 감소(5% 미만), 고객 보고 결함 의미 있는 증가 없음. Stripe: 시간 가속(test clock)으로 갱신·체험 종료·결제 실패 재현. | 공개 자료 없음(읽은 원문에서는 확인 못 함). Figma는 AI 리뷰를 정확도 기준을 넘은 뒤에야 개발자에게 공개함 [F1] | 가능: 작은 CI(린트·타입·테스트), 미리보기 배포, 기능 플래그, 샌드박스 결제. 불가: 단계별 대규모 테스트 체계, 당직·배포 지휘자 | [SL2] [N1] [S3] |
| 운영 | Slack 2022-02-22 장애 회고: 시간순 전개, 원인(여러 요인의 상호작용), 영향, 즉시 조치, 재발 방지, 교훈. 비난 없는 서술형. Slack: 불안정 테스트·실패 대응 채널과 당직. Figma: AI 리뷰 정확도·누락률·수정률 측정. | 장애 회고에서 원인 분석 + 재발 방지 항목. Figma: 지적의 유효 비율(처음 약 15%), 70%를 2주 넘기면 개발자에게 공개, 80%에서 머지 필수화. 누락률은 과거 실제 버그 커밋 66개로 측정. | Figma: Claude Code·Codex가 모든 PR 리뷰, 사람(보안 엔지니어)이 오탐 분류·정책 수립·이의 판단. 자동 수정도 사람 리뷰 후 병합. Slack: 에이전트 E2E 테스트 글이 검색에 보였으나 직접 열어 읽지 않음(확인 못 함). | 가능: 장애 회고 문서 쓰기(가상 장애), 지표 정의, 결제 실패 알림 시나리오. 불가: 실제 트래픽·당직·고객 데이터 | [SL4] [F1] [SL2] |

(채널톡: 기획·디자인·배포·구독에 대한 공개 원문은 확인 못 함. 기술 블로그 1편만 읽음 - 아래 참고)

## 2. B2B SaaS 도메인 팩

### 핵심 흐름
- 조직(워크스페이스) 만들기 -> 멤버 초대 -> 역할 배정 -> 팀·프로젝트 접근 범위 -> 협업(이슈·문서) -> 플랜 업그레이드(결제) -> 갱신·실패·취소.
- Linear 역할: Owner(결제·보안·감사 로그, Enterprise만), Admin, Team owner(Business 이상), Member, Guest(Business 이상, 명시된 팀만 접근). 팀은 워크스페이스 공개 / 팀 멤버만 공개로 나뉘고, 비공개 전환은 팀 오너만 가능. 멤버 정지 시 즉시 접근 상실. [L3]
- 구독: 만들기(incomplete) -> 첫 결제 성공(active) -> 갱신 실패(past_due) -> 재시도 후 canceled/unpaid(접근 회수). 체험(trialing) -> 체험 종료 3일 전 알림 -> 결제. [S1] [S2]
- 토스페이먼츠 방식: 빌링키 발급 후 가맹점이 주기마다 승인 API를 직접 호출(자체 스케줄러 제공 안 함). 구독 취소는 다음 결제일에 호출하지 않으면 되고 빌링키는 삭제 API로 지움. [T1]

### 데이터
- 조직 ID가 모든 데이터의 기준 키. Notion은 워크스페이스 ID로 샤딩해 관련 데이터를 한 곳에 모음. 파티션 키를 처음부터 기본 키에 넣었어야 했다는 회고. [N1]
- 구독 상태, 청구서, 결제 의도, 웹훅 이벤트 기록(중복·순서 뒤바뀜 대비), 권한(역할) 데이터, 감사 로그(Linear에서는 Owner 접근, 자세한 설명은 못 읽음). [S2] [L3]
- 토스: 빌링키는 다시 조회할 수 없으므로 발급 직후 구매자와 함께 저장. [T1]

### 꼭 다룰 위험
- 다른 조직 데이터 노출: Linear 문서가 게스트에게 열리는 연동 기능이 다른 팀 데이터를 보이게 할 수 있다고 주의. [L3] / Notion은 조직 키로 모든 쿼리를 좁힘. [N1]
- 권한 상승·삭제 권한: 팀 삭제·비공개 전환은 팀 오너만. [L3]
- 결제 실패 후 접근 처리: past_due는 알림, unpaid·canceled는 회수. 지연 결제수단(예: 계좌 출금)은 먼저 active가 되었다가 나중에 past_due가 될 수 있음. [S1]
- 웹훅: 서명 검증, 순서에 의존하지 않기, 응답 실패 시 재시도, invoice.created에 응답하지 않으면 청구서 확정이 최대 72시간 늦어짐. 환불·분쟁·사기 경고도 처리하지 않으면 대시보드를 봐야만 알 수 있음. [S2]
- 이중 청구: 네트워크 끊김 후 재시도 -> 멱등성 키. [S3]
- 연쇄 장애: 캐시가 가려주던 비싼 쿼리가 캐시 미스로 폭발, 재시도가 부하를 키움. [SL4]
- 너무 이른 최적화(샤딩 등). [N1]

### 볼 지표
- 이 문서들이 직접 말한 것: 테스트 대기 시간(p95)·불안정 테스트 비율 [SL2], AI 리뷰의 정확도·누락률·수정률 [F1], 시간 절감 비율 [SL1], 첫 결제 후 상태·결제 실패 이벤트 수(권장 모니터링 대상) [S2].
- 활성 사용자·이탈·전환 같은 제품 지표는 읽은 원문에서 직접 확인하지 못함(확인 못 함).

## 3. 공통 / 차이

### 회사끼리 공통
- 작게 쪼개기: 작은 이슈·작은 PR(Linear, Slack).
- 사람이 최종 책임: AI 결과는 사람이 검토 후 병합(Slack, Figma, Linear).
- 단계적 공개: 그림자 모드, dark read, 점진 전환(Figma, Notion, Slack).
- 실패를 가정한 설계: 재시도·멱등성·알림(Stripe, Slack).
- 측정 가능한 기준을 정해 놓고 넘을 때 다음 단계로(Figma 70%/80%, Slack p95).
- 접근성을 처음부터(Primer, Atlassian).

### 회사마다 다름
- 문서 깊이: Linear는 짧게, Stripe·Atlassian은 상세 참조 문서.
- AI 쓰는 자리: Linear(업무 흐름), Slack(테스트 이전), Figma(PR 리뷰·보안).
- 결제: Stripe는 구독·재시도·상태 전이를 대신 관리, 토스는 스케줄링·갱신 로직을 가맹점이 구현.
- 검증 방식: Stripe 시간 가속, Notion 표본 비교, Slack 단계별 테스트.

## 4. 출처

### 읽은 출처 (16)
- [L1] https://linear.app/method/introduction - 프로젝트·스펙·이슈·사이클·검증 원칙
- [L2] https://linear.app/ai - AI 에이전트 위치(이슈 정리, 코드 diff, 기록·개입)
- [L3] https://linear.app/docs/members-roles - 역할·팀 공개 범위·게스트 주의
- [S1] https://docs.stripe.com/billing/subscriptions/overview - 구독 수명주기·상태·결제 실패
- [S2] https://docs.stripe.com/billing/subscriptions/webhooks - 이벤트 목록·접근 제어·환불·분쟁
- [S3] https://stripe.com/blog/idempotency - 멱등성 키·백오프·지터
- [S4] https://docs.stripe.com/billing/testing/test-clocks - 시간 가속 시험·실패 카드·웹훅 시험·CI 샌드박스
- [T1] https://docs.tosspayments.com/guides/v2/billing - 빌링키·직접 스케줄링·계약 필요
- [P1] https://primer.style/product/getting-started/ - 컴포넌트·패턴·접근성·기여 절차·MCP 메뉴
- [A1] https://atlassian.design/foundations/accessibility - 접근성 기준·시험 방법
- [N1] https://www.notion.com/blog/sharding-postgres-at-notion - 워크스페이스 기준 샤딩·이중 쓰기·dark read
- [SL1] https://slack.engineering/balancing-old-tricks-with-new-feats-ai-powered-conversion-from-enzyme-to-react-testing-library-at-slack/ - AI 테스트 이전·검증·한계
- [SL2] https://slack.engineering/balancing-safety-and-velocity-in-ci-cd-at-slack/ - 단계별 테스트·지표·배포 중단 원칙
- [SL4] https://slack.engineering/slacks-incident-on-2-22-22/ - 장애 회고
- [F1] https://www.figma.com/blog/how-figma-stays-ahead-of-vulnerabilities-with-agents/ - AI PR 리뷰 정확도 기준·사람 역할
- [C1] https://docs.channel.io/tech-blog/ko/articles/tech-crm-marketing-clickhouse-16084dd4 - 채널톡 ClickHouse 도입(데이터 규모·한계·하이브리드). 테넌트 격리·롤아웃·검증 방법은 글에 없음

### 열리지 않았거나 본문을 읽지 못한 출처 (4)
- https://handbook.gitlab.com/handbook/product-development-flow/ - 404
- https://handbook.gitlab.com/handbook/engineering/infrastructure-platforms/incident-management/ - 열렸으나 본문 없이 메뉴만 반환(앞 10만 자)
- https://handbook.gitlab.com/handbook/product-development/how-we-work/product-development-flow/feature-flag-lifecycle/ - 메뉴만 반환(앞 20만 자). 뒤 3만 자는 안 읽음
- https://handbook.gitlab.com/handbook/product/product-processes/ - 메뉴만 반환(앞 10만 자)

GitLab 핸드북 페이지는 사이드바가 길어 본문을 못 얻었다. 검색 결과 요약에 기능 플래그·검증 단계 설명이 있었으나 출처 규칙상 쓰지 않았다. 다른 방법(원문 본문이 앞에 오는 주소 또는 사용자가 붙여넣기)이 필요하다.

### 빼기로 한 후보와 까닭
- GitLab 핸드북: 위 이유로 본문 확인 못 함. 후속 확인 필요(제품 개발 흐름, 롤아웃 계획, 장애 관리).
- 채널톡: 기술 블로그 1편만 읽음. 장애 공지(status.channel.io)는 검색 결과에 나왔으나 직접 열지 않음. 기획·디자인·배포·구독 관련 공개 자료는 확인 못 함.
- Figma 블로그의 다른 글, Slack의 에이전트 E2E 테스트 글, Slack 불안정 테스트 글, Stripe 엔지니어링 글 추가: 15개 안팎 제한과 시간 때문에 읽지 않음.
- 토스페이먼츠: 구독 서비스 구현 블로그, 결제 실패·재시도 정책 문서는 열지 못함. 읽은 페이지에는 실패 재시도 설명이 없었다.
- Atlassian 디자인 시스템 컴포넌트·토큰 문서, GitHub Primer 접근성·AI(MCP) 상세: 열지 않음.

## 5. 한계
- 기획·디자인 단계는 읽은 자료가 얇다(Linear 방법론 1편, Primer 시작 페이지, Atlassian 접근성 1편). PRD 형식·디자인 리뷰 규칙은 확인 못 함.
- 감사 기록은 Linear 역할 페이지의 한 줄 언급뿐이다. 감사 로그의 항목·보관 기간은 확인 못 함.
- 초대·온보딩 흐름 자체는 읽은 원문에 설명이 없다(Linear 역할 문서에도 없음).
- 웹페이지 읽기는 요약 도구를 거쳤다. 표의 숫자(70%, 80%, 22%, 40%, 90% 등)는 그 요약에 나온 값이며, 원문과 한 번 더 대조하지는 못했다.
