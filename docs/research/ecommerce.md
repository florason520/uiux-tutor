# 이커머스 도메인 조사 (실무 기준 = 회사가 직접 공개한 자료)

조사일 2026-12-09. 아래 표의 모든 주장은 직접 열어 읽은 원문(19개)에서만 가져왔다. 검색 결과 요약만 본 것, 열리지 않은 글은 쓰지 않았고 맨 아래에 따로 적었다. 출처는 [S숫자]로 표시한다.

## 1. 단계별 표

| 단계 | 산출물·깊이 | 검증 | AI 활용 | 재현 가능 여부 (내 판단) | 출처 |
|---|---|---|---|---|---|
| 기획 | 오늘의집: PRD 템플릿에 A/B 테스트 항목을 넣어 기획 초기부터 실험을 준비함(항목 세부는 원문에 없음). 지표를 "사건(Event)"과 "집계 규칙(Metric)"으로 나눠 YAML 설정으로 정의(담당자, SQL, 집계 방식, 대상 단위 포함). 컬리: 재고 시스템 성능 목표를 최근 2주 피크 요청량(약 300 TPS)에 4배(1,200 TPS)로 정함 — 물류센터 추가·2배 성장 예상 반영. | 오늘의집: 통계 검정을 Z-test와 Delta Method로 통일. 컬리: 목표 수치를 먼저 정하고 부하 테스트로 달성 여부를 확인. | 오늘의집: 지표 만들기 에이전트(기존 지표를 먼저 찾고 없으면 설정 초안을 PR로 올림), 실험 결과 요약 에이전트. 그 외 회사는 공개 자료 없음. | 가능: 한 쪽짜리 PRD(가설·성공 지표·가드레일 지표), 지표 정의표. 불가: 사내 실험 플랫폼, 실제 트래픽 기반 목표 산정. | S11, S13 |
| 디자인 | Shopify: Polaris(웹 컴포넌트)를 모든 앱 화면의 공통 UI로 씀. 컴포넌트에 의미 있는 HTML, 키보드 이동, ARIA, 포커스 관리, 색 대비가 들어 있음. 앱 디자인 가이드는 "권장" 어조이고 필수 항목은 따로 표시하지 않음(Built for Shopify 요건은 별도 페이지, 열어보지 않음). | Shopify: 폼에 label·error를 직접 지정, 키보드만으로 전체 동작 확인, 콘솔의 접근성 경고 해결. 체크아웃 입력 오류는 해당 칸에 "무엇이 틀렸고 어떻게 고치는지" 문장으로 표시하라고 안내(검색 결과에서 확인, 원문 페이지 직접 열람은 폴라리스 웹 컴포넌트·앱 디자인 페이지만). | 공개 자료 없음 (디자인 단계의 AI 활용은 확인 못 함) | 가능: 디자인 토큰·공통 컴포넌트 문서, 접근성 체크리스트(키보드, 라벨, 대비), 오류 문구 규칙. 불가: 수천 팀 규모 시스템 운영. | S9, S10 |
| 구현 | Shopify 보안 점검 도구: 앱의 테스트 실행법 확인 → 구조 문서 작성 → 파일 분할 → 취약점 찾는 에이전트 병렬 실행 → 검증 에이전트가 테스트 코드로 증명 → 초안 PR. 컬리: 재고 차감 시 상품 잠금 순서를 정렬해 데드락 제거, 변경 로그를 별도 저장소로 분리해 DB 부담 감소. Amazon: 빌드 단계에서 외부 호출을 모의(mock)한 단위 테스트, 네트워크 없이 빌드, 코드 리뷰가 마지막 수동 승인. | Shopify: 테스트가 판정 기준(테스트로 증명된 것만 "확정"), 찾는 모델과 검증 모델을 다르게 씀. Helix: 행동 테스트 → 화면 비교 → 격리된 리뷰어 2명 → 엔지니어 승인의 4관문. 컬리: 테스트 환경에서 100명 동시 요청으로 락 유무 비교(락 없으면 쿠폰 재고 79장 남음). | Shopify: 슬랙 에이전트 River가 최근 30일 PR 3,536건 병합에 공동 저자(전체 병합 PR의 약 1/8), PR 리뷰도 같은 플랫폼의 한 설정. Helix는 사람 승인을 기본으로 둠. Coupang: 상품 분류·번역·리뷰 요약 등 서비스 기능에 LLM 사용(개발 도구용 AI 코딩은 아님). | 가능: 동시성 테스트(여러 요청 동시에 보내 재고가 음수가 되는지), 테스트로 먼저 증명하는 습관, AI 에이전트가 만든 코드를 테스트·리뷰 관문으로 거르기. 불가: 내부 에이전트 플랫폼. | S6, S7, S8, S3, S13, S15 |
| 배포 | Amazon: 소스→빌드→테스트→운영의 파이프라인, 변경 종류별 파이프라인 분리. 알파/베타(기능·종단 테스트) → 감마(운영과 유사, 여러 리전) → 원박스(트래픽 약 10% 이하) → 롤링(한 번에 최대 33%). 단계마다 대기(bake) 시간: 원박스 후 최소 1시간, 첫 리전 12시간 등. 사람이 바로 대응 가능한 시간대에만 배포(밤·주말·공휴일·대개 금요일 제외). | 서비스별 경보 + 팀 통합 경보가 울리면 자동 롤백, 경보가 켜져 있으면 새 배포 시작 불가. 이전 불변 패키지로 되돌림. Shopify: BFCM 전 4~10월 대규모 부하 테스트 5회(최종 분당 2억 요청 p99), 장애를 일부러 일으키는 훈련(Game Day). | Amazon·Shopify 배포 글에는 AI 활용 설명 없음(Shopify 글은 "AI 언급 없음" 확인). | 가능: 스테이징 → 소규모 공개 → 전체 순서, 자동 롤백 대신 "되돌리는 방법 한 줄" 문서화, 금요일 오후 배포 금지 같은 규칙. 불가: 다중 리전, 수일짜리 단계 배포. | S3, S4 |
| 운영 | Shopify: Resiliency Matrix(서비스 상태, 실패 시나리오, 복구 목표 시간, 런북, 담당 일정을 한곳에 기록), BFCM 주말 24시간 대응팀, 끝난 뒤 회고에서 모니터링 데이터와 판매자 결과를 맞춰 봄. Etsy: 책임 묻지 않는 사후 회고 진행 안내서(30쪽) — 사건 타임라인을 사실 위주로 먼저 만들고, 당사자 포함 관련자를 모아 질문 중심 진행, 주석 달린 타임라인을 모두가 검색 가능하게 공개. 컬리: 주문 이벤트를 Kafka→ELK로 모아 실시간 주문 수·금액·상태 대시보드, 장애 제보를 주문 데이터로 확인. | 컬리: 멱등성 키로 중복 이벤트 방지, 이벤트 누락 시 DB와 달라질 수 있어 보완 필요. 컬리 쿠폰 사례: traceId로 호출 기록을 추적해 "주문서와 결제 사이 가격이 바뀌어 쿠폰 조건이 깨진 것"을 밝힘(서버 검증은 정상). Etsy: 안내서는 "개선 항목 목록 만들기"보다 학습이 목표이며, 그래프만 계속 추가하는 "대시보드 함정"을 경계. | Etsy·컬리 운영 글에는 AI 활용 없음. Shopify: 보안 점검과 PR 리뷰에 에이전트 사용(위 구현 행 참고). | 가능: 장애 회고 문서(타임라인·질문·배운 점), 주문 수·결제 성공률 대시보드 한 장, 런북 한 쪽. 불가: 24시간 온콜. | S4, S12(Etsy PDF), S5, S6 |
| 결제 (구현·운영에 걸침) | 토스페이먼츠: 결제 전 서버에 orderId·amount 임시 저장 → 성공 주소로 돌아온 값과 비교 → 다르면 취소 → 서버에서 승인 API 호출(시크릿 키는 서버에만). 결제 요청 후 10분 안에 승인해야 함. 웹훅: 10초 안에 200 응답, 실패 시 최대 7회 재전송(마지막은 약 3일 19시간 뒤), 서명 헤더 검증, 수신 시각이 5분 넘게 차이 나면 처리하지 말 것, 서명이 맞아도 결제 조회 API로 금액·상태 재확인. Shopify: 결제는 "정확히 한 번"이 목표 — 멱등성 키(약 24시간 만료), 파트너 기록과 대조(정산 불일치 탐지), 큐가 70~80% 사용률부터 커지므로 일찍 제한, 반복 시간 초과 시 서킷 브레이커(판매자 국가별). | 토스: 결제 금액 불일치·orderId/paymentKey 불일치는 오류로 거부(FORBIDDEN_REQUEST). 로컬 테스트는 터널링 도구로 웹훅 URL 확보. | 공개 자료 없음 | 가능(핵심 학습 소재): 토스 테스트 키로 금액 검증·승인·웹훅 서명 검증·멱등 처리를 직접 구현. 불가: 실제 정산·대사. | S1, S2, S5 |

