# 지구랭킹쑈 · 오늘의 꿀템 모음

유튜브 채널 [지구랭킹쑈](https://www.youtube.com/@zigoorankshow) 쇼츠에 나온 생활 꿀템을 모아 둔 링크 페이지입니다.
GitHub Pages로 0원에 서비스됩니다.

- 주소: https://bluesy0114-cpu.github.io/zigoorank/
- 구성(2026-12-13): 두 블록, **상품 카드 10종 전부 쿠팡 파트너스 간편링크**로 노출
  - `추천 3` — 탄소 전기요 · 신일 가열식 가습기 · 대웅 무선 물걸레청소기
  - `5만 원 이하 생활 꿀템 7` — 문풍지 · 코멧 뽁뽁이 에어캡 · Hanil 온열 찜질기 · 키친플라워 전기주전자 · 코멧 종이호일 · 누아트 손난로 · 네파 방한 귀마개
- 일반 검색 링크 7종(발열조끼·진공 쌀통·음식물 처리기·온수매트·안마기·족욕기·발열조끼)은 화면에서 빼 두었습니다(수수료 없음). 다시 켜려면 생성기(`work/zigoorank_site/build.py`)의 `SHOW_SEARCH_SECTIONS = True` 로 바꾸고 다시 올립니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 전체 (스타일 포함, 자바스크립트 없이도 동작) |
| `links.js` | **쿠팡 파트너스 간편링크 교체용.** 여기 값만 바꾸면 모든 버튼이 바뀝니다 (생성기 `build.py` 가 만듭니다) |
| `links.json` | 노출 상품(`products`)과 원본 데이터(`items`) |

## 쿠팡 파트너스 간편링크 넣는 법

1. 쿠팡 파트너스(AF5135610)에서 상품 간편링크 `https://link.coupang.com/a/XXXXXX` 를 만든다.
2. 생성기 `work/zigoorank_site/build.py` 의 `GROUPS` 에 상품(`key`·`name`·`spec`·`why`·`url`)을 넣고 실행한다.
   급하면 `links.js` 의 해당 키 값만 바꿔도 된다(다음 빌드에서 덮어써짐).
3. `dist/` 의 `index.html`·`links.json`·`links.js` 를 이 저장소 루트로 올린다.
4. commit & push 하면 1분 안에 페이지에 반영된다.

## 고지

이 페이지의 일부 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
