async function loadProjects() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  try {
    const response = await fetch("./projects.json");
    if (!response.ok) throw new Error("Project catalog could not be loaded");
    const projects = await response.json();

    grid.innerHTML = projects.map((project) => `
      <article class="${project.featured ? "project-featured" : ""}">
        <div class="project-art ${project.featured ? "" : "compact"}"><span>${project.mark}</span></div>
        <div class="project-copy">
          <small>${project.category}</small>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <a href="${project.url}">Projeyi görüntüle →</a>
        </div>
      </article>
    `).join("");
  } catch (error) {
    grid.innerHTML = "<article><div class=\"project-copy\"><h3>Projeler yüklenemedi</h3><p>Proje kataloğu kısa süre içinde yeniden kullanılabilir olacak.</p></div></article>";
  }
}

loadProjects();