## 2. 이커머스 도메인 팩

| 항목 | 내용 (출처) |
|---|---|
| 핵심 흐름 | 상품 목록·상세 → 장바구니 → 주문서(쿠폰·배송지) → 결제 요청 → 서버 승인 → 주문 확정 → 재고 차감 → 취소·환불. 컬리 쿠폰 사례에서 주문서와 결제 사이 약 6분 동안 가격이 바뀐 것이 오류 원인이었다 (S16). 토스는 요청~승인을 10분 안에 끝내야 한다 (S1). |
| 데이터 | 주문 번호(orderId), 결제 키(paymentKey), 금액(amount)을 서버에 저장하고 승인 뒤에도 보관(조회·취소에 필요) (S1). 재고 수량과 변경 이력 (S6의 컬리 재고 글, S17). 주문 이벤트 로그(상태·금액) (S16). 결제 데이터는 파트너 기록과 대조 (S5). |
| 꼭 다룰 위험 | 결제 금액 위조(클라이언트 값 믿지 않기) (S1). 웹훅 위조·재전송 공격 (S2). 중복 결제·중복 환불 (S5). 재고 동시 차감 오류 — 락 없이는 100명 동시 요청에서 재고 79장이 남음 (S17); 락은 커밋 뒤에 풀어야 함 (S17). 데드락 — 잠금 순서 불일치가 원인, 정렬로 해결 (S13). 쿠폰 사용 조건과 가격 변동의 충돌 (S16). 이벤트 누락·중복으로 인한 DB 불일치 (S16). 트래픽 폭주(플래시 세일) — Shopify는 플래시 세일 버스트를 일부러 만들어 테스트 (S4). |
| 볼 지표 | 주문 수·주문 금액·주문 상태 실시간 (S16). 요청 처리량(TPS)과 목표 대비 달성 (S13). 장애 지표: 오류율·지연·자원 사용률 경보, 요청 수가 갑자기 0이 되는 이상 (S3). CTR·CVR·ARPU 같은 실험 지표 (S11, 오늘의집 글에서 CTR·ARPU를 지표 예시로 듦). 무신사 결제 이탈률 18%→11%는 검색 결과 요약에서만 확인되어 근거로 쓰지 않음. |

