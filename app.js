const state = {
  source: "all"
};

const sourceClass = {
  "最高人民法院": "court",
  "全国人大": "npc"
};

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function sortedNews() {
  return [...window.LEGAL_NEWS.news].sort((a, b) => b.date.localeCompare(a.date));
}

function filteredNews() {
  if (state.source === "all") return sortedNews();
  return sortedNews().filter((item) => item.source === state.source);
}

function renderStats() {
  const news = window.LEGAL_NEWS.news;
  const courtItems = news.filter((item) => item.source === "最高人民法院");
  const npcItems = news.filter((item) => item.source === "全国人大");
  const effectiveSoon = news.filter((item) => /施行|计划|草案|文件/.test(`${item.summary}${item.category}`));

  document.querySelector("#updatedAt").textContent = window.LEGAL_NEWS.updatedAt;
  document.querySelector("#totalCount").textContent = news.length;
  document.querySelector("#courtCount").textContent = courtItems.length;
  document.querySelector("#npcCount").textContent = npcItems.length;
  document.querySelector("#effectiveSoon").textContent = effectiveSoon.length;
}

function renderNews() {
  const list = document.querySelector("#newsList");
  list.innerHTML = "";

  filteredNews().forEach((item) => {
    const article = document.createElement("article");
    article.className = `news-card ${sourceClass[item.source] || ""}`;
    article.innerHTML = `
      <div class="date-block">
        <span>${formatDate(item.date)}</span>
        <small>${item.date.slice(0, 4)}</small>
      </div>
      <div class="news-body">
        <div class="news-meta">
          <span>${item.source}</span>
          <span>${item.category}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="impact">
          <strong>关注点</strong>
          <span>${item.impact}</span>
        </div>
        <div class="tags">
          ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </div>
      <a class="source-link" href="${item.url}" target="_blank" rel="noreferrer" aria-label="打开${item.title}官方来源">原文</a>
    `;
    list.appendChild(article);
  });
}

function renderBriefing() {
  const list = document.querySelector("#briefingList");
  list.innerHTML = window.LEGAL_NEWS.briefing
    .map((item, index) => {
      return `
        <article>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <p>${item}</p>
        </article>
      `;
    })
    .join("");
}

function bindFilters() {
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      state.source = button.dataset.source;
      document.querySelectorAll(".filter").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderNews();
    });
  });
}

renderStats();
renderBriefing();
renderNews();
bindFilters();
