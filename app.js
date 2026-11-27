const yearNode = document.getElementById("year");
if (yearNode) yearNode.textContent = new Date().getFullYear();

const menuButton = document.getElementById("menu-toggle");
menuButton?.addEventListener("click", () => {
  document.getElementById("main-nav")?.classList.toggle("open");
});

const catalog = typeof liberacoes !== "undefined" && Array.isArray(liberacoes)
  ? liberacoes
  : (typeof releases !== "undefined" && Array.isArray(releases) ? releases : []);

const grid = document.getElementById("release-grid");
const countNode = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const filterButtons = [...document.querySelectorAll(".filter")];
const timeline = document.getElementById("timeline-list");

let activeFilter = "Todos";const yearNode = document.getElementById("year");
if (yearNode) yearNode.textContent = new Date().getFullYear();

const menuButton = document.getElementById("menu-toggle");
menuButton?.addEventListener("click", () => {
  document.getElementById("main-nav")?.classList.toggle("open");
});

// O catálogo é publicado explicitamente em window.releases pelo releases.js.
const catalog = Array.isArray(window.releases)
  ? window.releases
  : (Array.isArray(window.liberacoes) ? window.liberacoes : []);

const grid = document.getElementById("release-grid");
const countNode = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const filterButtons = [...document.querySelectorAll(".filter")];
const timeline = document.getElementById("timeline-list");

let activeFilter = "Todos";
let searchTerm = "";

function field(item, ...names) {
  for (const name of names) {
    if (item && item[name] !== undefined && item[name] !== null && String(item[name]).trim() !== "") {
      return String(item[name]).trim();
    }
  }
  return "";
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function normalizedType(item) {
  const raw = field(item, "tipo", "type", "categoria");
  const value = raw.toLocaleLowerCase("pt-BR");
  if (value.includes("álbum") || value.includes("album")) return "Álbum";
  if (value === "ep" || value.includes("extended play")) return "EP";
  if (value.includes("single")) return "Single";
  if (value.includes("particip") || value.includes("colab")) return "Participação";
  if (value.includes("mixtape")) return "Mixtape";
  if (value.includes("projeto")) return "Projeto";
  return raw || "Projeto";
}

function releaseMarkup(item) {
  const title = field(item, "titulo", "title", "nome") || "Lançamento sem título";
  const year = field(item, "ano", "year");
  const date = field(item, "data", "date");
  const type = normalizedType(item);
  const spotify = safeUrl(field(item, "spotify", "Spotify"));
  const youtube = safeUrl(field(item, "youtube", "Youtube", "YouTube"));
  const cover = safeUrl(field(item, "cobertura", "capa", "cover", "imagem"));

  const coverMarkup = cover
    ? `<div class="cover"><img src="${escapeHtml(cover)}" alt="Capa de ${escapeHtml(title)}" loading="lazy"></div>`
    : `<div class="cover cover-a"><div class="cover-code">P7<br><small>ARCHIVE</small></div><span class="cover-label">CAPA NÃO CADASTRADA</span></div>`;

  const links = [
    spotify ? `<a href="${escapeHtml(spotify)}" target="_blank" rel="noopener noreferrer">SPOTIFY ↗</a>` : "",
    youtube ? `<a href="${escapeHtml(youtube)}" target="_blank" rel="noopener noreferrer">YOUTUBE ↗</a>` : ""
  ].filter(Boolean).join("");

  return `<article class="release-card">
    ${coverMarkup}
    <div class="release-meta"><span>${escapeHtml(year || "ANO N/D")}</span><span>${escapeHtml(type.toUpperCase())}</span></div>
    <h3>${escapeHtml(title)}</h3>
    ${date ? `<p>${escapeHtml(date)}</p>` : ""}
    ${links ? `<div class="release-links">${links}</div>` : ""}
  </article>`;
}

function renderTimeline(items) {
  if (!timeline) return;
  const grouped = new Map();
  items.forEach(item => {
    const year = field(item, "ano", "year");
    if (!year) return;
    if (!grouped.has(year)) grouped.set(year, []);
    grouped.get(year).push(item);
  });

  const years = [...grouped.keys()].sort((a, b) => Number(b) - Number(a));
  if (!years.length) {
    timeline.innerHTML = `<span class="timeline-symbol">✳</span><div><b>AINDA NÃO HÁ DATAS CONFIRMADAS.</b><p>Os registros sem ano confirmado permanecem no catálogo, sem datas inventadas.</p></div><span class="timeline-line"></span>`;
    return;
  }

  timeline.classList.remove("timeline-empty");
  timeline.innerHTML = years.map(year => {
    const entries = grouped.get(year).map(item =>
      `<li>${escapeHtml(field(item, "titulo", "title", "nome") || "Lançamento sem título")}</li>`
    ).join("");
    return `<div class="timeline-year"><span class="timeline-year-label">${escapeHtml(year)}</span><div><b>${grouped.get(year).length} REGISTRO(S)</b><ul>${entries}</ul></div></div>`;
  }).join("");
}

function renderCatalog() {
  const filtered = catalog.filter(item => {
    const type = normalizedType(item);
    const title = field(item, "titulo", "title", "nome");
    const year = field(item, "ano", "year");
    const matchesFilter = activeFilter === "Todos" || type === activeFilter;
    const haystack = `${title} ${type} ${year}`.toLocaleLowerCase("pt-BR");
    return matchesFilter && haystack.includes(searchTerm);
  });

  if (grid) {
    grid.innerHTML = filtered.length
      ? filtered.map(releaseMarkup).join("")
      : `<p class="catalog-loading">Nenhum lançamento encontrado com esse filtro ou pesquisa.</p>`;
  }
  if (countNode) countNode.textContent = `${filtered.length} REGISTRO${filtered.length === 1 ? "" : "S"}`;
  filterButtons.forEach(button => {
    const value = button.dataset.filter || "Todos";
    button.classList.toggle("active", value === activeFilter);
    const small = button.querySelector("small");
    if (small) {
      const amount = value === "Todos" ? catalog.length : catalog.filter(item => normalizedType(item) === value).length;
      small.textContent = String(amount).padStart(2, "0");
    }
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "Todos";
    renderCatalog();
  });
});

