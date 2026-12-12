# 지구랭킹쑈 · 오늘의 꿀템 모음

유튜브 채널 [지구랭킹쑈](https://www.youtube.com/@zigoorankshow) 쇼츠에 나온 생활 꿀템을 모아 둔 링크 페이지입니다.
GitHub Pages로 0원에 서비스됩니다.

- 주소: https://bluesy0114-cpu.github.io/zigoorank/
- 구성: 겨울 방한 꿀템 5 · 주방 살림 꿀템 5 · 부모님 효도 선물 4

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면 전체 (스타일 포함, 자바스크립트 없이도 동작) |
| `links.js` | **쿠팡 파트너스 간편링크 교체용.** 여기 값만 바꾸면 모든 버튼이 바뀝니다 |
| `links.json` | 상품 목록과 링크 현황(참고용) |

## 쿠팡 파트너스 간편링크 넣는 법

1. 쿠팡 파트너스(AF5135610)에서 상품 간편링크 `https://link.coupang.com/a/XXXXXX` 를 만든다.
2. `links.js` 에서 해당 항목의 빈 문자열을 그 주소로 바꾼다. 예:

```js
"winter-carbon-mat": "https://link.coupang.com/a/abcdEF",
```

3. `links.json` 의 같은 `key` 항목 `partner_url` 도 같이 채워 둔다(기록용).
4. commit & push 하면 1분 안에 페이지에 반영된다.

현재 상태: 간편링크 미입력 → 모든 버튼이 쿠팡 상품 검색 링크로 연결됩니다(수수료 없음).

## 고지

이 페이지의 일부 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
