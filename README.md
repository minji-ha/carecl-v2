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
| `css/` | 공통 `stem` · `grid`, 메인 `grid-home2`, 서브 `grid-sub` · `detail`, 게시판 `grid-board`, 상담 `grid-consult`, 설문 `survey-chat`, 결과 `report-x` |
| `js/` | 헤더 `grid-header`, 메인 `grid-home2`, 설문 `survey` · `survey-chat`, 결과 `report` · `report-copy` · `report-data`, 게시판 `board`, 상담 `consult` |
| `libs/` · `fonts/` | 라이브러리(gsap · lenis · three), 웹폰트 |
| `assets/` | 이미지 · 영상 · 3D 모델 |
| `lab/` | 설문 화면의 얼굴 애니메이션(iframe) |

CSS · JS 주소 뒤의 `?v=`는 캐시 갱신용 번호입니다. 일부 폰트와 스크립트는 jsdelivr · cdnjs에서 불러옵니다.

## SEO

- title · description · canonical · Open Graph · hreflang · sitemap이 적용되어 있습니다.
- `noindex`: 결과 화면, AI 상담, `project.html`
- `robots.txt`는 도메인 최상위에 두어야 합니다.

## 자료 대기

CB 인증서, 화장품 인증서, Technology 유튜브 영상, 보도자료 기사

## 수정 내역

`(영문)` 표시가 있으면 `-en.html`에도 같이 적용된 항목입니다. 파일별 차이: [12-15 이전본과 비교](https://github.com/minji-ha/carecl-v2/compare/46959e1...main)

### 2026-12-16

| 화면 | 수정 내용 | 파일 |
|---|---|---|
| 메인 (영문) | 첫 영상 왼쪽 아래에 careCL 로고와 이름 추가 | `index.html`, `css/grid-home2.css` |
| 메인 (영문) | 6 Aging Types 카드: 이름 · 3D 그림 · 얼굴 사진 교체, 고민 부위 표시(SVG) 추가 | `index.html`, `css/grid.css`, `css/grid-home2.css`, `assets/img/type-mark-*.jpg` |
| 메인 | 예시 리포트: 유형 이름 확대, 그림 추가, 모바일 높이 축소 | `index.html`, `css/grid-home2.css` |
| 메인 (영문) | AI 타입 진단 배너 그림 교체 | `index.html`, `css/grid-home2.css` |
| 영문 메인 | 설문 준비 중 안내의 기울기 제거 | `css/grid-home2.css` |
| 6 Aging Types (영문) | 이름 · 그림 · 얼굴 사진을 메인과 통일 | `aging-types.html`, `css/grid-sub.css`, `css/grid.css` |
| 설문 | EN을 누르면 "The English survey is coming soon." 안내 표시 | `js/survey-chat.js`, `css/survey-chat.css` |
| 설문 | 오른쪽 위 6유형 그림 삭제 | `survey.html`, `css/survey-chat.css` |
| 설문 | Q15: 얼굴 사진에서 부위 선택(최대 3곳). 아래 버튼과 같은 답을 공유하며 저장 형식은 그대로 | `js/survey-chat.js`, `css/survey-chat.css`, `assets/img/face-pick.jpg` |
| 결과 | 화면 순서 재배치, TECH FIT 사용법 접기 · 펼치기 | `js/report.js`, `css/report-x.css` |
| 결과 | 유형별 문구를 새 원고로 교체. **새 파일 `js/report-copy.js`를 `report.js`보다 먼저 불러와야 함** | `js/report-copy.js`, `survey.html`, `survey-result.html` |
| 결과 | 유형 그림을 3D 이미지로 교체 | `js/report.js`, `assets/img/report/types/t3d-*.webp` |

삭제한 파일: `assets/img/a-pf1-cut.png` ~ `a-pf6-cut.png`

유형 이름: 초기노화형 → 먹구름형, 피로형 → 너구리형, 잔주름형 → 말린 사과형, 변형·처짐형 → 아이스크림형, 근육형 → 골짜기형, 혼합형 → 설상가상형. 코드의 키(`early` 등)는 그대로입니다.

### 2026-12-15

| 화면 | 수정 내용 | 파일 |
|---|---|---|
| 수상 · 인증, 연구개발 · 특허 (영문) | KC · RoHS · 벤처 · 디자인 · 상표 · 중국 등록증 이미지 추가 | `certification.html`, `rnd.html`, `css/grid-sub.css`, `assets/img/doc/` |

### 2026-12-14

| 화면 | 수정 내용 | 파일 |
|---|---|---|
| AI 맞춤 상담 (영문) | 로그인 전 · 로그인 후 화면 새로 추가 | `consult.html`, `consult-chat.html`, `css/grid-consult.css`, `js/consult.js` |
