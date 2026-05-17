/** ????? - ?????? */
(function () {
  const PRODUCTS = [
    { id: "p1", name: "????????", desc: "???????????", price: 38, sales: 520, likes: 128, hot: true, category: "hot" },
    { id: "p2", name: "????????", desc: "?????????", price: 58, sales: 380, likes: 96, hot: true, category: "hot" },
    { id: "p3", name: "??????", desc: "?????????", price: 32, sales: 290, likes: 72, hot: true, category: "hot" },
    { id: "p4", name: "?????", desc: "?????????", price: 12, sales: 156, likes: 45, category: "hot" },
    { id: "p5", name: "??????", desc: "??+??+???????", price: 88, sales: 210, likes: 58, category: "sale" },
    { id: "p6", name: "??????", desc: "?????????", price: 18, sales: 420, likes: 88, category: "staple" },
    { id: "p7", name: "????", desc: "?????????", price: 15, sales: 198, likes: 52, category: "snack" },
    { id: "p8", name: "?????", desc: "?????????", price: 8, sales: 560, likes: 120, category: "drink" },
  ];

  const CATEGORIES = [
    { id: "hot", label: "????", icon: "??" },
    { id: "sale", label: "????", icon: "%" },
    { id: "staple", label: "????", icon: "" },
    { id: "snack", label: "????", icon: "" },
    { id: "drink", label: "????", icon: "" },
  ];

  let cart = {};
  let activeCategory = "hot";

  function loadCart() {
    cart = WaimaiApp.getCart();
    if (!Object.keys(cart).length) {
      cart = { p1: 1, p2: 1 };
      WaimaiApp.setCart(cart);
    }
  }

  function saveCart() {
    WaimaiApp.setCart(cart);
    updateCartBar();
    renderProducts();
  }

  function getQty(id) {
    return cart[id] || 0;
  }

  function cartTotal() {
    let total = 0;
    let count = 0;
    Object.entries(cart).forEach(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p && qty > 0) {
        total += p.price * qty;
        count += qty;
      }
    });
    const original = total + 15;
    return { total, original, count };
  }

  function qtyControls(id, qty) {
    if (qty > 0) {
      return `
        <div class="flex items-center gap-2">
          <button type="button" data-qty-minus="${id}" class="qty-btn border-2 border-primary text-primary bg-white">?</button>
          <span class="text-sm font-medium w-4 text-center">${qty}</span>
          <button type="button" data-qty-plus="${id}" class="qty-btn bg-primary text-white border-0">+</button>
        </div>`;
    }
    return `<button type="button" data-qty-plus="${id}" class="qty-btn bg-primary text-white border-0">+</button>`;
  }

  function renderProducts() {
    const list = document.getElementById("product-list");
    if (!list) return;
    const items = PRODUCTS.filter((p) => p.category === activeCategory);
    const catLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label || "";

    let html = `
      <div class="px-3 py-2 sticky top-0 bg-white z-10">
        <span class="font-bold text-gray-900">${catLabel}</span>
        <span class="text-xs text-gray-400 ml-2">?????</span>
      </div>`;

    items.forEach((p) => {
      const qty = getQty(p.id);
      html += `
        <div class="product-row flex gap-3 px-3 py-3 border-b border-gray-50">
          <div class="relative shrink-0">
            <img src="https://images.unsplash.com/photo-1563379091339-03246963d96a?w=160&h=160&fit=crop&sig=${p.id}" alt="${p.name}" class="w-20 h-20 rounded-xl object-cover" />
            ${p.hot ? '<span class="absolute top-0 left-0 bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-tl-xl rounded-br-lg">??</span>' : ""}
          </div>
          <div class="flex-1 min-w-0 flex flex-col">
            <h4 class="font-bold text-sm text-gray-900 leading-tight">${p.name}</h4>
            <p class="text-xs text-gray-400 mt-1 line-clamp-2">${p.desc}</p>
            <p class="text-[10px] text-gray-400 mt-1">?? ${p.sales} ? ${p.likes}</p>
            <div class="flex items-center justify-between mt-auto pt-2">
              <span class="text-primary font-bold">¥${p.price}</span>
              ${qtyControls(p.id, qty)}
            </div>
          </div>
        </div>`;
    });

    if (activeCategory === "hot") {
      const staple = PRODUCTS.find((p) => p.id === "p6");
      if (staple) {
        html += `<div class="px-3 py-2 bg-gray-50 text-sm font-bold text-gray-700">????</div>`;
        const qty = getQty(staple.id);
        html += `
          <div class="product-row flex gap-3 px-3 py-3 border-b border-gray-50">
            <img src="https://images.unsplash.com/photo-1603133872870-684f208fbfcb?w=160&h=160&fit=crop" alt="${staple.name}" class="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div class="flex-1 flex flex-col">
              <h4 class="font-bold text-sm">${staple.name}</h4>
              <p class="text-xs text-gray-400 mt-1">${staple.desc}</p>
              <div class="flex items-center justify-between mt-auto pt-2">
                <span class="text-primary font-bold">¥${staple.price}</span>
                ${qtyControls(staple.id, qty)}
              </div>
            </div>
          </div>`;
      }
    }

    list.innerHTML = html;
    bindQtyButtons();
  }

  function updateCartBar() {
    const { total, original, count } = cartTotal();
    const badge = document.getElementById("cart-badge");
    const totalEl = document.getElementById("cart-total");
    const originalEl = document.getElementById("cart-original");
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle("hidden", count === 0);
    }
    if (totalEl) totalEl.textContent = "¥" + total.toFixed(1);
    if (originalEl) originalEl.textContent = "¥" + original.toFixed(1);
  }

  function bindQtyButtons() {
    document.querySelectorAll("[data-qty-plus]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.qtyPlus;
        cart[id] = (cart[id] || 0) + 1;
        saveCart();
      };
    });
    document.querySelectorAll("[data-qty-minus]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.qtyMinus;
        cart[id] = Math.max(0, (cart[id] || 0) - 1);
        if (cart[id] === 0) delete cart[id];
        saveCart();
      };
    });
  }

  function bindCategories() {
    document.querySelectorAll("[data-category]").forEach((el) => {
      el.addEventListener("click", () => {
        activeCategory = el.dataset.category;
        document.querySelectorAll("[data-category]").forEach((c) => {
          c.classList.toggle("active", c.dataset.category === activeCategory);
        });
        renderProducts();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    bindCategories();
    renderProducts();
    updateCartBar();
    document.getElementById("checkout-btn")?.addEventListener("click", () => {
      WaimaiApp.go("checkout.html");
    });
  });
})();
