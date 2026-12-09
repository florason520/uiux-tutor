# 문서 양식

학습자가 **복사해 채우는** 양식이다. 복사·작성은 학습자(또는 학습자가 맡긴 작업 AI)가 하고, 튜터는 양식을 보여 주고 리뷰만 한다. 어느 step에서 쓰는지는 [../stages/](../stages/)의 "정본 산출물" 칸.

| 양식 | 둘 곳 | 파일 |
|---|---|---|
| PRD (1쪽) | Notion | [prd.md](prd.md) |
| 역설계 기록 (클론) | Notion | [reverse.md](reverse.md) |
| 인터뷰 질문지·정리 | Notion (비공개) | [interviews.md](interviews.md) |
| 결정 기록 ADR | Notion (데이터베이스 권장) | [adr.md](adr.md) |
| 회의록 | Notion | [meeting.md](meeting.md) |
| 사용성 테스트 | Notion (비공개) | [usability-test.md](usability-test.md) |
| 운영 일지 (배포·롤백 기록 포함) | Notion | [ops-log.md](ops-log.md) |
| 장애 회고 | Notion | [incident.md](incident.md) |
| 회고 · 케이스 스터디 | Notion | [case-study.md](case-study.md) |
| 데이터 모델·상태 전이도 | 저장소 `docs/data-model.md` | [data-model.md](data-model.md) |
| `DESIGN.md` | 저장소 맨 위 | [design-md.md](design-md.md) |
| `CLAUDE.md` | 저장소 맨 위 | [claude-md.md](claude-md.md) |
| 사양 (작업 AI에게 맡길 일) | 저장소 `docs/specs/<step-id>.md` | [spec.md](spec.md) |
| PR 셀프 리뷰 + AI 사용 기록 | PR 설명 | [pr-review.md](pr-review.md) |

- 왜 나누나: 사람이 쓰고 고치고 함께 검토하는 문서는 Notion, 작업 AI가 코드를 만들 때마다 읽는 파일은 코드 옆 저장소, 코드 변경 설명은 그 변경과 한 묶음인 PR.
- Notion에 둔 문서는 `CLAUDE.md` 에 링크를 적어 작업 AI가 찾게 한다. Notion을 연결하지 않았으면 Markdown으로 내보내 저장소 `docs/` 에 둔다([../tools.md](../tools.md) "Notion").
- 클론이면 "근거" 칸에 원본 화면 주소·캡처 번호·도움말 문장을 적는다. 원본 캡처 파일은 저장소·Notion 공개 페이지에 넣지 않고 내 컴퓨터에 두고 번호만 적는다.
- 언어 규칙은 [../rules.md](../rules.md) "언어".
