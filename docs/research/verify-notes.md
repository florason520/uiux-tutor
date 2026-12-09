# 원문 대조 기록 (Claude가 직접 열어 확인)

## b2b-saas.md
- Figma F1 (200): 개발자에게 PR 댓글을 보이기 전 "2주 동안 정밀도 70% 이상, 민망한 오탐 없음" 기준 — 맞음. 출시 한 달 안에 80% 도달 — 맞음.
  - 고칠 점: 에이전트 요약 "80%에서 머지 필수"는 부정확. 원문은 정밀도가 계속 좋아져서 "리뷰를 마치지 않은 PR은 머지 못 함" 요구 사항을 두게 됐다는 것(80%라는 문턱에 묶인 규칙 아님). 그 뒤 모델 업체 장애 대비 failover·재시도, 원격 측정을 붙임.
- Slack SL1 (200): AI+AST 테스트 변환 — 선택한 파일 기준 변환 성공률 80%, 약 500개 테스트 변환·통과, 개발자 시간 22% 절감(통과한 경우만 센 값이라고 원문이 밝힘) — 맞음.

## realtime-ops.md
- Vercel KB (200): Functions가 WebSocket을 "public beta on all plans"로 지원, 재연결·공유 상태 위치 안내 — 맞음.
- Vercel limitations (200): 최대 시간 Hobby 300초(기본·최대), Pro·Enterprise 기본 300초·최대 800초, 확장 1800초는 Beta — 맞음(에이전트는 1800초 베타는 안 적음).

## ecommerce.md
- 컬리 분산 락 글 (200): 락 없이 100건 동시 발급 요청 → 남은 재고 79개(0이어야 함) — 맞음(터미널 글자 깨짐으로 숫자·코드만 확인).
- Shopify "Under the River" (200): River는 사내 Slack의 AI 에이전트, 병합 PR 8개 중 1개를 공동 작성 — 맞음.

## plan-design.md
- WCAG 2.2 Understanding 2.5.8 (200): 포인터 대상 최소 24×24 CSS px(예외 있음) — 맞음.
- 토스 TDS "토큰 3단계(Base/Semantic/Component)": toss.tech 글은 200이지만 본문이 스크립트로 그려져 curl로 문장을 못 꺼냄 — 확인 못 함(브라우저로 다시 확인 필요).
- 참고: 에이전트가 Linear 페이지에서 "AI 에이전트는 서버에 연결하라"는 문구를 만났으나 따르지 않았다고 보고.

## fintech.md, booking.md
- 두 파일 모두 숫자를 요약 도구 값으로 표시함. 설계서에 쓸 숫자만 골라 대조 예정.
- 당근 SEED llms.txt (200): AI용 문서 색인(파운데이션·컴포넌트·패턴별 llms.txt) — 맞음. MCP·skills 언급은 이 색인 파일에선 확인 못 함.
- GitHub Primer MCP 문서 (200): `@primer/mcp` 로컬 서버가 AI 에이전트에게 토큰·컴포넌트·패턴·아이콘을 알려 줌, 도구 목록(init, list_components, get_component …) — 맞음. 도구 개수 19개는 세지 않음.

## design-v2.md 에 쓴 근거 추가 대조
- 토스페이먼츠 결제위젯 연동 (200): 결제 요청 전 orderId·amount를 서버에 임시 저장, 돌아온 amount와 같은지 반드시 확인, 다르면 결제 취소 — 맞음.
- Basecamp Shape Up 6장 (200): 피치 다섯 요소 Problem·Appetite·Solution·(Rabbit holes·No-gos) — 앞 세 개 문장 확인, 뒤 둘은 조사 파일 기준.
- Notion 샤딩 글 (200): block 데이터를 workspace ID로 나눔 — 맞음.
- Notion 샤딩 글 다시 읽음: 성능 때문에 데이터를 480개 논리 샤드·32개 물리 DB로 나눈 글이다(워크스페이스 ID로 나눔, 행마다 `space_id` 를 둠). **보안·조직 격리(다른 조직 데이터 조회 막기)에 대한 글이 아니다.** b2b-saas.md 의 "Notion은 조직 키로 모든 쿼리를 좁힘"은 원문에 없는 해석 → 설계서 원칙 3의 근거에서 뺌. 남길 수 있는 것은 "모든 데이터 행에 조직 ID를 둔다"는 데이터 모델 사례까지.
- Linear members-roles (200): 팀 삭제·비공개 전환·상위 팀 변경은 팀 오너만, 게스트는 팀 오너가 될 수 없음, 팀 오너 역할은 Business·Enterprise — 맞음. 설계서 원칙 3의 새 근거.

## Notion (문서 도구로 쓰기 — 설계서 6절)
- Notion MCP 시작 문서 (200, developers.notion.com/guides/mcp/get-started-with-mcp): 원격 서버 `https://mcp.notion.com/mcp`, Claude Code는 `claude mcp add --transport http notion https://mcp.notion.com/mcp` 뒤 `/mcp` 에서 OAuth. 브라우저 로그인 없는 토큰 방식은 Business·Enterprise만 — 맞음.
- 내보내기 도움말 (200): 데이터베이스가 아닌 페이지는 Markdown으로, 전체 페이지 데이터베이스는 CSV + 하위 페이지 Markdown — 맞음.
- 요금제 (200): Free·Plus·Business·Enterprise, 무료 요금제 파일 하나당 5MB, 학생·교사용 안내 있음 — 맞음. 학생 요금제의 자세한 조건은 확인 못 함.

## Claude Code 모범 사례 (step 공통 틀의 근거 — 강의 대신)
- code.claude.com/docs/en/best-practices.md (200) 직접 읽음:
  - "Write a specific prompt": 파일을 짚고, 증상을 말하고, "고쳐졌다"가 무엇인지 먼저 말하라.
  - "Brainstorm with Claude first": 원하는 것이 정해지지 않았으면 Claude에게 인터뷰를 시켜 SPEC.md를 쓰게 하고, 새 세션에서 그 사양으로 만든다.
  - "Give Claude a check to run": 통과/실패가 나오는 검사(테스트·빌드·lint·브라우저 스크린샷)를 주고, 증거(실행한 명령과 출력)를 요구하라.
  - "Review against your spec": 사양과 대조하는 리뷰를 따로(서브에이전트) 시켜라.
  - "Keep CLAUDE.md short": 코드를 읽어 알 수 없는 것만 적는다(회의에서 정한 결정, 배포 절차 등).
