# 콘텐츠·커뮤니티

사용자가 글·사진·댓글을 올리고 서로 반응하는 도메인(커뮤니티·블로그·리뷰·뉴스 댓글). 올라온 것을 모두 믿을 수 없으므로 "자동 필터 + 사람 검토", "신고 → 통지 → 항소"가 핵심이다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 글·사진 올리기, 피드·검색, 좋아요·댓글, 알림, 신고와 숨김·항소 |
| 대표 서비스 예 | 국내: 네이버 뉴스 댓글(클린봇), 다음·카카오 뉴스 댓글 / 해외: YouTube, Pinterest, Discord |
| 작은 프로젝트 예 | 흐름 2개: ① 글 쓰기 → 피드에 보임 → 댓글 ② 신고 → 숨김 → 작성자 통지 |
| 큰 프로젝트 예 | 위 + 항소와 복구, 금칙어·링크 규칙 자동 필터와 사람 검토 대기열, 알림(묶기·한도), 검색, 사용자가 직접 가리기·접기, 운영 지표 |
| 핵심 위험 한 줄 | 악성 글이 그대로 퍼지거나, 자동 필터가 멀쩡한 글을 지워도 되돌릴 길이 없거나, 알림이 쏟아져 사용자가 떠난다 |
| 이런 사람에게 맞음 | 커뮤니티 운영·정책에 관심 있는 기획자, 피드·무한 스크롤을 만드는 프론트엔드 개발자, 신고·가림 화면을 설계하는 디자이너 |

## 핵심 흐름

작성 → 피드·검색 → 반응·알림, 신고 → 통지 → 항소

```mermaid
stateDiagram-v2
    [*] --> 공개: 올림(자동 필터 통과)
    [*] --> 검토대기: 자동 필터에 걸림
    검토대기 --> 공개: 사람이 문제 없음 판정
    검토대기 --> 숨김: 사람이 위반 판정
    공개 --> 숨김: 신고 → 사람이 위반 판정
    숨김 --> 항소중: 작성자가 항소
    항소중 --> 공개: 다시 검토해 번복(복구)
    항소중 --> 숨김확정: 다시 검토해 유지
    숨김확정 --> [*]
```

