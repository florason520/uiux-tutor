# 실시간 관제

기기(로봇·차량·배달원·서버)의 위치와 상태를 화면에서 실시간으로 보고, 이상을 알리고, 필요하면 명령을 보내는 도메인. 학습자는 진짜 기기 대신 **가짜 데이터 발생기**로 시작한다. "끊김을 숨기지 않기", "오래된 데이터가 새 데이터를 덮지 않기", "많이 들어와도 화면이 멈추지 않기", "되돌릴 수 없는 명령은 조심"이 핵심이다.

## 추천할 때 보여 줄 소개

| 항목 | 내용 |
|---|---|
| 무엇을 만들게 되나 | 기기 목록·지도, 실시간 상태 갱신, 연결 끊김 표시, 이상 알림, 기기 상세와 이력, (큰) 명령 보내기와 기록 |
| 대표 서비스 예 | 국내: 배민 배달 로봇 관제·주문 중계(BROS), 네이버 ARC 로봇 관제 콘솔, 카카오 T 배차 / 해외: Waymo 원격 지원, Starship 배달 로봇, Foxglove·Formant 로봇 관제 |
| 작은 프로젝트 예 | 흐름 2개: ① 가짜 기기 20대 상태 목록이 실시간으로 바뀜 ② 연결이 끊기면 표시 → 다시 연결되면 전체 다시 받기 |
| 큰 프로젝트 예 | 위 + 지도, 기기 수백 대·초당 여러 번 갱신, 이상 알림(배터리·통신), 상태 이력, 상태에 따라 허용되는 명령과 확인·기록 |
| 핵심 위험 한 줄 | 끊겼는데 화면은 멀쩡해 보이고, 늦게 온 옛 데이터가 새 상태를 덮고, 갱신이 몰려 화면이 멈추고, 잘못된 순간에 명령이 나간다 |
| 이런 사람에게 맞음 | 대시보드·데이터 시각화·성능에 관심 있는 프론트엔드 개발자, 모빌리티·로봇·물류 쪽 진로, 관제 화면을 설계하는 디자이너 |

## 핵심 흐름

데이터 수집 → 실시간 전달 → 이상 표시·알림 → 명령·기록

