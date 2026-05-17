/** ????? */
(function () {
  const PACK_FEE = 2;
  const DELIVERY_FEE = 5;
  const DISCOUNT = 10;
  const YEN = "\u00a5";

  function calcTotal() {
    let subtotal = 0;
    document.querySelectorAll("[data-item]").forEach((row) => {
      const price = parseFloat(row.dataset.price);
      const qty = parseInt(row.querySelector(".item-qty").textContent, 10) || 0;
      subtotal += price * qty;
    });
    return Math.max(0, subtotal + PACK_FEE + DELIVERY_FEE - DISCOUNT);
  }

  function updateTotal() {
    const el = document.getElementById("order-total");
    if (el) el.textContent = YEN + calcTotal().toFixed(2);
  }

  function bindQty() {
    document.querySelectorAll("[data-item]").forEach((row) => {
      const qtyEl = row.querySelector(".item-qty");
      const minus = row.querySelector("[data-qty-minus]");
      const plus = row.querySelector("[data-qty-plus]");
      const price = parseFloat(row.dataset.price);
      const priceEl = row.querySelector(".item-price");

      plus?.addEventListener("click", () => {
        const q = parseInt(qtyEl.textContent, 10) + 1;
        qtyEl.textContent = q;
        priceEl.textContent = YEN + (price * q);
        row.style.opacity = "1";
        updateTotal();
      });

      minus?.addEventListener("click", () => {
        const q = Math.max(0, parseInt(qtyEl.textContent, 10) - 1);
        qtyEl.textContent = q;
        priceEl.textContent = YEN + (price * q);
        row.style.opacity = q === 0 ? "0.4" : "1";
        updateTotal();
      });
    });
  }

  function bindPayment() {
    const wechat = document.getElementById("pay-wechat");
    const alipay = document.getElementById("pay-alipay");
    if (!wechat || !alipay) return;

    wechat.addEventListener("click", () => {
      wechat.className = "payment-btn active-wechat flex-1 py-2.5 rounded-lg text-sm font-medium border";
      alipay.className = "payment-btn flex-1 py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 bg-white";
    });

    alipay.addEventListener("click", () => {
      alipay.className = "payment-btn active-alipay flex-1 py-2.5 rounded-lg text-sm font-medium border";
      wechat.className = "payment-btn flex-1 py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 bg-white";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindQty();
    bindPayment();
    updateTotal();
    document.getElementById("confirm-order")?.addEventListener("click", () => {
      alert("\u8ba2\u5355\u63d0\u4ea4\u6210\u529f\uff01\u611f\u8c22\u60a8\u7684\u8ba2\u8d2d");
    });
  });
})();
