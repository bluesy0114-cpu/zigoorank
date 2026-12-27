# 지구랭킹쑈 · 오늘 영상 속 상품

유튜브 채널 [지구랭킹쑈](https://www.youtube.com/@zigoorankshow) 쇼츠에 나온 상품을 모아 둔 링크 페이지입니다.
GitHub Pages로 0원에 서비스됩니다.

- 주소: https://bluesy0114-cpu.github.io/zigoorank/
- 구성(2026-12-25 · 넥워머 최상단 이동)
  - **최상단 = 대표 상품 1장 + 오늘의 3종 카드 3장** — 맨 첫 카드 **EP06 몬타라 두꺼운 기모 넥워머**(7일 실험 Day 1 상품, 기존 간편링크 `juVQNj9h2i` 그대로), 그 아래 한일 온열 찜질기 HP-3560B · 모두의러그 데일리 극세사 단모 거실 러그 · 한일의료기 탄소열선 전기요 HL-D205(25) — 전부 쿠팡 파트너스 간편링크
  - 지난 영상 3장(EP07 SMZ 싱크대 팝업 덮개 · EP08 무타공 빨랫줄 · EP01 문풍지)과 추천 2 · 5만 원 이하 6은 하단 **접힘(`<details>`) "이전 추천 상품 11개 더 보기"** 안에 정리(상품·링크 삭제 없음, 15개 그대로)
  - 시니어 UX(2026-12-15 Claude 보완안 2부 규격 유지): 제휴 고지 18px·`#FFF4CC`, 본문 20px·줄간격 1.6, 상품명 24px, 구매 버튼 높이 60px·글자 22px·배경 `#0A3D91`, 카드 간격 24px
  - 390×844 첫 화면에서 스크롤 0회로 고지 + 카드1(상품명·구매 버튼)이 보임
  - 전송량 300KB 이하·JS 30KB 이하 (외부 폰트·이미지 0)
- 일반 검색 링크 7종(발열조끼·진공 쌀통·음식물 처리기·온수매트·안마기·족욕기·발열조끼)은 화면에서 빼 두었습니다(수수료 없음). 다시 켜려면 생성기(`work/zigoorank_site/build.py`)의 `SHOW_SEARCH_SECTIONS = True` 로 바꾸고 다시 올립니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 전체 (스타일 포함, 자바스크립트 없이도 동작) |
| `links.js` | **쿠팡 파트너스 간편링크 교체용.** 여기 값만 바꾸면 모든 버튼이 바뀝니다 (생성기 `build.py` 가 만듭니다) |
| `links.json` | 노출 상품(`products`, `today: true` 4종이 최상단)과 원본 데이터(`items`) |

## 측정(GA4)

- Google Analytics 4 · 계정 `OHAENG OBJECTS`(421682833) · 속성 `지구랭킹쑈 (zigoorank)`(571684723) · 웹 스트림 `zigoorank Web`(16633285839) · 측정 ID **`G-CW1WS9YGX5`** (2026-12-27 생성·연결)
- `index.html` head 에 gtag.js 스니펫을 두고, `links.js` 가 `link.coupang.com` 링크 클릭 시 `coupang_click` 이벤트(`link_id`·`link_label`·`link_url`·`position`·`ep`, `transport_type: beacon`)를 보냅니다. 페이지 이동은 막지 않으며 기존 `window.JIGU_LAST_CLICK` 기록도 그대로 남습니다.
- 측정 ID는 생성기 `work/zigoorank_site/build.py` 의 `GA4_ID` 값이 기준입니다.

## 오늘의 3종 교체 방법

- 매일 쇼츠 3종이 바뀌면 `work/zigoorank_site/build.py` 의 `GROUPS` 에서 `id: "today"` 그룹의 상품을 바꾸고 `name`·`spec`·`why`·`url` 을 고친 뒤 `python3 build.py` → `dist/` 3개 파일을 이 저장소 루트로 올린다. `today: True` 가 아닌 카드는 모두 접힘 영역으로 간다.
- 상단 점프 라벨은 `GROUPS` 의 `jump` 값(현재 `오늘 3`)을 맞춰 둔다. 화면에는 점프 버튼을 두지 않으므로 데이터값만 관리한다.
- 영상에 나온 상품이 허브에 없으면 전환은 일어나지 않습니다. 영상 3종 = 허브 최상단 3장을 항상 일치시킨다.
## 쿠팡 파트너스 간편링크 넣는 법

1. 쿠팡 파트너스(AF5135610)에서 상품 간편링크 `https://link.coupang.com/a/XXXXXX` 를 만든다.
2. 생성기 `work/zigoorank_site/build.py` 의 `GROUPS` 에 상품(`key`·`name`·`spec`·`why`·`url`)을 넣고 실행한다.
   급하면 `links.js` 의 해당 키 값만 바꿔도 된다(다음 빌드에서 덮어써짐).
3. `dist/` 의 `index.html`·`links.json`·`links.js` 를 이 저장소 루트로 올린다.
4. commit & push 하면 1분 안에 페이지에 반영된다.

## 고지

이 페이지는 쿠팡 파트너스 활동의 일환으로, 일정액의 수수료를 제공받습니다.