기기 상태는 정해진 순서로만 바뀐다. 배민 배달 로봇은 유휴 → 픽업지로 이동 중 → 물품 적재 대기 → 물품 적재 중 → 전달지로 이동 중 → 전달 대기 → 전달 중 → 유휴로 돌고, 지금 상태와 맞지 않는 이벤트는 아무 변화도 일으키지 않는다([우아한형제들 로봇 상태 글](https://techblog.woowahan.com/19491/)).

```mermaid
stateDiagram-v2
    [*] --> 유휴
    유휴 --> 픽업이동: 배정
    픽업이동 --> 적재대기: 도착
    적재대기 --> 적재중: 적재 시작
    적재중 --> 전달이동: 적재 끝
    전달이동 --> 전달대기: 도착
    전달대기 --> 전달중: 수령 시작
    전달중 --> 유휴: 전달 끝
```

연결 상태는 기기 상태와 따로 본다. 네이버 ARC 콘솔은 로봇 상태(이동중·정지·충전중·점검중·에러·비상정지)와 통신 상태(정상·끊어짐)를 따로 보여 준다([ARC 로봇 모니터링](https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc)).

```mermaid
stateDiagram-v2
    direction LR
    [*] --> 연결중
    연결중 --> 연결됨: 첫 전체 데이터 받음
    연결됨 --> 끊김: 오류·서버 시간 제한
    끊김 --> 연결중: 다시 연결(기다린 뒤)
```

## 데이터 모델 초안

학습자가 1단계 `plan-data` 에서 **시작점으로 쓰는 초안**이다.

| 표 | 중요 열 | 소유자·권한 검사 열 | 상태 열 |
|---|---|---|---|
| `devices` | 이름, 종류, 마지막 위치, 배터리, **마지막으로 받은 순번 또는 시각**, 마지막 연락 시각 | 볼 수 있는 운영자·조직(`org_id` — 여러 조직이면 B2B SaaS 팩) | 기기 상태(위 상태표) |
| `device_events` | 기기, 순번(기기 안에서 늘어남), 기기가 잰 시각, 받은 시각, 내용 | — (서버만 씀) | — |
| `alerts` | 기기, 종류(배터리 낮음·통신 끊김·에러), 심각도, 시작·끝 시각 | 확인한 운영자 | 열림·확인함·닫힘 |
| `commands`(큰) | 기기, 명령 종류, 보낸 시각, 결과, **보낼 때의 기기 상태** | `operator_id`(명령 권한 역할만) | 보냄·성공·실패·거절 |

- `device_events` 는 고치지 않고 쌓는다. `devices` 는 "지금 상태" 한 줄이며, 받은 이벤트의 순번이 저장된 것보다 클 때만 바꾼다(`realtime-stale`).
- 기기가 많고 이벤트가 잦으면 `device_events` 가 금방 커진다. 보관 기간을 PRD에 정한다.

## 필수 시험

### realtime-reconnect — 끊김 표시와 다시 연결 뒤 전체 다시 받기

- **무엇을**: 서버 연결이 끊기면 화면에 "연결 끊김"과 마지막 갱신 시각이 보이고, 데이터는 "오래됨"으로 표시된다. 다시 연결되면 놓친 이벤트를 하나씩 되받는 대신 **현재 전체 상태**를 다시 받아 화면을 맞춘다.
- **왜**: 원칙 4. 배민 BROS는 이벤트가 유실됐을 때 못 받은 이벤트를 한꺼번에 받으면 잘못된 데이터가 반영될 수 있어, 재전송 대신 2분에 1번 현재 데이터를 방송하고 화면은 목록을 다시 불러오게 했다([BROS 글](https://techblog.woowahan.com/2547/)). SSE는 `retry` 필드로 다시 연결 전 기다릴 시간(밀리초)을 정한다([MDN SSE 사용](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)). Vercel Hobby 함수는 최대 300초라 그 뒤 연결이 끊긴다([Vercel 함수 제한](https://vercel.com/docs/functions/limitations)) — 끊김은 드문 일이 아니라 늘 일어나는 일이다.
- **어떻게**: Playwright 흐름(학습자가 실행).
  1. 화면을 연 뒤 `context.setOffline(true)` → "연결 끊김" 표시와 마지막 갱신 시각이 보임.
  2. 끊긴 동안 가짜 데이터 발생기가 상태를 바꿈.
  3. `context.setOffline(false)` → 정해진 시간 안에 "연결됨", 화면 값이 DB의 지금 상태와 같음.
  4. 튜터 확인: 다시 연결 처리에 전체 다시 받기가 있는지 파일:줄로.
- **통과해야 할 step**: `realtime-stream`

### realtime-stale — 오래된 데이터가 새 데이터를 덮지 않음

- **무엇을**: 같은 기기의 이벤트가 순서가 뒤바뀌어(순번 5가 6보다 늦게) 도착해도, 서버의 지금 상태와 화면은 순번 6의 값이다. 같은 이벤트가 두 번 와도 한 번만 반영된다.
- **왜**: 원칙 4. 위 BROS 글의 까닭(늦게·한꺼번에 온 이벤트가 잘못된 데이터를 반영). 로봇 상태 글처럼 상태에 맞지 않는 이벤트는 무시한다.
- **어떻게**: Vitest 단위.
  1. 상태 반영 함수에 (지금 상태, 이벤트) 를 넣어: 순번 큰 것 → 반영, 작거나 같은 것 → 무시, 같은 이벤트 두 번 → 한 번.
  2. 상태표에 없는 전이(예: 유휴 → 전달 중) → 무시하고 기록.
  3. 화면 쪽 합치기 함수(전체 다시 받은 목록 + 실시간 이벤트)에도 같은 시험.
- **통과해야 할 step**: `realtime-stream`

### realtime-render — 많은 갱신에도 화면이 멈추지 않음

- **무엇을**: 기기 수백 대가 초당 여러 번 바뀌어도 스크롤·클릭이 끊기지 않는다. 기준: 측정하는 동안 클릭에 대한 INP가 200ms 이하. 50ms 넘는 긴 작업은 느린 까닭을 찾는 데 쓴다.
- **왜**: 원칙 5(목표 숫자). MDN은 화면 스레드를 50ms 이상 붙잡는 작업을 긴 작업이라 하고 입력 지연·끊기는 스크롤의 원인으로 든다([PerformanceLongTaskTiming](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming)). web.dev는 INP 200ms 이하를 좋음, 500ms 넘으면 나쁨으로 둔다([INP](https://web.dev/articles/inp)). BROS는 화면에 보이는 행만 그리기가 성능에 가장 큰 도움이 됐다고 적었다([BROS 글](https://techblog.woowahan.com/2547/)).
- **어떻게**: 학습자가 직접 실행.
  1. 예측을 먼저 말한다.
  2. 가짜 데이터 발생기를 PRD 목표 규모(예: 500대·초당 2번)로 돌리고, Chrome 개발자 도구 Performance 패널로 10초 녹화하며 목록 스크롤·기기 클릭.
  3. 긴 작업 수와 가장 긴 것, 클릭 반응 시간을 기록. 고치기 전과 뒤를 같은 조건으로 비교(보이는 행만 그리기, 갱신 묶기).
- **통과해야 할 step**: `realtime-render`

### realtime-command — 되돌릴 수 없는 명령은 허용 상태·확인·기록

- **무엇을**: 명령마다 허용되는 기기 상태가 PRD 표에 있고, **서버가** 보낼 때의 상태로 판정한다. 허용 상태가 아니면 거절, 되돌릴 수 없는 명령은 확인 단계를 거치며, 모든 명령은 누가·언제·무엇을·그때 상태·결과로 기록된다.
- **왜**: 원칙 3·6. ARC 콘솔은 이동 중 적재함을 임의로 열지 않도록 점검중·비상정지 상태에서만 적재함을 조작하게 한다([ARC 로봇 모니터링](https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc)). Waymo 원격 지원은 질문에 답하는 방식이고, 운전은 언제나 차가 통제하며 원격 입력을 평가해 스스로 정한다([Waymo fleet response](https://waymo.com/blog/2024/05/fleet-response/)).
- **어떻게**:
  1. Vitest 단위: 명령 판정 함수에 (명령, 기기 상태, 운영자 역할) 조합을 PRD 표 전체로(`test.each`). 표에 없으면 거절.
  2. Playwright 흐름(학습자가 실행): 이동중 기기에 적재함 열기 → 버튼 비활성 + 서버에 직접 요청해도 거절, 점검중으로 바꾼 뒤 → 확인 창 → 성공, 명령 기록에 한 줄.
- **통과해야 할 step**: `realtime-command`

## 볼 지표

| 후보 | 재는 법 | 가드레일로 함께 볼 것 |
|---|---|---|
| 화면 지연 | 기기 측정 시각 → 화면 반영 시각(표본) | 긴 작업 수 |
| 끊김 시간 | 하루 동안 "연결 끊김" 상태였던 시간 합 | 다시 연결 횟수 |
| 알림 수 | 하루 알림 수, 그중 확인 없이 닫힌 수 | 놓친 이상(알림 없이 난 장애) |
| 알림 확인까지 걸린 시간 | 알림 시작 → 운영자 확인 | 알림 수 |
| 명령 실패·거절 비율 | 실패·거절 ÷ 보낸 명령 | — |

- 카카오모빌리티는 택시 호출 뒤 대기 시간이 15초를 넘으면 배차 전 취소율이 급격히 오르고, 15초에서 18초로 갈 때 9.8%에서 28.8%로 늘었다고 공개했다([카카오 T 배차](https://www.kakaomobility.com/contents/taxi-dispatch)). 관제 화면의 "지연"도 사용자 행동으로 이어진다 — 화면 지연 목표를 숫자로 정하는 까닭이다.

## 학습용으로 대신하는 것

| 실무 | 학습용 |
|---|---|
| 실제 로봇·차량·센서 | **가짜 데이터 발생기**: 기기 N대를 상태표대로 움직이고, 일부러 이벤트 순서 뒤섞기·중복·끊김·배터리 급감을 섞는 스크립트 |
| 메시지 브로커·전용 실시간 서버 | SSE(Next.js Route Handler 스트리밍) + 끊기면 다시 연결. Vercel Functions의 WebSocket은 모든 요금제에서 공개 베타다([Vercel WebSocket 안내](https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections)) |
| 영상 중계(WebRTC) | 하지 않음 |
| 경보 관리 표준(ISA-18.2) | 하지 않음. 알림 종류·심각도·확인 절차를 PRD에 직접 정함 |
| 비상정지 같은 물리 안전 장치 | 상태값으로만 흉내 냄. 화면 명령은 가짜 기기에만 |

## 단계별로 더하는 것

### 1 기획
- PRD에 꼭 넣을 정책: 기기 상태표, **목표 규모**(기기 수·초당 갱신), 화면 지연 목표, "오래됨"으로 볼 시간, 알림 종류·심각도·기준값(예: 배터리 몇 % 이하), 명령 목록과 명령별 허용 상태·확인 여부·권한, 이벤트 보관 기간.
- ADR로 정할 것: 전달 방식(SSE / 짧은 주기 다시 불러오기 / 외부 실시간 서비스), 순서 판정 기준(기기 순번 / 기기 시각 / 서버 받은 시각), 가짜 데이터 발생기를 어디서 돌릴지.

### 2 디자인
- 꼭 그릴 상태 화면: 연결중·연결됨·끊김(마지막 갱신 시각), 데이터 오래됨 표시, 기기 상태별 색과 **글자·아이콘**(색만으로 구분하지 않음), 알림 목록과 확인, 기기 없음, 명령 비활성 까닭, 명령 확인 창, 명령 결과(성공·실패·거절).
- ARC 콘솔은 CPU 95% 이상을 노랑, 배터리 5% 이하를 빨강으로 보여 준다(위 링크). 학습자는 기준값과 색을 `DESIGN.md` 토큰으로 정한다.

### 3 구현
- 도메인 step `realtime-sim` → `realtime-stream` → `realtime-render` → (큰) `realtime-command`.
- `impl-auth`: 운영자 역할, 명령 권한 역할.

### 4 배포
- `deploy-first`: Vercel 함수는 최대 실행 시간이 있다(Hobby 300초 — [Vercel 함수 제한](https://vercel.com/docs/functions/limitations)). 스트리밍 연결은 그 안에서 끊기므로 다시 연결이 필수다. 가짜 데이터 발생기처럼 계속 도는 것은 학습자 컴퓨터나 별도 서버에서 돌리는 것을 제안한다(요금 조건은 그때 공식 문서로 — [../rules.md](../rules.md) 비용).

### 5 운영
- `ops-monitor`: 끊김 시간·알림 수를 매일 운영 일지에.
- `ops-metric`: 위 "볼 지표"에서 하나 + 가드레일 하나.
- `ops-incident`: 가짜 데이터 발생기로 "기기 절반 통신 끊김"을 일으켜 알림 → 확인 → 회고를 연습할 수 있다.

### 6 회고
- 케이스 스터디에 "목표 규모에서 화면이 멈췄는가, 무엇을 고쳐 몇 ms가 됐나"(고치기 전·뒤 수치)를 넣는다.

## 도메인 step

### realtime-sim — 가짜 데이터 발생기

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 진짜 기기 없이도 실시간 화면을 만들고 시험하려면, 정상 흐름과 **고장 흐름**(뒤섞인 순서·중복·끊김)을 마음대로 일으킬 수 있어야 한다 |
| 배우기 | 상태표대로 움직이는 기기, 기기별 순번, 일부러 섞는 고장, 속도·대수 설정. 재료: [우아한형제들 로봇 상태 글](https://techblog.woowahan.com/19491/), [ARC 로봇 모니터링](https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc) |
| 처음 쓰는 기초 | `state-machine`, `set-interval` |
| 맡길 것 | 발생기 스크립트(대수·속도·고장 비율을 인자로), 상태 반영 서버 코드 |
| 학습자가 할 것 | 상태표·고장 종류 결정, 발생기를 작게(5대) 돌려 DB가 상태표대로 바뀌는지 직접 보기 |
| 정본 산출물 | PR, `docs/data-model.md` 의 기기 상태 전이도 |
| 완료 기준 | 대수·속도·고장 비율을 바꿔 실행 가능 · 기기 상태가 상태표 밖으로 가지 않음 · 발생기가 운영 DB를 가리키지 않음 |
| 검증 | 튜터: 발생기 코드와 `npm test`. 학습자: 5대·1분 실행 뒤 DB 집계 |
| 이해 질문 | "발생기가 순서를 일부러 섞지 않으면, 어떤 버그를 끝까지 못 찾을까요?" |
| 사람이 할 일 | 발생기를 돌릴 곳 정하기 |
| 클론이면 | 원본 관제 화면은 대부분 공개되지 않는다. 공개 문서(ARC 콘솔 안내 등)의 상태·표시 규칙을 기준으로 |
| 앞 step | `impl-db`, `plan-data` |

### realtime-stream — 실시간 전달·끊김·순서

| 칸 | 내용 |
|---|---|
| 규모 | 작은·큰 |
| 왜 | 실시간 연결은 반드시 끊긴다. 끊김을 숨기거나, 늦게 온 데이터를 그대로 믿으면 운영자가 틀린 화면을 보고 판단한다 |
| 배우기 | SSE와 `EventSource`, 서버 스트리밍, 다시 연결과 `retry`, 다시 연결 뒤 전체 다시 받기, 순번으로 오래된 것 거르기, 탭이 숨겨졌을 때 처리. 재료: [BROS 글](https://techblog.woowahan.com/2547/), [MDN SSE 사용](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events), [EventSource](https://developer.mozilla.org/en-US/docs/Web/API/EventSource), [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Vercel 스트리밍 함수](https://vercel.com/docs/functions/streaming-functions), [visibilitychange](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event) |
| 처음 쓰는 기초 | `sse`, `reconnect-resync`, `event-ordering` |
| 맡길 것 | 스트리밍 Route Handler, 화면 연결 훅, 상태 반영·합치기 함수와 시험. 사양에 `realtime-reconnect`·`realtime-stale` 을 완료 기준으로, "놓친 이벤트를 하나씩 되보내지 말 것"을 하지 말 것에 |
| 학습자가 할 것 | 전달 방식·순서 기준 결정(ADR), 오프라인 전환 실험 |
| 정본 산출물 | PR, ADR |
| 완료 기준 | `realtime-reconnect` 통과 · `realtime-stale` 통과 · 연결 상태 3가지가 화면에 · 오래됨 표시 · 서버 시간 제한으로 끊겨도 스스로 다시 연결 |
| 검증 | 튜터: 다시 연결·전체 다시 받기·순번 비교 위치를 파일:줄로, `npm test`. 학습자: 오프라인 실험 결과 |
| 이해 질문 | 예측: "30초 끊긴 뒤 다시 연결되면 그동안의 이벤트를 모두 받아야 할까요, 지금 상태만 받으면 될까요?" · "기기 시각과 서버가 받은 시각 중 무엇으로 순서를 정했고 왜인가요?" |
| 사람이 할 일 | — |
| 클론이면 | 원본의 연결 상태 표시가 보이면 위치·문구 구조를 기준으로 |
| 앞 step | `realtime-sim`, `impl-flow` |

### realtime-render — 많은 갱신 그리기

| 칸 | 내용 |
|---|---|
| 규모 | 큰 · 작은 프로젝트는 PRD 목표 규모가 100대 이상이면 |
| 왜 | 갱신마다 전체를 다시 그리면 기기가 늘수록 화면이 멈추고, 멈춘 관제 화면은 끊긴 화면과 같다 |
| 배우기 | 성능 측정(Performance 패널, 긴 작업, INP), 보이는 행만 그리기, 갱신 묶어서 반영(일정 주기), 바뀐 기기만 다시 그리기. 재료: [BROS 글](https://techblog.woowahan.com/2547/), [PerformanceLongTaskTiming](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming), [INP](https://web.dev/articles/inp), [TanStack Virtual](https://tanstack.com/virtual/latest) |
| 처음 쓰는 기초 | `long-task`, `inp`, `list-virtualization` |
| 맡길 것 | 목록 가상화, 갱신 묶기. 사양에 PRD 목표 규모와 `realtime-render` 기준(긴 작업·INP)을 완료 기준으로 |
| 학습자가 할 것 | 고치기 전 측정 → 예측 → 고친 뒤 같은 조건 측정, 표로 기록 |
| 정본 산출물 | PR, 저장소 `docs/perf.md`(전·뒤 수치와 조건) |
| 완료 기준 | `realtime-render` 통과 · 전·뒤 수치 표(기기 수·갱신 속도·긴 작업 수·가장 긴 작업·INP) · 키보드로 목록 이동 가능(가상화 뒤에도) |
| 검증 | 튜터: `docs/perf.md` 의 조건이 같은지, 코드 읽기. 학습자: Performance 녹화 |
| 이해 질문 | "보이는 행만 그리면 화면 밖 기기에 알림이 생겼을 때 운영자는 어떻게 알게 되나요?" |
| 사람이 할 일 | 측정 실행(같은 컴퓨터·같은 조건) |
| 클론이면 | — |
| 앞 step | `realtime-stream` |

### realtime-command — 명령과 기록 (큰)

| 칸 | 내용 |
|---|---|
| 규모 | 큰 |
| 왜 | 관제 화면에서 나간 명령은 현실의 기기를 움직인다. 잘못된 상태·잘못된 사람·실수 클릭을 서버에서 막고, 무엇이 나갔는지 남겨야 한다 |
| 배우기 | 명령별 허용 상태표, 서버 판정, 되돌릴 수 없는 명령의 확인 단계, 명령 기록, 화면은 제안하고 기기가 최종 판단하는 구조. 재료: [ARC 로봇 모니터링](https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc), [Waymo fleet response](https://waymo.com/blog/2024/05/fleet-response/), [OWASP 거래 승인](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) |
| 처음 쓰는 기초 | `role-check`, `state-machine`, `append-only-log` |
| 맡길 것 | 명령 판정 함수와 표 시험, 명령 버튼·확인 창, 기록. 사양에 PRD 명령 표와 `realtime-command` 를 완료 기준으로 |
| 학습자가 할 것 | 명령 표 결정(PRD), 되돌릴 수 없는 명령 고르기, 확인 창 문구 쓰기 |
| 정본 산출물 | PR |
| 완료 기준 | `realtime-command` 통과 · 버튼 비활성에 까닭 표시 · 명령 기록 화면 · 명령 권한 없는 운영자 거절 |
| 검증 | 튜터: 판정이 서버에 있는지(버튼 비활성만이면 🔧), `npm test`. 학습자: 상태별 명령 흐름 시험 |
| 이해 질문 | "운영자가 버튼을 누른 순간과 서버가 받은 순간 사이에 기기 상태가 바뀌면 어떻게 되나요?" |
| 사람이 할 일 | 명령 권한 역할 시험 계정 |
| 클론이면 | 공개 문서에 나온 명령·허용 상태 규칙을 기준으로 |
| 앞 step | `realtime-stream`, `impl-auth` |

## 새로 필요한 기초

- `state-machine` — 상태 전이표 — https://techblog.woowahan.com/19491/
- `set-interval` — 주기 실행 — https://developer.mozilla.org/ko/docs/Web/API/Window/setInterval
- `sse` — 서버가 보내는 이벤트(SSE)와 EventSource — https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
- `reconnect-resync` — 다시 연결과 전체 다시 받기 — https://developer.mozilla.org/en-US/docs/Web/API/EventSource
- `event-ordering` — 순번으로 오래된 데이터 거르기 — https://techblog.woowahan.com/2547/
- `long-task` — 긴 작업(50ms) — https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming
- `inp` — 입력 반응 시간(INP) — https://web.dev/articles/inp
- `list-virtualization` — 보이는 행만 그리기 — https://tanstack.com/virtual/latest
- `role-check` — 역할별 권한 검사 — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- `append-only-log` — 고치지 않고 쌓기만 하는 기록 — https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## 대표 서비스 원문

- 배민 BROS(재전송 대신 2분마다 현재 데이터 방송, 보이는 행만 그리기): https://techblog.woowahan.com/2547/
- 배민 배달 로봇 상태 전이: https://techblog.woowahan.com/19491/
- 네이버 ARC 로봇 모니터링 콘솔(상태·색 기준·적재함 조작 조건): https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc
- Waymo fleet response(질문·답변, 차가 통제): https://waymo.com/blog/2024/05/fleet-response/
- Waymo 원격 지원은 조언이지 조종이 아님: https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/
- 카카오 T 배차(15초 뒤 취소율 급증): https://www.kakaomobility.com/contents/taxi-dispatch
- Starship 배달 로봇: https://www.starship.xyz/our-robots/
- Foxglove 원격 접속: https://foxglove.dev/blog/remote-access-is-generally-available
- Formant 장애 관리(개입 요청): https://docs.formant.io/docs/incident-management
- Vercel 함수 제한(Hobby 300초): https://vercel.com/docs/functions/limitations
- Vercel WebSocket 안내(공개 베타): https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections

## 확인하지 못한 것

- 관제 화면 설계 원칙(경보 우선순위·색·확인 절차)을 정리한 회사 원문은 찾지 못했다. 경보 관리 표준 ISA-18.2는 유료라 읽지 못했다.
- Uber 자율주행 시각화 글은 열리지 않았다(406).
- MDN 한국어 EventSource 문서는 404라 영어판을 썼다.
- Waymo 「advice not control」, Starship, Foxglove, Formant 원문은 열리는 것만 확인했고 내용은 이번에 원문 대조하지 않았다(본문 근거로 쓰지 않음).
- 카카오모빌리티 수치는 회사가 공개한 집계다(독립 검증 아님).
- 가짜 데이터 발생기를 돌릴 외부 서버의 무료 조건은 확인하지 않았다 — 그때 공식 문서로 확인한다.
- `state-machine`·`event-ordering` 기초 링크는 공식 문서가 아니라 우아한형제들 글이다.
