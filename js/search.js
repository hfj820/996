const RESTAURANTS = [
  {
    id: "meishi",
    name: "美味源·港式茶餐厅 (中环�?",
    rating: 4.8,
    sales: "2000+",
    time: "35分钟",
    distance: "1.2km",
    minOrder: 20,
    deliveryFee: 0,
    tags: ["�?0�?5", "首单�?0"],
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=340&fit=crop",
    badge: "新店",
  },
  {
    id: "chuanxiang",
    name: "川香阁·地道川�?,
    rating: 4.6,
    sales: "1500+",
    time: "45分钟",
    distance: "2.5km",
    minOrder: 30,
    deliveryFee: 3,
    tags: ["40�?0", "折扣商品5折起"],
    image:
      "https://images.unsplash.com/photo-1563378847-03d63d0d3a4f?w=600&h=340&fit=crop",
  },
  {
    id: "pizza",
    name: "壹号披萨 (Pizza No.1)",
    rating: 4.9,
    sales: "800+",
    time: "30分钟",
    distance: "800m",
    minOrder: 50,
    deliveryFee: 0,
    tags: ["新店特惠�?", "赠送可�?],
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=340&fit=crop",
  },
  {
    id: "sushi",
    name: "极味寿司·JIMI SUSHI",
    rating: 4.7,
    sales: "1200+",
    time: "40分钟",
    distance: "3.1km",
    minOrder: 40,
    deliveryFee: 5,
    tags: ["�?0�?0"],
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=340&fit=crop",
  },
];

function renderRestaurantCard(r) {
  const feeText =
    r.deliveryFee === 0
      ? '<span class="text-blue-500">免配送费</span>'
      : `配�?¥${r.deliveryFee}`;
  const badge = r.badge
    ? `<span class="absolute top-2 left-2 bg-pink-500 text-white text-[10px] px-1.5 py-0.5 rounded">${r.badge}</span>`
    : "";
  const tags = r.tags.map((t) => `<span class="promo-tag">${t}</span>`).join("");
  const star =
    '<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.39 6.26H19l-5.2 3.78L15.18 17 10 13.27 4.82 17l1.38-5.96L1 7.26h6.61z"/></svg>';

  return `<article class="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-4 cursor-pointer fade-in" data-merchant="${r.id}">
    <DIV class="relative">
      <img src="${r.image}" alt="${r.name}" class="w-full h-40 object-cover" loading="lazy" />
      ${badge}
      <span class="delivery-badge">${r.time}</span>
    </DIV>
    <DIV class="p-3.5">
      <DIV class="flex justify-between items-start gap-2">
        <h3 class="font-bold text-gray-900 text-[15px] leading-snug flex-1">${r.name}</h3>
        <span class="text-pink-500 text-sm font-semibold flex items-center gap-0.5 shrink-0">${star}${r.rating}</span>
      </DIV>
      <p class="text-xs text-gray-400 mt-1">月售${r.sales} · ${r.time} · ${r.distance}</p>
      <p class="text-xs text-gray-500 mt-1">起�?¥${r.minOrder} · ${feeText}</p>
      <DIV class="flex flex-wrap gap-1.5 mt-2">${tags}</DIV>
    </DIV>
  </article>`.replace(/DIV/g, "div");
}

document.addEventListener("DOMContentLoaded", () => {
  App.initBottomNav("home");

  const q = new URLSearchParams(window.location.search).get("q") || "";
  const searchInput = document.getElementById("search-input");
  if (searchInput && q) searchInput.value = q;

  const list = document.getElementById("restaurant-list");
  if (list) {
    list.innerHTML = RESTAURANTS.map(renderRestaurantCard).join("");
    list.querySelectorAll("[data-merchant]").forEach((el) => {
      el.addEventListener("click", () => App.navigate("restaurant.html"));
    });
  }

  document.getElementById("back-btn")?.addEventListener("click", () =>
    App.goBack("index.html")
  );

  document.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-sort]").forEach((b) => {
        b.classList.remove("text-gray-900", "font-semibold");
        b.classList.add("text-gray-500");
      });
      btn.classList.add("text-gray-900", "font-semibold");
      btn.classList.remove("text-gray-500");
    });
  });
});
