/* ==========================================================
   render.js — injecte le contenu de data.js dans la page
   Chaque fonction remplit UNE partie du site.
   ========================================================== */

function renderPage() {
  renderIdentity();
  renderAbout();
  renderExpertise();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderCertifications();
  renderInterests();
  renderContact();
  renderFooter();
  numberSections();
}


/* ---------- Accueil + en-tête ---------- */
function renderIdentity() {
  $("logo").textContent = "root@" + DATA.handle;
  $("role").textContent = DATA.role;
  $("tag").textContent = DATA.tagline;
  $("cvBtn").href = DATA.cv.file;

  // Le nom est découpé en lettres pour pouvoir animer chacune
  $("name").dataset.t = DATA.name;
  $("name").innerHTML = [...DATA.name]
    .map(letter => `<span class="g">${letter}</span>`)
    .join("");
}


/* ---------- À propos ---------- */
function renderAbout() {
  $("about").innerHTML = DATA.about
    .map(paragraph => `<p>${paragraph}</p>`)
    .join("");

  $("stats").innerHTML = DATA.stats
    .map(stat => `<div class="stat"><b>${stat.value}</b><span>${stat.label}</span></div>`)
    .join("");
}


/* ---------- Expertise (3 blocs) ---------- */
function renderExpertise() {
  $("exp").innerHTML = DATA.expertise
    .map((item, index) => `
      <div class="xcard">
        <div class="xnum">${String(index + 1).padStart(2, "0")}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="t">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      </div>`)
    .join("");
}


/* ---------- Compétences (tableau façon nmap) ---------- */
function renderSkills() {
  $("sk").innerHTML = DATA.skills
    .map((skill, index) => `
      <tr>
        <td>${20 + index * 2}/tcp</td>
        <td class="st">open</td>
        <td>${skill.group}</td>
        <td><div class="chips">${skill.items.map(item => `<span>${item}</span>`).join("")}</div></td>
      </tr>`)
    .join("");
}


/* ---------- Projets : une section (= un carrousel) par groupe ---------- */
function renderProjects() {
  $("projectSections").innerHTML = DATA.projectGroups
    .map(group => `
    <section class="proj-section" id="${group.id}">
      <div class="pwrap">

        <h2 data-s="${group.command}"><i></i><b></b></h2>

        <!-- Nom du projet actif, au-dessus des cartes (rempli par js/carousel.js) -->
        <div class="c-title" aria-hidden="true"></div>

        <div class="stage">
          <div class="track">${group.projects.map(projectCard).join("")}</div>
        </div>

        <!-- Interface du carrousel : compteur, barre, flèches, points -->
        <div class="c-ui">
          <div class="c-count"><span class="c-now"><b>01</b></span> / <span class="c-tot">00</span></div>
          <div class="c-bar"><i class="c-fill"></i></div>
          <button class="c-arrow c-prev" aria-label="Projet précédent">←</button>
          <div class="c-dots"></div>
          <button class="c-arrow c-next" aria-label="Projet suivant">→</button>
          <div class="c-hint">glisser · ← → · scroll</div>
        </div>

      </div>
    </section>`)
    .join("");
}


// HTML d'une carte de projet (index = position dans son groupe)
function projectCard(project, index) {
  // Pas de nouvel onglet si le projet n'a pas encore de lien
  const hasLink = project.link && project.link !== "#";
  const target = hasLink ? `target="_blank" rel="noopener"` : "";
  const number = String(index + 1).padStart(2, "0");
  const tags = project.tags.length
    ? `<div class="t">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>`
    : "";

  return `
      <div class="slot">
        <a class="card" data-title="${project.title}" href="${project.link}" ${target}>
          <div class="fl"><span>${project.context}</span><b>[${number}]</b></div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          ${tags}
          <div class="go">./voir_le_projet --open →</div>
        </a>
      </div>`;
}


/* ---------- Parcours (style git log) ---------- */
function renderTimeline() {
  $("tl").innerHTML = DATA.timeline
    .map((item, index) => `
      <div class="it">
        <em>commit <u>${shortHash(item.title + item.date)}</u>${index === 0 ? " (HEAD → main)" : ""} · ${item.date}</em>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>`)
    .join("");
}


/* ---------- Certifications ---------- */
function renderCertifications() {
  $("certs").innerHTML = DATA.certifications
    .map(cert => {
      const hasLink = cert.link && cert.link !== "#";
      const target = hasLink ? `target="_blank" rel="noopener"` : "";
      const done = cert.state === "done";
      const details = cert.year ? `${cert.issuer} · ${cert.year}` : cert.issuer;

      return `
      <a class="cert" href="${cert.link}" ${target}>
        <div class="cert-badge">${done ? "✓" : "…"}</div>
        <div class="cert-body">
          <h3>${cert.name}</h3>
          <p>${details}</p>
        </div>
        <span class="pill ${done ? "done" : "wip"}">${cert.status}</span>
      </a>`;
    })
    .join("");
}


/* ---------- Centres d'intérêt ---------- */
function renderInterests() {
  $("interests").innerHTML = DATA.interests
    .map(item => `
      <div class="xcard plain">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>`)
    .join("");
}


/* ---------- Contact ---------- */
function renderContact() {
  $("ssh").innerHTML = `<b>$</b> ssh contact@${DATA.name.split(" ")[0].toLowerCase()}`;
  $("big").textContent = "Connexion établie.";
  $("ct").textContent = DATA.contact;

  $("links").innerHTML = DATA.links
    .map((link, index) => `<a class="btn ${index === 0 ? "main" : ""}" href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`)
    .join("");
}


/* ---------- Pied de page ---------- */
function renderFooter() {
  $("foot").textContent = `© ${new Date().getFullYear()} ${DATA.name} — chiffré de bout en bout (presque)`;
}


/* ---------- Numérotation automatique des titres : [01], [02], ... ---------- */
function numberSections() {
  document.querySelectorAll("main h2 > i").forEach((tag, index) => {
    tag.textContent = `[${String(index + 1).padStart(2, "0")}]`;
  });
}
