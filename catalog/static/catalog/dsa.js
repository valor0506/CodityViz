// static/catalog/dsa.js

async function loadCatalog() {
  const categoriesRes = await fetch("/api/catalog/categories/");
  const categories = await categoriesRes.json();

  const root = document.getElementById("catalog-root");
  root.innerHTML = "";

  for (const category of categories) {
    const vizRes = await fetch(`/api/catalog/visualizations/?category=${category.slug}`);
    const visualizations = await vizRes.json();

    const section = document.createElement("section");
    section.innerHTML = `
      <h2>${category.name}</h2>
      <p>${category.description || ""}</p>
      <div class="card-row">
        ${visualizations.map(v => `
          <div class="card">
            <h3>${v.title}</h3>
            <span class="badge ${v.difficulty}">${v.difficulty}</span>
            <p>${v.short_intro}</p>
            <a href="/visualizations/${v.slug}/">Open</a>
          </div>
        `).join("")}
      </div>
    `;

    root.appendChild(section);
  }
}

document.addEventListener("DOMContentLoaded", loadCatalog);

