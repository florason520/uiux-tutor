# 1부 재료 표 (course-map)

> 1부(강의 1~79회차)에서 튜터가 회차마다 보는 표예요. 강의 저장소 [joona0306/uiux-frontend-course](https://github.com/joona0306/uiux-frontend-course) 커밋 `a9bd857`(2026-12-08) 기준이에요(README 79개를 끝까지 읽고 폴더를 확인해 만들었어요. 맨 아래 "시작 확인"·"회차별 선수 개념"·"개념 목록"도 같은 커밋의 README로 만들었어요). 강의가 바뀌었으면(진도 파일 `course.commit` 이 다르면) 그 회차 README를 다시 읽고 이 표와 다른 곳은 README를 따른다.

## 읽는 법

- **경로**는 강의 폴더(진도 파일 `course.path`) 기준이에요. `README:줄` 은 그 회차 `README.md` 의 줄 번호예요(a9bd857 기준, 바뀌었으면 절 제목으로 찾기).
- 회차 = 미션 3개: **① 따라 치기**(README ✍️ Step) → **② 기본 과제** → **③ 도전 과제**. 유형이 다른 회차는 그 줄에 적었어요.
- **기준**: ① 은 `examples/`(따라 치기 완성본), ②·③ 은 `solutions/`(정답). 평가 때 학습자 결과와 같은 폭으로 나란히 견줘요.
- **기본·도전 시작 방식**
  - **열기**: 강의 `exercises/` 폴더를 그대로 VS Code로 열어서 해요(강의 폴더 안 파일을 학습자가 고쳐요).
  - **복사**: `exercises/` 를 통째로 복사해 새 폴더(이름은 그 줄에)에서 해요.
  - **옆에 두고**: `exercises/` 를 옆에 열어 두고 TODO 자리를 내 프로젝트 파일에 옮겨 써요.
  - **README 글**: 파일 없이 README 본문을 보고 해요(정답 파일 없음 → README 완료 기준으로만 평가).
- 복사·설치·클론·삭제는 **학습자가** 해요. 튜터는 명령과 경로만 알려 줘요([rules.md](rules.md)).
- Git(46)부터는 대부분 회차 끝에 "오늘 작업 커밋하기" 절이 있어요(46~77 중 75 R05만 없음). 그 절이 정한 폴더(보통 따라 친 프로젝트)를 README대로 커밋·push해요(학습자가).
- **혼자 버전**: 사람이 필요한 회차(팀·인터뷰·테스트·리뷰)는 함께할 사람이 없을 때 그 줄의 "혼자" 방법으로 해요. 있으면 README 그대로 함께 해요(SKILL 1절 10번). 혼자인지 수업인지는 묻거나 기록하지 않아요.
- 🤖 AI 실무 절은 미션에 넣지 않아요(README가 "과제를 AI 없이 끝낸 뒤"에 하라고 함). 회차 끝에 "README에 선택 활동이 있어요" 한 줄만.

---

## HTML·CSS (1~21) — 폴더 `00-web/`

공통: 따라 치기는 학습자가 **새 폴더** `web-wNN`(바탕화면이나 수업 폴더)을 만들어 빈 파일에서 쳐요. Live Server로 열어요. W07부터 Google Fonts(인터넷)가 있지만 끊겨도 기본 글꼴로 보일 뿐이에요.

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 과제 | ③ 도전 과제 | 이어 쓰기·의존 |
|---|---|---|---|---|---|
| 1 | W01 웹의 원리 · `w01-start` | Step 2 · `web-w01/index.html` · 준비 README:46 (Chrome·VS Code·Live Server 설치) | 「나의 MY SHOP 첫 화면」 열기 `exercises/index.html` · 정답 `solutions/index.html` · README:417 | 「두 번째 페이지 만들기」 `exercises/challenge.html` 은 안내문 → 새 파일 · 정답 `solutions/about-me.html` · README:432 | 없음 |
| 2 | W02 문서 구조 · `w02-html-text` | Step 6 · `web-w02/index.html` · README:44 | 「MY SHOP 공지사항」 열기 `index.html` · README:528 | 「상품 상세 설명 페이지」 새 `product-detail.html` · 정답 같은 이름 · README:546 | 없음 |
| 3 | W03 링크·이미지·목록·표 · `w03-html-media` | Step 6 · `web-w03` + `images/`(`examples/images/shirt.jpg` 복사) · README:49 | 「이번 주 추천 상품」 열기 · README:488 | 「스니커즈 상세 페이지」 새 `sneakers.html` · README:505 | 없음 |
| 4 | W04 시맨틱 · `w04-html-semantic` | Step 7 · `web-w04` + 그림 4장(`examples/images/`) · README:44 | 「div만으로 만든 페이지 고치기」 열기 · README:519 | 「상품 상세 페이지를 시맨틱 태그로」 새 `product-detail.html` · README:540 | 결과를 W05 도전이 씀 |
| 5 | W05 폼 · `w05-html-form` | Step 7 · `web-w05` · README:47 | 「MY SHOP 회원가입 폼」 열기 · README:455 | 「머리글에 검색창과 버튼」 W04 결과(`web-w04/index.html`, 없으면 W04 `examples/index.html`)와 그림을 `exercises/shop.html`·`images/` 로 복사해서 · 정답 `solutions/shop.html` · README:476 | 도전은 W04 필요 |
| 6 | W06 선택자 · `w06-css-selectors` | Step 10 · `web-w06/index.html`(먼저 한 번에)·`style.css` · README:48 | 「MY SHOP에 첫 옷 입히기」 열기 `style.css` TODO · README:748 | 「우선순위 퍼즐」 `challenge.css` 만 · README:767 | 없음 |
| 7 | W07 단위·색·글자 · `w07-css-text` | Step 11 · `web-w07` + `shirt.jpg` · README:45 | 「오버핏 니트 상세 글 꾸미기」 열기 · README:692 | 「나만의 글자 스타일 4종」 `challenge.css`(힌트만) · README:711 | 없음 |
| 8 | W08 박스 모델 · `w08-css-box` | Step 8 · `web-w08` + 그림 2장 · README:45 | 「캔버스 스니커즈 카드 상자 다듬기」 열기 · README:650 | 「MY SHOP 쿠폰 상자」 `challenge.css` · README:671 | 없음 |
| 9 | W09 배경·display · `w09-css-display` | Step 11 · `web-w09` + 그림 5장 · README:46 | 「MY SHOP 상품 카드 꾸미기」 열기 · README:836 | 「이벤트 배너와 후기 카드」 `challenge.css` · README:857 | 없음 |
| 10 | W10 flex ① · `w10-flex-1` | Step 9 · `web-w10` 놀이터(`index.html`·`style.css`, Step 1~6) + `shop.html`·`shop.css`(Step 7~9) · README:43 | 「MY SHOP 장바구니 화면」 열기 · README:990 | 「Figma 시안을 CSS로 옮기기」 `challenge.css` · README:1009 | `shop` 파일을 W11이 복사해 써도 됨 · 따라 치기 기준 `examples/shop.*` |
| 11 | W11 flex ② · `w11-flex-2` | Step 10 · `web-w11` 놀이터 + `shop` · 그림 8장 · README:44 | 「MY SHOP 상품 상세 화면」 열기 · README:1028 | 「포트폴리오 블로그 레이아웃」 `challenge.css` · README:1048 | W10 shop 복사 허용 |
| 12 | W12 position · `w12-position` | Step 6 · `web-w12` 에 **`start/` 안의 것 전부 복사** → `style.css` · README:44 | 「위치 잡기 + 장바구니 버튼」 열기 `style.css`(`index.html`·`base.css` 는 고치지 않음) · README:413 | 「쿠폰 팝업 띄우기」 `challenge.css` · README:435 | `start/` 가 앞 회차 상태를 줌 → 앞 회차 없어도 됨 |
| 13 | W13 grid · `w13-grid` | Step 7 · `web-w13` ← `start/` · README:46 | 「작업 모음 페이지」 열기 `exercise.css` · README:538 | 「상품 상세 페이지」 `challenge.css`(`challenge-base.css` 는 고치지 않음) · README:555 | 없음 |
| 14 | W14 반응형 ① · `w14-responsive` | Step 6 · `web-w14` ← `start/` (Step 1만 `index.html`) · README:42 | 「반응형 작업 모음 페이지」 열기 `exercise.css`+`index.html` · README:457 | 「화면별로 페이지 배치 바꾸기」 · README:472 | 없음 |
| 15 | W15 반응형 ② · `w15-responsive-2` | Step 7 · `web-w15` ← `start/` · README:45 | 「프로필 페이지 사진·글자 다듬기」 열기 `exercise.css` · README:502 | 「화면마다 다른 사진을 쓰는 커버 배너」 · README:516 | 없음 |
| 16 | W16 움직임 · `w16-motion` | Step 7 · `web-w16` ← `start/` · README:47 | 「움직이는 작업 모음 페이지」 열기 `exercise.css` · README:479 | 「카드가 차례로 나타나기」 기본 과제를 끝낸 뒤 · README:494 | 도전은 기본 결과 필요 |
| 17 | W17 CSS 변수 · `w17-css-variables` | Step 9 · `web-w17` ← `start/`(`base.css` 없음) · Step 7에서 `base`·`components`·`utilities.css` 로 나눔 · README:42 | 「토큰으로 바꾸는 상품 카드」 열기 `tokens.css`·`style.css` · README:653 | 「토큰 값만 바꿔서 다크 모드」 · README:668 | 토큰 이름 = F05·Day 25 |
| 18 | W18 퍼블리싱 ① · `w18-publishing-1` | Step 10 · 새 `my-shop-season`(+`css/`, `images/` ← `docs/shared/images` 8장) · README:70 | 「내 페이지 시안 분석과 마크업」 내 페이지, 없으면 `exercises/` **복사** → `my-page` · 정답 `solutions/`(북카페) · README:919 | 「시안을 더 꼼꼼히」 **README 글** · README:942 | `my-shop-season` → W19 |
| 19 | W19 퍼블리싱 ② · `w19-publishing-2` | Step 10 · `my-shop-season` 이어서(없으면 W18 `examples/` 통째 복사) · README:56 | 「MY SHOP CSS를 가져와 다른 곳만 고치기」 내 페이지 또는 `exercises/` · README:927 | 「내 시안만의 배치」 **README 글** · README:949 | W18 필요 → W20 |
| 20 | W20 퍼블리싱 ③ · `w20-publishing-3` | Step 5 + 품질 점검 A~F · `my-shop-season`(없으면 W19 `examples/`) · README:57 | 「내 페이지 마무리와 점검표」 내 페이지 또는 `exercises/`(+`quality-check.md`) · README:499 | 「한 걸음 더」 **README 글** · README:517 | W19 필요 · 결과는 44에서 선택적으로 씀 |
| 21 | W21 웹 점검 · `w21-checkpoint` | **점검**: ① 문제 12개(README 2절, 정답은 README 안 접힌 칸) | ② 작은 실습 「이번 달 클래스 카드 3개」 `exercises/` 복사 → `w21-practice` · 정답 `solutions/` · README:272 | ③ 실전 점검(선택) `instructor.md` A·B·C (100점, 통과 70) — 학습자가 원할 때만 채점 | W01~W20. 틀린 문제별 "다시 볼 곳" 표 README:63 |

## Figma·UX (22~29) — 폴더 `00-figma-ux/`

공통: 작업 장소는 Figma 파일 **`my-shop-design`** 하나(F01에서 만듦, Education 팀). 회차마다 페이지가 늘어요. 따라 하기 단위는 🎨 Figma N · 📝 따라 하기 N. 기본 `exercises/basic.md`, 도전 `exercises/challenge.md`, 기준 `examples/completion-criteria.md`(+`images/` 스크린샷), 정답 `solutions/answer-key.md`. 제출은 Figma 보기 링크나 캡처(튜터가 Figma 파일을 직접 열 수 있는지는 확인 못 함 → 캡처를 기본으로). 앞 회차를 못 끝냈거나 건너뛰었으면 "F0N 수업 시작용" 강사 링크(수업에서만 받음) 대신 `completion-criteria.md` 표대로 먼저 채워요.

| # | 회차 · 폴더 | ① 따라 하기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 22 | F01 Figma 기초 · `f01-figma-basics` | 🎨8 · 새 파일 `my-shop-design`, 페이지 `F01 연습` · README:53 | 「상품 카드 하나 더」 README:384 | 「MY SHOP 헤더」 README:392 | Figma 계정. Education 팀 아니면 Dev Mode·변수 모드가 막힘 · 강의 그림 `docs/shared/images/shirt.jpg`(① README:160)·`denim.jpg`(② `basic.md:10`) |
| 23 | F02 리서치 · `f02-ux-research` | 📝7 · 문서 `my-shop-research`(Figma 안 씀) · README:45 | 「리서치 문서 완성」 README:286 | 「설문 숫자로 뒷받침하기」 README:294 | 인터뷰 대상(혼자면 지인 1~2명, 적으면 한계 기록) · 분석할 쇼핑 앱·웹 3개(README:51) · 도전은 설문 도구(Google 설문지 등) · 예시 `examples/filled-example.md` |
| 24 | F03 UX 구조 · `f03-ux-structure` | 📝3 + 🎨5 · 페이지 `F03 와이어프레임` · README:41 | README:312 | README:320 | F02 문서 `my-shop-research`(HMW·인용 P번호) · F01 파일 `my-shop-design`. F02가 없으면 F02 `examples/filled-example.md`(가상 P1~P5)를 근거로 쓰고 그렇다고 적기(README에 대체 방법 없음 → 튜터 안내) |
| 25 | F04 컴포넌트 · `f04-components` | 🎨10 · 페이지 `Components`(F01 `ProductCard` 복사) · README:44 | README:324 | README:332 (`FilterButton`) | F01 `ProductCard`(없으면 F01 `completion-criteria.md` 표대로) · ②는 F03 **기본 과제** `wf-detail` 필요 |
| 26 | F05 변수·스타일 · `f05-variables-styles` | 🎨10 · 페이지 `Design System` · README:42 | README:331 | README:339 | F04 `Button` 세트·`ProductCard` 필요 · ②는 F04 **기본 과제** `Tag`·`card-sheet` 도 필요 · ③은 온라인 대비 검사기 · 변수 이름은 W17 `tokens.css` 와 같게 · 모드는 Education 팀 파일만(무료면 값 표로) |
| 27 | F06 반응형 시스템 · `f06-responsive-system` | 🎨7 · 페이지 `Screens` · README:41 | README:263 | README:271 | F03 `wf-mobile/tablet/desktop` · F04 `ProductCard`·`Button` · F05 변수·텍스트 스타일과 **기본 과제** 색 견본 · F04 **기본 과제** `Tag`. F04 도전 `FilterButton` 이 없으면 `Button` secondary·sm 5개(README:109) · 프레임 이름 `list-mobile/tablet/desktop` 바꾸지 않기 |
| 28 | F07 프로토타입 · `f07-prototype` | 🎨8 + 📝3 · 페이지 `Prototype` · README:43 | README:312 | README:320 | F06 `list-mobile` 과 **기본 과제** `detail-mobile`(없으면 `examples/completion-criteria.md` 상세 화면 표대로, README:49) · F03 **기본 과제** `wf-cart`(대체 방법 README에 없음 → README:50 설명대로 새로 그리기) · F05 변수 · 테스트 참여자(혼자면 지인 1~2명) · 댓글·Ready for dev 는 Full 좌석 |
| 29 | F08 AI 디자인 · `f08-ai-design` | 📝4 + 🎨2 · 페이지 `F08 AI 실험` · README:42 | README:283 (이 회차는 🟢 AI 사용) | README:291 | ChatGPT 등 계정, 이미지 AI, Figma AI(Education·크레딧) · F02 문서 · F06 `list-mobile` · F07 `toast-added`·`proto-cart`·관찰 기록표 U1~U5 · ③은 F03 도전 결과 |

## JavaScript (30~45) — 폴더 `01-javascript/`

공통: 따라 치기는 **새 폴더** `js-dayNN` 에 `index.html`·`main.js` 를 만들어 쳐요. 기준 `examples/main.js`(줄마다 Step 표시). 기본 **열기** `exercises/` → `exercise.js` TODO, 정답 `solutions/exercise.js`. 도전 `exercises/challenge.js`(30~35는 `exercises/index.html` 의 주석 처리된 `<script src="challenge.js">` 줄을 풀어야 실행, 36~43은 `challenge.html` 따로). Live Server + F12 Console. 40·41·42·43·45는 `type="module"`·`fetch` 때문에 **Live Server 필수**(파일 더블클릭은 안 됨). 외부 API·계정 없음.

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존 |
|---|---|---|---|---|---|
| 30 | Day 01 변수 · `day01-variables` | Step 10 · `js-day01` · README:42 | 「나의 프로필 카드 데이터」 README:556 | 「장바구니 계산기」 README:573 | 없음 |
| 31 | Day 02 조건·반복 · `day02-conditions-loops` | Step 11 · `js-day02` · README:44 | 「쇼핑몰 규칙 만들기」 README:754 | 「구구단 전체 출력하기」 README:771 | 없음 |
| 32 | Day 03 함수 · `day03-functions` | Step 11 · `js-day03` · README:43 | 「쇼핑몰 계산 함수 만들기」 README:689 | 「주문 영수증 함수」(기본의 `formatPrice`·`getShippingFee` 를 불러 씀) README:705 | `formatPrice` 가 33~41에 다시 나옴 |
| 33 | Day 04 배열·객체 · `day04-arrays-objects` | Step 16 · `js-day04`(Step 5 상품 데이터는 `examples/main.js` 에서 복사 허용) · README:48 | 「상품 데이터 가공하기」 README:924 | 「상품 카드 앱의 두뇌 미리 만들기」 README:942 | 상품 8개가 34~41로 |
| 34 | JS 복습 ① · `day04a-review` | Step 11 · `js-day04a` + `examples/data.js` 복사 · README:50 | 「상품 데이터 가공하기」 README:683 | 「장바구니 함수 세트」 README:700 | 30~33 개념 |
| 35 | Day 05 DOM · `day05-dom` | Step 12 · `js-day05` + `examples/` 의 `style.css`·`data.js`·`images/` 복사 · README:43 | 「나만의 상품 목록 화면」 README:779 | 「필터 버튼 개수 + 최저가 강조」 README:796 | 카드 함수가 40·41로 |
| 36 | Day 06 이벤트 · `day06-events` | Step 11 · `js-day06` + `examples/style.css` · README:46 | 「상품 상세 페이지 인터랙션」 README:659 | 「이미지 갤러리 모달」 README:675 | 없음 (51 도전이 이 회차 탭 CSS를 씀) |
| 37 | 인터랙션 ① · `day06a-interaction-1` | Step 11 · `js-day06a` + `examples/style.css` · README:46 | 「캔버스 스니커즈 상세 페이지」 README:644 | 「더 친절한 메뉴·탭·아코디언」 기본 `exercise.js` 내용을 `challenge.js` 로 복사해서 · README:661 | 없음 · 메뉴 버튼은 창 폭 768px보다 좁을 때만 보임(창 줄이기·기기 모드, README:61) |
| 38 | 인터랙션 ② · `day06b-interaction-2` | Step 9 · `js-day06b` + `examples/` 의 `style.css`·`images/` · README:45 | 「가을 추천 슬라이드와 사이즈 안내」 README:600 | 「더 친절한 슬라이드」 기본을 복사해서 · README:617 | 없음 |
| 39 | 폼 검사 · `day06c-form-validation` | Step 8 · `js-day06c` + `examples/style.css` · README:46 | 「배송지 입력 폼」 README:573 | 「더 친절한 회원가입 폼」 수업 `main.js` 를 `challenge.js` 로 복사해서 · README:589 | 없음 |
| 40 | Day 07 모듈·fetch · `day07-modules-fetch` | Step 9 · `js-day07` + `examples/` 의 `style.css`·`products.json`·`images/` · README:49 | 「상품 이름표 불러오기」 README:609 | 「공지사항 불러오기」(`notices.json` 직접 만들기) README:628 | 35 카드 함수를 `card.js` 로(없으면 `examples/card.js`, README:205) |
| 41 | Day 08 상품 앱 · `day08-product-app` | Step 9 · `js-day08` + `data/products.json`·`images/`·`style.css` · README:42 | 「앱을 내 손으로 완성하기」 README:645 | 「정렬, 좋아요만 보기, 좋아요 개수」 README:665 | 카드 함수는 40 `card.js` 에서 복사(없으면 `examples/main.js`, README:220·224) · `js-day08` 는 지우지 말고 보관 → 47 배포·55 비교 |
| 42 | 디버깅 · `day08a-debugging` | Step 8 · `js-day08a` + `examples/` 의 `main.js` 빼고 모두 복사 · README:49 | 「고장 난 상품 앱 고치기」(+`bug-log.md`) README:508 | 「오류 메시지가 안 나는 버그 3개」 README:525 | 없음 |
| 43 | JS 종합 복습 · `day08b-review` | Step 14 · `js-day08b` + 파일 복사 · README:53 | 「장바구니 완성하기」 README:745 | 「더 친절한 장바구니」 기본을 복사해서 · README:763 | 선택: AI 코드 다루기 `exercises/ai-draft/` → `solutions/ai-draft/정답.md` |
| 44 | JS 마무리 실습 · `day08c-final-practice` | Step 9 · `00-web/w20-publishing-3/examples/` 를 통째로 복사해 `my-shop-js` 로(내 `my-shop-season` 을 써도 됨) → `js/main.js` · README:56 | 「북카페 페이지에 동작 붙이기」 `exercises/` **복사** · 정답 `solutions/js/exercise.js` · README:609 | 「추천 메뉴를 JSON에서 불러오기」 `exercises/js/challenge.js`(`index.html` 198행 주석 풀기) · README:630 | W20 결과(선택) |
| 45 | JS 점검 · `checkpoint` | **점검**: 첫날 몸풀기 Step 3(`js-checkpoint` + `examples/data.js`) → ② 실습, 둘째 날 ① 읽기 문제 14개 `exercises/answer-sheet.md`(README:73~81 순서) | ② 실습 3개 `exercises/task1-data`·`task2-interaction`·`task3-app` · 정답 `solutions/` · README:404 | 시간이 남으면 `task3-app/task3.js` 에 더하기(점수 없음) README:423. 채점은 `instructor.md` 2·3절 기준(학습자가 원할 때만) | 30~44. 틀린 곳별 다시 볼 곳 README:381 |

## Git (46~48)

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 46 | Day 09 Git · `02-git/day09-git-basics` | Step 11 · 새 `js-practice` 에 JS 폴더(`js-day01`~, `my-shop-js` 등, 없어도 됨)를 모아 `git init` 한 번 · 기준 `examples/steps.md`·`gitignore-example.txt` · README:47 | `exercises/exercise.md` TODO(포트폴리오 아이디어 메모) · README:848 | `exercises/challenge.md`(`git rm --cached`) · README:864 | Git 설치(git-scm.com), GitHub 가입·noreply 이메일. 경로에 OneDrive·한글이면 `C:\dev\…` |
| 47 | Day 10 GitHub · `02-git/day10-github` | Step 8 · `js-practice` → `git remote add origin https://github.com/아이디/js-practice.git` → `git push -u origin main`, `clone-test` 에 clone · README:51 | `exercise.md`(저장소 다듬기) · README:678 | `challenge.md`(프로필 README) · README:691 | 46 필요 · GitHub Pages 배포 = `https://아이디.github.io/js-practice/js-day08/` — 41 결과 `js-day08` 가 `js-practice` 안에 있어야 함(없으면 강의 `01-javascript/day08-product-app/examples/` 를 복사해 대신 쓰기, README에는 없는 튜터 안내) |
| 48 | Day 27 브랜치·PR · `07-github-collab/day27-branch-pr` | Step 1~6 혼자 `branch-practice`(바탕화면, `js-practice` 밖) · Step 7~14 조별 `team-site`(`exercises/team-starter/`) · README:46 | 조별 PR `exercise.md` · README:913 | 2명 `style.css` 충돌 `challenge.md` · README:927 | 46·47 · Step 11 PR 연습에 F06 `my-shop-design` `Screens` 프레임(README:744~747). **혼자**: Step 7~14를 내 저장소로 — 보호 규칙의 "승인 필요"는 걸지 않고 브랜치 → PR → `08-team-project/templates/code-review-checklist.md` 로 자기 리뷰 → 머지, 충돌은 내 브랜치 두 개로 |

## React (49~62) — 폴더 49~56 `03-react-basic/`, 57~62 `04-react-advanced/`

공통: 회차 끝 커밋·push에 Git 설정(46)·GitHub 계정(47)이 필요해요. 학습자 폴더 **`react-basic`**(Git 저장소가 아닌 곳, 경로에 OneDrive·한글이면 `C:\dev\react-basic`). 새 프로젝트는 `npm create vite@latest <이름> -- --template react-ts` → (Oxlint, Install now: No) → `cd <이름>` → `npm install` → `npm run dev`. 회차 끝에 그 프로젝트를 GitHub 새 저장소로 push. 기본·도전의 `exercises/` 는 Vite 프로젝트라 처음에 `npm install` → `npm run dev`. 도전은 `exercises/challenge.md`(글) + 기본 과제를 끝낸 폴더에 이어서. 따라 치기 기준은 `examples/stepN-…/`(단계 폴더) 또는 `examples/` 완성본 안의 `===== Step N =====` 주석.

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 49 | Day 11 React 시작 · `day11-react-start` | Step 10 · `day11-profile`(질문형 `npm create vite@latest`: React → TypeScript) · 사진 `docs/shared/images/landscape.jpg`·`profile-1.jpg` → `public/images/` · 기준 `examples/step4~9` · README:64 | 「나만의 프로필 카드」 열기 · README:930 | 「포트폴리오 표지 카드」 README:951 | Node LTS(`node -v` ≥ v22.22). Windows `npm` 막힘은 README:182 · 회차 끝 커밋·push에 Git 설정·GitHub 계정(46·47) |
| 50 | Day 12 컴포넌트·props · `day12-components-props` | Step 6 · `day12-components` + `examples/index.css` → `src/index.css` · README:53 | 「요금제 카드 화면」 열기 · README:667 | 「팀원 소개 카드」 README:687 | 49 |
| 51 | Day 13 state · `day13-state-events` | Step 9 · `day13-state` + `examples/index.css` · README:54 | 「장바구니 수량 선택기 + 공지 접기」 열기 · README:847 | 「포트폴리오 탭 메뉴」(Day 06 탭 CSS: `01-javascript/day06-events/`) README:866 | 50 |
| 52 | Day 14 목록 · `day14-conditional-list` | Step 8 · `day14-list` + `docs/shared/product-app.css`→`src/index.css`, `types.ts`→`src/`, 사진 8장→`public/images/`, `products.json` 내용→`src/data/products.ts` · README:51 | 「상품 카드 목록 꾸미기」 열기 · README:769 | 「카테고리별로 묶어 보기」 README:793 | 51 · 50의 유니언·`type`·`import type` 도 1절 전에 바로 씀 |
| 53 | Day 15 폼 · `day15-forms` | Step 9 · `day15-todo` + `examples/index.css` · README:55 | 「방명록」 열기 · README:995 | 「방명록 업그레이드」 README:1018 | 52 |
| 54 | React 복습 ① · `day15a-review` | 문제 10개(README 2절) → Step 5 · `day15a-review` + `examples/src/index.css` · README:59 | 「디자인 피드백 보드」 **복사** → `day15a-exercise` · README:831 | 「피드백 고치기」 README:854 | 49~53 · 선택: `exercises/ai-draft/ShoppingDraft.tsx` → `solutions/ai-draft/` |
| 55 | Day 16 useEffect·fetch · `day16-effect-fetch` | Step 10 · 새 **`my-shop`** + `docs/shared` 재료(`product-app.css`→`src/index.css`, `products.json`→`public/`, `types.ts`→`src/`, 사진 8장) · README:50 | 「보지 않고 다시 만들기 + 좋아요 개수」 열기 · README:918 | 「정렬과 좋아요만 보기」 README:936 | `my-shop` 은 지우지 말고 보관 → 56~59 · 4절에서 `01-javascript/day08-product-app/examples/main.js` 와 나란히 보기 |
| 56 | React 실습 · `day16a-practice` | Step 8 · `my-shop` 에서 `git switch -c practice/shop-plus`, 끝나면 `git switch main`(합치지 않음) · 없으면 57 `examples/start/` 로 만들기 · README:46 | 「빼기·비우기·빈 장바구니 문구」 **복사** → `my-shop-day16a-exercise` · README:656 | 「장바구니 패널과 무료 배송 안내」 README:677 | 55(`my-shop` 이 GitHub에 올라가 있어야 함) · 브랜치 만들기(48 Step 1~4)와 새 브랜치 push(48 Step 10, README:683) |
| 57 | Day 17 라우터 · `04-react-advanced/day17-router` | Step 15 · `my-shop`(`git branch` 로 `* main` 확인) + `npm i react-router` · 꼬이면 `my-shop/src` 를 지우고 `examples/start/src` 복사 · 기준 `examples/final/` · README:56 | 「카테고리 페이지 `/category/:name`」 **복사** → `my-shop-day17-exercise` · README:1491 | 「이전 상품 / 다음 상품」 README:1516 | 55 → 58 · Node ≥ v22.22(README:61) · `public/products.json`·`images/` 복사(README:66) · `my-shop` 이 없으면 `examples/start/` 를 통째로 복사(README:67) |
| 58 | Day 18 CSS Modules · `day18-css-modules` | Step 8 · `my-shop` · 꼬이면 57 `examples/final/src`(+`package.json`, `npm install`) · README:45 | 「상세·404 페이지를 CSS Modules로」 **복사** → `my-shop-day18-exercise` · README:838 | 「카드형 / 목록형 보기 전환」 README:858 | 57 → 59 |
| 59 | Day 19 Tailwind · `day19-tailwind` | Step 7 · `my-shop` + `npm install tailwindcss @tailwindcss/vite`, `npm install clsx` · 꼬이면 58 `examples/src` · README:44 | 「상세·404 페이지를 Tailwind로」 **복사** → `my-shop-day19-exercise` · README:634 | 「소개 페이지 새로 디자인하기」 README:656 | 58 |
| 60 | React 복습 ② · `day19a-review` | 문제 12개 → Step 7 · 새 `review-shop`(`react-basic` 에서, `my-shop` 안 아님) + `npm i react-router`, tailwind, `npm i zustand` · README:49 | 「찜 목록 페이지 `/likes`」 **복사** → `review-shop-exercise` · README:934 | 「상세 페이지 다듬기」 README:960 | 57~59 개념 · 선택: `ai-draft/ProductDetailDraft.tsx` · `docs/shared` 재료 복사(README:378~388) |
| 61 | Day 20 포트폴리오 · `day20-mini-portfolio` | **스스로**: Step 1~8 목표를 보고 먼저 만들기(막히면 README 힌트 1→3) · 새 `my-portfolio`(react-router, tailwind) + `docs/shared/projects.ts`·`types.ts`·사진 3장 | ① 이 곧 기본 「가이드 Step 1~8 완성」 README:527 | ② 도전 `challenge.md` ①태그 필터 ②다른 프로젝트 ③꾸미기 중 하나 이상 · README:546 | 미션 2개 · `my-portfolio` → 66 · 0절 설계(README:66~143)를 먼저 · 설치가 안 되면 `exercises/` 를 시작 파일로(README:209) |
| 62 | React 점검 · `checkpoint` | **점검**: 몸풀기 Step 2 `checkpoint-warmup` → ① 필기 `exercises/questions.md` 12문항(자료·AI 없이) | ② 코딩 `exercises/coding-test.md` + `test-shop/` 복사 → `checkpoint-test-shop`(버그 8 + 기능 2) · 정답 `solutions/answers.md`·`solutions/test-shop/` · README:329 | 「찜 목록 페이지」 `challenge.md`(정답 = 60 기본 과제) README:337. 채점 `instructor.md` 3절(학습자가 원할 때만) | 49~61 · 보충표 README 4절 · 몸풀기에 `examples/src/index.css`·`docs/shared` 재료(README:66) |

## Next.js·Figma→코드 (63~70) — 폴더 63~68 `05-nextjs/`, 69~70 `06-figma-to-code/`

공통: Next 프로젝트는 학습자 폴더 **`next-course`**(Git 저장소 아닌 곳)에서 `npx create-next-app@latest <이름> --ts --tailwind --eslint --app --no-src-dir --no-react-compiler --no-cache-components --import-alias "@/*" --no-agents-md --use-npm`(65만 `--no-tailwind`). `node -v` ≥ v20.9.0. `create-next-app` 이 첫 커밋을 만들어 두므로 `git init` 하지 않아요.

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 63 | Day 21 Next 시작 · `day21-next-start` | Step 7 · 새 **`next-portfolio`** · README:50 | 「Contact 페이지 추가하기」 **옆에 두고** · README:671 | 「나만의 404 페이지」 README:696 | → 64·66 |
| 64 | Day 22 동적 라우트 · `day22-dynamic-routes` | Step 13 · `next-portfolio` + `docs/shared/types.ts`→`types.ts`, `projects.ts`→`data/projects.ts`, 사진 3장 · README:51 | 「상세 페이지 다듬기 + 홈 대표 작업」 옆에 두고 · README:854 | 「이전 / 다음 프로젝트 링크」 README:877 | 63 · `next/font/google` 에 인터넷 필요 |
| 65 | Day 23 서버·클라이언트 · `day23-server-client` | Step 9 · 새 **`next-shop`**(`--no-tailwind`) + `docs/shared` 의 `products.json`·`types.ts`·`product-app.css`·사진 8장 · README:48 | 「검색창 살리기」 옆에 두고 · README:889 | 「♥ 좋아요만 보기」 README:904 | → 68 |
| 66 | Day 24 배포 · `day24-deploy` | Step 5 + GitHub push + Vercel 배포(설명 절) · `next-portfolio` + `profile-1.jpg` · README:43 | 「푸터 컴포넌트」 `exercises/components/Footer.tsx` 를 복사해서 · README:567 · **필수 숙제**: 61 `my-portfolio` 내용 옮기기(정답 없음) | 「모바일 메뉴」 README:592 | 63·64·61 · Vercel(Hobby, GitHub로 가입) → `next-portfolio` Import |
| 67 | Next 복습 · `day24a-review` | 문제 13개 → Step 6 · 새 `next-review` · README:52 | 「About·태그·대표 작업·태그 거르기」 **복사** → `next-review-exercise` · README:733 | 「프로젝트 검색」 README:751 | 63~66 개념 · 선택: `exercises/ai-draft/` 를 `app/draft/[slug]/` 로 복사해 고치기 |
| 68 | Next 실습 · `day24b-practice` | Step 6 · `next-shop`(못 끝냈으면 65 `examples/` 의 `app`·`components`·`context`·`lib`·`data`·`types.ts`·`public/images` 복사) · README:44 | 「카테고리 검색과 같은 카테고리 상품」 **복사** → `next-shop-exercise` · README:648 | 「정렬과 검색어 탭 제목」 README:666 | 65 |
| 69 | Day 25 토큰·Auto Layout · `06-figma-to-code/day25-tokens-layout` | Step 8(+🎨 확인 3) · 새 `figma-day25`(Vite) + `shirt.jpg`, Step 6에서 tailwind · README:49 | 「프로필 카드를 토큰으로 옮기기」 열기(Figma에서 `ProfileCard` 먼저) · README:1039 | 「다크 모드 토큰」 README:1076 | Figma `my-shop-design`: `Design System` 변수 15개(Code syntax)·텍스트 스타일 4개, `Components` 의 `ProductCard`. 없으면 README 2·3절 표대로 만들거나 표만 보고 코드 · Dev Mode 안 되면 README 4절 "방법 ②" · `tokens.css` → 70 |
| 70 | Day 26 컴포넌트·반응형 · `day26-components` | Step 9(+🎨 확인 3) · 새 `figma-day26` + 69 `src/tokens.css`(없으면 70 `examples/src/tokens.css`) + `products.json`·사진 8장 · README:55 | 「포트폴리오 프로젝트 카드」 열기(Figma에서 `ghost`·`ProjectCard`·프레임 먼저) · README:973 | 「Boolean 속성과 Instance swap 속성 옮기기」 README:1001 | Figma `Button` 세트 8변형·`ProductCard`·`Tag`·`Screens` 프레임 · GitHub **Public** + Figma Dev resource(무료 플랜이면 README에 링크로 대신) |

## 실무 준비·프로젝트 (71~79) — 폴더 71~77 `09-pro-ready/`, 78 `10-project-1-clone/`, 79 `11-project-2-web/`

| # | 회차 · 폴더 | ① | ② | ③ | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 71 | R01 인터랙션 · `r01-react-interaction` | Step 12 · `08-team-project/starter` 를 복사해 **`pro-ready`** 로 → `npm install` · README:52 | 「사진 크게 보기 모달」 `exercises/components/ImageZoomButton.tsx` TODO → `pro-ready/components/` 로 복사 · README:913 | 「키보드로 움직이는 탭」 `challenge.md` README:935 | `pro-ready` → 72~74 · 끝에 GitHub `pro-ready`(Public) |
| 72 | R02 품질 · `r02-quality` | Step 9(도구 조작 위주) · `pro-ready` + `quality-checklist.md` → `pro-ready/docs/` · `npm run build` → `npm run start` · README:47 | 「문제를 숨겨 둔 사이트 고치기」 `exercises/quality-lab` **복사**(문제 11개) · 정답 `solutions/quality-lab/` · README:518 | 「내 R01 결과물 점검표 완성」 **README 글** · 예시 `solutions/quality-checklist-example.md` · README:543 | 71 · Vercel 배포(Step 8) |
| 73 | R03 AI 코딩 · `r03-ai-coding` | Step 7 + 팀 설정 ①~③ · `pro-ready` + `ai-log-template.md` → `docs/ai-log.md`, `exercises/ai-draft/ShareButton.tsx` 복사 · README:51 | 「AI 코드 검토 연습」 `exercises/ai-draft/ScrollTopButton.tsx` · README:616 | 「질문부터 기록까지 혼자」 `challenge.md` README:635 | 71·72 · 대화형 AI 계정(무료 가능). 이 회차는 AI를 쓰는 회차 |
| 74 | R04 GA4 · `r04-analytics` | Step 6 · `pro-ready` + `npm install @next/third-parties@latest`, `.env.local` 에 `NEXT_PUBLIC_GA_ID` · README:49 | 「링크 복사 성공 이벤트」 `exercises/components/ShareButton.tsx` · README:513 | 「슬라이드 이벤트 설계하고 심기」 `challenge.md` README:528 | 71~73 · Google 계정·GA4, Vercel 환경 변수. `.env.local` 은 튜터가 읽지 않음 |
| 75 | R05 개인 실습 · `r05-solo-build` | **카드**: ① 1일차 카드(뼈대·토큰·컴포넌트) README:58 | ② 2일차 카드(반응형·인터랙션·접근성) README:83 | ③ 3일차 카드(점검·배포·Dev resource·발표) README:109 | 새 `my-solo`(starter 복사). 무엇을 만들지: 내 Figma 시안 한 화면, 없으면 `myshop-spec.md` · 필수 4 + 선택 1~2(README:44) · 비교 `example-solution/` · 완료 기준은 카드의 체크와 "강사 체크포인트" 항목(튜터가 이것으로 점검하고, 수업이면 강사가 판정을 더함) · 발표할 사람이 없으면 글·녹화(선택) |
| 76 | R06 팀 리허설 · `r06-team-rehearsal` | **팀**(카드 2장 + 절차 A~I). 팀원이 있으면 README 그대로 | 혼자 리허설: starter 복사 → 내 저장소·Projects 보드·이슈(A·B절) → PR 2개 이상(D·E·F절 코드, 자기 리뷰) → 내 브랜치 두 개로 충돌 1번(G절) → Vercel 배포(H-2) | 회고 Try 2개·성찰일지(`08-team-project/templates/`) | 혼자서는 Notion 게스트 초대·팀원 커밋 배포 시험(H-3)·남의 승인은 빼고, 뺀 것과 까닭을 기록 |
| 77 | R07 프로젝트 준비 · `r07-project-prep` | **사이트 고르기**: 6절 저작권 규칙 읽기 | 8절 후보 서비스 3개 고르기(점수표 — 자주 써 봄·3~4화면·로그인 없이·불편·만들고 싶음 — 는 78 `days/d01.md:25~29`) | 저작권·범위 점검표(README:203) | 팀원이 있으면 팀 확정·Notion(1~4절)은 팀과. 결과 → 78 · 사이트를 고를 때 SKILL 6-1(약관·저작권 확인) |
| 78 | 프로젝트 1 클론 · `10-project-1-clone` | **원본 서비스 보기**: 77에서 고른 사이트로 SKILL 6-2(서비스 지도) → 6-3(원본 닮음·흐름 닮음) | 클론 = `days/d01~d06`(분석 → 사양 → Figma → 구현 → 원본 비교 → `v1-clone` 태그) | 개선 = `days/d07~d11`(리서치 → 개선 설계 → 구현 → 점검·배포 → 발표·회고) | 양식 `templates/`. 원본 캡처는 저장소·배포 사이트·PR에 넣지 않음(README:103). README·카드는 3명 팀 기준 — 함께할 사람이 없으면 튜터의 혼자 버전: 핵심 흐름 하나(화면 3~4개, README에 없는 튜터 안내) |
| 79 | 프로젝트 2 반응형 웹 · `11-project-2-web` | **사이트 없음**: 내 주제(예시 `08-team-project/topic-examples.md`) | `days/d01~d18` 카드: 기획 → Figma 시안(필수, 375·1440) → 개발 → 품질 → GA4 → 발표 | — | 새 저장소(starter). README·카드는 팀 기준(최소치 페이지 4개·인터랙션 2개·GA4 이벤트 2개, README:22~25) — 함께할 사람이 없으면 같은 최소치를 혼자 하되 일정을 늘림(README에 없는 튜터 안내). 프로젝트 2 팀은 78 `d11` 에서 정함. 양식 `templates/` |

---

## 아래 세 표에 대해

강의 README 1~79회차(a9bd857)를 끝까지 읽고, 회차마다 **앞 회차에서 배웠다고 보고 설명 없이 쓰는 개념**과 그 개념을 배운 곳을 모았어요. 튜터는 이 표로 시작할 때(SKILL 5-1의 3번)와 미션을 줄 때(SKILL 5-2) 학습자가 건너뛴 범위의 개념만 확인해요. "강의에 설명 없음"인 개념은 처음 쓰는 회차의 README 힌트와 공식 문서로 짧게 설명해요.

## 시작 확인 — 없으면 바로 막히는 것

### 환경·계정
| 필요한 것 | 처음 필요한 회차 | 확인하는 법 | 없을 때 |
|---|---|---|---|
| Chrome·VS Code(Windows는 Add to PATH)·Live Server 확장 | 1 | 학습자가 Live Server로 연 주소(`127.0.0.1:5500/…`)를 받아 튜터 탭에 열어 보기 | 1 W01 「준비하기」 README:46, 「2. VS Code에 확장 설치하기」 README:144 |
| 표를 쓸 수 있는 문서 도구(Google 문서·한글 등) | 23 | 학습자가 새 문서 `my-shop-research` 첫 화면 캡처를 보여 주기 | 23 F02 「준비하기」 README:49 |
| Figma 계정 + Education 팀(README는 강사가 초대한 팀 기준) | 22 | 팀 이름이 보이는 Figma 홈 캡처, 또는 `my-shop-design` 보기 링크 | 22 F01 「준비하기」 README:61~64. 팀이 아니면 변수 모드·Dev Mode가 막힘(26 README:50). 주석·Ready for dev 는 Full 좌석(28 README:290~291) |
| 생성형 AI 계정(대화형·이미지), Figma AI(Education·크레딧) | 29 | 학습자가 대화 화면 캡처를 보여 주기 | 29 F08 README:48, 160~166, 242 |
| Git 설치 | 46 | `git --version` 실행 결과 | 46 Day09 「2. Git 설치」 README:128~138 |
| GitHub 계정 + Keep my email private(noreply 주소) | 46 | 학습자가 GitHub 프로필 주소를 보여 주기 + `git config --global --get user.email` 이 `…@users.noreply.github.com` 인지(있음/없음만) | 46 Day09 「필수 준비」 README:178~191 |
| Git 전역 설정(이름·이메일·`init.defaultBranch main`·`core.editor`·`pull.rebase false`) | 46 | `git config --global --get <항목>` 을 다섯 항목마다 실행해 있음/없음만 말하기(값은 옮겨 적지 않음) | 46 Day09 「Step 2~3」 README:193~296 |
| 작업 폴더 위치(OneDrive·한글 없는 경로, Git 저장소 밖) | 46 | 그 폴더에서 `git rev-parse --is-inside-work-tree` (오류면 저장소 밖 = 정상), 경로에 OneDrive·한글이 있는지 | 46 Day09 README:53, 49 README:70 (`C:\dev\…`) |
| GitHub push(첫 push 때 브라우저 로그인) | 47 | 학습자가 push한 저장소 주소를 보여 주고 튜터가 열어 커밋이 보이는지 | 47 Day10 「Step 1~3」 README:130~309 |
| 49~77 회차 끝 "오늘 작업 커밋하기"(새 저장소·push) | 49 | 위 Git 설정·push 두 줄과 같음 | 46 「3」 README:299~539, 47 「Step 1~3」 README:130~309 |
| 브랜치 만들기·전환 | 56 | 프로젝트 폴더에서 `git branch` 결과(`* main` 있는지) | 48 Day27 「1. 브랜치」 Step 2~4 README:139~304 |
| Node.js LTS (`node -v` ≥ v22.22, Next는 ≥ v20.9.0) | 49 | `node -v` | 49 Day11 「Step 1. Node.js 설치 확인하기」 README:144~209 |
| Windows에서 `npm` 이 막히지 않음 | 49 | `npm -v` 가 숫자를 내는지 | 49 Day11 README:182~206 |
| Vercel(Hobby, GitHub로 가입) | 66 | 학습자가 배포 주소를 보여 주고 튜터가 열어 보기 | 66 Day24 「6. Vercel로 배포하기」 README:496~562 |
| Claude Code(73 팀 설정, 78·79 팀 AI 설정) | 73 | `claude --version` | 49 Day11 「🤖 AI 실무」 README:965~1011, 73 R03 5장 README:461~533 |
| Google 계정 + GA4 속성 | 74 | 학습자가 GA4 속성 화면 캡처(측정 ID는 가리고) | 74 R04 README:54, 「Step 1~2」 README:85~170 |
| Notion 팀 공간 | 76 | 학습자가 팀 공간 캡처 | 76 R06 C절 README:229~262 |
| GitHub Public 저장소 + Collaborators + `main` 보호 규칙 | 76 | 학습자가 저장소 Settings 화면 캡처 | 76 R06 A-1 README:180~193, 48 Day27 Step 7~8 README:576~613 |
| 함께할 사람(인터뷰·테스트·팀) | 23 | 학습자에게 있는지 묻기(혼자면 course-map "혼자" 방법) | 23 F02 README:187, 28 F07 README:231 |

- 49~77 회차의 "오늘 작업 커밋하기" 절은 위 Git·GitHub 줄로 확인하고, 회차별 선수 개념 표에는 넣지 않았어요. 🤖 AI 실무 절과 Figma 비유("Figma 컴포넌트처럼")도 미션 밖이라 넣지 않았어요.

### 시작 코드
- 시작 회차의 앞 결과 파일(앞 회차에서 만든 폴더·Figma 페이지)은 위 회차 표 "이어 쓰기·의존" 칸을 봐요. 없을 때 대신 쓰는 강의 파일도 그 칸에 있어요.
- 12~17 은 강의 `start/` 를 복사해 시작해서 앞 회차 결과 없이 시작돼요(16·17 도전은 그 회차 기본 과제 결과가 필요).
- 1~11, 30~39, 42~43, 45, 49~54, 60~63, 65, 67 은 새 폴더나 강의 파일 복사로 시작해서 앞 결과 파일이 없어도 돼요(5 도전만 W04 결과, 없으면 W04 `examples/`).
- Figma 회차(24~29)는 앞 F 회차 결과(`my-shop-design` 안 페이지·컴포넌트)를 써요. 없으면 그 F 회차 `examples/completion-criteria.md` 표대로 먼저 채워요.


### 묶음 — 한 번에 묻는 수 줄이기
개념 목록의 "묶음" 칸이에요. 한 미션 앞에서 확인할 개념이 4개를 넘으면 개념마다 묻지 않고 **묶음마다 질문 하나**(그 묶음에서 고른 개념 2~3개를 함께 쓰는 결과 예측·설명 문제)로 확인해요(SKILL 5-2). 맞히면 그 묶음에서 고른 개념을 모두 `start.checked` 에 넣고, 틀리면 틀린 곳에 해당하는 개념만 짧은 수업을 해요.
묶음: HTML · CSS 기초 · CSS 배치 · CSS 반응형·움직임·토큰 · Figma · UX·기획 · JS 기초 · JS 배열·객체 · JS 화면·이벤트 · JS 모듈·비동기 · Git · React · TypeScript · Next.js · 도구

## 회차별 선수 개념
미션을 주기 전에 그 칸의 개념 ID 중 건너뛴 범위에서 배운 것만 확인해요(SKILL 5-2).
| # | ① 따라 치기 | ② 기본 | ③ 도전 |
|---|---|---|---|
| 1 | — | — | — |
| 2 | html-attr | — | — |
| 3 | html-skeleton, html-attr, html-text | — | — |
| 4 | html-skeleton, html-text, html-list, html-link, html-img-path | — | — |
| 5 | html-skeleton, html-semantic, html-class-id, html-attr, html-validator | — | html-myshop-markup |
| 6 | html-skeleton, html-semantic, html-class-id, html-anchor-link, html-button-type, html-myshop-markup, html-aria-label, html-list, html-text, html-img-path, html-comment | — | — |
| 7 | css-basics, css-cascade, css-combinator, html-skeleton, html-img-path, html-semantic, html-text | — | — |
| 8 | css-web-font, css-basics, css-color, css-units, css-text-style, css-combinator, html-myshop-markup, css-pseudo-hover, css-cascade | — | — |
| 9 | css-box-sizing, css-box-model, css-web-font, css-color, css-text-style, html-img-path, css-basics, css-units, html-semantic, css-list-link-reset, css-center-maxwidth, css-combinator, css-pseudo-hover | — | — |
| 10 | html-skeleton, css-web-font, css-basics, css-box-sizing, css-box-model, css-decor, css-color, css-units, css-display, css-combinator, html-text, html-input-types, html-aria-label, css-cascade, html-myshop-markup, html-button-type, css-pseudo-hover, css-overflow, css-list-link-reset, css-text-style | — | — |
| 11 | html-skeleton, css-web-font, css-box-sizing, css-box-model, css-decor, css-color, css-units, css-flex-basics, css-flex-align, css-center-maxwidth, css-combinator, css-pseudo-hover, css-autolayout-map, css-cascade, html-input-types, html-aria-label, html-myshop-markup, css-overflow | — | — |
| 12 | css-cascade, css-flex-basics, css-flex-wrap, html-myshop-markup, css-pseudo-hover, css-basics, html-anchor-link | — | css-color, css-flex-align, css-box-model, css-decor, css-text-style |
| 13 | css-flex-wrap, css-cascade, css-flex-basics, css-flex-grow, css-box-model, css-units, css-flex-align | — | — |
| 14 | css-grid, css-cascade, css-flex-basics, css-flex-align, css-flex-wrap, css-flex-grow, css-overflow | — | — |
| 15 | tool-device-mode, css-media-query, html-img-path, css-basics, css-decor, css-center-maxwidth, css-units, css-combinator | — | css-position, css-color |
| 16 | css-pseudo-hover, css-box-model, html-myshop-markup, css-position, css-cascade, css-combinator, css-media-query | css-opacity, css-color | — |
| 17 | css-transition-transform, css-basics, css-cascade, css-color, css-box-model, css-units, css-text-style, css-decor, css-box-sizing, css-responsive-img, html-form-label, html-aria-label, css-position, css-overflow, css-display, css-pseudo-hover, css-reduced-motion | — | — |
| 18 | css-variables, css-tokens, css-media-query, css-units, css-clamp, css-color, html-skeleton, html-viewport, html-img-path, html-link, html-semantic, css-combinator, html-button-type, html-aria-label, html-anchor-link, html-text, html-myshop-markup, css-pseudo-hover, css-box-sizing, css-box-model, css-responsive-img, css-center-maxwidth, css-text-style, css-flex-align, css-decor, css-list-link-reset, css-cascade | css-contrast | — |
| 19 | css-pub-markup, tool-device-mode, css-position, css-flex-align, css-flex-wrap, css-flex-grow, css-display, css-list-link-reset, css-combinator, css-tokens, css-grid, css-clamp, css-overflow, css-responsive-img, css-transition-transform, css-decor, css-center-maxwidth, html-details-dialog, css-color, css-text-style, css-media-query, html-viewport | — | — |
| 20 | css-pub-markup, css-pub-layout, css-transition-transform, css-pseudo-hover, css-combinator, css-opacity, css-position, html-anchor-link, css-display, css-reduced-motion, css-cascade, tool-device-mode, html-validator, html-img-path, html-text, css-contrast, html-class-id | — | — |
| 21 | css-box-model, css-box-sizing, css-cascade, css-flex-basics, css-flex-grow, css-grid, css-position, css-media-query, tool-device-mode, css-variables, css-clamp, css-responsive-img, css-display, html-button-type, html-img-path, css-transition-transform | css-pub-markup, html-semantic, html-aria-state, html-anchor-link, html-list, css-list-link-reset, css-margin-top-auto, css-pseudo-hover, css-reduced-motion | css-pub-layout, css-pub-polish |
| 22 | css-flex-basics, css-autolayout-map, css-flex-grow, css-flex-wrap, css-box-sizing, css-flex-align, css-color | css-decor | html-myshop-markup |
| 23 | — | — | — |
| 24 | ux-research, fig-basics, html-myshop-markup, css-media-query, fig-autolayout, css-flex-wrap | — | — |
| 25 | fig-basics, fig-autolayout, css-box-model, css-box-sizing | css-contrast | html-myshop-markup |
| 26 | css-variables, css-tokens, css-contrast, css-dark-mode, fig-component, fig-variants-props, fig-basics, fig-autolayout | — | — |
| 27 | css-media-query, ux-wireframe, fig-autolayout, fig-variables, css-contrast, css-grid, css-center-maxwidth, fig-component, css-flex-grow | — | fig-variants-props |
| 28 | fig-responsive, fig-variables, fig-variants-props, fig-autolayout, fig-component, css-overflow, css-transition-transform, fig-basics, fig-code-syntax-devmode | ux-research | — |
| 29 | ux-research, fig-prototype, fig-responsive, css-contrast, ux-usability-test, fig-basics, fig-variables | — | ux-wireframe, html-myshop-markup |
| 30 | css-basics, html-skeleton, html-viewport, html-comment | — | — |
| 31 | js-script-link, js-types-operators, js-variables, js-error-basic | js-exercise-way | — |
| 32 | js-script-link, js-types-operators, js-variables, js-ternary, js-loop, js-error-basic | js-exercise-way, js-if | — |
| 33 | js-script-link, js-variables, js-loop, js-template, js-arrow, js-format-price, js-function, js-types-operators, js-if, js-logical, js-ternary | js-exercise-way | — |
| 34 | js-exercise-way, js-types-operators, js-logical, js-ternary, js-loop, js-function, js-arrow, js-array, js-array-methods, js-format-price, js-destructuring, js-spread | — | js-immutable-update |
| 35 | html-skeleton, css-basics, html-myshop-markup, js-script-link, js-script-namespace, css-combinator, js-template, js-variables, js-array, js-array-methods, css-color, js-function, js-format-price, html-img-path, js-object, js-ternary, js-spread, js-error-basic, html-aria-label | js-exercise-way, js-if | js-loop |
| 36 | js-dom-select, js-arrow, js-template, js-variables, html-form-label, html-button-type, js-ternary, js-if, js-types-operators, js-dom-class-style, js-array-methods, css-display, css-combinator | js-dom-create, js-string-length, js-exercise-way | js-function, html-img-path |
| 37 | css-media-query, tool-device-mode, html-viewport, js-tab-modal, html-class-id, html-aria-label, js-dom-class-style, js-ternary, js-keydown, js-logical, js-dom-select, js-array-methods, js-types-operators, js-if, js-function, js-array, html-details-dialog | js-exercise-way | — |
| 38 | js-tab-modal, js-menu-accordion, js-types-operators, html-viewport, html-img-path, html-aria-label, js-variables, js-array-methods, js-function, js-template, js-keydown, js-dom-select, js-if, js-error-basic, css-reduced-motion | js-exercise-way | js-slider-extras, js-dialog-form |
| 39 | html-form-label, html-input-types, js-input-event, js-function, js-template, css-basics, js-dom-class-style, js-menu-accordion, js-types-operators, js-logical, js-array-methods, js-keydown, js-dom-select | js-string-length, js-exercise-way | js-string-methods |
| 40 | html-img-path, js-script-namespace, js-format-price, js-dom-select, js-error-basic, js-dom-create, js-object, js-logical | js-exercise-way | js-dom-class-style, js-event |
| 41 | html-img-path, js-module, html-myshop-markup, js-variables, js-dom-select, js-dom-create, js-dom-class-style, js-fetch-async, js-try-catch, js-function, js-array-methods, js-logical, js-input-event, js-tab-modal, js-immutable-update, js-ternary, js-spread | js-exercise-way | html-input-types, js-sort |
| 42 | js-module, js-state-render, js-dom-select, js-dom-create, js-try-catch, js-fetch-async, js-string-methods, js-function, js-variables, js-error-basic, js-array-methods | js-input-event | js-sort |
| 43 | js-module, js-event, js-dom-create, js-dom-class-style, js-state-render, js-fetch-async, js-try-catch, js-debug, js-immutable-update, html-semantic, css-basics, html-viewport, js-function, js-template, js-format-price, js-loop, js-logical, js-ternary, js-array-methods | js-error-basic, js-exercise-way | js-slider-dialog, js-dialog-form |
| 44 | css-pub-markup, css-pub-layout, css-pub-polish, js-module, js-state-render, js-menu-accordion, js-ternary, js-logical, tool-device-mode, js-dom-select, js-keydown, js-slider-dialog, js-types-operators, js-dom-class-style, js-template, js-array-methods, js-tab-modal, js-function | js-exercise-way | js-fetch-async, js-try-catch, js-dom-create |
| 45 | html-input-types, html-form-label, js-script-namespace, js-array-methods, js-logical, js-dom-create, js-format-price, js-input-event, js-types-operators, js-loop, js-if, js-arrow, js-spread, js-dom-select, js-event, js-fetch-async, js-try-catch, js-menu-accordion, js-destructuring, js-destructure-default, js-module | js-immutable-update, js-variables, js-slider-dialog, js-state-render, js-form-validation, js-string-methods, js-debug | js-sort |
| 46 | html-comment | tool-markdown | — |
| 47 | git-basic-commit, tool-terminal, html-link | — | — |
| 48 | git-basic-commit, git-pull-clone, git-remote-push, html-link, html-semantic, tool-markdown, fig-prototype | — | css-cascade, css-contrast, fig-variables |
| 49 | js-state-render, js-input-event, tool-terminal, js-module, js-dom-select, html-text, html-img-path, css-basics, js-error-basic, js-template, js-types-operators, js-variables, js-function, html-link, css-box-model, css-center-maxwidth, css-decor, css-color, css-text-style, css-web-font, js-logical | — | js-object, js-destructuring |
| 50 | react-vite-setup, react-jsx, js-module, ts-error-build, js-destructuring, ts-basic, js-types-operators, js-variables, js-template, html-button-type | js-format-price | react-public-img, css-basics |
| 51 | react-vite-setup, react-component-props, js-event, ts-types-file, html-button-type, ts-error-build, js-state-render, js-destructuring, js-module, ts-basic, js-types-operators, js-arrow, js-spread, js-ternary, js-logical, js-dom-class-style, js-join | js-if, js-format-price | js-tab-modal, ts-union-optional, js-bracket-access |
| 52 | react-vite-setup, react-public-img, html-link, js-state-render, ts-types-file, ts-union-optional, ts-basic, js-ternary, js-logical, react-jsx, js-array-methods, js-arrow, js-fetch-async, js-module, js-format-price, html-aria-label, react-component-props, ts-error-build, react-state, js-dom-class-style, js-array | — | html-text, css-basics |
| 53 | react-vite-setup, js-input-event, react-state, html-input-types, html-button-type, ts-types-file, ts-error-build, js-immutable-update, js-spread, react-list-key, react-conditional, js-string-methods, js-function, js-types-operators, js-logical, js-array-methods, ts-basic, html-form-label, react-component-props, react-fn-props, react-children, js-template | — | html-disabled, js-loop |
| 54 | react-component-props, ts-union-optional, react-children, react-state, react-conditional, react-controlled, react-immutable, react-lift-state, react-filter-ui, ts-types-file, js-format-price, js-array-methods, js-loop, react-list-key, react-fn-props, js-logical, js-types-operators, ts-error-build, ts-basic | — | js-if |
| 55 | js-state-render, react-vite-setup, html-skeleton, react-public-img, js-module, react-state, js-ternary, js-template, react-controlled, ts-types-file, js-fetch-async, js-try-catch, js-debug, ts-error-build, js-logical, js-if, react-list-key, react-filter-ui, js-string-methods, js-array-methods, react-lift-state, react-fn-props, ts-basic, react-jsx, js-dom-select, js-dom-create, js-event | — | html-input-types, js-sort |
| 56 | git-branch, git-basic-commit, css-flex-basics, css-flex-align, css-box-model, css-decor, css-flex-wrap, react-vite-setup, html-input-types, react-controlled, ts-basic, js-spread, react-immutable, js-if, js-number, js-format-price, html-form-label, js-array-methods, react-filter-ui, react-lift-state, react-component-props, ts-narrowing, react-fn-props, react-state, js-ternary, js-template, js-loop | react-conditional, html-disabled, ts-error-build, tool-lint | js-arrow, ts-types-file |
| 57 | react-fetch, react-effect, js-module, react-vite-setup, react-lift-state, react-component-props, react-fn-props, html-link, ts-types-file, ts-error-build, react-jsx, css-combinator, css-cascade, css-flex-basics, css-flex-wrap, css-flex-align, css-decor, css-center-maxwidth, css-pseudo-hover, css-display, ts-union-optional, js-destructuring, ts-basic, js-types-operators, js-number, ts-narrowing, js-format-price, react-state, js-ternary, react-public-img, js-template, js-debug, react-children, js-try-catch, js-spread, react-immutable, tool-lint, git-branch, html-semantic | react-list-key, js-array-methods | react-conditional |
| 58 | react-router, react-context, react-vite-setup, react-jsx, js-object, css-position, css-overflow, css-decor, css-color, css-combinator, js-template, css-cascade, js-ternary, react-filter-ui, js-variables, js-types-operators, ts-error-build, css-flex-align, css-flex-wrap, css-list-link-reset, js-destructuring, react-controlled, ts-basic, react-state, ts-types-file, css-box-sizing, css-web-font, tool-lint | — | css-flex-basics, css-center-maxwidth |
| 59 | react-css-modules, css-flex-align, css-autolayout-map, css-box-model, css-decor, css-text-style, css-units, css-color, react-router, css-position, css-overflow, css-pseudo-hover, css-transition-transform, js-ternary, ts-union-optional, ts-array-record, js-bracket-access, css-media-query, tool-device-mode, ts-error-build, tool-lint | css-center-maxwidth | css-flex-grow, react-list-key |
| 60 | react-router, react-css-modules, react-tailwind, js-types-operators, js-template, react-context, react-lift-state, react-vite-setup, git-basic-commit, ts-types-file, js-format-price, js-module, css-grid, html-text, js-ternary, css-display, react-component-props, js-immutable-update, react-immutable, tool-lint | react-state, js-array-includes, css-position, react-filter-ui, ts-error-build | js-logical, react-jsx |
| 61 | ux-ia-flow, ux-wireframe, react-vite-setup, react-router, react-tailwind, react-public-img, js-module, js-array, ts-error-build, ts-array-record, react-list-key, react-component-props, js-template, ts-narrowing, js-array-methods, css-display, tool-device-mode, css-flex-grow | html-img-path | react-state, js-array-includes, react-filter-ui, react-effect, js-window-scroll, html-semantic |
| 62 | react-vite-setup, react-component-props, react-list-key, js-module, react-state, react-lift-state, react-fn-props, js-array-includes, react-immutable, js-join, react-jsx, ts-union-optional, react-conditional, react-controlled, react-effect, react-context, react-router, js-number, react-css-modules, react-tailwind | ts-error-build, tool-device-mode, react-filter-ui, js-string-methods | — |
| 63 | react-vite-setup, react-jsx, react-tailwind, react-router, html-semantic, html-link, ts-types-file, react-children, ts-basic, ts-error-build, react-component-props, js-module | — | — |
| 64 | ts-array-record, js-module, react-tailwind, react-list-key, js-template, react-router, js-fetch-async, js-destructuring, js-array-methods, ts-narrowing, js-if, js-logical, html-img-path, react-public-img, css-decor, react-fetch, js-immutable-update, react-state, js-spread, js-types-operators, js-ternary, js-array-includes | js-array | js-findindex, react-conditional |
| 65 | html-myshop-markup, react-effect, react-fetch, js-fetch-async, js-format-price, react-jsx, react-list-key, ts-types-file, react-component-props, html-aria-label, react-state, js-ternary, ts-union-optional, react-filter-ui, js-array-methods, js-logical, react-conditional, react-lift-state, react-context, react-children, js-array-includes, js-spread, css-text-style, react-zustand | react-controlled, js-string-methods | — |
| 66 | react-tailwind, css-variables, css-tokens, fig-variables, react-router, react-css-modules, next-server-client, react-component-props, react-children, js-ternary, react-effect, js-window-scroll, tool-lint, ts-error-build, git-basic-commit, next-env, git-branch, git-pr-review, git-pull-clone, git-commit-convention | html-link | tool-device-mode, react-state |
| 67 | next-setup-routing, next-dynamic, next-metadata, next-image, next-server-client, next-deploy-vercel | js-loop, js-array-includes, js-array | react-controlled, js-string-methods, react-conditional |
| 68 | next-dynamic, next-server-client, react-router, css-flex-basics, css-flex-wrap, css-flex-align, css-center-maxwidth, css-decor, react-vite-setup, js-number, ts-narrowing, css-display, css-cascade, css-list-link-reset, next-metadata, js-template, next-searchparams, js-types-operators, html-form-label, react-controlled, js-string-methods, react-conditional, react-fetch, js-settimeout | html-input-types, react-list-key, js-if, js-array-methods, react-jsx | js-sort |
| 69 | fig-variables, fig-code-syntax-devmode, fig-component, css-variables, css-tokens, next-theme-token, css-autolayout-map, fig-autolayout, css-box-sizing, fig-responsive, react-css-modules, css-decor, css-box-model, fig-variants-props, css-cascade, react-tailwind, ts-error-build, react-vite-setup | — | css-attr-selector, react-state, ts-union-optional, js-ternary |
| 70 | fig-variants-props, fig-component, ts-union-optional, react-component-props, react-children, react-conditional, react-tailwind, html-button-type, ts-array-record, js-template, js-bracket-access, js-destructuring, js-spread, js-format-price, react-list-key, css-grid, css-media-query, fig-responsive, tool-device-mode, react-state, react-fn-props, js-array-includes, fig-prototype, react-lift-state, fig-to-code-tokens | js-array-methods | — |
| 71 | next-starter, next-setup-routing, js-menu-accordion, next-server-client, react-component-props, ts-array-record, ts-basic, react-state, js-ternary, html-button-type, react-list-key, react-conditional, css-position, react-effect, js-keydown, react-tailwind, react-fn-props, react-children, ts-narrowing, js-slider-dialog, react-jsx, js-template, next-dynamic, react-context, ts-error-build, tool-lint, next-image, js-array, html-anchor-link, css-variables, css-pseudo-hover | — | — |
| 72 | react-a11y-interaction, ts-error-build, tool-device-mode, react-tailwind, js-dom-select, js-spread, js-array-methods, css-pub-polish, css-contrast, next-starter, next-image, css-media-query, react-public-img, css-transition-transform, css-reduced-motion, tool-lint, html-img-path, ts-basic, git-remote-push, next-deploy-vercel, html-validator | next-metadata, html-skeleton, html-text, html-list, next-setup-routing, html-aria-label, fig-responsive | — |
| 73 | ux-ai-design, next-setup-routing, next-starter, react-a11y-interaction, next-server-client, js-debug, ts-error-build, ts-basic, js-dom-select, tool-lint, next-env, js-fetch-async, js-try-catch, html-button-type, html-aria-state, git-basic-commit, next-theme-token, next-image, git-pr-review | react-effect, js-window-scroll, css-position | js-set, html-aria-pressed, react-filter-ui |
| 74 | next-deploy-vercel, react-router, next-env, next-setup-routing, next-metadata, ts-narrowing, react-conditional, ts-error-build, tool-ai-review, js-debug, js-module, react-state, js-object, ts-union-optional, react-fn-props | js-window-location | react-a11y-interaction |
| 75 | fig-responsive, react-a11y-interaction, react-filter-ui, ux-ga4, next-starter, git-remote-push, fig-to-code-tokens, css-tokens, tool-quality-check, fig-to-code-components, fig-variants-props, ts-array-record, ts-types-file, next-server-client, ts-error-build, git-branch, git-pr-review | css-media-query, react-tailwind, tool-device-mode, html-aria-label, tool-ai-review, html-aria-state, html-aria-pressed | next-deploy-vercel, next-env, fig-dev-resource, tool-markdown, git-basic-commit, ux-presentation |
| 76 | git-branch, git-conflict, git-pr-review, git-commit-convention, ts-error-build, next-starter, git-basic-commit, git-remote-push, git-pull-clone, fig-prototype, next-setup-routing, next-metadata, react-component-props, react-tailwind, fig-dev-resource, fig-to-code-tokens, fig-code-syntax-devmode, tool-quality-check, next-server-client, ts-types-file, ts-basic, js-ternary, js-array-methods, react-list-key, react-conditional, js-template, react-controlled, js-array-includes, next-dynamic, next-deploy-vercel, tool-lint, tool-ai-review | (① 과 같은 개념 — 혼자 경로) | ux-retro-kpt |
| 77 | ux-ai-design, ux-research, ux-ga4, react-public-img | ux-service-analysis | — |
| 78 | ux-service-analysis, ux-copyright, ux-research | next-starter, git-team-flow, git-pr-review, tool-notion, tool-ai-team-setup, tool-device-mode, git-pull-clone, ux-ia-flow, fig-to-code-tokens, ts-array-record, next-dynamic, fig-variables, fig-variants-props, fig-to-code-components, fig-autolayout, fig-prototype, ux-presentation, fig-code-syntax-devmode, fig-dev-resource, html-img-path, react-public-img, js-sort, next-searchparams, react-a11y-interaction, tool-ai-review, next-deploy-vercel, react-conditional, next-loading, git-commit-convention, git-tag | ux-persona-journey, ux-requirements, ux-moscow, ux-storyboard, ux-usability-test, tool-quality-check, tool-test-scenario, ux-retro-kpt, git-branch |
| 79 | next-dynamic, ts-array-record, next-starter | ux-plan-doc, ux-persona-journey, ux-service-analysis, ux-ia-flow, ux-requirements, ux-moscow, git-team-flow, tool-ai-team-setup, tool-notion, git-pr-review, ux-wireframe, css-media-query, ux-moodboard, css-contrast, ux-copyright, ux-ai-design, fig-to-code-tokens, fig-code-syntax-devmode, fig-variables, fig-variants-props, fig-to-code-components, fig-dev-resource, react-tailwind, fig-prototype, css-reduced-motion, ux-usability-test, react-a11y-interaction, next-setup-routing, next-metadata, next-server-client, react-controlled, react-conditional, git-conflict, react-list-key, tool-ai-review, next-deploy-vercel, ux-presentation, ux-scope-cut, tool-device-mode, ux-design-qa, ux-ga4, next-env, html-img-path, tool-quality-check, tool-lint, tool-test-scenario, git-commit-convention, tool-markdown, ux-retro-kpt, tool-github-insights | — |

## 개념 목록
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
| html-anchor-link | HTML | 같은 페이지 `#id` 링크(`href="#top"` ↔ `id="top"`) | 4 W04 「2 › Step 2」 README:138~183 | 71 README:842 는 "W03 링크"라고 하지만 실제는 W04 |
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
| js-destructuring | JS 배열·객체 | 객체·배열 구조 분해, 매개변수 자리 구조 분해 | 33 Day04 「5. 구조 분해」 README:444~551 | |
| js-spread | JS 배열·객체 | 전개 연산자로 배열·객체 복사·추가, `b = a` 는 같은 객체 | 33 Day04 「6. 전개 연산자」 README:552~647, 34 day04a README:474~502 | |
| js-array-methods | JS 배열·객체 | `forEach`(번호 `i`)·`map`·`filter`·`find`(못 찾으면 `undefined`)·문자열 `includes`, 이어 쓰기 | 33 Day04 「7. 배열 메서드」 README:648~839 | |
| js-immutable-update | JS 배열·객체 | 원본을 두고 새 배열로 바꾸기(좋아요 토글 `map` + 전개, `=> ({ … })`), 장바구니 `{ productId, quantity }` | 33 Day04 「8. 모아서 쓰기 — 좋아요 토글」 README:840~919, 34 day04a 「5. 작은 실습 — 장바구니 영수증」 README:513~586 | 64 README:718 은 "Day 03"이라고 하지만 실제는 33 README:907 |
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
| js-bracket-access | JS 배열·객체 | 객체 값을 대괄호 `obj[key]` 로 꺼내기 | 52 Day14 README:695, 720 | 59 README:529 는 "Day 05"라고 하지만 실제는 52. 51 ③ 에서는 아직 안 배움(`challenge.md` 에 짧은 설명) |
| js-array-includes | JS 배열·객체 | 배열에 들어 있나 `includes` | 61 Day20 `exercises/challenge.md:11` | ③ 도전에서만 배움. 60 ② 에서는 아직 안 배움 |
| js-join | JS 배열·객체 | 배열 `join` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-destructure-default | JS 배열·객체 | 구조 분해 기본값(`stock = 10`) | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게. 45 README 4절 표는 "Day 04 5절"이라 하지만 그 절에 없음 |
| js-findindex | JS 배열·객체 | `findIndex` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-window-scroll | JS 화면·이벤트 | `window.scrollTo`·`scroll` 이벤트·`window.scrollY` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-window-location | JS 화면·이벤트 | `window.location.pathname` | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게 |
| js-settimeout | JS 배열·객체 | `setTimeout` + Promise 로 기다리기 | 강의에 설명 없음 | 처음 쓰는 회차 README 힌트·공식 문서로 짧게. 68 README:595 는 "Day 07"이라 하지만 40 README 에 없음 |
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
