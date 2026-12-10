# 교재 지도 — 개념과 강의 회차

튜터가 가르칠 때 쓰는 교재 내용의 위치다. 내용은 공개 강의 저장소 [joona0306/uiux-frontend-course](https://github.com/joona0306/uiux-frontend-course) 커밋 `440cef3` 의 회차 README에 있다. 학습자는 강의를 받지 않아도 된다 — 튜터가 그 절을 읽고 학습자 프로젝트에 맞춰 가르친다([teach.md](teach.md) "한 장 가르치기").

## 읽는 법

- 회차 README 원문 주소: `https://raw.githubusercontent.com/joona0306/uiux-frontend-course/440cef3/<폴더>/README.md` (폴더는 아래 회차 표). 필요한 절만 읽는다(`README:줄` 은 그 커밋 기준 줄 번호, 못 찾으면 절 제목으로).
- 그 회차의 완성 예제는 같은 폴더 `examples/`, 과제 정답은 `solutions/` 에 있다. 설명에 쓸 짧은 예제가 필요하면 여기서 고른다.
- 강의 글은 CC BY-NC-SA 4.0, 코드는 MIT다. 설명에 강의 내용을 쓸 때는 "출처: 강의 ○○ (회차 이름)"을 한 줄 붙이고 링크를 단다(`https://github.com/joona0306/uiux-frontend-course/tree/440cef3/<폴더>`).
- 개념 목록에 없는 지식(예: 지도 API, 로그인 라이브러리)은 공식 문서로 가르친다. 문서 주소는 열어 확인한 것만 쓴다.
- "강의에 설명 없음"인 개념은 공식 문서로 짧게 가르친다.

## 회차 표 (번호 → 폴더)

| # | 과정 일차 | 회차 | 폴더 |
|---|---|---|---|
| 1 | 1~2 | W01. 웹의 원리와 작업 환경 | `00-web/w01-start` |
| 2 | 3~4 | W02. HTML 문서 구조와 텍스트 | `00-web/w02-html-text` |
| 3 | 5~6 | W03. 링크·이미지·목록·표 | `00-web/w03-html-media` |
| 4 | 7~8 | W04. 시맨틱 태그와 접근성 기초 | `00-web/w04-html-semantic` |
| 5 | 9~10 | W05. 폼 | `00-web/w05-html-form` |
| 6 | 11~12 | W06. CSS 연결·선택자·우선순위 | `00-web/w06-css-selectors` |
| 7 | 13~14 | W07. 단위·색·글자 | `00-web/w07-css-text` |
| 8 | 15~16 | W08. 박스 모델 | `00-web/w08-css-box` |
| 9 | 17~18 | W09. 배경·display·overflow | `00-web/w09-css-display` |
| 10 | 19~20 | W10. Flexbox ① 방향·간격·정렬 | `00-web/w10-flex-1` |
| 11 | 21~22 | W11. Flexbox ② 늘이기·줄이기·줄바꿈, 레이아웃 실습 | `00-web/w11-flex-2` |
| 12 | 23~24 | W12. position | `00-web/w12-position` |
| 13 | 25~26 | W13. Grid | `00-web/w13-grid` |
| 14 | 27~28 | W14. 반응형 ① 미디어쿼리·모바일 우선 | `00-web/w14-responsive` |
| 15 | 29~30 | W15. 반응형 ② 유연한 이미지·단위·clamp·컨테이너 쿼리 맛보기 | `00-web/w15-responsive-2` |
| 16 | 31~32 | W16. transition·transform·animation | `00-web/w16-motion` |
| 17 | 33~34 | W17. CSS 변수와 코드 정리 | `00-web/w17-css-variables` |
| 18 | 35~36 | W18. 퍼블리싱 실습 ① 시안 읽기·토큰·마크업 | `00-web/w18-publishing-1` |
| 19 | 37~38 | W19. 퍼블리싱 실습 ② 배치와 반응형 | `00-web/w19-publishing-2` |
| 20 | 39~40 | W20. 퍼블리싱 실습 ③ 움직임·접근성·품질 점검 | `00-web/w20-publishing-3` |
| 21 | 41~42 | W21. 웹 기초 점검 | `00-web/w21-checkpoint` |
| 22 | 43~44 | F01. Figma 기초와 Auto Layout | `00-figma-ux/f01-figma-basics` |
| 23 | 45~46 | F02. 서비스 분석과 사용자 리서치 | `00-figma-ux/f02-ux-research` |
| 24 | 47~48 | F03. 사용자 여정·IA·와이어프레임·요구사항 | `00-figma-ux/f03-ux-structure` |
| 25 | 49~50 | F04. 컴포넌트와 Variants | `00-figma-ux/f04-components` |
| 26 | 51~52 | F05. Variables와 스타일 (디자인 토큰) | `00-figma-ux/f05-variables-styles` |
| 27 | 53~54 | F06. 반응형 프레임·앱 UI·디자인 시스템 | `00-figma-ux/f06-responsive-system` |
| 28 | 55~56 | F07. 인터랙션 프로토타입과 사용성 테스트 | `00-figma-ux/f07-prototype` |
| 29 | 57~58 | F08. AI 디자인 도구 활용 | `00-figma-ux/f08-ai-design` |
| 30 | 59~60 | Day 01. JavaScript 첫걸음 — 콘솔, 변수, 자료형, 연산자 | `01-javascript/day01-variables` |
| 31 | 61~62 | Day 02. 조건문과 반복문 — 상황에 따라, 여러 번 | `01-javascript/day02-conditions-loops` |
| 32 | 63~64 | Day 03. 함수 — 자주 쓰는 코드에 이름 붙이기 | `01-javascript/day03-functions` |
| 33 | 65~66 | Day 04. 배열과 객체 — 상품 목록 데이터 다루기 | `01-javascript/day04-arrays-objects` |
| 34 | 67~68 | JS 복습 ① 배열·객체 집중 | `01-javascript/day04a-review` |
| 35 | 69~70 | Day 05. DOM — JavaScript로 화면 바꾸기 | `01-javascript/day05-dom` |
| 36 | 71~72 | Day 06. 이벤트 — 누르면 반응하는 화면 | `01-javascript/day06-events` |
| 37 | 73~74 | JS 인터랙션 ① 모바일 메뉴·탭·아코디언 | `01-javascript/day06a-interaction-1` |
| 38 | 75~76 | JS 인터랙션 ② 슬라이드(캐러셀)·모달 | `01-javascript/day06b-interaction-2` |
| 39 | 77~78 | JS 폼 검사 | `01-javascript/day06c-form-validation` |
| 40 | 79~80 | Day 07. 모듈과 fetch — 파일 나누기, 데이터 불러오기 | `01-javascript/day07-modules-fetch` |
| 41 | 81~82 | Day 08. 종합 실습 — 상품 카드 목록 앱 | `01-javascript/day08-product-app` |
| 42 | 83~84 | JS 디버깅 연습 (DevTools·오류 읽기) | `01-javascript/day08a-debugging` |
| 43 | 85~86 | JS 종합 복습 | `01-javascript/day08b-review` |
| 44 | 87~88 | JS 마무리 실습 — 퍼블리싱 실습 페이지에 동작 붙이기 | `01-javascript/day08c-final-practice` |
| 45 | 89~90 | JS 점검 (보충·평가) | `01-javascript/checkpoint` |
| 46 | 91~92 | Day 09. Git 첫걸음 — 내 작업에 "버전 기록" 남기기 | `02-git/day09-git-basics` |
| 47 | 93~94 | Day 10. GitHub — 내 기록을 인터넷에 올리고, 웹사이트로 배포하기 | `02-git/day10-github` |
| 48 | 95~96 | Day 27. GitHub 협업 — 브랜치, Pull Request, 충돌 해결 | `07-github-collab/day27-branch-pr` |
| 49 | 97~98 | Day 11. React 시작 — Vite로 프로젝트 만들고 JSX 쓰기 | `03-react-basic/day11-react-start` |
| 50 | 99~100 | Day 12. 컴포넌트와 props — 화면을 부품으로 나누기 | `03-react-basic/day12-components-props` |
| 51 | 101~102 | Day 13. state와 이벤트 — 누르면 바뀌는 화면 | `03-react-basic/day13-state-events` |
| 52 | 103~104 | Day 14. 조건부 렌더링과 목록 — 상품 카드 목록 그리기 | `03-react-basic/day14-conditional-list` |
| 53 | 105~106 | Day 15. 폼 다루기 — 제어 컴포넌트와 state 끌어올리기 | `03-react-basic/day15-forms` |
| 54 | 107~108 | React 복습 ① state·props·폼 | `03-react-basic/day15a-review` |
| 55 | 109~110 | Day 16. useEffect와 fetch — Day 08 상품 앱을 React로 다시 만들기 | `03-react-basic/day16-effect-fetch` |
| 56 | 111~112 | React 실습 — 상품 앱 기능 늘리기 | `03-react-basic/day16a-practice` |
| 57 | 113~114 | Day 17. React Router — 한 앱 안에 여러 페이지 만들기 | `04-react-advanced/day17-router` |
| 58 | 115~116 | Day 18. CSS Modules — 이 스타일은 이 컴포넌트에서만 | `04-react-advanced/day18-css-modules` |
| 59 | 117~118 | Day 19. Tailwind CSS — Figma 속성 값을 class로 바로 쓰기 | `04-react-advanced/day19-tailwind` |
| 60 | 119~120 | React 복습 ② Router·스타일링 | `04-react-advanced/day19a-review` |
| 61 | 121~122 | Day 20. 미니 프로젝트 — 나의 포트폴리오 사이트 | `04-react-advanced/day20-mini-portfolio` |
| 62 | 123~124 | React 점검 (보충·평가) | `04-react-advanced/checkpoint` |
| 63 | 125~126 | Day 21. Next.js 시작 — 폴더가 곧 주소가 되는 React | `05-nextjs/day21-next-start` |
| 64 | 127~128 | Day 22. 동적 라우트 — 폴더 하나로 상세 페이지 여러 개 | `05-nextjs/day22-dynamic-routes` |
| 65 | 129~130 | Day 23. 서버 컴포넌트 vs 클라이언트 컴포넌트 | `05-nextjs/day23-server-client` |
| 66 | 131~132 | Day 24. Tailwind 정리 · 포트폴리오 옮기기 · Vercel 배포 | `05-nextjs/day24-deploy` |
| 67 | 133~134 | Next.js 복습 | `05-nextjs/day24a-review` |
| 68 | 135~136 | Next.js 실습 — next-shop 기능 늘리기 | `05-nextjs/day24b-practice` |
| 69 | 137~138 | Day 25. Figma → 코드 ① 디자인 토큰과 Auto Layout | `06-figma-to-code/day25-tokens-layout` |
| 70 | 139~140 | Day 26. Figma → 코드 ② 컴포넌트·Variants → React props, 반응형 화면 | `06-figma-to-code/day26-components` |
| 71 | 141~142 | R01. React 인터랙션과 접근성 (모바일 메뉴·모달·슬라이드) | `09-pro-ready/r01-react-interaction` |
| 72 | 143~144 | R02. 반응형·품질 점검 (DevTools 기기 모드, Lighthouse, ESLint, HTML 검사) | `09-pro-ready/r02-quality` |
| 73 | 145~146 | R03. AI 코딩 도구 활용 | `09-pro-ready/r03-ai-coding` |
| 74 | 147~148 | R04. 운영 데이터 (GA4 이벤트) | `09-pro-ready/r04-analytics` |
| 75 | 149–154 | R05. 개인 실습: 내 시안 한 화면을 Next.js로 끝까지 (6일) | `09-pro-ready/r05-solo-build` |
| 76 | 155–158 | R06. 팀 리허설 (3명, 4일) | `09-pro-ready/r06-team-rehearsal` |
| 77 | 159~160 | R07. 프로젝트 준비 | `09-pro-ready/r07-project-prep` |
| 78 | 161–182 | 프로젝트 1 · 상용 서비스 클론 (22일) | `10-project-1-clone` |
| 79 | 183–217 | 프로젝트 2 · 반응형 웹사이트 (35일) | `11-project-2-web` |

## 개념 목록 — 무엇을 어디서 가르치나
| ID | 묶음 | 개념 | 배운 곳 (짧은 수업 재료) | 메모 |
|---|---|---|---|---|
| html-attr | HTML | 태그·요소·여는/닫는 태그, 속성(`이름="값"`) | 1 W01 「4 › 한 줄씩 뜯어보기」 README:264~273, 2 W02 「오늘 쓰는 말」 README:30 | |
| html-skeleton | HTML | 문서 뼈대(`<!DOCTYPE>`·`lang="ko"`·`<meta charset>`·`<title>`), Emmet `!`+Tab | 2 W02 「1. 문서 뼈대」 README:64~135 | |
| html-text | HTML | 제목 단계 `h1`~`h3`(건너뛰지 않기)·문단·`<strong>`·`<br>`·빈 요소·중첩 | 2 W02 「2. 제목과 문단」~「5. 줄바꿈과 구분선」 README:149~347 | |
| html-comment | HTML | HTML 주석 `<!-- -->`(코드를 지우지 않고 꺼 두기) | 2 W02 「6. 주석과 들여쓰기」 README:394~427 | |
| html-img-path | HTML | `<img src alt width height>`, 상대 경로 `images/…`·`../`, Console `404 (Not Found)` 읽기, alt 쓰는 법(꾸밈 그림은 `alt=""`) | 3 W03 「1. 이미지」 README:71~148 (404 README:118~128, alt README:139~145) | |
| html-list | HTML | 목록 `<ul>`·`<li>`(ul 안에는 li만) | 3 W03 「2. 목록」 README:149~163 | |
| html-link | HTML | 링크 `<a href>`, 상대 경로 링크, 갈 곳이 보이는 링크 글자, `target="_blank"`·`rel` | 3 W03 「4. 링크」 README:354~483 | |
| html-semantic | HTML | 시맨틱 태그 `header`·`nav`·`main`·`section`·`article`·`aside`·`footer`·`small`, 뜻 없는 `div`·`span` | 4 W04 「1. 시맨틱 태그」 README:65~100, 「5. article과 aside」 README:349~406, 「6. 바닥글」 README:410~450 | |
| html-class-id | HTML | `class` 와 `id` 차이(id는 페이지에 하나), 클래스 여러 개 붙이기 | 4 W04 「3 › class와 id는 무엇이 다를까?」 README:229~237 | 클래스 두 개는 6 W06 「4-2 › Step 9」 README:634~645 |
| html-anchor-link | HTML | 같은 페이지 `#id` 링크(`href="#top"` ↔ `id="top"`) | 4 W04 「2 › Step 2」 README:138~183 | |
| html-validator | HTML | W3C HTML 검사기(`validator.w3.org/nu/`) | 4 W04 「7 › HTML 검사기 쓰는 법」 README:479~511 | |
| html-myshop-markup | HTML | MY SHOP 화면 구조와 클래스 이름(`header`·`search`·`filters`·`filter-btn`·`is-active`·`result-count`, 상품 카드 `product-list`/`product-card`/`product-info`…, 빈 결과 문구) | 4 W04 「2~4절」 README:104~310, 10 W10 「4. MY SHOP에 적용하기」 README:606~985 | `filters`·`is-active`·`like-btn` 은 5 W05 도전 과제 README:485 에 처음 나옴 |
| html-form-label | HTML | `<form>`·`<label for>`↔`id`·`name`, 보내면 주소에 `?name=값` | 5 W05 「1. 폼과 label」 README:68~135 | |
| html-input-types | HTML | 입력칸 종류(`email`·`password`·`tel`)·`required`·`placeholder`·체크박스·라디오·`<textarea>`·선택 상자 `<select>`/`<option value>` | 5 W05 「2. 입력칸 종류」~「4」 README:136~386 | |
| html-button-type | HTML | `<button type="button">` 과 `type="submit"` | 5 W05 「5. 버튼과 보내기」 README:387~450 | |
| html-aria-label | HTML | 글자 없는 버튼·입력칸·`nav` 에 `aria-label` | 5 W05 도전 과제 README:485~486 | ③ 도전에서만 배움. 6 W06 준비 README:151 에 짧은 설명 |
| html-viewport | HTML | `<meta name="viewport">` 와 그 뜻 | 14 W14 「1. viewport 메타 태그」 README:92~150 | |
| html-details-dialog | HTML | `<details>`·`<summary>`, `<dialog>` | 18 W18 「Step 8」 README:662~700, 「Step 9」 README:704~746 | |
| html-aria-state | HTML | `aria-expanded`·`aria-controls`·`aria-labelledby`·`role="status"`/`aria-live` | 18 W18 「Step 3. 헤더와 메뉴」 README:421~467, 39 Day06c README:118~129 | |
| html-disabled | HTML | HTML `disabled` 속성 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(53 `challenge.md:12~13` 에 짧은 설명) |
| html-aria-pressed | HTML | 눌린 상태 버튼 `aria-pressed` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| css-basics | CSS 기초 | CSS 연결 `<link rel="stylesheet">`(여러 파일 순서), 규칙 문법, 태그·클래스·아이디 선택자, `color`·`background-color`, CSS 주석 `/* */` | 6 W06 「1. HTML에 CSS 연결하기」 README:157~233, 「2. 기본 선택자」 README:235~369, 「오늘 쓰는 말」 README:37 | |
| css-combinator | CSS 기초 | 자손 선택자·그룹 선택자·두 클래스 붙여 쓴 선택자(`.filter-btn.is-active`) | 6 W06 「3 › Step 5」 README:389~415, 「Step 6」 README:417~443, 「4-2 › Step 10」 README:659~686 | |
| css-pseudo-hover | CSS 기초 | `:hover`·`:focus-visible`·`outline`(`none` 금지)·`cursor: pointer`, Tab 이동 | 6 W06 「3 › Step 7」 README:445~502 | 16 W16 「3. :focus-visible」 README:278~328 에서 다시 자세히 |
| css-cascade | CSS 기초 | 상속(`inherit`)·명시도 점수·같은 점수면 나중 규칙 | 6 W06 「4-1. 상속」 README:510~586, 「4-2. 우선순위」 README:590~686 | `inherit` 값은 10 W10 README:668~675 에 처음 |
| css-web-font | CSS 기초 | Google Fonts `<link>` 와 `font-family` | 7 W07 「1. 웹 폰트」 README:120~193 | |
| css-units | CSS 기초 | 크기 단위 `px`·`rem`(px ÷ 16)·`%`·`em` | 7 W07 「2. 크기 단위」 README:197~377 | |
| css-color | CSS 기초 | hex·rgb·투명도 `rgb(… / 50%)` | 7 W07 「3. 색 — hex와 rgb」 README:379~494 | |
| css-text-style | CSS 기초 | `font-weight`·`line-height`·`letter-spacing`·`text-align` | 7 W07 「4. 글자 다듬기」 README:498~687 | `text-transform`(59 도전 `uppercase`)은 강의에 설명 없음 |
| css-box-model | CSS 기초 | 상자 네 겹(content·padding·border·margin), 테두리 세 값, 브라우저 기본 margin 없애기, 줄여 쓰기(시계 방향) | 8 W08 「1. 상자의 네 겹」 README:157~342, 「2. 줄여 쓰기와 시계 방향」 README:343~440 | |
| css-box-sizing | CSS 기초 | `box-sizing: border-box`(padding·border가 크기 안) | 8 W08 「3. box-sizing」 README:444~519 | |
| css-center-maxwidth | CSS 기초 | `max-width` + `margin: 0 auto` 가운데 두기 | 8 W08 「5. 가운데 두기」 README:592~637 | |
| css-list-link-reset | CSS 기초 | `list-style: none`, `text-decoration: none` | 8 W08 「2 › Step 5」 README:401~432, 6 W06 「3 › Step 5」 README:396~415 | |
| css-display | CSS 기초 | `display` block·inline·inline-block·none(Tab·낭독기도 못 읽음), float의 한계 | 9 W09 「2. display」 README:321~504, 「5. float」 README:784~793 | |
| css-overflow | CSS 기초 | `overflow: hidden`·`auto` | 9 W09 「3. overflow」 README:506~586 | |
| css-decor | CSS 기초 | 배경색·배경 그림, `border-radius`(알약 `9999px`, 원 `50%`)·`box-shadow`·`object-fit: cover`·`img { display: block }` | 9 W09 「1 › Step 1」 README:154 이후, 「4. 모서리·그림자·사진 맞추기」 README:588~775 | |
| css-flex-basics | CSS 배치 | `display: flex`, 컨테이너·아이템, 주축·교차축, `flex-direction`, `gap` | 10 W10 「1. Flexbox」~「2 › Step 4. gap」 README:72~389 | |
| css-flex-align | CSS 배치 | flex 정렬 `justify-content`·`align-items` | 10 W10 「2 › Step 5·6」 README:391~534 | |
| css-autolayout-map | CSS 배치 | Figma Auto Layout ↔ CSS 대응표(Hug·Fill·Fixed 포함) | 10 W10 「3. Figma Auto Layout ↔ CSS 대응표」 README:550~604, 11 W11 「3」 README:585~634 | |
| css-flex-wrap | CSS 배치 | 줄바꿈 `flex-wrap` | 11 W11 「1. 줄바꿈 — flex-wrap」 README:70~236 | |
| css-flex-grow | CSS 배치 | `flex: 1`·`flex-shrink`·`align-self`·`order`(조심해서) | 11 W11 「2. 늘이기·줄이기」 README:240~584 | |
| css-position | CSS 배치 | `position` relative·absolute·fixed·sticky, `z-index` | 12 W12 「1~6절」 README:77~405 | |
| css-grid | CSS 배치 | grid 켜기·`fr`·`repeat()`·`gap`, 영역 이름 `grid-template-areas`·`grid-area` | 13 W13 「1. Grid」~「4. repeat()」 README:78~296, 「6·7」 README:376~505 | |
| tool-device-mode | 도구 | DevTools 기기 모드(`Ctrl + Shift + M`), Responsive 폭 칸 | 14 W14 「0. DevTools 기기 모드」 README:74~86 | |
| css-media-query | CSS 반응형·움직임·토큰 | 모바일 우선, `@media (width >= …)`, 브레이크포인트 640/768/1024 | 14 W14 「2. 모바일 우선」~「4. 머리글도 모바일부터」 README:154~407 | |
| css-responsive-img | CSS 반응형·움직임·토큰 | 유연한 이미지(`max-width: 100%`·`height: auto`), `aspect-ratio` + `object-fit` | 15 W15 「1. 유연한 이미지」·「2」 README:77~220 | |
| css-clamp | CSS 반응형·움직임·토큰 | 단위 고르기와 `clamp(최소, 보통, 최대)` | 15 W15 「3. 단위」 README:224~280, 「4. clamp()」 README:316~377 | |
| css-transition-transform | CSS 반응형·움직임·토큰 | `transition`(평소 규칙에)·`transform`(translate·scale)·`@keyframes` + `animation` | 16 W16 「1. 상태와 transition」 README:77~169, 「2. transform」 README:173~262, 「4. @keyframes와 animation」 README:332~407 | |
| css-reduced-motion | CSS 반응형·움직임·토큰 | `prefers-reduced-motion`, DevTools Rendering 으로 흉내 | 16 W16 「5. prefers-reduced-motion」 README:411~471 | |
| css-opacity | CSS 기초 | 불투명도 `opacity` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(16 `exercises/exercise.css` 주석에만 나옴) |
| css-variables | CSS 반응형·움직임·토큰 | CSS 변수 `--이름`·`:root`·`var()`·대체값 | 17 W17 「1. CSS 변수」 README:71~155, 「5. 대체값」 README:380~437 | |
| css-tokens | CSS 반응형·움직임·토큰 | 디자인 토큰 이름 규칙(`color/primary` → `--color-primary`), 파일 나누기, class 이름 규칙(`is-`) | 17 W17 「2. 디자인 토큰」 README:159~215, 「6. 파일 나누기」 README:441~500, 「7. 이름 짓기 규칙」 README:512~519 | |
| css-contrast | CSS 반응형·움직임·토큰 | 글자 대비 4.5:1·3:1, Color Picker로 재기 | 17 W17 「8. 접근성 점검 — 대비와 포커스」 README:577~624 | |
| css-dark-mode | CSS 반응형·움직임·토큰 | `prefers-color-scheme: dark` 로 토큰 값만 바꾸기 | 17 W17 도전 과제 「토큰 값만 바꿔서 다크 모드」 README:668~678 | ③ 도전에서만 배움 |
| css-pub-markup | CSS 반응형·움직임·토큰 | W18 시안 읽기·토큰·마크업 결과(클래스 이름표, `.btn`·기본 스타일 44px) | 18 W18 「1. 시안 읽기」 README:157~225, 「Step 1~10」 README:254~912 | |
| css-pub-layout | CSS 반응형·움직임·토큰 | W19 배치(sticky 헤더·메뉴 `is-open`·슬라이드 틀·모달) | 19 W19 「Step 1~7」 README:96~765 | |
| css-pub-polish | CSS 반응형·움직임·토큰 | W20 움직임·접근성 마무리와 품질 점검 A~F(Lighthouse·W3C·대비) | 20 W20 「Step 1~5」 README:69~418, 「품질 점검」 README:422~494 | |
| css-margin-top-auto | CSS 배치 | flex 안 `margin-top: auto` 로 맨 아래 붙이기 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| css-attr-selector | CSS 반응형·움직임·토큰 | 속성 선택자 `[data-theme='dark']` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(20 도전 힌트에 `[open]` 만 나옴) |
| fig-basics | Figma | Figma 페이지·프레임·도형·글자, 정렬, 레이어 이름 붙이기, 단축키(`Shift + A`·`Ctrl + D`·`Ctrl + Alt + G`) | 22 F01 「준비하기 B」 README:66~84, 「Figma 1~4」 README:120~237, 「3. 레이어」 README:179~216 | |
| fig-autolayout | Figma | Auto Layout(Vertical/Horizontal·Padding·Gap·Gap Auto), Fixed·Hug·Fill container, Wrap | 22 F01 「5. Auto Layout」 README:240~377 | Wrap 을 직접 켜 본 것은 F01 도전뿐 — 24 F03 「Figma 5」 README:252 |
| ux-service-analysis | UX·기획 | 서비스 분석(기능 구조·UX 플로우·핵심 흐름)·경쟁 분석표 | 23 F02 「1. 서비스 분석」 README:59~129, 「2. 경쟁 분석표」 README:130~172 | |
| ux-research | UX·기획 | 사용자 인터뷰(좋은 질문·나쁜 질문, 동의, 실명 대신 P번호), 인사이트 묶기·문제 정의 HMW | 23 F02 「3. 사용자 리서치」 README:173~237, 「4. 문제 정의 — HMW」 README:240~279 | |
| ux-persona-journey | UX·기획 | 페르소나·사용자 여정 지도 | 24 F03 「1. 페르소나」 README:54~81, 「2. 사용자 여정 지도」 README:82~110 | |
| ux-ia-flow | UX·기획 | IA·사이트맵·유저 플로우 | 24 F03 「3. IA와 사이트맵」 README:111~147, 「4. 유저 플로우차트」 README:148~204 | |
| ux-wireframe | UX·기획 | 와이어프레임 3가지 크기(모바일부터) | 24 F03 「5. 와이어프레임」 README:205~277 | |
| ux-requirements | UX·기획 | 요구사항 명세서("사용자가 ~할 수 있다"·우선순위) | 24 F03 「6. 요구사항 명세서」 README:280~307 | |
| fig-component | Figma | 컴포넌트·인스턴스(메인을 고치면 전부 바뀜)·오버라이드·Reset, Assets 탭 | 25 F04 「1. 컴포넌트와 인스턴스」 README:74~123, 「Figma 10」 README:300~307 | |
| fig-variants-props | Figma | Variants, Component properties(Text·Boolean·Instance swap), 투명 Stroke | 25 F04 「2. Variants」 README:126~195, 「3. Component properties」 README:196~268 | |
| fig-variables | Figma | Figma Variables·모드(Light/Dark)·텍스트 스타일, 칸에 변수 연결(`=`) | 26 F05 「1~4절」 README:87~279 | |
| fig-code-syntax-devmode | Figma | 변수 Code syntax, Dev Mode(`Shift + D`) | 26 F05 「5. 코드 표기」 README:283~326 | |
| fig-responsive | Figma | 브레이크포인트 프레임 3개, 앱 UI 규격(터치 44/48), Min/Max, Design System 페이지 | 27 F06 「1~4절」 README:53~258 | |
| fig-prototype | Figma | 프로토타입 Navigate to·Open overlay·Change to·Smart animate, 공유(Share → Copy link), 팀에 넘기기(Ready for dev·주석·댓글) | 28 F07 「1~4절」 README:59~220, 「6. 팀에 넘기기」 README:279~307 | |
| ux-usability-test | UX·기획 | 사용성 테스트(과제·소리 내어 생각하기·관찰 기록표 U1~U5) | 28 F07 「5. 사용성 테스트」 README:221~278 | |
| ux-ai-design | UX·기획 | AI 디자인 도구 쓰는 규칙, 결과 검증·기록, 저작권 | 29 F08 「1. AI를 쓰는 세 가지 규칙」 README:54~73, 「5. 결과 검증」 README:263~278 | |
| js-script-link | JS 기초 | `<script src>` 연결(`</body>` 위), F12 Console | 30 Day01 「1. HTML에 JavaScript 연결하기」 README:64~156 | |
| js-variables | JS 기초 | `const`/`let`, `=` 은 넣기, `undefined`, 같은 이름 다시 만들지 않기 | 30 Day01 「2. 변수」 README:159~285, 「Step 6. undefined」 README:376~385 | |
| js-types-operators | JS 기초 | 자료형·`typeof`, 산술(`%`), 글자 `+` 이어 붙이기, 비교 `===`·`!==` | 30 Day01 「3. 자료형」~「4. 연산자」 README:289~548 | |
| js-error-basic | JS 기초 | 콘솔 오류 읽기: SyntaxError(파일 전체 멈춤)·ReferenceError·`X is not a function` | 30 Day01 「💥 일부러 틀려 보기」 README:134~149, 「자주 나는 오류」 README:617 | |
| js-exercise-way | JS 기초 | JS 과제 방식: `// TODO` 아래 치기, 주석 처리된 `<script src="challenge.js">` 살리기, 이미 만든 이름 다시 만들지 않기 | 30 Day01 기본 과제 README:563, 도전 과제 README:580~581 | |
| js-if | JS 기초 | `if`·`else`·`else if`, `return;` 으로 일찍 끝내기 | 31 Day02 「1. if」~「3. else if」 README:83~329 | |
| js-logical | JS 기초 | 논리 연산자 `&&`·`\|\|`·`!` | 31 Day02 「4. 논리 연산자」 README:330~424 | |
| js-ternary | JS 기초 | 삼항 연산자 | 31 Day02 「5. 삼항 연산자」 README:427~503 | |
| js-loop | JS 기초 | `for`·`while`·`for...of`, `+=` 로 합계 | 31 Day02 「6. for」·「7. while」 README:506~749, 33 Day04 「4. for...of」 README:375~443 | |
| js-function | JS 기초 | 함수 만들고 부르기(`()` 붙이면 바로 실행)·매개변수·`return`, 선언식은 아래에 있어도 부름, 스코프 | 32 Day03 「1~3절」 README:82~317, 「💡 함수 선언식과 화살표 함수의 차이」 README:507~513, 「6. 스코프」 README:534~606 | |
| js-template | JS 기초 | 템플릿 리터럴 | 32 Day03 「4. 템플릿 리터럴」 README:320~421 | |
| js-arrow | JS 기초 | 화살표 함수, `{ }` 면 `return` 필요, 한 줄이면 `=> (` | 32 Day03 「5. 화살표 함수」 README:424~531 | |
| js-format-price | JS 화면·이벤트 | `formatPrice`(화살표 + 템플릿 + `toLocaleString('ko-KR')`) | 32 Day03 「Step 10. 가격 포맷 함수」 README:613~653 | |
| js-array | JS 배열·객체 | 배열 인덱스·`length`·`push` | 33 Day04 「1. 배열」 README:87~195 | |
| js-object | JS 배열·객체 | 객체·점 표기·객체 배열(상품 데이터 모양) | 33 Day04 「2. 객체」·「3. 객체 배열」 README:196~374 | |
| js-destructuring | JS 배열·객체 | 객체·배열 구조 분해, 매개변수 자리 구조 분해 | 33 Day04 「5. 구조 분해」 README:444~565 | |
| js-spread | JS 배열·객체 | 전개 연산자로 배열·객체 복사·추가, `b = a` 는 같은 객체 | 33 Day04 「6. 전개 연산자」 README:566~661, 34 day04a README:474~502 | |
| js-array-methods | JS 배열·객체 | `forEach`(번호 `i`)·`map`·`filter`·`find`(못 찾으면 `undefined`)·문자열 `includes`, 이어 쓰기 | 33 Day04 「7. 배열 메서드」 README:662~853 | |
| js-immutable-update | JS 배열·객체 | 원본을 두고 새 배열로 바꾸기(좋아요 토글 `map` + 전개, `=> ({ … })`), 장바구니 `{ productId, quantity }` | 33 Day04 「8. 모아서 쓰기 — 좋아요 토글」 README:854~933, 34 day04a 「5. 작은 실습 — 장바구니 영수증」 README:513~586 | |
| js-script-namespace | JS 기초 | 일반 `<script>` 여러 개는 이름 공간을 함께 씀, `data.js` 를 위에 | 34 day04a 「준비하기」 README:66~86 | 그 전에는 30·32·33 도전 과제에서 먼저 봄 |
| js-dom-select | JS 화면·이벤트 | `querySelector`·`querySelectorAll`·`textContent`, 못 찾으면 `null` → `Cannot read properties of null` | 35 Day05 「2~4절」 README:169~343, 「💥 ②」 README:747~758 | |
| js-dom-class-style | JS 화면·이벤트 | `classList`(add/remove/toggle/contains)·`style`·`hidden`·`setAttribute` | 35 Day05 「5. classList」·「6. style과 hidden」 README:346~469, 「Step 11」 README:675~697 | |
| js-dom-create | JS 화면·이벤트 | `innerHTML`, `createElement`·`append`, 카드 함수 `createProductCard`, `append(...cards)` | 35 Day05 「7~8절」 README:472~579, 「Step 9~12」 README:612~739 | |
| js-event | JS 화면·이벤트 | `addEventListener`(리스너는 "예약"), 이벤트 객체·`event.target`, 이벤트가 바깥으로 올라옴 | 36 Day06 「1. 이벤트와 addEventListener」·「2. 이벤트 객체」 README:67~239 | |
| js-input-event | JS 화면·이벤트 | `input`·`change`·`submit` 이벤트, `event.target.value`, `preventDefault()` | 36 Day06 「3. input 이벤트」·「4. submit 이벤트와 preventDefault」 README:240~401 | |
| js-tab-modal | JS 화면·이벤트 | 탭("전부 끄고 누른 것만 켜기")·클래스 모달·배경 클릭 닫기, `classList.toggle` 이 true/false 를 돌려줌 | 36 Day06 「5. 탭 메뉴」·「6. 모달」 README:405~597, 「Step 11」 README:610~645 | |
| js-keydown | JS 화면·이벤트 | `keydown`·`event.key`(Escape·방향키), `focus()` | 37 Day06a 「Step 4」 README:225~257, 「Step 8」 README:415~473 | 37 앞에서는 36 도전 과제(README:675~684)에서만 나옴 |
| js-menu-accordion | JS 화면·이벤트 | 모바일 메뉴(`aria-expanded`)·탭(`%` 로 돌기)·아코디언(`details`·JS), `getAttribute` 는 글자 | 37 Day06a 「1~3절」 README:69~623 | |
| js-slider-dialog | JS 화면·이벤트 | 슬라이드(`currentIndex`·`%`), `<dialog>`·`showModal()`·`close()`·바깥 클릭 닫기 | 38 Day06b 「1. 슬라이드」 README:68~332, 「3. 모달 — dialog」 README:433~595 | |
| js-slider-extras | JS 화면·이벤트 | `aria-current`, 마우스 올리면 멈춤, `matchMedia` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-dialog-form | JS 화면·이벤트 | `<form method="dialog">`, `close` 이벤트, `returnValue` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(38 도전 힌트 README:627 에 이름만) |
| js-form-validation | JS 화면·이벤트 | JS 폼 검사(`validity`·오류 문구·`aria-invalid`·`focus()`·`reset()`) | 39 Day06c 「3. JS 검사」 README:263~509 | |
| js-string-length | JS 기초 | 문자열 `.length`(글자 수) | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(36 `exercises/exercise.js:21` 힌트) |
| js-string-methods | JS 기초 | `trim()`·문자열 `includes` 로 검색 | 41 Day08 「Step 7」 README:424~458 | 39 ③ 에서는 아직 안 배움(힌트로만 나옴) |
| js-module | JS 모듈·비동기 | `type="module"`, `import`/`export`(default·이름 있는 것), Live Server 필수, 모듈 안 변수는 콘솔에서 안 보임 | 40 Day07 「1. 모듈」·「2」 README:74~258 | |
| js-fetch-async | JS 모듈·비동기 | JSON(`JSON.parse`·`stringify`), `fetch`·Promise·`async`/`await`(빼먹으면 Promise) | 40 Day07 「3. JSON」~「5. async/await」 README:305~465 | |
| js-try-catch | JS 모듈·비동기 | `response.ok`·`throw new Error`·`try...catch`, 사용자 문구와 `console.error` 나누기 | 40 Day07 「7. try...catch」 README:499~601 | |
| js-state-render | JS 화면·이벤트 | 상태(`let`) 바꾸고 `render()`, `loadProducts`, `getVisibleProducts` 거르기, `toggle(이름, 참거짓)` | 41 Day08 「2. 상태」~「6. 거르기」 README:157~419, 「Step 8」 README:472~515 | |
| js-debug | JS 모듈·비동기 | 오류 메시지 읽는 법·`console.table`·Network 패널·중단점 | 42 day08a 「1~4절」 README:81~408 | |
| js-sort | JS 배열·객체 | `[...배열].sort((a, b) => a.price - b.price)`(원래 배열을 바꿈) | 56 「2. 가격 정렬」 README:191~325 | 41·42·45·55 ③ 에서는 아직 안 배움 — README 힌트·공식 문서로 짧게 |
| js-number | JS 기초 | `Number()` 로 글자 → 숫자 | 54 day15a 「Step 4」 README:651~790 (README:760) | |
| js-bracket-access | JS 배열·객체 | 객체 값을 대괄호 `obj[key]` 로 꺼내기 | 52 Day14 README:695, 720 | 51 ③ 에서는 아직 안 배움(`challenge.md` 에 짧은 설명) |
| js-array-includes | JS 배열·객체 | 배열에 들어 있나 `includes` | 61 Day20 `exercises/challenge.md:11` | ③ 도전에서만 배움. 60 ② 에서는 아직 안 배움 |
| js-join | JS 배열·객체 | 배열 `join` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-destructure-default | JS 배열·객체 | 구조 분해 기본값(`stock = 10`, 매개변수 `({ stock = 0 })`) | 33 Day04 「5. 구조 분해」 💡 README:485~490, 🔧 바꿔보기 README:556~562 | |
| js-findindex | JS 배열·객체 | `findIndex` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-window-scroll | JS 화면·이벤트 | `window.scrollTo`·`scroll` 이벤트·`window.scrollY` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-window-location | JS 화면·이벤트 | `window.location.pathname` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-settimeout | JS 배열·객체 | `setTimeout` + Promise 로 기다리기 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게. 68 README:595 에 MDN 링크 |
| js-set | JS 배열·객체 | `[...new Set(…)]` 로 겹치지 않게 뽑기 | 64 Day22 「Step 13」 README:757, 816 | |
| tool-terminal | 도구 | VS Code 터미널, `cd`·`..` 로 폴더 이동 | 46 Day09 「준비하기」 README:65~69, 「Step 5 › 💥」 README:396~410 | |
| git-basic-commit | Git | `git init`·`status`·`add`·`commit`·`log --oneline`·`diff`, 엉뚱한 폴더 init 피하기, `.gitignore` | 46 Day09 「3」 Step 4~9 README:299~692, 「5. .gitignore」 README:693~789, 오류 표 README:897~917 | |
| tool-markdown | 도구 | 마크다운 제목·목록·표·링크·체크박스 | 47 Day10 「3. README.md 쓰기」 README:312~397 | 그림 `![](…)` 문법은 강의에 설명 없음 |
| git-remote-push | Git | GitHub 새 저장소(README 옵션 끔) → `remote add origin` → `branch -M main` → `push -u` | 47 Day10 「Step 1~3」 README:130~309 | `branch -M` 은 49 README:1088~1092 |
| git-pull-clone | Git | `git pull`(Fast-forward·`MERGE_MSG`), `git clone`, push 거절 풀기 | 47 Day10 「4. pull」~「6. push가 거절될 때」 README:400~598 | |
| git-branch | Git | `git switch -c`·`git switch main`·`git branch`, 새 브랜치 첫 push `-u`, 머지된 브랜치 지우기 | 48 Day27 「1. 브랜치」 README:69~304, 「Step 10」 README:648~711, 「Step 14」 README:892~908 | |
| git-conflict | Git | 충돌 표시 `<<<<<<<` 풀기, `merge --abort` | 48 Day27 「2. 충돌」 README:305~499, 「7. PR 충돌」 README:780~908 | |
| git-pr-review | Git | 이슈·Projects 보드·PR(`Closes #번호`)·리뷰(Approve/Request changes)·보호 규칙 | 48 Day27 「Step 7~12」 README:576~779 | |
| git-commit-convention | Git | 커밋 이름표 `feat:`·`fix:`·`style:`·`docs:`, 브랜치 이름 규칙 | 48 Day27 「4. 팀 규칙」 README:516~551 | |
| git-tag | Git | `git tag`·`git push --tags` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| react-vite-setup | React | Vite 프로젝트 만들기(`npm create vite`·`npm install`·`npm run dev`·`Ctrl + C`), 첫 화면 비우기, 폴더 구조·`main.tsx`·`<StrictMode>`, CSS 파일 `import` | 49 Day11 「3. Vite로 React 프로젝트 만들기」~「Step 4」 README:210~399 | |
| react-jsx | React | JSX 규칙(`className`·부모 하나·`/>`·`{}` 안 JS·프래그먼트 `<>`) | 49 Day11 「5. JSX 규칙」 README:431~651 | |
| react-public-img | React | `public/images/` 사진과 `/` 로 시작하는 주소 | 49 Day11 「📷 사진 파일 준비하기」 README:499~525 | |
| ts-basic | TypeScript | 타입 표기 `: string`·추론·`boolean`·`any`·제네릭 꺾쇠 `<…>` 읽기 | 49 Day11 「🧩 TypeScript 첫걸음」 README:653~666, README:780 | 제네릭은 51 README:418~456, 55 「Step 3」 README:254~367 |
| ts-error-build | TypeScript | TS 오류 읽기(`파일:줄:칸`·TS번호), `npm run build`(`tsc -b` → `vite build`) | 49 Day11 「💥 타입 오류」 README:667~724, 「7. 타입 검사하고 빌드하기」 README:877~924 | `npx tsc -b` 로 직접 치는 법은 57 README:435~440 에 설명 없이 나옴 |
| react-component-props | React | 컴포넌트 파일 나누기, props, `type XxxProps`, 구조 분해로 받기, 빠진 props(TS2741) | 50 Day12 「1~3절」 README:95~377 | |
| ts-union-optional | TypeScript | 유니언 타입·`?` 선택 props·기본값·`interface` | 50 Day12 「4」 README:380~509, 「Step 5」 README:537~543 | |
| react-children | React | `children`·`ReactNode` | 50 Day12 「5. children」 README:512~607 | |
| ts-types-file | TypeScript | `import type`·`export type`·`types.ts` 에 타입 모으기 | 50 Day12 「Step 5」 README:532~593, 53 Day15 「Step 4」 README:334~352 | |
| react-state | React | `useState`·`onClick`·set 함수(스냅숏)·토글·`useState<타입>`(빈 배열 `never`), `onClick={함수(값)}` 무한 반복 | 51 Day13 「1~5절」 README:98~601 | |
| react-fn-props | React | 함수를 props 로 넘기기(`() => void`) | 51 Day13 「7. 함수를 props로 넘기기」 README:667~740 | |
| react-conditional | React | 조건부 렌더링(삼항·`&&`, 숫자 0 함정) | 52 Day14 「1. 조건부 렌더링」 README:130~229 | |
| react-list-key | React | `map` 으로 목록 그리기 + `key` | 52 Day14 「2. 목록 렌더링」 README:230~326 | |
| ts-array-record | TypeScript | `Product[]` 배열 타입·`readonly`·`Record`, JSON 을 import 하면 `string` 이 됨 | 52 Day14 「3」 README:329~412, 「Step 8」 README:673~723 | |
| react-filter-ui | React | 카테고리 거르기 state + `is-active` 버튼, 계산할 수 있는 값은 state 로 안 만듦 | 52 Day14 「Step 7·8」 README:588~723 (계산값 README:667~671) | |
| tool-lint | 도구 | `npm run lint` 경고 읽기 | 52 Day14 README:873~880 | |
| react-controlled | React | 제어 컴포넌트(`value` + `onChange`), 폼 제출(`SubmitEvent`·`preventDefault`·`trim`·`crypto.randomUUID()`) | 53 Day15 「1」·「2. 폼 제출」 README:92~313 | |
| react-immutable | React | 배열 state 는 새 배열로(불변성), 하나만 바꾸기·지우기 | 53 Day15 「3」 README:314~332, 「Step 6」 README:471~538 | |
| react-lift-state | React | state 끌어올리기, prop drilling 을 `children` 으로 줄이기 | 53 Day15 「4·5절」 README:548~990 | |
| react-effect | React | `useEffect`·의존성 배열·정리 함수·StrictMode 두 번 | 55 Day16 「1. useEffect」 README:98~226 | |
| react-fetch | React | effect 로 불러오기(`ignore`)·`isLoading`/`error` state·`Promise<T>` | 55 Day16 「Step 3~5」 README:254~503 | |
| ts-narrowing | TypeScript | `null`/`undefined` 좁히기(`if (!x) return`)·`?.`·`??`·TS18048 | 55 Day16 「💥 null」 README:846~871, 57 Day17 「Step 9」 README:814~985 | |
| react-router | React | React Router(설치·`Routes`/`Route`·`Link`/`NavLink`·Layout/`Outlet`·`useParams`·`path="*"`) | 57 Day17 「2~7」 README:152~713, 「6」 README:716~1097 | |
| react-context | React | Context(`createContext`·`useContext`·Provider·`useCart`) | 57 Day17 「8」 README:1191~1467 | |
| react-css-modules | React | CSS Modules(`.module.css`·`styles.이름`·조건부 class) | 58 Day18 「2~6」 README:149~831 | |
| react-tailwind | React | Tailwind(설치·유틸리티 class·`hover:`·`clsx`·`sm:`/`md:`·Preflight) | 59 Day19 「1~7」 README:80~620 | |
| react-zustand | React | Zustand 저장소 | 60 day19a 「Step 7」 README:816~929 | |
| next-setup-routing | Next.js | `create-next-app`, 파일 기반 라우팅, `layout.tsx`, `Link`, `@/`, AGENTS.md | 63 Day21 「2~5」 README:91~571 | |
| next-dynamic | Next.js | 동적 라우트 `[slug]`·`notFound()` | 64 Day22 「2」 README:161~343 | |
| next-image | Next.js | `next/image` `Image` | 64 Day22 「3. next/image」 README:344~486 | |
| next-metadata | Next.js | `metadata`·`Metadata` 타입·제목 템플릿, 빌드 때 미리 만들기(빌드 결과 표 `○`) | 64 Day22 「5. 메타데이터」·「6」 README:536~727 | |
| next-searchparams | Next.js | `searchParams` 로 거르기 값을 주소에 | 64 Day22 「Step 13」 README:751, 68 「Step 5」 README:391 | |
| next-server-client | Next.js | 서버·클라이언트 컴포넌트, `'use client'` 는 필요한 조각만, 서버에서 읽어 props 로 | 65 Day23 「1~4」 README:82~650 | |
| next-deploy-vercel | Next.js | Vercel 배포(Import·Deploy·push 하면 자동 재배포·배포 실패 표), 배포 전 build·lint | 66 Day24 「Step 5」 README:411~478, 「6. Vercel로 배포하기」 README:496~562 | |
| next-theme-token | Next.js | Tailwind `@theme` 에 토큰 등록 | 66 Day24 「Step 1」 README:77~114 | |
| next-env | Next.js | `.env.local`·`NEXT_PUBLIC_`·비밀 값은 올리지 않기 | 64 Day22 🤖 AI 실무 README:887~919 | (AI) 절에서만 나옴 — 본격 설명은 74 Step 2 README:145~170 |
| next-loading | Next.js | `loading.tsx` | 68 day24b 「Step 6」 README:555~596 | |
| fig-to-code-tokens | Figma | Figma 변수 → `tokens.css` → `@theme static`, Dev Mode 로 수치 읽기, 대괄호 값 금지 | 69 Day25 「4. 수치 읽기」 README:338~383, 「5」 README:384~551, 「7」 README:822~1034 | |
| fig-to-code-components | Figma | 컴포넌트 정의표(Variant = prop) | 70 Day26 「2~4」 README:192~686 | |
| fig-dev-resource | Figma | Figma ↔ GitHub Dev resource 연결 | 70 Day26 「🔗 Figma ↔ GitHub 연결하기」 README:1099~1115 | |
| next-starter | Next.js | `08-team-project/starter` 복사(숨김 `.github` 포함)·구조·토큰 class(`px-sm`·`bg-surface`) | 71 R01 「준비하기」 README:52~66, `08-team-project/starter/README.md:88` | |
| react-a11y-interaction | React | React 모바일 메뉴·모달·슬라이드, 키보드 점검표 | 71 R01 1~4장 README:82~905 | |
| tool-quality-check | 도구 | R02 품질 점검(기기 모드 + 콘솔 한 줄·Lighthouse·대비·lint·W3C·Rendering), `quality-checklist.md` | 72 R02 「Step 1~9」 README:65~513 | |
| tool-ai-review | 도구 | AI 코드 검증(한 줄씩 읽기, `any`·`!`·`as`·`@ts-ignore`)·AI 사용 기록 | 73 R03 「1~4」 README:67~438 | |
| tool-ai-team-setup | 도구 | 팀 AI 설정 묶음(`CLAUDE.md`·스킬·`settings.json` deny·MCP) | 73 R03 5장 README:461~533 | |
| ux-ga4 | UX·기획 | GA4 이벤트 설계(이름 규칙·개인정보 금지)·숫자 → 개선안 | 74 R04 「3~6」 README:243~ | |
| tool-notion | 도구 | Notion 팀 공간·데이터베이스·템플릿 | 76 R06 C절 README:229~262 | |
| git-team-flow | Git | 팀 하루 흐름(`switch main`·`pull`·`switch -c`·`merge main`·PR·Revert), 스타터 팀 저장소 | 76 R06 A·B·D절 README:153~366, I절 README:698 | |
| ux-retro-kpt | UX·기획 | 회고 KPT·Try | 76 R06 README:111, 129 | 76 앞에서는 강의에 설명 없음(양식 `08-team-project/templates/retrospective.md`) |
| ux-presentation | UX·기획 | 발표 구성(문제 → 근거 → 해결 → 결과)·배포 주소로 시연·피드백 카드 | 77 R07 5절 README:157~180 | 75 ③ 에서는 아직 안 배움 — 처음 쓰는 회차 README 힌트로 짧게 |
| ux-copyright | UX·기획 | 저작권 규칙(로고·캡처·문구 복사 금지, 라이선스 확인), 동의·익명 | 77 R07 6절 README:182~210 | |
| ux-design-qa | UX·기획 | 원본(시안)과 화면 나란히 비교(배치 → 간격 → 글자 → 색 → 상태) | 78 클론 `days/d06.md:23~30` | |
| ux-scope-cut | UX·기획 | 범위 조정(✅ / ✂️ / 🗑️)·기능 동결 | 78 클론 `days/d09.md:60`, `d10.md:155~157` | |
| ux-moscow | UX·기획 | MoSCoW 기능 명세 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(양식 `08-team-project/templates/feature-spec.md`) |
| ux-storyboard | UX·기획 | 스토리보드 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| tool-test-scenario | 도구 | 테스트 시나리오·버그 이슈 양식 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(양식 `08-team-project/templates/test-scenarios.md`) |
| ux-plan-doc | UX·기획 | 기획서(소개·사용자·페이지·데이터·하지 않는 것) | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(양식 `project-plan.md`) |
| ux-moodboard | UX·기획 | 무드보드·브랜드 형용사 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| tool-github-insights | 도구 | GitHub Insights → Pulse, `merged:` 기간 검색 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게(`is:pr is:merged` 는 76 README:85, 125) |