searchInput?.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLocaleLowerCase("pt-BR");
  renderCatalog();
});

if (!catalog.length && grid) {
  grid.innerHTML = `<p class="catalog-loading">Não foi possível carregar o catálogo. Confira se releases.js está publicado na mesma pasta de index.html e antes de app.js.</p>`;
}
renderCatalog();
renderTimeline(catalog);

let searchTerm = "";

function field(item, ...names) {
  for (const name of names) {
    if (item && item[name] !== undefined && item[name] !== null && String(item[name]).trim() !== "") {
      return String(item[name]).trim();
    }
  }
  return "";
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function normalizedType(item) {
  const raw = field(item, "tipo", "type", "categoria");
  const value = raw.toLocaleLowerCase("pt-BR");
  if (value.includes("álbum") || value.includes("album")) return "Álbum";
  if (value === "ep" || value.includes("extended play")) return "EP";
  if (value.includes("single")) return "Single";
  if (value.includes("particip") || value.includes("colab")) return "Participação";
  if (value.includes("mixtape")) return "Mixtape";
  if (value.includes("projeto")) return "Projeto";
  return raw || "Projeto";
}

function releaseMarkup(item) {
  const title = field(item, "titulo", "title", "nome") || "Lançamento sem título";
  const year = field(item, "ano", "year");
  const date = field(item, "data", "date");
  const type = normalizedType(item);
  const spotify = safeUrl(field(item, "spotify", "Spotify"));
  const youtube = safeUrl(field(item, "youtube", "Youtube", "YouTube"));
  const cover = safeUrl(field(item, "cobertura", "capa", "cover", "imagem"));

  const coverMarkup = cover
    ? `<div class="cover"><img src="${escapeHtml(cover)}" alt="Capa de ${escapeHtml(title)}" loading="lazy"></div>`
    : `<div class="cover cover-a"><div class="cover-code">P7<br><small>ARCHIVE</small></div><span class="cover-label">CAPA NÃO CADASTRADA</span></div>`;

  const links = [
    spotify ? `<a href="${escapeHtml(spotify)}" target="_blank" rel="noopener noreferrer">SPOTIFY ↗</a>` : "",
    youtube ? `<a href="${escapeHtml(youtube)}" target="_blank" rel="noopener noreferrer">YOUTUBE ↗</a>` : ""
  ].filter(Boolean).join("");

  return `<article class="release-card">
    ${coverMarkup}
    <div class="release-meta"><span>${escapeHtml(year || "ANO N/D")}</span><span>${escapeHtml(type.toUpperCase())}</span></div>
    <h3>${escapeHtml(title)}</h3>
    ${date ? `<p>${escapeHtml(date)}</p>` : ""}
    ${links ? `<div class="release-links">${links}</div>` : ""}
  </article>`;
}

function renderTimeline(items) {
  if (!timeline) return;
  const grouped = new Map();
  items.forEach(item => {
    const year = field(item, "ano", "year");
    if (!year) return;
    if (!grouped.has(year)) grouped.set(year, []);
    grouped.get(year).push(item);
  });

  const years = [...grouped.keys()].sort((a, b) => Number(b) - Number(a));
  if (!years.length) {
    timeline.innerHTML = `<span class="timeline-symbol">✳</span><div><b>AINDA NÃO HÁ DATAS CONFIRMADAS.</b><p>Os registros sem ano confirmado permanecem no catálogo, sem datas inventadas.</p></div><span class="timeline-line"></span>`;
    return;
  }

  timeline.classList.remove("timeline-empty");
  timeline.innerHTML = years.map(year => {
    const entries = grouped.get(year).map(item =>
      `<li>${escapeHtml(field(item, "titulo", "title", "nome") || "Lançamento sem título")}</li>`
    ).join("");
    return `<div class="timeline-year"><span class="timeline-year-label">${escapeHtml(year)}</span><div><b>${grouped.get(year).length} REGISTRO(S)</b><ul>${entries}</ul></div></div>`;
  }).join("");
}

function renderCatalog() {
  const filtered = catalog.filter(item => {
    const type = normalizedType(item);
    const title = field(item, "titulo", "title", "nome");
    const year = field(item, "ano", "year");
    const matchesFilter = activeFilter === "Todos" || type === activeFilter;
    const haystack = `${title} ${type} ${year}`.toLocaleLowerCase("pt-BR");
    return matchesFilter && haystack.includes(searchTerm);
  });

  if (grid) {
    grid.innerHTML = filtered.length
      ? filtered.map(releaseMarkup).join("")
      : `<p class="catalog-loading">Nenhum lançamento encontrado com esse filtro ou pesquisa.</p>`;
  }
  if (countNode) countNode.textContent = `${filtered.length} REGISTRO${filtered.length === 1 ? "" : "S"}`;
  filterButtons.forEach(button => {
    const value = button.dataset.filter || "Todos";
    button.classList.toggle("active", value === activeFilter);
    const small = button.querySelector("small");
    if (small) {
      const amount = value === "Todos" ? catalog.length : catalog.filter(item => normalizedType(item) === value).length;
      small.textContent = String(amount).padStart(2, "0");
    }
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "Todos";
    renderCatalog();
  });
});

searchInput?.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLocaleLowerCase("pt-BR");
  renderCatalog();
});

if (!catalog.length && grid) {
  grid.innerHTML = `<p class="catalog-loading">Não foi possível encontrar os dados de releases.js. Confira se o arquivo existe e se está antes de app.js no index.html.</p>`;
}
renderCatalog();
renderTimeline(catalog);
