document.addEventListener("DOMContentLoaded", () => {
  App.initBottomNav("home");

  const searchInput = document.getElementById("home-search");
  const searchBtn = document.getElementById("search-go");

  const goSearch = () => {
    const q = searchInput?.value?.trim() || "";
    const url = q ? `search.html?q=${encodeURIComponent(q)}` : "search.html";
    App.navigate(url);
  };

  searchBtn?.addEventListener("click", goSearch);
  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") goSearch();
  });

  document.querySelectorAll("[data-merchant]").forEach((card) => {
    card.addEventListener("click", () => {
      App.navigate("restaurant.html");
    });
  });

  document.getElementById("home-search")?.addEventListener("focus", () => {
    App.navigate("search.html");
  });

  document.getElementById("filter-btn")?.addEventListener("click", () => {
    App.navigate("search.html");
  });
});
