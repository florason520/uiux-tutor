# 실시간 관제·운영 도메인 조사 (모빌리티·배달·로봇·물류 운영자용 관제 화면)

조사일: 2026-12-09. 아래 내용은 모두 위 "읽은 출처 목록"의 페이지를 실제로 열어 읽은 것만 쓴다. 원문은 길게 옮기지 않고 요약했다. 확인하지 못한 것은 "확인 못 함"으로 적었다.

먼저 알아둘 한계:
- 회사들은 **관제 화면 설계 원칙·경보 규칙·시험 방법**을 거의 공개하지 않는다. 공개된 것은 구조(상태 머신, 푸시 방식), 사람이 개입하는 방식, 회사 주장 수치가 대부분이다.
- 그래서 "산출물·깊이" 칸은 **공개 자료에서 확인된 만큼**만 적었다. 비어 있는 곳이 이 도메인의 공개 자료 한계다.
- 네이버랩스·뉴빌리티는 회사가 직접 쓴 기술 글을 열어 읽지 못해 본문 단계표에는 거의 넣지 못했다(아래 "빼기로 한 후보" 참고).

---

## 1. 단계별 표

### 기획

| 항목 | 내용 |
|---|---|
| 산출물·깊이 | (1) 우아한형제들 BROS 1.0: 콜센터가 주문을 받아 배달센터·라이더로 잇는 사내 관제 시스템. 주문 접수부터 배달까지를 한 시스템으로 다룸. 이전 방식(주기적으로 서버에 물어보는 폴링)이 DB 부하 급증을 일으켜 푸시 방식으로 바꿨다는 **문제 → 결정 근거**가 글에 있음. (2) 우아한형제들 로봇 배달 관리: 로봇 배달을 7개 상태(유휴, 픽업지 이동, 적재 대기, 적재 중, 전달지 이동, 전달 대기, 전달 중)와 6개 이벤트로 먼저 정의. (3) 카카오 T 배차: 배차에 넣는 정보(요청 시간·예상 경로·주변 수요 공급, 기사 거리·수락률·평점 등)와 "대기 15초쯤 지나면 취소가 급증한다"는 운영 기준을 문서에 둠. (4) Waymo: 원격 지원의 역할을 "차가 먼저 묻고, 사람은 조언만 한다"로 정의. 원격 운전은 하지 않는다고 명시. |
| 검증 | 요구사항을 어떻게 검증했는지는 공개 자료 대부분에서 확인 못 함. 카카오는 수락 예측 모델 ROC-AUC 90% 초과, 대기 시간 약 39% 감소를 회사 수치로 제시(독립 검증 아님). |
| AI 활용 | 카카오 T 배차: 기사별 수락 확률을 예측하는 머신러닝 모델을 배차에 사용(공개). 그 외 "기획 단계에서 AI를 쓴다"는 공개 자료 없음. |
| 재현 가능 여부 | 가능: 상태 목록·이벤트 목록 정의, "차가 요청하고 사람은 조언/승인만 한다" 같은 개입 규칙 정의, 운영 기준 수치(예: 연결 끊김 몇 초면 표시) 정하기. 불가: 실제 배차 모델·수요 데이터. |
| 출처 | https://techblog.woowahan.com/2547/ , https://techblog.woowahan.com/19491/ , https://www.kakaomobility.com/contents/taxi-dispatch , https://waymo.com/blog/2024/05/fleet-response/ |

### 디자인 (관제 화면 설계)

