# B2B SaaS

회사·팀(조직)이 함께 쓰고 돈을 내는 도구(협업·업무 관리·고객 관리). 한 서비스 안에 여러 조직의 데이터가 함께 있으므로 "다른 조직 데이터는 절대 안 보임", "역할대로만", "구독 상태대로 접근"이 핵심이다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 조직(워크스페이스) 만들기, 멤버 초대, 역할(관리자·멤버·게스트), 함께 쓰는 문서·할 일, 요금제와 구독 상태 |
| 대표 서비스 예 | 국내: 채널톡, 토스페이먼츠 자동결제를 쓰는 구독 서비스 / 해외: Linear, Notion, Slack, Figma |
| 작은 프로젝트 예 | 흐름 2개: ① 조직 만들기 → 멤버 초대 → 초대 수락 ② 조직 안에서 할 일 만들기·고치기(역할대로) |
| 큰 프로젝트 예 | 위 + 팀별 접근 범위, 게스트, 요금제·구독 상태(체험·정상·연체·해지)와 접근 제한, 감사 기록, 운영 지표 |
| 핵심 위험 한 줄 | 주소의 id만 바꾸면 다른 회사 데이터가 보이고, 멤버가 관리자 일을 하고, 돈을 안 내도 계속 쓴다 |
| 이런 사람에게 맞음 | 업무 도구를 만드는 프론트엔드·풀스택 개발자, 권한·요금제를 설계하는 기획자, 설정·관리 화면을 설계하는 디자이너 |

## 핵심 흐름

조직 만들기 → 초대 → 역할 → 협업 → 구독 → 갱신·실패·취소

