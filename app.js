const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
const menu=document.getElementById("menu-toggle");menu?.addEventListener("click",()=>document.getElementById("main-nav").classList.toggle("open"));
const filters=[...document.querySelectorAll(".filter")];filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(x=>x.classList.remove("active"));btn.classList.add("active")}));
document.getElementById("search")?.addEventListener("input",e=>{const q=e.target.value.trim();const cards=[...document.querySelectorAll(".release-card")];cards.forEach(c=>c.style.opacity=q?"0.45":"1")});
