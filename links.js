/* 지구랭킹쑈 링크 페이지 · 쿠팡 파트너스 링크 교체 파일
 *
 * 쿠팡 파트너스(AF5135610) 상품 간편링크(link.coupang.com/a/XXXXXX) 주소입니다.
 * 값을 바꾸면 index.html 은 고치지 않아도 페이지 버튼이 그 주소로 바뀝니다.
 * 이 파일은 work/zigoorank_site/build.py 가 만듭니다(직접 고쳐도 되지만 다음 빌드에서 덮어써집니다).
 */
window.JIGU_PARTNER_LINKS = {
  /* 오늘 영상 속 상품 */
  "winter-neckwarmer": "https://link.coupang.com/a/juVQNj9h2i",
  "winter-pad": "https://link.coupang.com/a/jrqVCfLrUW",
  "winter-rug": "https://link.coupang.com/a/ju4xhgQ2fc",
  "winter-carbon-mat": "https://link.coupang.com/a/jpyslIum6K",
  /* 지난 영상 속 상품 */
  "kitchen-sink-cover": "https://link.coupang.com/a/jvcQTcCXiS",
  "laundry-wire-line": "https://link.coupang.com/a/jvcSXVBCxg",
  "winter-windstrip": "https://link.coupang.com/a/juVIptEGaG",
  /* 추천 2 */
  "winter-humidifier": "https://link.coupang.com/a/jpyzB4wd64",
  "kitchen-mop": "https://link.coupang.com/a/jpyCylUQmW",
  /* 5만 원 이하 생활 꿀템 6 */
  "winter-window-1": "https://link.coupang.com/a/jrqKb7B4EK",
  "winter-window-2": "https://link.coupang.com/a/jrqQ5Qg6z6",
  "kitchen-kettle": "https://link.coupang.com/a/jrq86va2vc",
  "kitchen-foil": "https://link.coupang.com/a/jrrmKMvK4O",
  "winter-warmer-1": "https://link.coupang.com/a/jrq1CmmoJU",
  "winter-earmuffs": "https://link.coupang.com/a/jrrhHLZrCC"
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
  // 상품(쿠팡 파트너스) 클릭 기록 + GA4 이벤트 전송.
  // 페이지 이동은 막지 않는다. transport_type: beacon 이라 이동 중에도 전송된다.
  window.JIGU_LAST_CLICK = null;
  for (var j = 0; j < links.length; j++) {
    links[j].addEventListener("click", function () {
      var href = this.getAttribute("href") || "";
      var linkId = this.getAttribute("data-link-id") || "";
      var ep = this.getAttribute("data-ep") || "";
      window.JIGU_LAST_CLICK = {
        event: "coupang_click",
        link_id: linkId,
        ep: ep,
        link_url: href,
        at: Date.now()
      };
      if (href.indexOf("link.coupang.com") === -1) return;
      var card = this.closest ? this.closest("article.card") : null;
      var h2 = card ? card.querySelector("h2") : null;
      var label = h2 ? h2.textContent.replace(/\s+/g, " ").trim() : this.textContent.trim();
      var position = 0;
      for (var k = 0; k < links.length; k++) {
        if (links[k] === this) { position = k + 1; break; }
      }
      try {
        if (typeof window.gtag === "function") {
          window.gtag("event", "coupang_click", {
            link_id: linkId,
            link_label: label,
            link_url: href,
            position: position,
            ep: ep,
            transport_type: "beacon"
          });
        }
      } catch (e) {}
    });
  }
})();
