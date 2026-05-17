const DEFAULT_CART = [
  { id: "pot", name: "’–≈∆¬È¿±∫Ï”Õπ¯µ◊", price: 38, qty: 1 },
  { id: "beef", name: " ÷π§œ÷«–—©ª®≈£»‚", price: 58, qty: 1 },
];

let quantities = { pot: 1, beef: 1, tripe: 0, bamboo: 0, rice: 0 };

document.addEventListener("DOMContentLoaded", () => {
  App.saveCart(DEFAULT_CART);
  updateAllQtyUI();
  updateCartBar();

  document.getElementById("back-btn")?.addEventListener("click", () =>
    App.goBack("index.html")
  );

  document.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === "plus") quantities[id] = (quantities[id] || 0) + 1;
      if (action === "minus") quantities[id] = Math.max(0, (quantities[id] || 0) - 1);
      syncCartFromQuantities();
      updateAllQtyUI();
      updateCartBar();
    });
  });

  document.getElementById("checkout-btn")?.addEventListener("click", () => {
    syncCartFromQuantities();
    if (App.getCartCount() === 0) {
      alert("«Îœ»—°‘Ò…Ã∆∑");
      return;
    }
    App.navigate("checkout.html");
  });

  document.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-category]").forEach((b) => {
        b.classList.remove("category-active", "bg-white", "font-semibold", "text-blue-500");
        b.classList.add("text-gray-500");
      });
      btn.classList.add("category-active", "bg-white", "font-semibold", "text-blue-500");
      btn.classList.remove("text-gray-500");
      document.getElementById(`section-${btn.dataset.category}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
});

const ITEM_META = {
  pot: { name: "’–≈∆¬È¿±∫Ï”Õπ¯µ◊", price: 38 },
  beef: { name: " ÷π§œ÷«–—©ª®≈£»‚", price: 58 },
  tripe: { name: "√ÿ÷∆¥‡À¨√´∂«", price: 32 },
  bamboo: { name: "œ ƒ€¥‡ÀÒ∆¨", price: 12 },
  rice: { name: "—Ô÷›ª∆Ω≥¥∑π", price: 18 },
};

function syncCartFromQuantities() {
  const cart = Object.entries(quantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({
      id,
      name: ITEM_META[id].name,
      price: ITEM_META[id].price,
      qty,
    }));
  App.saveCart(cart);
}

function updateAllQtyUI() {
  Object.keys(ITEM_META).forEach((id) => {
    const qty = quantities[id] || 0;
    const wrap = document.querySelector(`[data-qty-wrap="${id}"]`);
    if (!wrap) return;
    wrap.innerHTML = qty > 0 ? qtyControls(id, qty) : plusOnly(id);
    wrap.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        if (action === "plus") quantities[id] = (quantities[id] || 0) + 1;
        if (action === "minus") quantities[id] = Math.max(0, (quantities[id] || 0) - 1);
        syncCartFromQuantities();
        updateAllQtyUI();
        updateCartBar();
      });
    });
  });
}

function plusOnly(id) {
  return `<button type="button" class="qty-btn bg-blue-500 text-white" data-action="plus" data-id="${id}">+</button>`;
}

function qtyControls(id, qty) {
  return `<div class="flex items-center gap-2">
    <button type="button" class="qty-btn border border-blue-500 text-blue-500 bg-white" data-action="minus" data-id="${id}">?</button>
    <span class="text-sm font-medium w-4 text-center">${qty}</span>
    <button type="button" class="qty-btn bg-blue-500 text-white" data-action="plus" data-id="${id}">+</button>
  </div>`;
}

function updateCartBar() {
  const count = Object.values(quantities).reduce((a, b) => a + b, 0);
  const total = Object.entries(quantities).reduce(
    (sum, [id, qty]) => sum + (ITEM_META[id]?.price || 0) * qty,
    0
  );
  const badge = document.getElementById("cart-badge");
  const totalEl = document.getElementById("cart-total");
  const originalEl = document.getElementById("cart-original");
  const deliveryEl = document.getElementById("cart-delivery");

  if (badge) badge.textContent = count;
  if (totalEl) totalEl.textContent = App.formatPrice(total);
  if (originalEl) {
    originalEl.textContent = App.formatPrice(total + 15);
    originalEl.classList.toggle("hidden", count === 0);
  }
  if (deliveryEl) {
    deliveryEl.textContent = count > 0 ? "¡Ì–Ë≈‰ÀÕ∑— £§3.5" : "";
  }
}
