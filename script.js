const grid = document.getElementById("release-grid");
const empty = document.getElementById("empty-state");
const search = document.getElementById("search");
let activeFilter = "Todos";

function renderReleases() {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = releases.filter(item => {
    const matchesType = activeFilter === "Todos" || item.type === activeFilter;
    const matchesSearch = `${item.title} ${item.type} ${item.year}`.toLocaleLowerCase("pt-BR").includes(term);
    return matchesType && matchesSearch;
  });
  grid.innerHTML = filtered.map(item => {
    const cover = item.cover
      ? `<img src="${escapeHtml(item.cover)}" alt="Capa de ${escapeHtml(item.title)}" loading="lazy">`
      : `<div class="cover-placeholder"><b>P7</b><small>OFFICIAL ARCHIVE</small></div>`;
    const links = [
      item.spotify ? `<a class="listen-link" href="${escapeHtml(item.spotify)}" target="_blank" rel="noopener">SPOTIFY ↗</a>` : "",
      item.youtube ? `<a class="listen-link" href="${escapeHtml(item.youtube)}" target="_blank" rel="noopener">YOUTUBE ↗</a>` : ""
    ].filter(Boolean).join(" &nbsp; ");
    return `<article class="release-card">
      <div class="cover">${cover}<span class="release-type">${escapeHtml(item.type)}</span></div>
      <div class="release-info">
        <div class="release-meta"><span>${escapeHtml(item.year || "Ano não informado")}</span><span>${escapeHtml(item.date || "")}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        ${links || '<span class="release-meta">Links em breve</span>'}
      </div>
    </article>`;
  }).join("");
  empty.hidden = filtered.length !== 0;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderReleases();
  });
});
search.addEventListener("input", renderReleases);
document.getElementById("year").textContent = new Date().getFullYear();
renderReleases();