| 항목 | 내용 |
|---|---|
| 산출물·깊이 | (1) 네이버 클라우드 ARC brain 관리 콘솔 문서(공개): 층별 지도에 로봇을 이름·상태 아이콘으로 표시, 상태별 개수 요약을 누르면 그 상태만 필터, 로봇 선택 시 상세 패널(층, 주행 모드, 통신 상태, CPU, 배터리, 메모리, 작업 ID, 도착 예정). 상태 값 6가지: 이동 중, 정지, 충전 중, 점검 중, 에러, 비상정지. 별도 경보 목록 없이 **색으로 경고**(CPU 95% 이상 노랑, 배터리 5% 이하 빨강, 통신 상태 표시). 비상정지는 로봇의 물리 버튼으로만 걸리고 콘솔에서는 걸지 않음. 짐칸 열기는 점검·비상정지 상태일 때만 활성. (2) Uber 자율주행 데이터 시각화(2017~2018년 무렵 글): 3D 지도 위에 차량·인지·예측·계획 결과를 레이어로 겹치고 색·모양으로 구분. 한 화면에 레이어 60~100개를 30~50fps로 그린다고 함. (3) Waymo: 원격 지원 담당이 보는 화면은 외부 카메라 실시간 영상 + 차가 인식한 3D 표현 + 최근 영상 되감기. (4) ISA-101(관제 화면 표준): 공개 페이지에서는 "탐색, 그래픽, 경보 표시, 사용성"을 다루는 표준이라는 소개만 확인. 본문 원칙은 확인 못 함. |
| 검증 | 화면 설계의 사용성 시험 방법은 공개 자료에서 확인 못 함. |
| AI 활용 | 공개 자료 없음. |
| 재현 가능 여부 | 가능: 지도+상태 아이콘+상태별 필터+상세 패널, 색으로 경고 표시, "위험한 조작은 특정 상태에서만 활성", 레이어 겹침. 불가: 실제 영상·3D 인지 화면, 표준 ISA-101 본문 기반 설계. |
| 출처 | https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc , https://www.uber.com/us/en/blog/atg-dataviz/ , https://waymo.com/blog/2024/05/fleet-response/ , https://www.isa.org/standards-and-publications/isa-standards/isa-standards-committees/isa101 |

### 구현

| 항목 | 내용 |
|---|---|
| 산출물·깊이 | (1) 우아한형제들 BROS 1.0(2017년 글): 서버가 변경을 웹소켓(Socket.io)으로 밀어 주고, 클라이언트가 받은 변경을 바로 화면 모델에 반영. 폴링을 없애 DB 읽기를 줄임. 지역 센터별로 방(room)을 나눠 필요한 쪽에만 전달. Node.js를 CPU 코어 수만큼 띄우고 Redis로 워커끼리 이벤트 공유. 서버 상태(연결 수 등)를 Redis에 두고 모니터링 화면으로 확인. (2) 같은 글의 **많은 갱신 성능 문제**: 피크 시간에 브라우저가 느려져 대화창이 0.5초씩 멈춤. 반복문 정리, 무거운 갱신 지연, 한 번만 바인딩, 목록에서 **화면에 보이는 행만 그리기**(가장 큰 효과)로 개선. (3) 우아한형제들 로봇 배달: 로봇마다 전용 상태 머신(Spring Statemachine)을 두고 상태를 Redis에 저장·복원해 여러 서버가 같은 로봇의 이벤트를 나눠 처리. Kafka 메시지로 이벤트가 들어옴. (4) 카카오 T: 후보 기사에게 "콜 카드"를 한 명씩 보내 먼저 수락한 기사가 배정. (5) Foxglove: 로봇이 클라우드로 먼저 연결을 열고(방화벽·셀룰러 뒤에서도 가능), 영상·데이터는 WebRTC로 중계 서버를 통해 여러 시청자에게 전달, 시청자별로 화질이 따로 조절됨. 로봇이 받게 설정한 경우에만 화면에서 명령을 보낼 수 있음. (6) Uber: 레이어마다 좌표계가 달라도 GPU가 변환, 카메라는 공유. |
| 검증 | 우아한형제들 로봇 상태 머신: 상태 전이 순서·guard 결과를 설정 단위로 시험, 내장 Kafka·Redis를 띄운 통합 시험(외부 클라이언트만 가짜로 대체). 테스트 케이스가 앞 케이스의 저장 상태에 의존해 순서대로 실행해야 한다고 적음. 가짜 데이터를 쓴 시험 자체가 공개 사례로 존재. |
| AI 활용 | 우아한형제들: 로봇 안 ML 모델을 가볍게 만들어 로봇(엣지 장치)에 올리는 과정 자동화(MLOps)를 공개. 이것은 로봇 인지 모델 얘기이고 관제 화면 구현에 AI를 쓴다는 얘기는 아님. 카카오: 사내 코드 리뷰 도구(PR Agent) 등 업무 자동화 소개(발표 요약). 관제 화면 구현에서 AI 코딩 도구를 어떻게 쓰는지는 공개 자료 없음. |
| 재현 가능 여부 | 가능: 상태 머신 + 이벤트, 웹소켓/SSE 푸시, 방(room) 구분, 보이는 행만 그리기, 가짜 데이터 시뮬레이터로 통합 시험. 불가: Kafka+Redis 다중 서버 규모, 실제 영상 스트리밍(WebRTC 중계). |
| 출처 | https://techblog.woowahan.com/2547/ , https://techblog.woowahan.com/19491/ , https://techblog.woowahan.com/17647/ , https://foxglove.dev/blog/remote-access-is-generally-available , https://www.uber.com/us/en/blog/atg-dataviz/ , https://developers.kakaomobility.com/techblogs/ifkakao-2025.html |

