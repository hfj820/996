/** ??? - ??????? */
(function (global) {
  const NAV_ITEMS = [
    { id: "home", label: "\u9996\u9875", href: "index.html" },
    { id: "orders", label: "\u8ba2\u5355", href: "#" },
    { id: "profile", label: "\u6211\u7684", href: "#" },
  ];

  const ICONS = {
    home: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
    orders: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm7-4H7v-2h12v2zm0-4H7V7h12v2z"/></svg>',
    user: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
  };

  function statusBarHtml() {
    return (
      '<div class="status-bar text-gray-900">' +
      '<span>9:41</span>' +
      '<motion.div class="flex items-center gap-1.5">' +
      '<svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="0.5"/><rect x="4.5" y="5" width="3" height="7" rx="0.5"/><rect x="9" y="2" width="3" height="10" rx="0.5"/><rect x="13.5" y="0" width="3" height="12" rx="0.5"/></svg>' +
      '<svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 3.6c1.8 0 3.4.7 4.6 1.9l1.4-1.4C12.3 2.4 10.3 1.5 8 1.5S3.7 2.4 2 3.1l1.4 1.4C4.6 4.3 6.2 3.6 8 3.6zm0 3.6c1.1 0 2.1.4 2.8 1.2l1.4-1.4C11 5.5 9.6 4.8 8 4.8s-3 .7-4.2 1.6l1.4 1.4c.7-.8 1.7-1.2 2.8-1.2zm0 3.6c.6 0 1.1.2 1.5.6L8 12 6.5 11.4c.4-.4.9-.6 1.5-.6z"/></svg>' +
      '<svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor"><rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="currentColor" fill="none"/><rect x="2" y="2" width="16" height="8" rx="1.5"/><path d="M23 4v4a2 2 0 0 0 0-4z"/></svg>' +
      "</div></div>"
    ).replace(/motion\.div/g, "div");
  }

  function bottomNavHtml(activeId) {
    if (!activeId) return "";
    const iconMap = { home: "home", orders: "orders", profile: "user" };
    let html =
      '<nav class="bottom-nav fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 z-50">' +
      '<div class="flex justify-around items-center py-2 px-4">';
    NAV_ITEMS.forEach((item) => {
      const active = item.id === activeId;
      const color = active ? "text-[#5b67f1]" : "text-gray-400";
      if (item.href === "#") {
        html +=
          '<button type="button" data-nav-placeholder="' +
          item.label +
          '" class="flex flex-col items-center gap-0.5 ' +
          color +
          ' min-w-[64px] py-1 bg-transparent border-0">' +
          "<span>" +
          ICONS[iconMap[item.id]] +
          "</span>" +
          '<span class="text-[11px] font-medium">' +
          item.label +
          "</span></button>";
      } else {
        html +=
          '<a href="' +
          item.href +
          '" class="flex flex-col items-center gap-0.5 ' +
          color +
          ' min-w-[64px] py-1 no-underline">' +
          "<span>" +
          ICONS[iconMap[item.id]] +
          "</span>" +
          '<span class="text-[11px] font-medium">' +
          item.label +
          "</span></a>";
      }
    });
    return html + "</div></nav>";
  }

  function injectShell(activeNav) {
    const statusEl = document.getElementById("status-bar");
    const navEl = document.getElementById("bottom-nav");
    if (statusEl) statusEl.innerHTML = statusBarHtml();
    if (navEl) navEl.innerHTML = bottomNavHtml(activeNav);
    document.querySelectorAll("[data-nav-placeholder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        alert(btn.dataset.navPlaceholder + "\u529f\u80fd\u5f00\u53d1\u4e2d");
      });
    });
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem("waimaitong_cart") || "{}");
    } catch {
      return {};
    }
  }

  function setCart(cart) {
    localStorage.setItem("waimaitong_cart", JSON.stringify(cart));
  }

  function go(url) {
    window.location.href = url;
  }

  function bindClicks() {
    document.querySelectorAll("[data-store]").forEach((el) => {
      el.addEventListener("click", () => go("store.html?id=" + (el.dataset.store || "1")));
    });
    document.querySelectorAll("[data-search]").forEach((el) => {
      el.addEventListener("click", () => go("search.html"));
    });
    document.querySelectorAll("[data-checkout]").forEach((el) => {
      el.addEventListener("click", () => go("checkout.html"));
    });
    document.querySelectorAll("[data-back]").forEach((el) => {
      el.addEventListener("click", () => {
        if (window.history.length > 1) window.history.back();
        else go("index.html");
      });
    });
  }

  global.WaimaiApp = {
    injectShell,
    getCart,
    setCart,
    go,
    bindClicks,
  };

  document.addEventListener("DOMContentLoaded", bindClicks);
})(window);
