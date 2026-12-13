
/* BRAWL FLOOD — BRAWLER DATABASE */

const brawlerGroups = [
  {
    rarity: "Начальные",
    names: ["Шелли"]
  },
  {
    rarity: "Редкие",
    names: ["Нита", "Кольт", "Булл", "Брок", "Эль Примо", "Барли", "Поко", "Роза"]
  },
  {
    rarity: "Сверхредкие",
    names: ["Джесси", "Диномайк", "Тик", "8-бит", "Рико", "Дэррил", "Пенни", "Карл", "Джеки", "Гас"]
  },
  {
    rarity: "Эпические",
    names: ["Эмз", "Сту", "Пайпер", "Пэм", "Фрэнк", "Биби", "Беа", "Нани", "Эдгар", "Грифф", "Гром", "Бонни", "Гейл", "Колетт", "Белль", "Эш", "Лола", "Сэм", "Менди", "Мэйси", "Перл", "Ларри и Лори", "Берри", "Шейд", "Мипл", "Транк", "Хэнк", "Анджело", "Бо", "Болт"]
  },
  {
    rarity: "Мифические",
    names: ["Мортис", "Тара", "Джин", "Макс", "Байрон", "Скуик", "Базз", "Джанет", "Отис", "Бастер", "Виллоу", "Чарли", "Мелоди", "Мо", "Джуджу", "Финкс", "Алли", "Мистер П.", "Спраут", "Лу", "Гавс", "Фэнг", "Ева", "Грей", "R-T", "Даг", "Чак", "Мико", "Лили", "Клэнси", "Олли", "Луми", "Джэ ён", "Мина", "Зигги", "Джиджи", "Глоуи", "Наджия", "Демиан", "Старр нова", "Венди", "Космо", "Винс", "Рей", "Руби"]
  },
  {
    rarity: "Легендарные",
    names: ["Спайк", "Леон", "Сэнди", "Амбер", "Честер", "Вольт", "Кэндзи", "Драко", "Мэг", "Корделиус", "Кит", "Ворон", "Нори", "Громожабы"]
  },
  {
    rarity: "Ультралегендарные",
    names: ["Кадзе", "Сириус"]
  }
];

const busyBrawlers = new Set([
  "Гас", "Пайпер", "Беа", "Эдгар", "Лола",
  "Менди", "Берри", "Мипл", "Мортис", "Скуик",
  "Бастер", "Финкс", "Спраут", "Лу", "Фэнг",
  "Луми", "Старр нова", "Винс", "Руби",
  "Сэнди", "Честер", "Ворон"
]);

function renderBrawlers(filter = "") {
  const list = document.getElementById("brawlerList");
  if (!list) return;

  list.innerHTML = "";

  brawlerGroups.forEach(group => {
    const matches = group.names.filter(name =>
      name.toLowerCase().includes(filter.toLowerCase())
    );

    if (!matches.length) return;

    const card = document.createElement("article");
    card.className = "feature-card";

    const title = document.createElement("h3");
    title.textContent = group.rarity;
    card.appendChild(title);

    const names = document.createElement("p");
    names.style.lineHeight = "2.2";
    names.style.marginTop = "12px";

    matches.forEach((name, index) => {
      if (index) names.appendChild(document.createTextNode(", "));

      const span = document.createElement("span");
      span.textContent = name + (busyBrawlers.has(name) ? " ❌" : "");
      if (busyBrawlers.has(name)) span.style.color = "#ff8585";
      names.appendChild(span);
    });

    card.appendChild(names);
    list.appendChild(card);
  });

  if (!list.children.length) {
    const empty = document.createElement("p");
    empty.className = "text-muted";
    empty.textContent = "Персонаж не найден.";
    list.appendChild(empty);
  }
}

document.addEventListener("DOMContentLoaded", () => renderBrawlers());