### 배포

| 항목 | 내용 |
|---|---|
| 산출물·깊이 | (1) 우아한형제들 로봇 MLOps: 학습 서버 → 엣지 장치 변환 → 시험 → 로봇 배포를 K3s + Airflow로 자동화. 로봇 시험은 물리 센서·구동부가 필요해 클라우드가 아닌 사내(온프레미스)에서 수행. (2) BROS: 호스팅 서비스(Pusher, Pubnub)는 시작은 쉽지만 장애 때 원인 찾기 어려워 직접 만든 서버를 택했다는 판단 근거. (3) Foxglove: 로봇마다 게이트웨이를 설치하고 장치 토큰으로 인증. (4) Vercel/Next.js 쪽 배포 제약은 아래 3절. |
| 검증 | 배포 전 시험 단계를 파이프라인에 넣음(우아한형제들). 무중단 배포·롤백 절차는 공개 자료에서 확인 못 함. |
| AI 활용 | 공개 자료 없음(배포 단계 AI 활용). |
| 재현 가능 여부 | 가능: Vercel에 관제 웹 배포, 환경 변수로 시뮬레이터 주소 분리. 불가: 로봇 쪽 배포·온프레미스 시험 장비. |
| 출처 | https://techblog.woowahan.com/17647/ , https://techblog.woowahan.com/2547/ , https://foxglove.dev/blog/remote-access-is-generally-available , https://vercel.com/docs/functions/limitations |

### 운영

