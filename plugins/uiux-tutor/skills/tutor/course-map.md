# 강의 모드 재료 표 (course-map)

> 강의 모드(사이트 없이 강의를 그대로 따라가기)에서 튜터가 회차마다 보는 표예요. 강의 저장소 [joona0306/uiux-frontend-course](https://github.com/joona0306/uiux-frontend-course) 커밋 `a9bd857`(2026-12-08) 기준이에요(README 79개를 끝까지 읽고 폴더를 확인해 만들었어요). 강의가 바뀌었으면(진도 파일 `course.commit` 이 다르면) 그 회차 README를 다시 읽고 이 표와 다른 곳은 README를 따른다.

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
| 21 | W21 웹 점검 · `w21-checkpoint` | **점검**: ① 문제 12개(README 2절, 정답은 README 안 접힌 칸) | ② 작은 실습 「이번 달 클래스 카드 3개」 `exercises/` 복사 → `w21-practice` · 정답 `solutions/` · README:272 | 혼자: ③ 실전 점검(선택) `instructor.md` A·B·C (100점, 통과 70) · 수업: 쓰지 않음 | W01~W20. 틀린 문제별 "다시 볼 곳" 표 README:63 |

## Figma·UX (22~29) — 폴더 `00-figma-ux/`

공통: 작업 장소는 Figma 파일 **`my-shop-design`** 하나(F01에서 만듦, Education 팀). 회차마다 페이지가 늘어요. 따라 하기 단위는 🎨 Figma N · 📝 따라 하기 N. 기본 `exercises/basic.md`, 도전 `exercises/challenge.md`, 기준 `examples/completion-criteria.md`(+`images/` 스크린샷), 정답 `solutions/answer-key.md`. 제출은 Figma 보기 링크나 캡처(튜터가 Figma 파일을 직접 열 수 있는지는 확인 못 함 → 캡처를 기본으로). 혼자 학습자가 앞 회차를 못 끝냈으면 "F0N 수업 시작용" 강사 링크 대신 `completion-criteria.md` 표대로 먼저 채워요.

| # | 회차 · 폴더 | ① 따라 하기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 22 | F01 Figma 기초 · `f01-figma-basics` | 🎨8 · 새 파일 `my-shop-design`, 페이지 `F01 연습` · README:53 | 「상품 카드 하나 더」 README:384 | 「MY SHOP 헤더」 README:392 | Figma 계정. Education 팀 아니면 Dev Mode·변수 모드가 막힘 |
| 23 | F02 리서치 · `f02-ux-research` | 📝7 · 문서 `my-shop-research`(Figma 안 씀) · README:45 | 「리서치 문서 완성」 README:286 | 「설문 숫자로 뒷받침하기」 README:294 | 인터뷰 대상(혼자면 지인 1~2명, 적으면 한계 기록) · 예시 `examples/filled-example.md` |
| 24 | F03 UX 구조 · `f03-ux-structure` | 📝3 + 🎨5 · 페이지 `F03 와이어프레임` · README:41 | README:312 | README:320 | F01·F02 필요 |
| 25 | F04 컴포넌트 · `f04-components` | 🎨10 · 페이지 `Components`(F01 `ProductCard` 복사) · README:44 | README:324 | README:332 (`FilterButton`) | F01·F03 필요 |
| 26 | F05 변수·스타일 · `f05-variables-styles` | 🎨10 · 페이지 `Design System` · README:42 | README:331 | README:339 | F04 필요 · 변수 이름은 W17 `tokens.css` 와 같게 · 모드는 Education 팀 파일만(무료면 값 표로) |
| 27 | F06 반응형 시스템 · `f06-responsive-system` | 🎨7 · 페이지 `Screens` · README:41 | README:263 | README:271 | F03·F04·F05 필요 · 프레임 이름 `list-mobile/tablet/desktop` 바꾸지 않기 |
| 28 | F07 프로토타입 · `f07-prototype` | 🎨8 + 📝3 · 페이지 `Prototype` · README:43 | README:312 | README:320 | F06·F03 필요 · 테스트 참여자(혼자면 지인 1~2명) · 댓글·Ready for dev 는 Full 좌석 |
| 29 | F08 AI 디자인 · `f08-ai-design` | 📝4 + 🎨2 · 페이지 `F08 AI 실험` · README:42 | README:283 (이 회차는 🟢 AI 사용) | README:291 | ChatGPT 등 계정, 이미지 AI, Figma AI(Education·크레딧) |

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
| 37 | 인터랙션 ① · `day06a-interaction-1` | Step 11 · `js-day06a` + `examples/style.css` · README:46 | 「캔버스 스니커즈 상세 페이지」 README:644 | 「더 친절한 메뉴·탭·아코디언」 기본 `exercise.js` 내용을 `challenge.js` 로 복사해서 · README:661 | 없음 |
| 38 | 인터랙션 ② · `day06b-interaction-2` | Step 9 · `js-day06b` + `examples/` 의 `style.css`·`images/` · README:45 | 「가을 추천 슬라이드와 사이즈 안내」 README:600 | 「더 친절한 슬라이드」 기본을 복사해서 · README:617 | 없음 |
| 39 | 폼 검사 · `day06c-form-validation` | Step 8 · `js-day06c` + `examples/style.css` · README:46 | 「배송지 입력 폼」 README:573 | 「더 친절한 회원가입 폼」 수업 `main.js` 를 `challenge.js` 로 복사해서 · README:589 | 없음 |
| 40 | Day 07 모듈·fetch · `day07-modules-fetch` | Step 9 · `js-day07` + `examples/` 의 `style.css`·`products.json`·`images/` · README:49 | 「상품 이름표 불러오기」 README:609 | 「공지사항 불러오기」(`notices.json` 직접 만들기) README:628 | 35 카드 함수를 `card.js` 로 |
| 41 | Day 08 상품 앱 · `day08-product-app` | Step 9 · `js-day08` + `data/products.json`·`images/`·`style.css` · README:42 | 「앱을 내 손으로 완성하기」 README:645 | 「정렬, 좋아요만 보기, 좋아요 개수」 README:665 | `js-day08` 는 지우지 말고 보관 → 47 배포·55 비교 |
| 42 | 디버깅 · `day08a-debugging` | Step 8 · `js-day08a` + `examples/` 의 `main.js` 빼고 모두 복사 · README:49 | 「고장 난 상품 앱 고치기」(+`bug-log.md`) README:508 | 「오류 메시지가 안 나는 버그 3개」 README:525 | 없음 |
| 43 | JS 종합 복습 · `day08b-review` | Step 14 · `js-day08b` + 파일 복사 · README:53 | 「장바구니 완성하기」 README:745 | 「더 친절한 장바구니」 기본을 복사해서 · README:763 | 선택: AI 코드 다루기 `exercises/ai-draft/` → `solutions/ai-draft/정답.md` |
| 44 | JS 마무리 실습 · `day08c-final-practice` | Step 9 · `00-web/w20-publishing-3/examples/` 를 통째로 복사해 `my-shop-js` 로(내 `my-shop-season` 을 써도 됨) → `js/main.js` · README:56 | 「북카페 페이지에 동작 붙이기」 `exercises/` **복사** · 정답 `solutions/js/exercise.js` · README:609 | 「추천 메뉴를 JSON에서 불러오기」 `exercises/js/challenge.js`(`index.html` 198행 주석 풀기) · README:630 | W20 결과(선택) |
| 45 | JS 점검 · `checkpoint` | **점검**: 몸풀기 Step 3(`js-checkpoint` + `examples/data.js`) → ① 읽기 문제 14개 `exercises/answer-sheet.md` | ② 실습 3개 `exercises/task1-data`·`task2-interaction`·`task3-app` · 정답 `solutions/` · README:404 | 시간이 남으면 `task3-app/task3.js` 에 더하기(점수 없음) README:423. 혼자: 채점은 `instructor.md` 2·3절 기준(선택) · 수업: 쓰지 않음 | 30~44. 틀린 곳별 다시 볼 곳 README:381 |

## Git (46~48)

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 46 | Day 09 Git · `02-git/day09-git-basics` | Step 11 · 새 `js-practice` 에 JS 폴더(`js-day01`~, `my-shop-js` 등, 없어도 됨)를 모아 `git init` 한 번 · 기준 `examples/steps.md`·`gitignore-example.txt` · README:47 | `exercises/exercise.md` TODO(포트폴리오 아이디어 메모) · README:848 | `exercises/challenge.md`(`git rm --cached`) · README:864 | Git 설치(git-scm.com), GitHub 가입·noreply 이메일. 경로에 OneDrive·한글이면 `C:\dev\…` |
| 47 | Day 10 GitHub · `02-git/day10-github` | Step 8 · `js-practice` → `git remote add origin https://github.com/아이디/js-practice.git` → `git push -u origin main`, `clone-test` 에 clone · README:51 | `exercise.md`(저장소 다듬기) · README:678 | `challenge.md`(프로필 README) · README:691 | 46 필요 · GitHub Pages 배포 = `https://아이디.github.io/js-practice/js-day08/` |
| 48 | Day 27 브랜치·PR · `07-github-collab/day27-branch-pr` | Step 1~6 혼자 `branch-practice`(바탕화면, `js-practice` 밖) · Step 7~14 조별 `team-site`(`exercises/team-starter/`) · README:46 | 조별 PR `exercise.md` · README:913 | 2명 `style.css` 충돌 `challenge.md` · README:927 | 46·47. **혼자**: Step 7~14를 내 저장소로 — 보호 규칙의 "승인 필요"는 걸지 않고 브랜치 → PR → `08-team-project/templates/code-review-checklist.md` 로 자기 리뷰 → 머지, 충돌은 내 브랜치 두 개로 |

## React (49~62) — 폴더 49~56 `03-react-basic/`, 57~62 `04-react-advanced/`

공통: 학습자 폴더 **`react-basic`**(Git 저장소가 아닌 곳, 경로에 OneDrive·한글이면 `C:\dev\react-basic`). 새 프로젝트는 `npm create vite@latest <이름> -- --template react-ts` → (Oxlint, Install now: No) → `cd <이름>` → `npm install` → `npm run dev`. 회차 끝에 그 프로젝트를 GitHub 새 저장소로 push. 기본·도전의 `exercises/` 는 Vite 프로젝트라 처음에 `npm install` → `npm run dev`. 도전은 `exercises/challenge.md`(글) + 기본 과제를 끝낸 폴더에 이어서. 따라 치기 기준은 `examples/stepN-…/`(단계 폴더) 또는 `examples/` 완성본 안의 `===== Step N =====` 주석.

| # | 회차 · 폴더 | ① 따라 치기 | ② 기본 | ③ 도전 | 이어 쓰기·의존·외부 |
|---|---|---|---|---|---|
| 49 | Day 11 React 시작 · `day11-react-start` | Step 10 · `day11-profile`(질문형 `npm create vite@latest`: React → TypeScript) · 사진 `docs/shared/images/landscape.jpg`·`profile-1.jpg` → `public/images/` · 기준 `examples/step4~9` · README:64 | 「나만의 프로필 카드」 열기 · README:930 | 「포트폴리오 표지 카드」 README:951 | Node LTS(`node -v` ≥ v22.22). Windows `npm` 막힘은 README:182 |
| 50 | Day 12 컴포넌트·props · `day12-components-props` | Step 6 · `day12-components` + `examples/index.css` → `src/index.css` · README:53 | 「요금제 카드 화면」 열기 · README:667 | 「팀원 소개 카드」 README:687 | 49 |
| 51 | Day 13 state · `day13-state-events` | Step 9 · `day13-state` + `examples/index.css` · README:54 | 「장바구니 수량 선택기 + 공지 접기」 열기 · README:847 | 「포트폴리오 탭 메뉴」(Day 06 탭 CSS: `01-javascript/day06-events/`) README:866 | 50 |
| 52 | Day 14 목록 · `day14-conditional-list` | Step 8 · `day14-list` + `docs/shared/product-app.css`→`src/index.css`, `types.ts`→`src/`, 사진 8장→`public/images/`, `products.json` 내용→`src/data/products.ts` · README:51 | 「상품 카드 목록 꾸미기」 열기 · README:769 | 「카테고리별로 묶어 보기」 README:793 | 51 |
| 53 | Day 15 폼 · `day15-forms` | Step 9 · `day15-todo` + `examples/index.css` · README:55 | 「방명록」 열기 · README:995 | 「방명록 업그레이드」 README:1018 | 52 |
| 54 | React 복습 ① · `day15a-review` | 문제 10개(README 2절) → Step 5 · `day15a-review` + `examples/src/index.css` · README:59 | 「디자인 피드백 보드」 **복사** → `day15a-exercise` · README:831 | 「피드백 고치기」 README:854 | 49~53 · 선택: `exercises/ai-draft/ShoppingDraft.tsx` → `solutions/ai-draft/` |
| 55 | Day 16 useEffect·fetch · `day16-effect-fetch` | Step 10 · 새 **`my-shop`** + `docs/shared` 재료(`product-app.css`→`src/index.css`, `products.json`→`public/`, `types.ts`→`src/`, 사진 8장) · README:50 | 「보지 않고 다시 만들기 + 좋아요 개수」 열기 · README:918 | 「정렬과 좋아요만 보기」 README:936 | `my-shop` 은 지우지 말고 보관 → 56~59 · 4절에서 `01-javascript/day08-product-app/examples/main.js` 와 나란히 보기 |
| 56 | React 실습 · `day16a-practice` | Step 8 · `my-shop` 에서 `git switch -c practice/shop-plus`, 끝나면 `git switch main`(합치지 않음) · 없으면 57 `examples/start/` 로 만들기 · README:46 | 「빼기·비우기·빈 장바구니 문구」 **복사** → `my-shop-day16a-exercise` · README:656 | 「장바구니 패널과 무료 배송 안내」 README:677 | 55 · 브랜치(48 Step 1~4) |
| 57 | Day 17 라우터 · `04-react-advanced/day17-router` | Step 15 · `my-shop`(`git branch` 로 `* main` 확인) + `npm i react-router` · 꼬이면 `my-shop/src` 를 지우고 `examples/start/src` 복사 · 기준 `examples/final/` · README:56 | 「카테고리 페이지 `/category/:name`」 **복사** → `my-shop-day17-exercise` · README:1491 | 「이전 상품 / 다음 상품」 README:1516 | 55 → 58 |
| 58 | Day 18 CSS Modules · `day18-css-modules` | Step 8 · `my-shop` · 꼬이면 57 `examples/final/src`(+`package.json`, `npm install`) · README:45 | 「상세·404 페이지를 CSS Modules로」 **복사** → `my-shop-day18-exercise` · README:838 | 「카드형 / 목록형 보기 전환」 README:858 | 57 → 59 |
| 59 | Day 19 Tailwind · `day19-tailwind` | Step 7 · `my-shop` + `npm install tailwindcss @tailwindcss/vite`, `npm install clsx` · 꼬이면 58 `examples/src` · README:44 | 「상세·404 페이지를 Tailwind로」 **복사** → `my-shop-day19-exercise` · README:634 | 「소개 페이지 새로 디자인하기」 README:656 | 58 |
| 60 | React 복습 ② · `day19a-review` | 문제 12개 → Step 7 · 새 `review-shop`(`react-basic` 에서, `my-shop` 안 아님) + `npm i react-router`, tailwind, `npm i zustand` · README:49 | 「찜 목록 페이지 `/likes`」 **복사** → `review-shop-exercise` · README:934 | 「상세 페이지 다듬기」 README:960 | 57~59 개념 · 선택: `ai-draft/ProductDetailDraft.tsx` |
| 61 | Day 20 포트폴리오 · `day20-mini-portfolio` | **스스로**: Step 1~8 목표를 보고 먼저 만들기(막히면 README 힌트 1→3) · 새 `my-portfolio`(react-router, tailwind) + `docs/shared/projects.ts`·`types.ts`·사진 3장 | ① 이 곧 기본 「가이드 Step 1~8 완성」 README:527 | ② 도전 `challenge.md` ①태그 필터 ②다른 프로젝트 ③꾸미기 중 하나 이상 · README:546 | 미션 2개 · `my-portfolio` → 66 |
| 62 | React 점검 · `checkpoint` | **점검**: 몸풀기 Step 2 `checkpoint-warmup` → ① 필기 `exercises/questions.md` 12문항(자료·AI 없이) | ② 코딩 `exercises/coding-test.md` + `test-shop/` 복사 → `checkpoint-test-shop`(버그 8 + 기능 2) · 정답 `solutions/answers.md`·`solutions/test-shop/` · README:329 | 「찜 목록 페이지」 `challenge.md`(정답 = 60 기본 과제) README:337. 혼자: 채점 `instructor.md` 3절(선택) · 수업: 쓰지 않음 | 49~61 · 보충표 README 4절 |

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
| 75 | R05 개인 실습 · `r05-solo-build` | **카드**: ① 1일차 카드(뼈대·토큰·컴포넌트) README:58 | ② 2일차 카드(반응형·인터랙션·접근성) README:83 | ③ 3일차 카드(점검·배포·Dev resource·발표) README:109 | 새 `my-solo`(starter 복사). 무엇을 만들지: 내 Figma 시안 한 화면, 없으면 `myshop-spec.md` · 필수 4 + 선택 1~2(README:44) · 비교 `example-solution/` · 완료 기준은 카드의 체크와 "강사 체크포인트" 항목(혼자면 튜터가 이것으로 점검) · 발표는 혼자면 글·녹화(선택) |
| 76 | R06 팀 리허설 · `r06-team-rehearsal` | **팀**(카드 2장 + 절차 A~I). 수업: README 그대로 | 혼자 리허설: starter 복사 → 내 저장소·Projects 보드·이슈(A·B절) → PR 2개 이상(D·E·F절 코드, 자기 리뷰) → 내 브랜치 두 개로 충돌 1번(G절) → Vercel 배포(H-2) | 회고 Try 2개·성찰일지(`08-team-project/templates/`) | 혼자서는 Notion 게스트 초대·팀원 커밋 배포 시험(H-3)·남의 승인은 빼고, 뺀 것과 까닭을 기록 |
| 77 | R07 프로젝트 준비 · `r07-project-prep` | **사이트 고르기**: 6절 저작권 규칙 읽기 | 8절 후보 서비스 3개 점수표(자주 써 봄·3~4화면·로그인 없이·불편·만들고 싶음) | 저작권·범위 점검표(README:203) | 수업이면 팀 확정·Notion(1~4절)은 팀과. 결과 → 78 |
| 78 | 프로젝트 1 클론 · `10-project-1-clone` | **사이트 모드로 넘어가기**: 77에서 고른 사이트로 SKILL 5-2(서비스 지도) | 클론 = `days/d01~d06`(분석 → 사양 → Figma → 구현 → 원본 비교 → `v1-clone` 태그) | 개선 = `days/d07~d11`(리서치 → 개선 설계 → 구현 → 점검·배포 → 발표·회고) | 양식 `templates/`. 원본 캡처는 저장소·배포 사이트·PR에 넣지 않음(README:95). 혼자면 핵심 흐름 하나(화면 3~4개) |
| 79 | 프로젝트 2 반응형 웹 · `11-project-2-web` | **사이트 없음**: 내 주제(예시 `08-team-project/topic-examples.md`) | `days/d01~d18` 카드: 기획 → Figma 시안(필수, 375·1440) → 개발 → 품질 → GA4 → 발표 | — | 새 저장소(starter). 혼자면 README 최소치: 페이지 4개·인터랙션 2개·GA4 이벤트 2개. 양식 `templates/` |

---

## React(49)부터 시작 — 선수 개념 진단 재료

강의 README 49~79가 앞 단원에서 배운 것으로 전제하고 쓰는 것만 골랐어요(README가 직접 가리키거나 설명 없이 쓰는 것).

### 개념만 (질문 1~2개로 확인 → 약하면 그 절로 10~15분 짧은 수업)

| 묶음 | 확인할 개념 | 강의 위치 (짧은 수업 재료) | React에서 처음 쓰는 곳 |
|---|---|---|---|
| HTML | 시맨틱 태그, `label`·`button type`, `alt` | W04 1~7절, W05 1·5절 | 49~ (기본 점검) |
| CSS 상자·배치 | `box-sizing`, padding·margin, flex(`gap`·`justify-content`·`align-items`), grid(`repeat`·`fr`), `@media (width >= …)` 모바일 먼저 | W08 1·3절, W10 2절, W13 2~5절, W14 2·3절 | 49 README:809 "CSS 설명은 생략", 59 Tailwind 대응표, 60 |
| CSS 규칙 | 명시도("같으면 나중 것"), 토큰 `var()` | W06 4절, W17 1절 | 58 README:41·465, 69 |
| JS 기초 | `const`/`let`, `===`, 삼항·`&&`·`\|\|`, 템플릿 문자열, 화살표 함수 | Day 01 2·4절, Day 02 4·5절, Day 03 4·5절 | 50 README:416, 51 README:43·379, 52 README:194 |
| 배열·객체 | 구조 분해, 전개 `...`, `map`/`filter`/`find`, 새 배열로 바꾸기(원본 안 바꾸기) | Day 04 5~8절, JS 복습 ① 4절 | 50 README:37, 51 README:431, 53 README:479 |
| 이벤트 | `event.target.value`, `submit`·`preventDefault` | Day 06 2~4절 | 51 README:108, 53 README:100 |
| 모듈·비동기 | `import`/`export`(default와 이름 있는 것), `async`/`await`·`fetch`·`response.ok`·`try/catch` | Day 07 1·5·7절 | 50 README:230, 55 README:37 |
| 상태 → 화면 | 상태를 바꾸고 다시 그리기 | Day 08 2·4절, React 대응표 Day 08 README:731~775 | 49 README:95, 55 4절 |

- 진단은 한 묶음에 질문 1~2개(결과 예상하기·빈칸·말로 설명)로 해요. 재료는 위 강의 절과 그 회차 체크리스트. 지어낸 문제를 내지 않아요.
- 맞히면 넘어가요. 틀리면 "짧은 수업(10~15분) 하고 갈까요, 그냥 갈까요?"라고 묻고, 수업했으면 그 회차 번호를 진도 파일 `concept_only` 에 적어요(복습 재료가 돼요).

### 준비 필수 (개념이 아니라 실제로 갖춰야 하는 것)

| 필요한 것 | 왜 | 언제까지 | 없을 때 |
|---|---|---|---|
| Git 설치 + `git config --global` (이름·GitHub noreply 이메일·`init.defaultBranch main`·`pull.rebase false`·`core.editor`) | 49부터 매 회차 커밋 | 49 전 | 46 Step 1~3 (README `02-git/day09-git-basics`) |
| GitHub 계정 + 새 저장소에 push | 49부터 매 회차 새 저장소 | 49 전 | 47 Step 1~3 |
| 브랜치 만들기·전환(`git switch -c`, `git switch main`) | 56 연습 브랜치, 57 `* main` 확인 | 56 전 | 48 Step 1~4 |
| Node.js LTS | Vite·Next | 49 안에서 설치 | 49 README 2절 |
| Figma `my-shop-design`(변수 15·텍스트 스타일 4·`ProductCard`·`Button` 세트·`Screens` 프레임) | 69·70 | 69 전 | 69 README 2·3절 표대로 만들거나, 표만 보고 코드(README가 허용) |

- 51 도전(Day 06 탭 CSS)·55 4절(Day 08 코드)은 강의 폴더 파일을 열면 돼요. 학습자가 만든 파일은 없어도 돼요.