## 3. 회사끼리 공통 / 회사마다 다른 것

| 구분 | 내용 |
|---|---|
| 공통 | 1) 결과 숫자(목표 TPS, 지표 정의, 통계 검정)를 사전에 정해 두고 측정한다 (컬리, 오늘의집, Shopify). 2) 사건 뒤에 사람이 아닌 시스템·절차를 살핀다 (Etsy, Shopify의 회고). 3) 서버가 최종 판단: 금액 검증(토스), 쿠폰 조건(컬리), 멱등성(컬리·Shopify·토스 웹훅). 4) 변경은 단계적으로 노출하고 경보로 되돌린다 (Amazon, Shopify 부하 테스트). 5) AI가 쓰이는 곳은 "테스트·검증 관문이 있는 자리"다 (Shopify 보안 점검·Helix). |
| 다른 점 | 배포: Amazon은 수일짜리 단계 배포·자동 롤백, 컬리는 목표 달성 확인 후 백그라운드 배포를 거쳐 정식 전환. 지표: 오늘의집은 YAML 지표 카탈로그+통계 통일, 다른 회사는 해당 자료를 읽지 못함. AI: Shopify는 개발 전 과정에 에이전트, Coupang은 서비스 기능(분류·번역)에 LLM, 컬리·토스·Amazon 글은 AI 언급 없음. 사고 대응 문서: Etsy는 학습 중심 회고, Shopify는 런북·표 중심. |