| 항목 | 내용 |
|---|---|
| 산출물·깊이 | (1) 연결 끊김·이벤트 유실 대응(BROS): 모바일 망이 나빠 이벤트가 사라지는 문제 → 메시지 큐로 재전송하는 대신(오래된 이벤트가 잘못된 데이터를 쓸 위험) **2분마다 현재 데이터를 다시 방송**하고 화면은 목록을 다시 불러옴. 소켓 서버가 죽으면 화면이 API 직접 호출로 전환하고 일정 간격으로 재연결, 복구되면 푸시로 복귀. (2) 운영 중 사고: 서버 CPU 100%, Redis 저장 실패(백업 오류 때문), IE에서 연결 끊김 감지 실패 → 원인과 해결 기록. (3) Formant: 데이터 값이 기준(임계값)을 넘으면 이벤트를 남기고 Slack·SMS·PagerDuty·웹훅으로 알림. 이벤트가 로봇에 명령을 보내기도 함. 사람 판단이 필요하면 **개입 요청**(선택지 고르기, 이미지에 라벨 붙이기)을 운영자에게 보냄. 해결 시간 분석 도구 있음. 단, 문서에서 심각도 등급·확인(acknowledge) 절차는 확인 못 함. (4) Waymo: 원격 지원 약 70명이 전 세계에서 동시에 근무(2026년 2월), 한쪽 방향 지연 중앙값 약 150ms(미국)·약 250ms(해외). 사고 대응 전담 팀 별도. 담당자 선발 검사(운전면허, 신원 조회, 약물 검사 등) 공개. (5) Starship: 자율 주행 99% 초과를 주장(회사 홍보 페이지), 인터넷이 끊겨도 핵심 안전 기능은 기기에서 돌아간다고 함, 사람은 대기. (6) ISA-18.2 경보 관리: 공개 페이지에서 확인된 것은 범위(경보의 식별·우선순위·합리화·표시·성능 모니터링·교육·감사)뿐. 구체 수치 기준은 읽지 못함(아래 열리지 않은 출처). (7) 카카오 자율주행: 운행 차량을 전부 관제 시스템으로 실시간 감시하고 이상 시 원격 대응한다고만 소개. 구체 구조는 발표자도 다루지 못했다고 적음. |
| 검증 | 외부 감사: Waymo가 제3자 감사(TÜV SÜD)를 받았다고 검색 요약에 있었으나 **감사 글 원문(waymo.com/blog/2025/11/independent-audits/)은 열어 읽지 못함 → 확인 못 함**. 운영 지표는 아래 2절. |
| AI 활용 | 카카오 T 배차의 수락 예측(공개). Waymo는 AI가 운전하고 사람은 조언(원격 지원은 사람). Formant 개입 요청은 사람이 판단하는 구조(자동 분류에 AI를 쓴다는 설명은 이 문서에서 확인 못 함). 운영 단계에서 AI로 경보를 줄이거나 장애를 분석한다는 회사 직접 공개는 읽은 자료 안에서 없음. |
| 재현 가능 여부 | 가능: 연결 끊김 표시와 재연결, 주기적 전체 상태 재동기화, 임계값 경고, 개입 요청 화면, 명령 기록(로그). 불가: 실제 근무 인력 운영, 외부 감사. |
| 출처 | https://techblog.woowahan.com/2547/ , https://docs.formant.io/docs/incident-management , https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/ , https://www.starship.xyz/our-robots/ , https://www.isa.org/products/ansi-isa-18-2-2016-management-of-alarm-systems-for , https://developers.kakaomobility.com/techblogs/ifkakao-2025.html |

---

## 2. 실시간 관제 도메인 팩

### 핵심 흐름 (읽은 자료에서 확인된 것만)
1. 기기(로봇·차량·기사)가 위치·상태를 계속 보냄 → 서버가 상태 머신으로 현재 상태를 계산해 저장(우아한형제들, Redis).
2. 서버가 변경분만 화면에 밀어 줌(웹소켓 푸시, BROS) → 화면이 해당 항목만 갱신.
3. 기준 초과(임계값)나 이상 → 이벤트 기록 + 알림(Formant) 또는 화면에서 색 경고(ARC 콘솔).
4. 사람이 필요하면 **기기가 먼저 요청**하고 사람은 조언·선택(Waymo, Formant 개입 요청). 원격으로 직접 움직이는 기능은 있는 곳(ARC 콘솔: 지도 클릭·방향키·정지 버튼)과 없는 곳(Waymo)으로 갈림.
5. 연결이 끊기거나 이벤트가 유실되면 주기적 전체 재전송 + 목록 다시 불러오기로 복구(BROS).

### 데이터
- 기기: 이름, 위치(층 포함), 상태(6~7가지), 주행 모드, 통신 상태, 배터리, CPU·메모리, 작업 ID, 출발·도착, 도착 예정(ARC 콘솔 문서, 우아한형제들 상태 목록).
- 이벤트: 어떤 값이 어떤 기준을 넘었는지, 시각, 알림 보낸 곳(Formant).
- 배차: 요청 시각, 예상 경로, 주변 수요·공급, 기사 거리·수락률·평점(카카오).
- 영상·3D 인지는 학습용 가짜 데이터로 대체 필요(재현 어려움).

