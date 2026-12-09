# 양식 — `DESIGN.md` (저장소 맨 위)

[Google DESIGN.md 규격](https://github.com/google-labs-code/design.md)(alpha, Apache-2.0). 맨 위 YAML 토큰은 작업 AI가 쓰는 **정확한 값**, 아래 본문은 그 값을 **왜** 쓰는지와 어떻게 쓰는지다. 키와 절 제목은 규격대로 영어로 두고 본문은 한국어로 쓴다([../rules.md](../rules.md) "언어").

```markdown
---
name: (가상 이름)
colors:
  primary: "#…"
  on-primary: "#…"
  surface: "#…"
  text: "#…"
  error: "#…"
typography:
  heading-lg:
    fontFamily: (무료 글꼴)
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.3
  body-md:
    fontFamily: (무료 글꼴)
    fontSize: 1rem
    lineHeight: 1.6
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 12px
---

## Overview
(이 서비스의 화면이 주는 느낌과 원칙 2~3줄)

## Colors
- **primary (#…)**: 어디에 쓰나, 왜

## Typography

## Layout

## Shapes

## Components
(부품마다 상태: 기본·hover·focus·disabled·오류)

## Do's and Don'ts
- 본문 글자 대비 4.5:1 이상
```

- 절은 빼도 되지만, 있는 절은 이 순서여야 한다(규격의 절 이름): Overview · Colors · Typography · Layout · Elevation & Depth · Shapes · Motion & Micro-interaction · Voice & Content Strategy · Components · Do's and Don'ts. 토큰 참조는 `{colors.primary}`, 상태는 `button-primary-hover` 처럼 따로 된 컴포넌트 항목.
- YAML 키·절 제목 언어는 [../rules.md](../rules.md) "언어".
- 값은 Figma 변수와 같아야 한다. 확인하지 못한 값은 지어내지 말고 비워 두고 본문에 "확인 못 함"이라고 적는다.
- 검사: `npx -p @google/design.md designmd lint DESIGN.md` (Windows도 이 형태 — 규격 README). Tailwind 4 `@theme` 로 내보내기: `npx -p @google/design.md designmd export --format css-tailwind DESIGN.md`.
- 다른 회사의 DESIGN.md는 대조용으로만 본다([../rules.md](../rules.md)).
