# 지구랭킹쑈 · 오늘 영상 속 상품

유튜브 채널 [지구랭킹쑈](https://www.youtube.com/@zigoorankshow) 쇼츠에 나온 상품을 모아 둔 링크 페이지입니다.
GitHub Pages로 0원에 서비스됩니다.

- 주소: https://bluesy0114-cpu.github.io/zigoorank/
- 구성(2026-12-15 개편 · Claude 보완안 2부 규격)
  - **최상단 = 오늘의 3종 카드 3장만** (EP01 탐사 5중날 투명 문풍지 · EP03 모두의러그 데일리 극세사 단모 거실 러그 · EP06 몬타라 두꺼운 기모 넥워머) — 전부 쿠팡 파트너스 간편링크
  - 나머지 기존 10장(추천 3 · 5만 원 이하 생활 꿀템 7)은 하단 **접힘(`<details>`) "이전 추천 상품 10개 더 보기"** 안에 정리
  - 시니어 UX: 제휴 고지 18px·`#FFF4CC`, 본문 20px·줄간격 1.6, 상품명 24px, 구매 버튼 높이 60px·글자 22px·배경 `#0A3D91`, 카드 간격 24px
  - 390×844 첫 화면에서 스크롤 0회로 고지 + 카드1(상품명·구매 버튼)이 보임
  - 전송량 300KB 이하·JS 30KB 이하 (외부 폰트·이미지 0)
- 일반 검색 링크 7종(발열조끼·진공 쌀통·음식물 처리기·온수매트·안마기·족욕기·발열조끼)은 화면에서 빼 두었습니다(수수료 없음). 다시 켜려면 생성기(`work/zigoorank_site/build.py`)의 `SHOW_SEARCH_SECTIONS = True` 로 바꾸고 다시 올립니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 전체 (스타일 포함, 자바스크립트 없이도 동작) |
| `links.js` | **쿠팡 파트너스 간편링크 교체용.** 여기 값만 바꾸면 모든 버튼이 바뀝니다 (생성기 `build.py` 가 만듭니다) |
| `links.json` | 노출 상품(`products`, `today: true` 3종이 최상단)과 원본 데이터(`items`) |

## 오늘의 3종 교체 방법

- 매일 쇼츠 3종이 바뀌면 `work/zigoorank_site/build.py` 의 `GROUPS` 에서 해당 상품의 `today: True` 를 옮기고 `ep`·`name`·`spec`·`why`·`url` 을 고친 뒤 `python3 build.py` → `dist/` 3개 파일을 이 저장소 루트로 올린다.
- 영상에 나온 상품이 허브에 없으면 전환은 일어나지 않습니다. 영상 3종 = 허브 최상단 3장을 항상 일치시킨다.

## 쿠팡 파트너스 간편링크 넣는 법

1. 쿠팡 파트너스(AF5135610)에서 상품 간편링크 `https://link.coupang.com/a/XXXXXX` 를 만든다.
2. 생성기 `work/zigoorank_site/build.py` 의 `GROUPS` 에 상품(`key`·`name`·`spec`·`why`·`url`)을 넣고 실행한다.
   급하면 `links.js` 의 해당 키 값만 바꿔도 된다(다음 빌드에서 덮어써짐).
3. `dist/` 의 `index.html`·`links.json`·`links.js` 를 이 저장소 루트로 올린다.
4. commit & push 하면 1분 안에 페이지에 반영된다.

## 고지

이 페이지는 쿠팡 파트너스 활동의 일환으로, 일정액의 수수료를 제공받습니다.