### 꼭 다룰 위험 (자료에서 근거가 확인된 것)
| 위험 | 근거 |
|---|---|
| 이벤트 유실·연결 끊김으로 화면이 실제와 달라짐 | BROS: 모바일 망에서 이벤트 유실, 2분 주기 재방송과 재조회로 대응 |
| 오래된 이벤트를 다시 보내면 잘못된 데이터가 덮어씀 | BROS: 메시지 큐 재전송을 이 이유로 채택하지 않음 |
| 많은 항목이 동시에 갱신되면 브라우저가 멈춤 | BROS: 피크 시간 지연, 보이는 행만 그리기가 가장 효과 |
| 여러 서버가 같은 기기 상태를 따로 보면 상태가 어긋남 | 우아한형제들: 외부 공유 저장소(Redis)에 상태 보관 |
| 되돌릴 수 없는 원격 조작(짐칸 열기) | ARC 콘솔: 점검·비상정지 상태에서만 활성. 비상정지는 물리 버튼으로만 |
| 원격 지연 | Waymo 지연 150~250ms 공개. 그래서 "조언만 하고 차가 결정"으로 설계 |
| 알림 소음 | ISA-18.2가 다루는 주제. 공개 페이지에서 확인한 것은 범위뿐이고 수치 기준은 확인 못 함 |
| 연결이 끊겨도 안전해야 함 | Starship: 핵심 안전 기능은 기기에서 동작(회사 주장) |
| 명령 기록·권한 | Foxglove: 짧은 수명 자격 증명 사용, 로봇이 허용한 명령만 수신. 감사 기록 방식은 이 글에서 확인 못 함 |

### 볼 지표 (자료에 실제로 나온 것만)
- 연결 상태, 배터리(5% 이하 빨강), CPU(95% 이상 노랑): ARC 콘솔
- 대기 시간(취소가 15초쯤부터 급증), 수락 예측 정확도, 평균 대기 시간 변화: 카카오(회사 수치)
- 원격 지원 지연(150ms/250ms), 동시 근무 인원: Waymo
- 이벤트 해결에 걸린 시간: Formant Analytics
- 화면 프레임 속도(30~50fps), 레이어 수: Uber
- 경보 관련 지표(시간당 경보 수 등)는 이번 자료에서 확인 못 함.

---

## 3. Vercel·Next.js 실시간 연결 확인 결과

| 질문 | 확인 결과 | 출처 |
|---|---|---|
| WebSocket | Vercel Functions가 WebSocket을 **공개 베타**로 지원한다고 안내(모든 요금제, Fluid Compute 위에서 동작). 서버→클라이언트 방향만이면 SSE를 권장. 연결은 함수 최대 실행 시간에 닫히므로 **재연결 로직 필요**. 인스턴스끼리 메모리를 공유하지 않으므로 공유 상태는 Redis 같은 외부 저장소. | https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections |
| SSE/스트리밍 | Route Handler에서 스트리밍 응답 가능. Next.js 문서도 Route Handler로 SSE 가능하다고 언급. | https://vercel.com/docs/functions/streaming-functions , https://nextjs.org/docs/app/guides/streaming |
| 최대 연결 시간 | Fluid Compute 기준 기본 300초, 최대: Hobby 300초, Pro·Enterprise 800초(1800초는 베타). 한도를 넘으면 504 오류. Edge 런타임은 25초 안에 응답을 시작해야 하고 최대 300초까지 스트리밍. | https://vercel.com/docs/functions/limitations |
| 응답 크기 | 일반 응답 4.5MB 제한, 스트리밍 응답은 예외. 요청 본문 4.5MB. | 위와 같음 |
| 비용 | 활성 CPU 시간 + 메모리 시간 기준. I/O 대기는 활성 CPU로 안 셈. Hobby는 한도 안에서 무료. | 위와 같음 |
| 동시 연결 수 제한 | 동시 실행은 자동 확장. 파일 설명자 1,024개가 동시 실행 전체에서 공유(연결을 많이 열면 관련). WebSocket 동시 연결 수 상한은 **확인 못 함**. | 위와 같음 |
| Next.js 스트리밍 | App Router에서 Suspense·loading.js로 화면을 조각조각 스트리밍. 한 번 스트리밍을 시작하면 상태 코드·헤더를 바꿀 수 없음. 프록시·CDN이 응답을 모으면 스트리밍 효과가 사라질 수 있음. 정적 내보내기(static export)는 스트리밍 미지원. Vercel은 스트리밍을 기본 지원. | https://nextjs.org/docs/app/guides/streaming |

