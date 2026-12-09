# 양식 — `CLAUDE.md` (저장소 맨 위)

Claude Code(작업 AI)가 매 세션 읽는 프로젝트 안내 파일. **코드를 읽어서는 알 수 없는 것만 짧게** 쓴다(Claude Code 공식 모범 사례 "Keep CLAUDE.md short", 공식 메모리 문서는 한 파일 200줄 안쪽을 권함). `CLAUDE.md` 는 맥락일 뿐 막는 장치가 아니다 — 꼭 막아야 하는 일은 hook으로 막는다(공식 메모리 문서).

```markdown
# (가상 이름)

## 따를 문서
- PRD: (Notion 링크)
- 결정 기록(ADR): (Notion 링크)
- 데이터 모델: docs/data-model.md
- 맡긴 일의 사양: docs/specs/ (맡길 때 그 파일을 알려 줌)
- 화면은 DESIGN.md 의 토큰과 규칙을 따른다. 없는 값을 지어내지 않는다.

## 명령
- 검사: npm run lint · npx tsc --noEmit · npm test
- 일을 끝냈다고 하기 전에 위 검사를 돌리고, 실행한 명령과 출력을 보여 준다.

## 하지 말 것
- 비밀 키·.env 파일을 만들거나 읽거나 커밋하지 않는다.
- DB 마이그레이션 실행, 운영 데이터 변경, 배포, 결제 요청, 가입·로그인은 하지 않는다(사람이 한다).
- PRD "안 할 것"에 있는 기능을 만들지 않는다.
- 새 라이브러리는 묻고 쓴다.

## 이 프로젝트의 약속 (코드에 안 보이는 것만)
- (예: 금액은 정수 원 단위로 저장)
- (예: 브랜치 이름은 `<step-id>/<짧은-설명>`, 커밋 메시지는 `feat: …`·`fix: …`·`docs: …` 처럼 종류를 앞에)
```

- "하지 말 것"은 [../rules.md](../rules.md) "사람만 하는 일"에서 온다.
- `CLAUDE.md` 는 지시일 뿐이라, 꼭 막아야 하는 것은 설정으로 막는다. 큰 프로젝트는 저장소 `.claude/settings.json` 에 작업 AI가 비밀 값 파일을 못 읽게 둔다(공식 설정 문서의 예, https://code.claude.com/docs/en/settings):

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Read(./.env.*)"]
  }
}
```
- 리뷰에서 보는 것: 따를 문서 링크, 검사 명령, 하지 말 것([../review.md](../review.md)).
