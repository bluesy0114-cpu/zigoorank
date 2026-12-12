/* 지구랭킹쑈 링크 페이지 · 쿠팡 파트너스 링크 교체 파일
 *
 * 쿠팡 파트너스(AF5135610)에서 상품 간편링크(link.coupang.com/a/XXXXXX)를 받으면
 * 아래 따옴표 안에 그 주소를 넣기만 하면 됩니다. index.html 은 고칠 필요 없습니다.
 *
 *   "winter-carbon-mat": "https://link.coupang.com/a/abcdEF",
 *
 * 값이 비어 있으면 페이지에 걸려 있는 쿠팡 검색 링크가 그대로 쓰입니다.
 * (검색 링크는 수수료가 붙지 않습니다. 간편링크를 넣어야 수익이 잡힙니다.)
 */
window.JIGU_PARTNER_LINKS = {
  /* 겨울 방한 꿀템 */
  "winter-carbon-mat": "https://link.coupang.com/a/jpyslIum6K",
  "winter-humidifier": "https://link.coupang.com/a/jpyzB4wd64",
  "winter-warmer-1": "",
  "winter-warmer-2": "",
  "winter-pad": "",
  "winter-window-1": "",
  "winter-window-2": "",
  /* 주방 · 살림 꿀템 */
  "kitchen-mop": "https://link.coupang.com/a/jpyCylUQmW",
  "kitchen-rice-bin": "",
  "kitchen-foil": "",
  "kitchen-kettle": "",
  "kitchen-food-waste": "",
  /* 부모님 효도 선물 */
  "gift-hot-water-mat": "",
  "gift-massager": "",
  "gift-foot-bath": "",
  "gift-heated-vest": ""
};

(function () {
  var map = window.JIGU_PARTNER_LINKS || {};
  var links = document.querySelectorAll("a[data-link-id]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var url = map[a.getAttribute("data-link-id")];
    if (!url) continue;
    a.setAttribute("href", url);
  }
})();