판단: 공부용 관제 웹에서 위치·상태가 계속 올라오는 구조는 **SSE(한 방향) 우선**이 단순하다. 명령을 화면에서 보내는 부분은 일반 POST로 충분하다. WebSocket은 베타이고 시간 제한이 있어 재연결 로직을 반드시 가르쳐야 한다. 시뮬레이터는 Vercel 밖(로컬 또는 별도 서버)에서 돌리는 쪽이 문서 제한(연결 시간·인스턴스 간 메모리 비공유)과 맞는다. 이 판단은 문서 내용에서 이끌어 낸 내 의견이고 실제 배포 시험은 하지 않았다(확인 못 함).

---

## 4. 회사끼리 공통인 것 / 회사마다 다른 것

### 공통
- 로봇·차량을 **상태 목록**으로 다룸(우아한형제들 7단계, ARC 콘솔 6가지 상태).
- 사람 개입은 "기기가 먼저 요청하고 사람이 답/선택"이 중심(Waymo, Formant 개입 요청). 상시 감시는 아님(Waymo는 연속 감시가 아니라고 명시).
- 기준 초과 → 이벤트·알림(Formant, ARC 콘솔 색 경고).
- 원격 영상은 실시간이되, 연결이 불안정하면 화질을 낮추는 쪽(Foxglove).
- 연결이 끊겨도 기기 쪽이 안전하게 동작해야 한다는 전제(Starship).
- 운영 수치(지연, 인원, 자율 비율, 개선 비율)는 회사가 직접 공개한 주장이며 독립 검증은 없음.

### 다름
| 항목 | 차이 |
|---|---|
| 원격 개입 수준 | Waymo: 조언만, 직접 운전 안 함. ARC 콘솔: 지도 클릭·방향키로 직접 이동 가능. |
| 실시간 전달 | BROS: 웹소켓 푸시 + 주기적 재방송. Foxglove: WebRTC 중계. 카카오: 콜 카드 순차 전송. |
| 공개 깊이 | 우아한형제들: 코드 수준 설계·시험까지 공개. Waymo·Starship·카카오 자율주행: 개요와 수치 중심. |
| 알림 | Formant: 임계값 + 외부 알림 연동. ARC 콘솔: 목록형 경보 없이 색 표시. |
| 자동 보정 | 카카오: 머신러닝으로 배차 예측. 다른 곳은 AI 사용 공개 없음. |

---

## 5. 읽은 출처 목록 (실제로 열어 읽음, 18개)

