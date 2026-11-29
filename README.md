# careCL 홈페이지 v2 — 퍼블리싱본

- 사이트: https://minji-ha.github.io/carecl-v2/
- 전달 목록(페이지 · 진단 흐름 · SEO 정리): https://minji-ha.github.io/carecl-v2/project.html
- 기준일: 2026-11-30 · 최종본만 포함

## 페이지

| 메뉴 | 국문 | 영문 |
|---|---|---|
| 메인 | `index.html` | `index-en.html` |
| 회사 소개 | `about.html` | `about-en.html` |
| 브랜드 스토리 | `greeting.html` | `greeting-en.html` |
| 수상 · 인증 | `certification.html` | `certification-en.html` |
| 연구개발 · 특허 | `rnd.html` | `rnd-en.html` |
| 문의 | `contact.html` | `contact-en.html` |
| 6가지 노화 타입 | `aging-types.html` | `aging-types-en.html` |
| 22개 관리 부위 | `aging-map.html` | `aging-map-en.html` |
| TECH FIT 기술 | `technology.html` | `technology-en.html` |
| 디바이스 · 코스메틱 | `products.html` | `products-en.html` |
| AI 피부 진단 (한글 전용) | `survey.html` → `survey-result.html` | — |

- 언어 전환: 헤더 KR / EN 버튼, `page.html` ↔ `page-en.html`
- 진단: 설문 답변은 `sessionStorage`의 `ckuAnswers`로 리포트에 전달. 리포트 미리보기 `survey-result.html?view=member|guest&type=early|tired|fine|sag|muscle|mixed`

## 폴더

| 경로 | 내용 |
|---|---|
| `css/` | 스타일 (공통 stem · grid, 페이지별 detail · grid-sub · grid-home2, 리포트 report-x) |
| `js/` | 스크립트 (survey-chat.js 설문, report.js 리포트, grid-header.js 헤더) |
| `libs/` · `fonts/` | 라이브러리(gsap · lenis · three) · 웹폰트 |
| `assets/` | 이미지 · 영상 · 3D 모델 |
| `sitemap.xml` · `robots.txt` | SEO |

## SEO

- 모든 페이지: 고유 title · description · canonical · Open Graph · Twitter 카드 · `html lang`
- 국문 · 영문 짝마다 hreflang (ko / en / x-default), 메인에 JSON-LD Organization · WebSite
- noindex: `survey-result.html`(개인 결과), `project.html`(전달 목록)
- **도메인 이전 시**: `https://minji-ha.github.io/carecl-v2/`를 실제 도메인으로 일괄 치환. robots.txt는 도메인 최상위에 둘 것.

## 남은 것

- 연결 대기: Login, 푸터 SNS 4개
- 자료 대기: KC · RoHS · CB 인증서, 화장품 인증서, Technology 유튜브 영상
