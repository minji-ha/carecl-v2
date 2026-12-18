# careCL 홈페이지 v2 — 퍼블리싱본

정적 HTML · CSS · JS입니다. 빌드 과정이 없고, 받은 파일을 그대로 쓰면 됩니다.

- 사이트: https://minji-ha.github.io/carecl-v2/
- 화면별 링크와 상세 안내: https://minji-ha.github.io/carecl-v2/project.html
- 기준일: 2026-12-16

## 가져가기

- ZIP: https://github.com/minji-ha/carecl-v2/archive/refs/heads/main.zip
- Git: `git clone https://github.com/minji-ha/carecl-v2.git`

로컬에서 볼 때는 폴더에서 `python -m http.server 8000`을 실행하고 http://localhost:8000 을 엽니다. 3D 모듈과 설문 안의 iframe 때문에 파일을 더블클릭하면 일부가 보이지 않습니다.

## 운영에 적용할 때

1. 아래 '개발에서 연결할 것'을 운영 기능에 연결합니다.
2. `https://minji-ha.github.io/carecl-v2/`를 실제 도메인으로 일괄 치환합니다. canonical · Open Graph · hreflang · sitemap · robots에 들어 있습니다.
3. `project.html`과 `README.md`는 안내용이므로 운영에 올리지 않습니다.
4. `consult-chat.html` · `consult-chat-en.html` 하단의 "디자인 확인용" 줄과 `template`, `js/consult.js`는 시안 확인용이므로 뺍니다.
5. `mypage.html` · `mypage-inquiry.html`도 하단 "디자인 확인용" 줄, `template`, `js/mypage.js`는 확인용입니다. 아래 '마이페이지'를 참고해 CSS만 옮기면 됩니다.

## 디자인이 수정되면