1. https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections — WebSocket 베타 지원, SSE 권장, 재연결 필요
2. https://vercel.com/docs/functions/streaming-functions — 스트리밍 응답, 최대 실행 시간 안내
3. https://vercel.com/docs/functions/limitations — 실행 시간·메모리·본문 크기·파일 설명자 한도
4. https://nextjs.org/docs/app/guides/streaming — Suspense 스트리밍, Route Handler 스트리밍, 플랫폼 지원, 버퍼링 주의
5. https://www.isa.org/standards-and-publications/isa-standards/isa-standards-committees/isa101 — ISA-101 소개(탐색·그래픽·경보 표시·사용성), 본문 가격 미표시
6. https://www.isa.org/products/ansi-isa-18-2-2016-management-of-alarm-systems-for — ISA-18.2-2016 범위·수명주기 개요, 정가 220달러(회원 176달러). 본문은 유료
7. https://waymo.com/blog/2024/05/fleet-response/ — Fleet Response: 질문·답변 방식, 에이전트가 보는 화면, 차가 계속 통제
8. https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/ — 지연 150/250ms, 약 70명, 선발 검사, 원격 운전 아님
9. https://www.uber.com/us/en/blog/atg-dataviz/ — 자율주행 시각화 웹 플랫폼, deck.gl, 60~100 레이어, 30~50fps(발행일은 페이지에서 확인 못 함)
10. https://foxglove.dev/blog/remote-access-is-generally-available — 로봇 게이트웨이, WebRTC 중계, 시청자별 화질, 단기 자격 증명
11. https://docs.formant.io/docs/incident-management — 트리거·이벤트·알림 연동·개입 요청(심각도·확인 절차는 문서에 없음)
12. https://techblog.woowahan.com/19491/ — 로봇 배달 상태 머신, 로봇별 상태 머신, Redis 저장, Kafka·Redis 통합 시험
13. https://techblog.woowahan.com/2547/ — BROS 1.0: 웹소켓 푸시, 성능 최적화, 이벤트 유실 대응, 장애 사례
14. https://techblog.woowahan.com/17647/ — 로봇 ML 모델의 엣지 배포 자동화(K3s, Airflow), 온프레미스 시험
15. https://developers.kakaomobility.com/techblogs/ifkakao-2025.html — 자율주행 관제·원격 대응 소개(구체 구조는 다루지 않았다고 명시), AI 활용 사례
16. https://www.kakaomobility.com/contents/taxi-dispatch — 카카오 T 배차 입력 정보, 콜 카드 방식, 15초 대기, 수락 예측 모델 수치(회사 주장)
17. https://www.starship.xyz/our-robots/ — 자율 99% 초과 주장, 원격 보조 대기, 기기 쪽 안전 기능
18. https://guide.ncloud-docs.com/docs/arc-brain-admin-robot-monitoring-vpc — ARC brain 로봇 모니터링 콘솔(지도, 상태, 임계값 색, 원격 제어, 비상정지). 네이버 클라우드 문서이고 네이버랩스 문서는 아님

## 6. 열리지 않은 출처

| URL | 결과 |
|---|---|
| https://www.isa.org/standards-and-publications/isa-standards/isa-18-2 | 404 |
| https://www.isa.org/getmedia/55b4210e-6cb2-4de4-89f8-2b5b6b46d954/PAS-Understanding-ISA-18-2.pdf | 404 (ISA-18.2 수명주기·경보 지표 수치 확인 못 함) |
| https://medium.com/starshiptechnologies/running-autonomous-robots-on-city-streets-is-very-much-a-software-engineering-challenge-66927869090a | 403 (Starship 기술 글 본문 확인 못 함) |
| https://www.automation.com/article/alarm-management-questions-that-everyone-asks (ISA 글이 옮겨 간 주소) | 403 |
| https://aws.amazon.com/ko/blogs/tech/newbility-rx-solution-with-amazon-kinesis-video-streams/ | 열렸으나 본문이 잘려 읽지 못함 |
| https://waymo.com/blog/2025/11/independent-audits/ | 열지 않음(검색 결과에만 나옴) → 감사 내용 확인 못 함 |

## 7. 빼기로 한 후보와 까닭

| 후보 | 까닭 |
|---|---|
| 네이버랩스 | 네이버랩스가 직접 쓴 관제 기술 글은 찾지 못함. 읽은 것은 네이버 클라우드 ARC brain 콘솔 문서뿐(회사 공식 문서이지만 네이버랩스 블로그는 아님). |
| 뉴빌리티 | 회사가 직접 쓴 자료를 읽지 못함. 검색에 나온 것은 뉴스 기사 요약과 AWS 글(본문 읽기 실패)뿐이라 출처 규칙상 제외. |
| Uber 운영 관제 | 운영 관제 화면에 대한 Uber 직접 글은 찾지 못함. 읽은 것은 자율주행 데이터 시각화 글 하나뿐(관제가 아니라 개발·디버깅 도구). |
| Starship 기술 블로그 | Medium 글 403. 대신 회사 로봇 소개 페이지를 읽음(홍보 성격). |
| Waymo 감사 글, ISA-18.2 본문, ISA-101 본문 | 열리지 않았거나 유료. "원문 유료, 확인 못 함". |
| 카카오모빌리티 관제 기술 글 | 관제 구조를 설명한 글은 찾지 못함. 행사 후기가 "상세 설명은 하지 못했다"고 적음. |