## 4. 읽은 출처 (19개)

| 번호 | URL | 확인한 것 |
|---|---|---|
| S1 | https://docs.tosspayments.com/guides/v2/payment-widget/integration | 금액·orderId 서버 검증, 10분 승인 제한, 시크릿 키 서버 보관 |
| S2 | https://docs.tosspayments.com/guides/v2/webhook | 웹훅 재전송 정책, 서명 검증, 5분 시차, 결제 조회 재확인 |
| S3 | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments (aws.amazon.com/builders-library 원 주소에서 이전됨) | Amazon 배포 파이프라인, 원박스, 대기 시간, 경보·자동 롤백 |
| S4 | https://shopify.engineering/bfcm-readiness-2025 | 부하 테스트, Game Day, Resiliency Matrix, 24시간 대응, AI 언급 없음 |
| S5 | https://shopify.engineering/building-resilient-payment-systems | 멱등성 키, 대사, 속도 제한, 서킷 브레이커 |
| S6 | https://shopify.engineering/building-an-agentic-harness-that-outlasts-the-model | 보안 점검 에이전트 9단계, 테스트로 증명 |
| S7 | https://shopify.engineering/helix | 4관문(테스트·화면·리뷰어·사람 승인) |
| S8 | https://shopify.engineering/under-the-river | River 통계, PR 리뷰 설정, 공개 대화 |
| S9 | https://shopify.dev/docs/api/polaris/using-polaris-web-components | 컴포넌트 접근성 내장 범위, 개발자가 할 일, 키보드 테스트 |
| S10 | https://shopify.dev/docs/apps/design | 앱 디자인 가이드 구조, 권장 어조 |
| S11 | https://www.bucketplace.com/post/2026-02-06-%EC%8B%A0%EB%A2%B0%ED%95%A0-%EC%88%98-%EC%9E%88%EB%8A%94-%EB%A9%94%ED%8A%B8%EB%A6%AD%EA%B3%BC-%EC%8B%A4%ED%97%98-%ED%94%8C%EB%9E%AB%ED%8F%BC/ | 오늘의집 PRD A/B 항목, 지표 정의, 검정 통일, AI 에이전트 |
| S12 | https://extfiles.etsy.com/DebriefingFacilitationGuide.pdf (+ https://github.com/etsy/DebriefingFacilitationGuide 소개 글) | Etsy 회고 안내서 목차·본문 앞부분(타임라인, 진행자, 문서화, 대시보드 함정). PDF 약 30쪽 중 서론~문서화·기대 설정까지 읽음, 질문 기법 장은 읽지 않음 |
| S13 | https://helloworld.kurly.com/blog/vsms-performance-experiment/ | 컬리 재고 시스템 목표 TPS, 데드락, 로그 분리 |
| S15 | https://www.coupang.jobs/en/life-at-coupang/engineering-blog/accelerating-coupang-s-ai-journey-with-llms/ | Coupang LLM 서비스 기능 사용, 평가 방식 |
| S16 | https://helloworld.kurly.com/blog/order-monitoring-service/ 및 https://helloworld.kurly.com/blog/%EC%BF%A0%ED%8F%B0%EA%B3%BC-%ED%95%A0%EC%9D%B8%EC%9C%BC%EB%A1%9C-%EC%95%9E%EB%8B%A4%EB%A6%AC%EC%82%B4-%ED%95%98%EB%82%98-%EB%8D%94-%ED%8C%90%EB%A7%A4%ED%95%9C-%EC%9D%B4%EC%95%BC%EA%B8%B0/ | 주문 모니터링 구조, 쿠폰·가격 변동 사례 |
| S17 | https://helloworld.kurly.com/blog/distributed-redisson-lock/ | 분산락, 커밋 후 해제, 동시 요청 테스트 결과 |
| S18 | https://shopify.dev/docs/api/polaris | Polaris는 웹 컴포넌트 기반 통합 UI라는 소개만 있음(접근성·토큰 언급 없음) |