이 저장소의 `main`이 항상 최신본입니다. 바뀐 파일은 [커밋 목록](https://github.com/minji-ha/carecl-v2/commits/main)에서 볼 수 있습니다. 배포할 때마다 모든 HTML의 `?v=` 번호가 함께 바뀌므로, 번호만 다른 파일은 무시해도 됩니다.

## 페이지

| 메뉴 | 국문 | 영문 |
|---|---|---|
| 메인 | `index.html` | `index-en.html` |
| 회사 소개 | `about.html` | `about-en.html` |
| 브랜드 스토리 | `greeting.html` | `greeting-en.html` |
| 수상 · 인증 | `certification.html` | `certification-en.html` |
| 연구개발 · 특허 | `rnd.html` | `rnd-en.html` |
| 문의 | `contact.html` | `contact-en.html` |
| 보도자료 | `media.html` | `media-en.html` |
| 6 Aging Types | `aging-types.html` | `aging-types-en.html` |
| Aging Map 22 | `aging-map.html` | `aging-map-en.html` |
| TECH FIT 기술 | `technology.html` | `technology-en.html` |
| 디바이스 · 코스메틱 | `products.html` | `products-en.html` |
| 공지사항 목록 · 상세 | `notice.html` · `notice-view.html` | `notice-en.html` · `notice-view-en.html` |
| 갤러리 목록 · 상세 | `gallery.html` · `gallery-view.html` | `gallery-en.html` · `gallery-view-en.html` |
| 영상 목록 · 상세 | `video.html` · `video-view.html` | `video-en.html` · `video-view-en.html` |
| AI 맞춤 상담 로그인 전 · 후 | `consult.html` · `consult-chat.html` | `consult-en.html` · `consult-chat-en.html` |
| AI 노화 진단 설문 · 결과 | `survey.html` · `survey-result.html` | 없음 (준비 중 안내) |
| 마이페이지 · 1:1 문의 (로그인 후) | `mypage.html` · `mypage-inquiry.html` | 없음 |

## 마이페이지 (2026-12-19)

운영 `/mypage` · `/mypage/inquiry` 화면을 보고 디자인했습니다. 운영 코드의 클래스 이름(`mp-*`)과 태그 구조를 그대로 썼으므로 CSS만 바꾸면 됩니다.

1. `css/grid-mypage.css`를 운영에 넣습니다. 모든 규칙이 `.mp` 아래에 있어 번들의 `.mp-*` 규칙보다 우선합니다. 번들 쪽 `.mp-*` 규칙은 지워도 됩니다.
2. (선택) 진단 결과 줄(`Ga` 컴포넌트, `a.mp-row`) 맨 앞에 유형 그림을 넣습니다. 넣지 않아도 화면은 깨지지 않고 그림 칸만 빠집니다.
   ```html
   <img class="mp-row__ill" src="/assets/img/report/types/t3d-<키>.webp" alt="" width="120" height="120">
   ```
   `typeName` → 키: 초기노화형 `early`, 피로형 `tired`, 잔주름형 `fine`, 변형·처짐형 `sag`, 근육형 `muscle`, 혼합형 `mixed`
3. 맨 위 진단(`최근` 태그가 있는 줄)은 CSS가 알아서 크게 보여 줍니다. 마크업 추가는 없습니다.

화면 상태는 페이지 하단 버튼이나 주소로 볼 수 있습니다.

- `mypage.html?state=` `ready` 진단·문의 있음, `more` 문의 4건 이상, `empty` 처음 가입, `guest` 로그인 전, `loading`, `error`
- `mypage-inquiry.html?state=` `list` 답변 완료 펼침, `wait` 답변 대기 펼침, `write` 문의 작성, `error` 작성 오류, `empty`, `first` 첫 문의 작성, `guest`, `off` 문의 닫힘

이름 · 날짜 · 문의 글은 예시입니다.

## 개발에서 연결할 것

| 항목 | 위치 | 지금 상태 |
|---|---|---|
| 로그인 | 모든 페이지 헤더 · 모바일 메뉴의 `Login` | `href="#"` |
| 결과 화면 잠금 해제 | `js/survey.js` `renderDone()`의 `locked`, `loginHref` | `?view=guest`일 때만 잠김. 설문을 마치면 로그인 확인 없이 전체 결과가 보임 |
| 설문 답변 저장 | `js/survey-chat.js` `finish()` | `sessionStorage`의 `ckuAnswers`에만 저장 |
| AI 맞춤 상담 글 (결과 화면) | `js/report.js` `aiSample()` | 예시 글. 실제 AI 응답으로 교체 |
| AI 상담 채팅 | `consult-chat.html`, `js/consult.js` | 화면 확인용 동작. 개발 로직으로 교체 |
| 결과 공유 | `js/report.js` `[data-share]` 클릭 처리 | 카카오톡 등 채널 공유 동작 없음. 링크 복사만 동작 |
| 쿠폰 · 가격 | `js/report.js` '고객 전용 혜택 안내' | 금액은 예시. 버튼은 제품 페이지로 이동 |
| 후기 사진 | `js/report.js` `REVIEWS` | 사진 자리만 있음 |
| 게시판 3종 | `notice` · `gallery` · `video` | 예시 글. `<!-- loop -->` ~ `<!-- /loop -->` 사이가 게시물 하나 |
| 푸터 SNS 4개 | 모든 페이지 푸터 | `href="#"`, 주소 미정 |

AI 상담과 게시판의 클래스 · 상태별 마크업은 [project.html](https://minji-ha.github.io/carecl-v2/project.html)에 적어 두었습니다.

## 설문 데이터

`ckuAnswers`는 문항 번호에서 1을 뺀 값을 키로 씁니다. 값은 화면에 보이는 보기 문구입니다.

| 키 | 문항 | 값 |
|---|---|---|
| `0` ~ `13` | Q1 ~ Q14 | 문자열. 유형 판정에 사용 |
| `14` | Q15 관리 부위 | 배열, 최대 3개 |
| `15` | Q16 먼저 관리할 부위 | 문자열 |
| `16` | Q17 연령대 | 문자열 |
| `17` | Q18 성별 | 문자열. `남성`이면 부위 사진이 남성으로 바뀜 |

- 문항과 보기: `js/survey.js`의 `QUESTIONS`
- 유형 판정: `tally()`로 유형별 개수를 세고 가장 많은 유형으로 정합니다. 1위가 동점이면 혼합형입니다.
- 결과 문구: `js/report-copy.js`(유형별 원고), `js/report-data.js`(샷 수 · 관리 순서)

| 키 | 화면 이름 | 피부과학 분류 |
|---|---|---|
| `early` | 먹구름형 | 초기노화형 |
| `tired` | 너구리형 | 피로형 |
| `fine` | 말린 사과형 | 잔주름형 |
| `sag` | 아이스크림형 | 변형·처짐형 |
| `muscle` | 골짜기형 | 근육형 |
| `mixed` | 설상가상형 | 혼합형 |

설문 없이 결과 보기: `survey-result.html?view=member|guest&type=early|tired|fine|sag|muscle|mixed`

## 폴더

| 경로 | 내용 |
|---|---|
| `css/` | 공통 `stem` · `grid`, 메인 `grid-home2`, 서브 `grid-sub` · `detail`, 게시판 `grid-board`, 상담 `grid-consult`, 마이페이지 `grid-mypage`, 설문 `survey-chat`, 결과 `report-x` |
| `js/` | 헤더 `grid-header`, 메인 `grid-home2`, 설문 `survey` · `survey-chat`, 결과 `report` · `report-copy` · `report-data`, 게시판 `board`, 상담 `consult`, 마이페이지 `mypage` |
| `libs/` · `fonts/` | 라이브러리(gsap · lenis · three), 웹폰트 |
| `assets/` | 이미지 · 영상 · 3D 모델 |
| `lab/` | 설문 화면의 얼굴 애니메이션(iframe) |

CSS · JS 주소 뒤의 `?v=`는 캐시 갱신용 번호입니다. 일부 폰트와 스크립트는 jsdelivr · cdnjs에서 불러옵니다.

## SEO

- title · description · canonical · Open Graph · hreflang · sitemap이 적용되어 있습니다.
- `noindex`: 결과 화면, AI 상담, `project.html`
- `robots.txt`는 도메인 최상위에 두어야 합니다.

## 자료 대기

CB 인증서, 화장품 인증서, 보도자료 기사

## 수정 내역 (2026-12-01 ~ 12-18)

화면별 최종 상태입니다. 같은 이름의 `-en.html`에도 적용했고, 설문 · 결과 화면은 국문만 있습니다. 파일별 차이: [11-30 전달본과 비교](https://github.com/minji-ha/carecl-v2/compare/10c74c1...main)

### 새로 추가한 화면

| 화면 | 파일 |
|---|---|
| Newsroom 공지사항 · 갤러리 · 영상 (목록 · 상세) | `notice*.html`, `gallery*.html`, `video*.html`, `css/grid-board.css`, `js/board.js` |
| 보도자료 | `media.html` |
| AI 맞춤 상담 로그인 전 · 후 | `consult.html`, `consult-chat.html`, `css/grid-consult.css`, `js/consult.js` |
| 마이페이지 · 1:1 문의 (12-19) | `mypage.html`, `mypage-inquiry.html`, `css/grid-mypage.css`, `js/mypage.js` |

### 전체 공통

- 헤더 · 모바일 메뉴 · 푸터: Newsroom 메뉴(공지사항 · 갤러리 · 영상)와 Company의 보도자료 추가, "R&D / Patent"를 "Patent / R&D"로 변경
- "AI 피부 진단"을 "AI 노화 진단"으로 변경

### 화면별

| 화면 | 수정 내용 | 파일 |
|---|---|---|
| 메인 | 첫 영상에 브랜드 소개 문구와 왼쪽 아래 careCL 로고 추가 | `index.html`, `css/grid-home2.css` |
| 메인 | "5 STEPS"를 "6 Aging Types"로 교체. 스크롤하면 카드가 차례로 내려옴. 3D 그림, 얼굴 사진, 고민 부위 표시(SVG) | `index.html`, `js/grid-home2.js`, `css/grid.css`, `assets/img/type-mark-*.jpg` |
| 메인 | 예시 리포트를 6 Aging Types 아래로 이동, 새 유형 이름과 그림 적용, 모바일 높이 축소. 영문은 설문 준비 중 안내 표시 | `index.html`, `css/grid-home2.css` |
| 메인 | Aging Map 22: 스크롤하면 Upper · Mid · Lower 자동 전환 | `index.html`, `js/grid-home2.js`, `css/grid-home2.css` |
| 메인 | 5초 스탬핑: 문구 변경, 사용 전 · 후 사진과 개선율 그래프 추가 | `index.html`, `assets/img/v2-clinic-*.jpg` |
| 메인 | AI 타입 진단 배너, 기사 영역 추가(기사는 예시) | `index.html`, `css/grid-home2.css` |
| 메인 | 수출 지도에 인도 추가. "글로벌 수출 계약 13개국"을 "글로벌 진출 국가 14개국"으로 변경 | `index.html`, `assets/img/flags/in.svg` |
| 회사 소개 · 브랜드 스토리 | 창업진 경력 문구 변경, "care Clinical Level"을 careCL로 변경 | `about.html`, `greeting.html` |
| 특허 · 연구개발 | 지식재산권 12건으로 확대(디자인 · 상표 · 중국 등록증 이미지), 연구개발 영역 추가, 벤처 확인서 연결 | `rnd.html`, `css/grid-sub.css`, `assets/img/doc/` |
| 수상 · 인증 | KC · RoHS 이미지 추가, ISO 2건 국문 인증서 삭제, 화장품 인증 이름에 국가 표기 | `certification.html`, `assets/img/doc/` |
| 문의 | 보도자료를 첫 번째로 이동하고 `media.html`로 연결, 미디어 문의 삭제 | `contact.html` |
| 6 Aging Types | 이름 · 그림 · 얼굴 사진을 메인과 통일 | `aging-types.html`, `css/grid-sub.css`, `css/grid.css` |
| Aging Map 22 | 구역별 탭(상안부 · 중안부 · 하안부 · 목/바디) 추가 | `aging-map.html`, `css/grid-sub.css` |
| TECH FIT 기술 | 유튜브 영상 2개 적용(1개 신규, 1개 교체) | `technology.html` |
| 설문 | 상단에 6가지 타입 안내 문구 추가 | `survey.html`, `css/survey-chat.css` |
| 설문 | EN을 누르면 "The English survey is coming soon." 안내 표시 | `js/survey-chat.js`, `css/survey-chat.css` |
| 설문 | Q15: 얼굴 사진에서 부위 선택(최대 3곳). 아래 버튼과 같은 답을 공유하며 저장 형식은 그대로 | `js/survey-chat.js`, `css/survey-chat.css`, `assets/img/face-pick.jpg` |
| 결과 | 화면 순서 재배치, TECH FIT 사용법 접기 · 펼치기 | `js/report.js`, `css/report-x.css` |
| 결과 | 유형별 문구를 새 원고로 교체. **새 파일 `js/report-copy.js`를 `report.js`보다 먼저 불러와야 함** | `js/report-copy.js`, `survey.html`, `survey-result.html` |
| 결과 | 유형 그림을 3D 이미지로 교체 | `js/report.js`, `assets/img/report/types/t3d-*.webp` |
| 결과 | Q18에서 남성을 고르면 부위 사진을 남성으로 표시. Q15의 12개 부위 모두 준비(12-18에 `L2-m.jpg` 마리오네트, `L6-m.jpg` 이중턱 추가) | `js/survey.js`, `js/report.js`, `assets/img/report/area/*-m.jpg` |

유형 이름: 초기노화형 → 먹구름형, 피로형 → 너구리형, 잔주름형 → 말린 사과형, 변형·처짐형 → 아이스크림형, 근육형 → 골짜기형, 혼합형 → 설상가상형. 코드의 키(`early` 등)는 그대로입니다.
