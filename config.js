/*
 * アンチクリーナー サイト設定
 * Stripeの決済リンク等、公開時に差し替える値をここに集約。
 * （Stripeダッシュボードで「Payment Link」を作成し、URLを貼るだけで決済が有効化されます）
 */
window.ANTICLEANER_CONFIG = {
  // Chromeウェブストア公開後のURL（公開前は空のまま）
  extensionUrl: "",

  // Stripe Payment Link のURL（各プラン）。空ならボタンは「準備中」を表示。
  checkout: {
    standard: "https://buy.stripe.com/test_eVqeVc6SR5MGdqSaT48Zq00",
    pro: "https://buy.stripe.com/test_3cI28q7WV1wq5Yq8KW8Zq01",
    team: "https://buy.stripe.com/test_5kQaEWgtr3Ey2Mef9k8Zq02"
  },

  // 問い合わせ先
  contactEmail: "tupont.info@gmail.com"
};

// プラン購入ボタン（data-plan属性）を設定値に応じて配線する
document.addEventListener("DOMContentLoaded", function () {
  var cfg = window.ANTICLEANER_CONFIG || {};
  // 拡張インストール系ボタン
  document.querySelectorAll("[data-action='install']").forEach(function (el) {
    if (cfg.extensionUrl) {
      el.setAttribute("href", cfg.extensionUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        alert("近日公開予定です。公開時にここからワンクリックで追加できます。");
      });
    }
  });
  // プラン購入ボタン
  document.querySelectorAll("[data-plan]").forEach(function (el) {
    var plan = el.getAttribute("data-plan");
    var url = (cfg.checkout || {})[plan];
    if (url) {
      el.setAttribute("href", url);
    } else {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        alert("決済は現在準備中です（Stripe接続後に有効化されます）。");
      });
    }
  });
});