(S14는 S11과 같은 글이라 번호를 쓰지 않는다. 읽은 글 수: 토스 2, Amazon 1, Shopify 엔지니어링 5, Shopify 개발자 문서 3, 오늘의집 1, Etsy 2(PDF·GitHub 소개), 컬리 4, Coupang 1 = 19개.)

## 5. 열리지 않은 출처 / 읽지 못한 것

| URL | 상태 |
|---|---|
| https://www.etsy.com/codeascraft/debriefing-facilitation-guide/ | 403 (같은 내용은 PDF로 읽음) |
| https://etsy.com/codeascraft/reducing-experiment-duration-with-predicted-control-variates | 403 — Etsy 실험 글은 검색 요약만 봤으므로 근거로 쓰지 않음 |
| https://medium.com/coupang-engineering (및 디자인 시스템 글) | 403 |
| https://medium.com/musinsa-tech, techblog.musinsa.com 글 4개(무신사페이, SLO·모니터·배포 자동화, 주문/클레임 환불 구조, QA 엔지니어) | 403 |
| https://medium.com/29cm, 이굿위크 장애대응 기록 글 | 403 |
| https://www.bucketplace.com/culture/tech/ | 404 |
| https://polaris.shopify.com/..., polaris-react.shopify.com/... | shopify.dev로 이전(301). 이전된 페이지에는 접근성·토큰 내용이 거의 없었음 |
| Amazon 원 주소 aws.amazon.com/builders-library/... | 301로 builder.aws.com 이동, 이동된 주소는 읽음 |

## 6. 빼기로 한 후보와 까닭

| 후보 | 까닭 |
|---|---|
| 쿠팡 | 엔지니어링 글 대부분이 Medium(403). 읽은 것은 LLM 글 하나뿐이라 단계별 산출물(배포·실험)은 확인 못 함. 검색 요약에 나온 A/B 서킷 브레이커·스테이지→카나리→전체 배포는 원문을 못 열어 쓰지 않음. 따라서 표에서는 AI 활용 칸에서만 인용. |
| 무신사 | 기술 블로그 전부 열리지 않음. 표에 넣지 않음. |
| 29CM | 열리지 않음(Medium 403). |
| Amazon | 배포 글 하나만 읽음. 기획·디자인 단계 자료(Working Backwards 등)는 이번에 읽지 않음. |
| Etsy | 사후 회고 안내서만 읽음. 배포·실험 글은 403. |
| 컬리 | 3개 글(재고 성능, 주문 모니터링·쿠폰, 분산락)은 읽음. 디자인·AI 활용 자료는 확인 못 함. |
| 디자인 단계 전반 | 한국 회사의 공개 디자인 문서는 하나도 열지 못함. Shopify만 확인. |
| AI 활용 (기획·디자인·배포) | 읽은 자료 안에 해당 내용 없음("공개 자료 없음"으로 표기). |