- YouTube는 위반으로 지운 콘텐츠의 작성자에게 이메일로 알리고 항소할 수 있게 한다(개인정보 사유 삭제는 제외)([YouTube 집행 FAQ](https://support.google.com/transparencyreport/answer/9209072?hl=en)). 7~9월 석 달 동안 560만 개 이상을 지웠고 약 27만 1천 건의 항소 중 약 2만 9천 건을 복구했다고 공개했다([YouTube 정책 개발 글](https://blog.youtube/inside-youtube/policy-development-at-youtube/)). 자동·사람 판정이 틀릴 수 있어 복구 길이 필요하다.
- Pinterest는 삭제 말고 **노출 제한**(올린 사람과 직접 링크로만 보이고 추천되지 않음)도 쓴다([Pinterest 집행 방식](https://policy.pinterest.com/en/enforcement)). 학습자는 PRD에 숨김 종류(삭제·숨김·노출 제한)를 정한다.

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `posts` | 본문, 사진 경로, 만든 시각 | `author_id` | 공개·검토대기·숨김·항소중·숨김확정·삭제(작성자) |
| `comments` | 글, 본문 | `author_id` | 공개·검토대기·숨김 |
| `reactions` | 글, 사용자, 종류(좋아요 등) — (글, 사용자, 종류) 고유 | `user_id` | — |
| `reports` | 대상(글·댓글·사용자), 사유, 설명 | `reporter_id`, 처리는 운영자 역할만 | 접수·처리됨 |
| `moderation_actions` | 대상, 조치, **자동/사람** 구분, 규칙 이름 또는 처리한 운영자, 까닭, 시각 | `moderator_id`(사람일 때) | — |
| `appeals` | 대상, 항소 내용, 결과 | `author_id`(조치 받은 사람만) | 접수·번복·유지 |
| `notifications` | 받는 사람, 종류, 원인(글·댓글), 묶음 키, 읽음 | `recipient_id` | 안 읽음·읽음 |
| `user_mutes`(큰) | 가린 사람, 가려진 사람 | `user_id` | — |

- 자동 필터가 한 조치와 사람이 한 조치를 `moderation_actions` 에서 구분해야 "자동 처리 비율"과 "항소 뒤 복구 수"를 셀 수 있다.

## 필수 시험

### content-report-appeal — 신고 → 숨김 → 항소 → 복구 흐름

- **무엇을**: 신고된 글을 운영자가 숨기면 피드·검색·직접 주소에서 다른 사람에게 보이지 않고, 작성자에게 통지가 가고, 작성자가 항소하면 운영자가 다시 보고 복구할 수 있다. 상태는 PRD 상태표의 화살표로만 바뀐다.
- **왜**: 원칙 3·6. YouTube·Pinterest 모두 통지와 항소를 둔다([YouTube 집행 FAQ](https://support.google.com/transparencyreport/answer/9209072?hl=en), [Pinterest 집행 방식](https://policy.pinterest.com/en/enforcement)).
- **어떻게**:
  1. Vitest 단위: 상태 전이 함수에 (지금 상태, 조치, 요청한 사람 역할) 조합을 넣어 표에 있는 것만 통과.
  2. Playwright 흐름(학습자가 실행): 신고자·작성자·운영자 세 계정으로 `신고 → 숨김 → 통지 확인 → 항소 → 복구` 를 끝까지. 숨김 상태에서 신고자 계정으로 글 주소를 직접 열면 안 보이는지도 확인.
- **통과해야 할 step**: `content-report`

### content-filter-review — 자동 필터 + 사람 검토 자리

- **무엇을**: 자동 규칙(금칙어·링크 개수 등)에 걸린 글은 바로 지우지 않고 `검토대기` 로 가며, 운영자 대기열에 보이고, 사람이 공개/숨김을 정한다. 조치 기록에 "자동"과 규칙 이름이 남는다.
- **왜**: 원칙 6(자동과 사람을 섞고, 사람이 책임진다). YouTube는 새 정책 집행을 사람과 머신러닝이 함께 하고, Pinterest는 자동·수동·하이브리드(사람이 위반으로 판정하면 자동이 비슷한 것까지 넓힘)를 쓴다([YouTube 정책 개발 글](https://blog.youtube/inside-youtube/policy-development-at-youtube/), [Pinterest 집행 방식](https://policy.pinterest.com/en/enforcement)).
- **어떻게**:
  1. Vitest 단위: 필터 함수에 시험 문장 목록(걸려야 할 것·걸리면 안 되는 것 — 예: 금칙어가 단어 안에 들어간 멀쩡한 말)을 넣어 결과가 기대와 같은지. 놓친 것·잘못 잡은 것 개수를 기록.
  2. 학습자가 직접 실행: 금칙어가 든 글을 올리면 작성자에게 "검토 중" 안내, 다른 계정 피드에는 안 보임, 운영자 대기열에는 보임.
- **통과해야 할 step**: `content-filter`

### content-notify-flood — 알림 폭주 막기

- **무엇을**: 한 사람의 글에 짧은 시간 동안 반응·댓글이 많이 와도 받는 사람의 알림은 PRD 규칙대로 묶이거나(예: "외 23명") 한도에서 멈춘다. 같은 원인으로 같은 알림이 두 번 생기지 않는다.
- **왜**: 원칙 4. Discord는 알림마다 버릴지 보낼지, 보내면 어느 채널로 보낼지 정하는 결정 장치를 가운데 둔다([Discord 알림 글](https://discord.com/blog/building-delightful-notifications-using-ml)). 학습자 규모에서는 규칙(묶음 키·시간 창·한도)으로 같은 일을 한다.
- **어떻게**: Vitest 단위: 알림 만들기 함수에 같은 글에 대한 좋아요 100건(1분 안)을 넣고 → 받는 사람 알림이 규칙대로 1건(묶음)인지, 같은 좋아요 이벤트 두 번 → 1건인지. 시각은 `vi.useFakeTimers()` 로 옮긴다.
- **통과해야 할 step**: `content-notify`

## 볼 지표

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 신고 건수·처리 건수 | `reports`·`moderation_actions` 집계(기간 같게) | 처리 시간 |
| 항소 뒤 복구 비율 | 번복 ÷ 항소 — 높으면 판정 기준이나 필터가 틀림 | 신고 건수 |
| 자동 처리 비율 | 자동 조치 ÷ 전체 조치 | 항소 뒤 복구 비율 |
| 재방문 | 7일 안에 다시 온 사용자 비율 | 알림 끈 사용자 비율 |
| 글 쓰기 전환 | 글 쓴 사용자 ÷ 방문 사용자 | 신고 건수 |

- YouTube는 삭제 건수·항소 건수·복구 건수와 위반 조회율(전체 조회 중 위반 콘텐츠 조회 비율, 0.10~0.11%)을 낸다([YouTube 정책 개발 글](https://blog.youtube/inside-youtube/policy-development-at-youtube/)). 학습자는 위반 조회율 대신 신고·복구 건수로 시작한다(표본 검토 인력이 없으므로).
- 카카오는 신고 항목에 '차별/혐오'를 더하고 '덮어두기'·'접기'를 만든 뒤 신고·삭제 건수 변화를 공개했다([카카오 뉴스 댓글 개편](https://www.kakaocorp.com/page/detail/8795?lang=KOR)). 정책을 바꾸면 신고 건수가 늘 수도 있다 — 건수 하나로 좋고 나쁨을 판단하지 않는다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 추천 ML(임베딩·랭킹) | 규칙 정렬(최신순, 반응 수·시간 가중) |
| AI 악성 댓글 탐지(클린봇·세이프봇) | 금칙어·링크 개수 같은 규칙 필터 + 사람 검토 대기열. AI 분류를 붙이고 싶으면 그 결과도 "검토대기"로만 보낸다 |
| 해시로 같은 위반물 자동 차단, 수백 명 검토 인력 | 하지 않음. 학습자가 운영자 역할 |
| 수조 건 검색 색인 | DB `LIKE`·전문 검색(작게) |
| 푸시 알림 | 앱 안 알림 목록. (큰) 실시간이 필요하면 실시간 관제 팩 `realtime-stream` 방식(SSE) |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: 올리면 안 되는 것 목록, 신고 사유, **처리 상태표**(위 상태도), 숨김 종류(삭제·숨김·노출 제한), 통지 문구에 넣을 것(무엇이·왜·어떻게 항소), 항소 기한과 횟수 제한, 자동 필터 규칙 목록, 알림 종류와 묶기·한도 규칙.
- ADR로 정할 것: 자동 필터에 걸린 글을 바로 숨길지 검토대기로 둘지, 피드 정렬 규칙, 알림을 묶는 기준.

### 2 디자인
- 꼭 그릴 상태 화면: 빈 피드, 검색 결과 없음, "검토 중" 안내(작성자), 숨겨진 글 자리(다른 사람에게는 어떻게 보이나), 작성자 통지와 항소 화면, 항소 결과, 신고 완료, 사용자가 직접 가리기·접기, 알림 묶음("외 N명"), 이미지 불러오는 중 자리.
- 네이버는 AI가 악성 댓글을 찾아 자동으로 숨기고([네이버 클린봇](https://navercorp.com/story/storyDetail?seq=32284)), 카카오는 사용자가 직접 덮어두기·접기를 쓰게 했다. 숨김 화면은 "무엇이 왜 가려졌는지"를 알려야 한다.

### 3 구현
- `impl-auth`: 남의 글·댓글 수정·삭제 거절, 운영자 역할 검사.
- 도메인 step `content-report` → `content-filter` → `content-notify`.

### 4 배포
- `deploy-first`: 사진 올리기가 있으면 저장 위치·용량 제한을 확인한다(요금 조건은 그때 공식 문서로 — [../rules.md](../rules.md) 비용).

### 5 운영
- `ops-users`: 실제 사용자를 받으면 학습자가 운영자로 대기열을 처리한다. 사용자 글은 튜터가 보지 않고 학습자가 집계한 숫자만 본다([../rules.md](../rules.md)).
- `ops-metric`: 위 "볼 지표"에서 하나 + 가드레일 하나.

### 6 회고
- 케이스 스터디에 "자동 필터가 놓친 것·잘못 잡은 것"과 그에 따라 규칙을 어떻게 고쳤는지를 넣는다.

## 도메인 step

### content-report — 신고·숨김·통지·항소

| 칸 | 내용 |
|---|---|
| 규모 | 작은(신고 → 숨김 → 통지) · 큰(+ 항소·복구) |
| 왜 | 신고가 없으면 악성 글을 막을 길이 없고, 통지·항소가 없으면 잘못된 조치를 되돌릴 길이 없다 |
| 배우기 | 처리 상태표, 숨김이 피드·검색·직접 주소 모두에 걸리게, 통지 문구, 항소와 다시 검토. 재료: [YouTube 집행 FAQ](https://support.google.com/transparencyreport/answer/9209072?hl=en), [Pinterest 집행 방식](https://policy.pinterest.com/en/enforcement), [YouTube 정책 개발 글](https://blog.youtube/inside-youtube/policy-development-at-youtube/) |
| 처음 쓰는 기초 | `state-machine`, `role-check` |
| 맡길 것 | 신고 접수, 운영자 처리 화면, 통지, 항소, 상태 전이 함수와 시험. 사양에 PRD 상태표를 그대로 붙이고 `content-report-appeal` 을 완료 기준으로 |
| 학습자가 할 것 | 상태표·통지 문구 결정, 운영자로 처리해 보기 |
| 정본 산출물 | PR, `docs/data-model.md` 의 콘텐츠 상태 전이도 |
| 완료 기준 | `content-report-appeal` 통과(작은 프로젝트는 항소 부분을 건너뜀으로 둘 수 있음) · 숨긴 글이 피드·검색·직접 주소에서 다른 사람에게 안 보임 · 운영자가 아니면 처리 거절 · 조치마다 기록 |
| 검증 | 튜터: 전이 함수·역할 검사·숨김 조건이 들어간 조회 위치를 파일:줄로, `npm test`. 학습자: 세 계정 흐름 시험 결과 |
| 이해 질문 | "숨김을 화면에서만 처리하고 API는 그대로 두면 어떻게 뚫릴까요?" · "항소를 무제한으로 받으면 무엇이 문제인가요?" |
| 사람이 할 일 | 운영자 시험 계정 |
| 클론이면 | 원본의 신고 사유 목록·순서만 보고 실제로 신고하지 않는다([../rules.md](../rules.md)) |
| 앞 step | `impl-auth`, `plan-data` |

### content-filter — 자동 필터와 사람 검토 대기열

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 작은 프로젝트도 PRD에 자동 필터가 있으면 |
| 왜 | 양이 많은 것은 자동으로 거르되, 자동은 틀린다. 사람이 볼 자리가 없으면 멀쩡한 글이 사라진다 |
| 배우기 | 규칙 필터, 놓친 것·잘못 잡은 것 세기, 검토대기 상태, 운영자 대기열, 조치 기록의 자동/사람 구분. 재료: [Pinterest 집행 방식](https://policy.pinterest.com/en/enforcement), [네이버 클린봇](https://navercorp.com/story/storyDetail?seq=32284), [카카오 뉴스 댓글 개편](https://www.kakaocorp.com/page/detail/8795?lang=KOR) |
| 처음 쓰는 기초 | `regex-basic`, `false-positive` |
| 맡길 것 | 필터 함수와 시험 문장 목록, 대기열 화면. 사양에 `content-filter-review` 를 완료 기준으로, "걸린 글을 지우지 말 것"을 하지 말 것에 |
| 학습자가 할 것 | 규칙 목록 결정, 시험 문장 30개 이상 만들기(걸려야 할 것 · 걸리면 안 되는 것), 결과 표 기록 |
| 정본 산출물 | PR, 저장소 `docs/filter-rules.md`(규칙과 시험 결과: 놓친 것·잘못 잡은 것 수) |
| 완료 기준 | `content-filter-review` 통과 · 시험 문장 결과 표 · 운영자 대기열에서 공개/숨김 처리 · 조치 기록에 자동·규칙 이름 |
| 검증 | 튜터: `npm test`, 필터 결과 표 읽기. 학습자: 걸린 글의 작성자·다른 사람·운영자 화면 |
| 이해 질문 | "잘못 잡는 것을 0으로 만들면 놓치는 것은 어떻게 되나요? 어느 쪽을 더 줄일지 무엇으로 정하나요?" |
| 사람이 할 일 | 검토 기준 정하기 |
| 클론이면 | 원본에 자동 가림 표시(예: "숨긴 댓글" 안내)가 있으면 그 위치·문구 구조를 기준으로 |
| 앞 step | `content-report` |

### content-notify — 알림과 폭주 막기

| 칸 | 내용 |
|---|---|
| 규모 | 작은(알림 목록) · 큰(+ 묶기·한도·설정) |
| 왜 | 알림은 재방문을 부르지만, 쏟아지면 사용자가 알림을 끄거나 떠난다 |
| 배우기 | 알림을 만드는 곳을 한 함수로, 묶음 키(같은 글·같은 종류), 시간 창, 받는 사람별 한도, 같은 이벤트 두 번 막기(고유 제약), 알림 설정. 재료: [Discord 알림 글](https://discord.com/blog/building-delightful-notifications-using-ml) |
| 처음 쓰는 기초 | `idempotency`, `fake-timers` |
| 맡길 것 | 알림 만들기 함수, 알림 목록 화면, 시험. 사양에 `content-notify-flood` 를 완료 기준으로 |
| 학습자가 할 것 | 알림 종류·묶기·한도 규칙 결정(PRD), 시험 경우 목록 |
| 정본 산출물 | PR |
| 완료 기준 | 댓글·반응 → 알림 목록에 보임 · 읽음 처리 · `content-notify-flood` 통과 · 내가 한 행동으로 나에게 알림이 오지 않음 · (큰) 알림 설정 |
| 검증 | 튜터: `npm test`, 알림 생성 위치가 한 곳인지 |
| 이해 질문 | "좋아요를 눌렀다 취소했다 다시 누르면 알림이 몇 개 생겨야 하나요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본의 알림 목록 구성은 로그인 뒤라 학습자 동의·가린 캡처로 구조만([../rules.md](../rules.md)) |
| 앞 step | `impl-flow` |

## 새로 필요한 기초

- `state-machine` — 상태 전이표로 처리 절차 만들기 — https://techblog.woowahan.com/19491/
- `role-check` — 역할별 권한 검사(서버에서, 기본은 거부) — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- `regex-basic` — 정규식으로 글자 모양 찾기 — https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Regular_expressions
- `false-positive` — 놓친 것·잘못 잡은 것(정밀도·재현율) — https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
- `idempotency` — 멱등성 — https://docs.tosspayments.com/reference/using-api/idempotency-key
- `fake-timers` — 시험에서 시각 옮기기 — https://vitest.dev/guide/mocking/timers

## 대표 서비스 원문

- YouTube 정책 개발(사람+ML, 삭제·항소·복구 수, 위반 조회율): https://blog.youtube/inside-youtube/policy-development-at-youtube/
- YouTube 집행 FAQ(통지·항소): https://support.google.com/transparencyreport/answer/9209072?hl=en
- YouTube 추천 시스템: https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/
- Pinterest 집행 방식(자동·수동·하이브리드, 노출 제한, 항소 제한): https://policy.pinterest.com/en/enforcement
- Pinterest 투명성 보고서 2025 하반기: https://policy.pinterest.com/en/transparency-report-h2-2025
- 카카오 뉴스 댓글 개편('차별/혐오', 덮어두기·접기): https://www.kakaocorp.com/page/detail/8795?lang=KOR
- 카카오 세이프봇: https://www.kakaocorp.com/page/detail/9849?lang=KOR
- 네이버 클린봇 소개: https://navercorp.com/story/storyDetail?seq=32284
- 네이버 클린봇 3.0: https://navercorp.com/media/pressReleasesDetail?seq=34989
- Discord 알림 설계: https://discord.com/blog/building-delightful-notifications-using-ml
- Discord 모더레이션 방식: https://discord.com/safety/our-approach-to-content-moderation

## 확인하지 못한 것

- 카카오 세이프봇 수치, Pinterest 투명성 보고서 수치, YouTube 추천 글의 수치는 이번에 원문 대조하지 않아 넣지 않았다.
- 네이버 클린봇이 가린 댓글에 쓰는 안내 문구는 이번에 그 문장을 찾지 않았다(확인 못 함).
- 알림 폭주를 막는 구체 규칙(묶기 기준·한도 숫자)을 공개한 회사 원문은 찾지 못했다. Discord 글은 "버릴지 보낼지 정하는 결정 장치"까지다. 시험의 숫자는 학습자 PRD가 정한다.
- 한국 서비스의 신고 처리 절차(사람 검토 여부·기한)를 적은 원문은 찾지 못했다(`content.md`).
- `false-positive` 링크(Google 머신러닝 강좌)는 이번에 열리는지 확인했지만 한국어판 여부는 확인 못 함. `state-machine` 링크는 공식 문서가 아니라 우아한형제들 글이다.
