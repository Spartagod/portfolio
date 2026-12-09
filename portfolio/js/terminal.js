/* ==========================================================
   terminal.js — terminal interactif (section "bash")
   Pour ajouter une commande : ajoute une ligne dans COMMANDS.
   Chaque commande renvoie le texte à afficher.
   ========================================================== */

function initTerminal() {
  const output = $("out");
  const input = $("in");


  /* ---------- Liste des commandes ---------- */
  const COMMANDS = {
    help:     () => "commandes : whoami · about · expertise · skills · projets · parcours · certifs · cv · contact · ls · clear",

    whoami:   () => `${DATA.name} — ${DATA.role}`,

    about:    () => DATA.about.join("\n").replace(/<[^>]+>/g, ""),

    expertise: () => DATA.expertise
                      .map(item => `${item.title} — ${item.tags.join(", ")}`)
                      .join("\n"),

    skills:   () => DATA.skills
                      .map(skill => skill.group.padEnd(18) + skill.items.join(", "))
                      .join("\n"),

    projets:  () => DATA.projectGroups
                      .flatMap(group => group.projects)
                      .map((project, i) => {
                        const tags = project.tags.length ? " — " + project.tags.join(", ") : "";
                        return `[${i + 1}] ${project.title} (${project.context})${tags}`;
                      })
                      .join("\n"),

    parcours: () => DATA.timeline
                      .map(item => `${item.date.padEnd(10)} ${item.title}`)
                      .join("\n"),

    certifs:  () => DATA.certifications
                      .map(cert => `${cert.name} (${cert.issuer}, ${cert.year}) — ${cert.status}`)
                      .join("\n"),

    cv:       () => "Télécharge-le avec le bouton « cat cv.pdf » en haut de la page.",

    contact:  () => DATA.links
                      .map(link => `${link.label} → ${link.url}`)
                      .join("\n"),

    ls:       () => "projets/  skills.txt  about.md  cv.pdf  .secret",

    "cat .secret": () => "flag{tu_as_trouve_le_secret}",

    sudo:     () => "Nice try. Cet incident sera signalé.",

    clear:    () => {
      output.innerHTML = "";
      return "";
    }
  };


  // Ajoute une ligne dans le terminal ("m" = gris, "e" = rouge)
  function print(text, className) {
    const line = document.createElement("div");

    line.style.whiteSpace = "pre-wrap";
    if (className) line.className = className;
    line.textContent = text;
    output.appendChild(line);
  }


  // Exécute la commande tapée quand on appuie sur Entrée
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    const typed = input.value.trim();
    input.value = "";

    print("visiteur@portfolio:~$ " + typed, "m");
    if (!typed) return;

    // "sudo quelque chose" renvoie toujours vers la commande sudo
    const name = typed.toLowerCase().replace(/^sudo .+/, "sudo");
    const command = COMMANDS[name];
    const result = command ? command() : `commande introuvable : ${typed} (tape help)`;

    if (result) print(result, command ? "" : "e");

    $("tm").scrollTop = 1e9;     // descend en bas du terminal
  });


  print('Bienvenue. Tape "help" pour voir les commandes.', "m");
}
