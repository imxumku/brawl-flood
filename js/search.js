
/* BRAWL FLOOD — BRAWLER SEARCH */

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("brawlerSearch");

  if (!search) return;

  search.addEventListener("input", () => {
    if (typeof renderBrawlers === "function") {
      renderBrawlers(search.value.trim());
    }
  });
});
