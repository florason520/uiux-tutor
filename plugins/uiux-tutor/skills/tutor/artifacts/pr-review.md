# 양식 — PR 셀프 리뷰 + AI 사용 기록 (PR 설명)

```markdown
## 무엇을
## 왜 (PRD 흐름·ADR 링크)
## AI 사용 기록
| 맡긴 것 | 내가 고친 것 | 한 줄씩 설명할 수 있나 |
|---|---|---|
## `/code-review` 결과
| 지적 | 받아들임 / 버림 | 까닭 |
|---|---|---|
## 확인한 것 (줄마다 근거: 실행 출력이나 파일:줄)
- [ ] `npm run build` · `npm run lint` · `npx tsc --noEmit` · `npm test`
- [ ] 데이터를 바꾸거나 id로 내 것만 읽는 서버 코드마다 로그인·소유자 검사 (파일:줄)
- [ ] 서버에서 입력 검사
- [ ] 이 PR에 걸린 도메인 필수 시험 (시험 이름·결과)
- [ ] 로딩·빈·오류 상태
- [ ] 키보드로 조작, 대비 4.5:1
- [ ] 비밀 값·`.env` 없음
- [ ] 새 라이브러리를 더했으면 `npm audit --audit-level=high` 통과([npm audit](https://docs.npmjs.com/cli/v10/commands/npm-audit))
- [ ] 화면 값이 DESIGN.md 토큰과 같음
## 화면 (전/후, 개인정보 없는 것)
## 리뷰어에게 묻고 싶은 것
```