역할표는 학습자가 PRD에 정한다. Linear의 역할을 참고 예로 든다([Linear 멤버와 역할](https://linear.app/docs/members-roles)).

| Linear 예 | 공개된 규칙 |
|---|---|
| 팀 오너만 하는 일 | 팀 삭제, 팀 비공개 전환, 상위 팀 바꾸기 |
| 게스트 | 팀 오너가 될 수 없음, 게스트 추가는 팀 오너만 |
| 정지된 멤버 | 모든 접근을 잃음 |

구독 상태는 Stripe 구독 상태를 시작점으로 쓴다([Stripe 구독 개요](https://docs.stripe.com/billing/subscriptions/overview)). 첫 결제가 필요한 구독은 `incomplete` 로 시작해 결제하면 `active`, 체험이면 `trialing`, 갱신 결제가 실패하면 `past_due`, 재시도가 끝나면 설정에 따라 `past_due` 유지·`unpaid`·`canceled` 가 된다.

```mermaid
stateDiagram-v2
    [*] --> 체험: 체험으로 시작
    [*] --> 결제대기: 바로 유료(첫 결제 전)
    체험 --> 정상: 체험 끝·결제 성공
    결제대기 --> 정상: 첫 결제 성공
    정상 --> 연체: 갱신 결제 실패
    연체 --> 정상: 다시 결제 성공
    연체 --> 정지: 재시도 끝(미납)
    정상 --> 해지: 해지 요청(기간 끝)
    연체 --> 해지: 재시도 끝(해지 설정)
    정지 --> 정상: 결제 성공
```

- 상태마다 무엇을 열고 닫을지는 학습자가 PRD에 표로 정한다. Stripe 문서는 `invoice.paid` 를 받고 구독이 `active` 면 접근을 열 수 있다고 한다([Stripe 구독 웹훅](https://docs.stripe.com/billing/subscriptions/webhooks)). 제안: 체험·정상은 전부, 연체는 전부 + 경고 배너(유예 기간은 PRD), 정지·해지는 읽기만.

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다. **조직 데이터가 담긴 모든 행에 `org_id` 를 둔다.** 모든 조회·수정은 "요청한 사람이 그 `org_id` 의 멤버인가"부터 확인한다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `orgs` | 이름, 만든 사람 | `id` = 조직 ID | — |
| `memberships` | 조직, 사용자, **역할**(관리자·멤버·게스트) — (조직, 사용자) 고유 | `org_id`, `user_id` | 활성·정지 |
| `invites` | 조직, 받을 이메일, 역할, 토큰(고유), 만료 시각 | `org_id`, 만든 사람(관리자만) | 대기·수락·만료·취소 |
| `projects`(팀·공간) | 이름, 공개 범위(조직 전체·멤버만) | `org_id` | — |
| `tasks`(또는 문서) | 제목, 내용, 담당자 | `org_id`, `project_id` | 할 일·진행·끝 |
| `subscriptions` | 조직, 요금제, 현재 기간 끝, 결제 수단 참조 | `org_id`(관리자만 바꿈) | 체험·결제대기·정상·연체·정지·해지 |
| `billing_events` | 조직, 이벤트 종류, 중복을 가리는 값(고유), 받은 시각 | `org_id` | 처리함·무시함 |
| `audit_logs`(큰) | 조직, 누가, 무엇을, 대상, 시각 | `org_id`(관리자만 읽음) | — |

- Notion은 데이터를 워크스페이스 ID로 나눠 저장한다(행마다 워크스페이스를 가리키는 값을 둠 — 성능을 위한 샤딩 글이다, [Notion 샤딩 글](https://www.notion.com/blog/sharding-postgres-at-notion)). 학습자 규모에서는 같은 생각을 "모든 행에 `org_id`"로 쓴다. 다른 조직 데이터를 막는 것은 `org_id` 열이 아니라 **모든 요청의 멤버십 검사**다.
- (선택) PostgreSQL 행 수준 보안(RLS)으로 DB에서 한 번 더 막을 수 있다([행 보안 정책](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)). 쓰면 ADR로 남긴다.

## 필수 시험

### b2b-tenant — 다른 조직 데이터 조회 불가

- **무엇을**: 조직 B 멤버가 조직 A의 프로젝트·할 일 id로 읽기·고치기·지우기를 요청하면 거절되고(403 또는 404 — 규칙은 ADR), 목록 조회에는 조직 A 데이터가 한 줄도 섞이지 않는다.
- **왜**: 원칙 3. OWASP는 모든 요청에서 권한을 확인하고 기본은 거부하라고 하며, id를 바꿔 남의 객체를 여는 취약점(IDOR)을 따로 다룬다([OWASP 인가](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [IDOR 막기](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)).
- **어떻게**:
  1. Playwright 흐름(학습자가 실행): 조직 A·B와 시험 계정을 만들고, B 계정으로 A의 할 일 상세 주소를 직접 열기, A의 할 일 id로 수정 요청 보내기(`page.request`) → 거절. B의 목록 화면과 목록 API 응답에 A 데이터가 없음.
  2. 튜터 확인: 조직 데이터를 읽거나 바꾸는 서버 코드 전부에 멤버십 검사가 있는지 파일:줄 표(조회 함수에 `org_id` 조건만 있고 그 `org_id` 를 화면에서 받아 쓰면 🔧 — 화면에서 온 조직 ID를 믿지 않음).
- **통과해야 할 step**: `b2b-org`

### b2b-role — 역할 밖 행동 거절

- **무엇을**: PRD 역할표의 칸마다(역할 × 행동) 허용·거절이 표대로다. 예: 멤버가 다른 사람 역할 바꾸기·조직 삭제·요금제 바꾸기 → 거절, 게스트가 허락받지 않은 프로젝트 열기 → 거절, 정지된 멤버 → 모든 요청 거절.
- **왜**: 원칙 3. Linear는 팀 삭제·비공개 전환·상위 팀 변경을 팀 오너만 하게 하고 게스트의 범위를 따로 둔다([Linear 멤버와 역할](https://linear.app/docs/members-roles)).
- **어떻게**:
  1. Vitest 단위: 권한 판정 함수(역할, 행동, 대상) → 허용/거절을 PRD 역할표 전체로 표 시험(`test.each`). 표에 없는 조합은 거절.
  2. Playwright 흐름(학습자가 실행): 관리자·멤버·게스트 계정으로 대표 행동 3개씩 실제 요청.
- **통과해야 할 step**: `b2b-org`

### b2b-subscription-access — 구독 상태별 접근(결제 실패 시 회수)

- **무엇을**: 구독 상태가 PRD 접근표대로 서버에서 적용된다. 예: `정지`·`해지` 조직의 쓰기 요청 → 거절(화면에도 안내), `연체` → 쓰기는 되고 경고 배너. 결제 이벤트가 두 번 와도 상태 변경은 한 번, 순서가 뒤바뀌어 와도 최종 상태가 맞다.
- **왜**: 원칙 3·4. Stripe 상태 정의([구독 개요](https://docs.stripe.com/billing/subscriptions/overview))와 웹훅으로 접근을 여닫는 안내([구독 웹훅](https://docs.stripe.com/billing/subscriptions/webhooks)).
- **어떻게**:
  1. Vitest 단위: 접근 판정 함수(구독 상태, 행동) 표 시험. 결제 이벤트 처리 함수에 같은 이벤트 두 번·순서 뒤바뀐 두 이벤트(먼저 일어난 것이 늦게 도착)를 넣어 최종 상태 확인.
  2. 학습자가 직접 실행: "가짜 결제 처리기"(아래 학습용)로 조직을 `연체` → `정지` 로 바꾼 뒤 그 조직 멤버로 할 일 만들기 요청 → 거절, 화면 안내 확인.
- **통과해야 할 step**: `b2b-billing`

## 볼 지표

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 활성 조직 수 | 7일 안에 멤버 2명 이상이 무언가를 만든 조직 | 정지·해지 조직 수 |
| 초대 수락률 | 수락 ÷ 보낸 초대(만료 제외 기간 같게) | 초대 만료 비율 |
| 체험 → 유료 전환율 | 정상 ÷ 체험 끝난 조직 | 해지율 |
| 결제 실패 뒤 복구율 | 연체 → 정상 ÷ 연체 | 정지 수 |

- Linear·Notion·Slack 원문에서 활성 조직·전환 같은 제품 지표 수치는 찾지 못했다. 위 지표는 학습용 제안이다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 실청구(카드 정기 결제) | **가짜 결제 처리기**: 관리자 전용 개발 화면이나 스크립트로 "결제 성공·실패·재시도 끝" 이벤트를 만들어 `billing_events` 로 넣고, 실제와 같은 처리 함수가 상태를 바꾼다. 시험 결제를 붙이고 싶으면 아래 둘 중 하나 — 결제는 이커머스 팩 [`commerce-payment`](commerce.md#commerce-payment--결제웹훅) 방식 |
| 토스페이먼츠 자동결제 | 리스크 검토·추가 계약 뒤 쓸 수 있고, 결제 주기 승인은 가맹점이 직접 스케줄링한다([자동결제 이해하기](https://docs.tosspayments.com/guides/v2/billing)). 계약 없이 시험할 수 있는지는 학습자가 개발자센터에서 확인 |
| Stripe 구독 | Stripe 테스트 환경과 시간 가속(test clocks)으로 갱신·실패를 재현할 수 있다([Test clocks](https://docs.stripe.com/billing/testing/test-clocks)). 한국에서 계정을 만들 수 있는지는 확인 못 함 |
| SSO·SCIM·대규모 감사 | 하지 않음. (큰) 감사 기록 표까지 |
| 샤딩·무중단 이전 | 하지 않음. `org_id` 와 인덱스까지 |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: **역할표**(역할 × 행동 허용/거절), 초대 규칙(누가·유효 기간·한 번만), 요금제와 **구독 상태별 접근표**, 연체 유예 기간, 해지 뒤 데이터 보관 기간, 마지막 관리자가 나가려 할 때.
- ADR로 정할 것: 다른 조직 자원 요청에 403과 404 중 무엇(존재 여부를 숨길지), 멤버십 검사를 어디에 둘지(공통 함수 하나), RLS를 쓸지, 결제 방식(가짜 처리기 / 토스 / Stripe).

### 2 디자인
- 꼭 그릴 상태 화면: 조직 없음(첫 조직 만들기), 초대 보냄·만료·이미 멤버, 권한 없음 안내, 게스트에게 보이는 화면, 체험 남은 날, 연체 경고 배너, 정지(읽기만) 안내, 요금제 바꾸기, 조직 바꾸기(여러 조직 소속일 때).
- 설정·관리 화면은 데이터 표가 많다. GitHub Primer는 로딩·빈 상태·폼 같은 UI 패턴과 검색·필터·생성·삭제 같은 시나리오 패턴을 문서로 둔다([Primer 시작](https://primer.style/product/getting-started/)).

### 3 구현
- `impl-db`: 조직 데이터 표마다 `org_id` 와 인덱스.
- `impl-auth`: 로그인 + 멤버십·역할 검사 공통 함수. 도메인 step `b2b-org` 가 여기에 이어진다.
- 도메인 step `b2b-org` → `b2b-billing` → (큰) `b2b-audit`.
- `impl-api`(큰): 다른 조직 자원은 ADR대로 403/404, 역할 밖은 403, 정지 조직 쓰기는 PRD대로 — 응답 규칙 표에.

### 4 배포
- `deploy-first`: 시험 조직 2개·역할별 시험 계정으로 배포 주소에서 `b2b-tenant` 를 한 번 더(운영 DB 아님, 미리보기 DB에서).
- 가짜 결제 처리기 화면은 운영 배포에서 꺼지게(환경 변수로) — 켜진 채 배포되면 누구나 결제 상태를 바꿀 수 있다.

### 5 운영
- `ops-metric`: 위 "볼 지표"에서 하나 + 가드레일 하나.
- `ops-incident`(큰): 공개된 장애 회고 예로 [Slack 2022-02-22 장애](https://slack.engineering/slacks-incident-on-2-22-22/)를 읽는다.

### 6 회고
- 케이스 스터디에 "역할표와 접근표를 어떻게 정했고, 어느 시험으로 증명했나"를 넣는다.

## 도메인 step

### b2b-org — 조직·초대·역할

| 칸 | 내용 |
|---|---|
| 규모 | 작은(조직·초대·관리자/멤버) · 큰(+ 게스트·프로젝트별 범위·정지) |
| 왜 | B2B 서비스의 모든 데이터는 조직에 속한다. 멤버십·역할 검사가 한 곳이라도 빠지면 다른 회사 데이터가 샌다 |
| 배우기 | 조직 ID와 멤버십, 역할표를 판정 함수 하나로, 모든 서버 코드가 그 함수를 거치게, 초대 토큰(고유·만료·한 번만). 재료: [Linear 멤버와 역할](https://linear.app/docs/members-roles), [OWASP 인가](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [Next.js 인증 가이드](https://nextjs.org/docs/app/guides/authentication), [Notion 샤딩 글](https://www.notion.com/blog/sharding-postgres-at-notion)(워크스페이스 ID로 나누는 예) |
| 처음 쓰는 기초 | `multi-tenant`, `role-check`, `invite-token`, `row-level-security`(쓰기로 했으면) |
| 맡길 것 | 조직 만들기·초대·수락, 멤버십·역할 판정 공통 함수와 표 시험. 사양에 PRD 역할표를 그대로 붙이고 `b2b-tenant`·`b2b-role` 을 완료 기준으로, "화면에서 받은 `org_id` 를 그대로 믿지 말 것"을 하지 말 것에 |
| 학습자가 할 것 | 역할표·초대 규칙 결정(PRD), 403/404 결정(ADR), 서버 코드 전부의 검사 위치 표를 직접 채워 보기 |
| 정본 산출물 | PR, `docs/data-model.md`(모든 조직 데이터 표에 `org_id`) |
| 완료 기준 | 조직 만들기 → 초대 → 수락 → 협업 · `b2b-tenant` 통과 · `b2b-role` 통과 · 초대 토큰 만료·재사용 거절 · 마지막 관리자는 나가거나 강등될 수 없음 |
| 검증 | 튜터: 조직 데이터를 다루는 서버 코드 전부의 검사 위치를 파일:줄 표로, `npm test`. 학습자: 두 조직·역할별 계정 흐름 시험 결과 |
| 이해 질문 | 예측: "조직 B 사람이 조직 A 할 일 주소를 그대로 열면?" · "조회에 `WHERE org_id = ?` 가 있는데도 왜 멤버십 검사가 따로 필요한가요?" |
| 사람이 할 일 | 시험 계정·시험 조직 만들기, 초대 메일을 보낸다면 메일 서비스 가입 |
| 클론이면 | 원본의 조직 설정·멤버 화면은 로그인 뒤라 학습자 동의·가린 캡처로 구조만([../rules.md](../rules.md)) |
| 앞 step | `impl-auth`, `plan-data` |

### b2b-billing — 구독 상태와 접근

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 작은 프로젝트도 PRD에 유료 요금제가 있으면 |
| 왜 | 결제는 한 번이 아니라 매달 일어나고 실패한다. 상태가 바뀔 때 접근을 서버에서 여닫지 않으면 돈을 안 내도 쓰고, 낸 사람이 막힌다 |
| 배우기 | 구독 상태표, 상태별 접근표, 결제 이벤트는 두 번·순서 바뀌어 올 수 있음, 이벤트 기록으로 중복 거르기. 재료: [Stripe 구독 개요](https://docs.stripe.com/billing/subscriptions/overview), [Stripe 구독 웹훅](https://docs.stripe.com/billing/subscriptions/webhooks), [Stripe 멱등 요청](https://docs.stripe.com/api/idempotent_requests), [토스페이먼츠 자동결제](https://docs.tosspayments.com/guides/v2/billing) |
| 처음 쓰는 기초 | `state-machine`, `idempotency`, `webhook-signature`(실제 결제사를 붙이면) |
| 맡길 것 | 구독 상태 처리 함수, 접근 판정 함수, 가짜 결제 처리기, 배너·안내 화면, 시험. 사양에 PRD 접근표와 `b2b-subscription-access` 를 완료 기준으로 |
| 학습자가 할 것 | 접근표·유예 기간 결정(PRD), 결제 방식 결정(ADR), 가짜 처리기로 상태를 하나씩 바꿔 보기 |
| 정본 산출물 | PR, `docs/data-model.md` 의 구독 상태 전이도 |
| 완료 기준 | 체험 → 정상 → 연체 → 정지/해지 흐름이 상태표대로 · `b2b-subscription-access` 통과 · 관리자만 요금제 바꿈 · 가짜 결제 처리기가 운영 배포에서 꺼짐 · 실제 결제사를 붙였다면 이커머스 팩 `commerce-webhook` 통과 |
| 검증 | 튜터: 접근 판정이 서버 코드에 있는지(화면 숨김만이면 🔧), `npm test`. 학습자: 상태별 요청 결과 |
| 이해 질문 | "'결제 실패' 이벤트가 '결제 성공' 이벤트보다 늦게 도착하면 상태가 어떻게 되나요? 무엇으로 순서를 판단했나요?" |
| 사람이 할 일 | 결제사를 붙이면 가입·테스트 키 발급([../rules.md](../rules.md)) |
| 클론이면 | 원본의 요금제 화면(공개)까지만 본다. 결제 버튼은 누르지 않는다 |
| 앞 step | `b2b-org` (실제 결제를 붙이면 `commerce-payment`) |

### b2b-audit — 감사 기록 (큰)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 조직 관리자는 "누가 언제 무엇을 바꿨나"를 알아야 한다. 권한 변경·삭제는 나중에 되짚을 수 있어야 한다 |
| 배우기 | 남길 행동 고르기(역할 변경·멤버 정지·삭제·요금제 변경), 고치거나 지우지 않는 기록, 관리자만 읽기. Linear는 감사 로그 접근을 워크스페이스 Owner 역할(Enterprise 요금제)에 둔다([Linear 멤버와 역할](https://linear.app/docs/members-roles)) |
| 처음 쓰는 기초 | `append-only-log` |
| 맡길 것 | 기록 함수와 관리자 화면. 사양에 "기록 표에는 수정·삭제 코드가 없음", "관리자가 아니면 읽기 거절"을 완료 기준으로 |
| 학습자가 할 것 | 남길 행동 목록 결정, 기록에 개인정보를 얼마나 넣을지 결정 |
| 정본 산출물 | PR |
| 완료 기준 | PRD 목록의 행동마다 기록 · 다른 조직 기록 안 보임 · 관리자 아니면 거절 · 기록을 바꾸는 서버 코드 없음 |
| 검증 | 튜터: 기록 호출 위치와 수정·삭제 코드가 없는지. 학습자: 역할 바꾸기 뒤 기록 화면 |
| 이해 질문 | "기록에 이메일 주소를 그대로 남기면 어떤 문제가 생길 수 있나요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본에 감사 기록 화면이 없거나 볼 수 없으면 건너뜀(서비스에 없음) |
| 앞 step | `b2b-org` |

## 새로 필요한 기초

- `multi-tenant` — 여러 조직이 한 서비스를 쓰는 구조(조직 ID·멤버십) — https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
- `role-check` — 역할별 권한 검사(서버에서, 기본은 거부) — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- `invite-token` — 초대 토큰(고유·만료·한 번만) — https://nodejs.org/api/crypto.html
- `row-level-security` — PostgreSQL 행 수준 보안(선택) — https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- `state-machine` — 상태 전이표 — https://techblog.woowahan.com/19491/
- `idempotency` — 멱등성 — https://docs.stripe.com/api/idempotent_requests
- `webhook-signature` — 웹훅 서명 검증 — https://docs.tosspayments.com/guides/v2/webhook
- `append-only-log` — 고치지 않고 쌓기만 하는 기록 — https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## 대표 서비스 원문

- Linear 멤버와 역할: https://linear.app/docs/members-roles
- Linear 방법론(짧은 스펙·작은 이슈): https://linear.app/method/introduction
- Stripe 구독 개요(상태): https://docs.stripe.com/billing/subscriptions/overview
- Stripe 구독 웹훅(접근 여닫기): https://docs.stripe.com/billing/subscriptions/webhooks
- Stripe 시간 가속 시험: https://docs.stripe.com/billing/testing/test-clocks
- Stripe 멱등성 글: https://stripe.com/blog/idempotency
- 토스페이먼츠 자동결제(빌링): https://docs.tosspayments.com/guides/v2/billing
- Notion 샤딩(워크스페이스 ID로 나눔, 성능 목적): https://www.notion.com/blog/sharding-postgres-at-notion
- Slack 2022-02-22 장애 회고: https://slack.engineering/slacks-incident-on-2-22-22/
- Slack CI/CD 단계별 시험: https://slack.engineering/balancing-safety-and-velocity-in-ci-cd-at-slack/
- Figma AI 보안 리뷰(2주간 정밀도 70%를 넘긴 뒤 개발자에게 공개): https://www.figma.com/blog/how-figma-stays-ahead-of-vulnerabilities-with-agents/
- GitHub Primer 시작: https://primer.style/product/getting-started/
- Atlassian 접근성: https://atlassian.design/foundations/accessibility

## 확인하지 못한 것

- 초대·온보딩 흐름 자체를 설명한 회사 원문은 찾지 못했다(Linear 역할 문서에도 없음). 초대 토큰 규칙은 학습용 제안이다.
- 감사 로그의 항목·보관 기간은 확인 못 함(Linear 역할 문서의 한 줄뿐).
- Stripe 계정을 한국에서 만들 수 있는지, 토스페이먼츠 자동결제를 계약 없이 테스트 환경에서 쓸 수 있는지는 확인 못 함. 그래서 기본은 가짜 결제 처리기로 둔다.
- 구독 상태별 접근표의 "제안"(연체는 경고만, 정지·해지는 읽기만)은 Stripe 상태 정의에서 끌어낸 제안이고, 회사가 이렇게 한다고 확인한 것이 아니다.
- `state-machine` 기초 링크는 공식 문서가 아니라 우아한형제들 글이다.
- Slack 장애 회고 글은 열리는 것만 확인하고 내용은 원문 대조하지 않았다.
