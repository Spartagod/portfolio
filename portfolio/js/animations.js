/* ==========================================================
   animations.js — toutes les animations GSAP du site
   (apparition au scroll, curseur, effets de survol)
   ========================================================== */

function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Les carrousels sont créés en premier : il "pousse" le reste de la page
  // vers le bas, les animations situées après doivent le savoir.
  initCarousels();         // voir carousel.js (un carrousel par groupe de projets)
  initCardHover();         // voir carousel.js
  initScrollRail();        // voir scrollrail.js

  trackScroll();
  animateSectionTitles();
  animateAbout();
  animateSkills();
  animateExtras();
  animateTimeline();
  animateContact();

  initCursor();
  initTextHover();
}


/* ---------- Animation d'arrivée sur la page (après le boot) ---------- */
function introHero() {
  // Tout est caché au départ pour éviter un clignotement
  gsap.set("#name .g, #tag, .hero .btn, #role", { opacity: 0 });

  gsap.from("header", { y: -60, opacity: 0, delay: 0.4, duration: 0.7 });

  // Le prompt "root@tom:~$ whoami" se tape, puis le reste apparaît
  $("pr").innerHTML = `<b>root@${DATA.handle}</b>:~$ <span id="cmd" class="cur"></span>`;

  typeText($("cmd"), "whoami", () => {
    gsap.fromTo("#name .g",
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power4.out" });

    gsap.set("#role", { opacity: 1 });
    scramble($("role"), DATA.role, 1);

    gsap.fromTo("#tag, .hero .btn",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, delay: 0.5 });
  }, 70);
}


/* ---------- Barre de progression + progression globale du scroll ---------- */
function trackScroll() {
  const page = { trigger: document.body, start: "top top", end: "bottom bottom" };

  gsap.to("#pg", { scaleX: 1, ease: "none", scrollTrigger: { ...page, scrub: 0.3 } });
  gsap.to(SCROLL, { progress: 1, ease: "none", scrollTrigger: { ...page, scrub: 1.2 } });

  // Le grand nom monte et s'efface quand on quitte l'accueil
  gsap.to("#name", {
    yPercent: -30,
    opacity: 0.15,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });
}


/* ---------- Titres de section : texte qui se décode à l'arrivée ---------- */
function animateSectionTitles() {
  document.querySelectorAll("h2[data-s]").forEach(title => {

    // Le soulignement laser (variable CSS --u) démarre à zéro
    gsap.set(title, { "--u": 0 });

    ScrollTrigger.create({
      trigger: title,
      start: "top 88%",
      once: true,

      onEnter: () => {
        scramble(title.querySelector("b"), title.dataset.s, 0.8);
        gsap.to(title, { "--u": 1, duration: 1, ease: "power3.out" });
      }
    });
  });
}


/* ---------- À propos ---------- */
function animateAbout() {
  gsap.from(".win", {
    y: 50, opacity: 0, duration: 0.8, stagger: 0.15,
    scrollTrigger: { trigger: "#apropos", start: "top 75%" }
  });

  gsap.from(".stat", {
    scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.1,
    scrollTrigger: { trigger: "#stats", start: "top 90%" }
  });
}


/* ---------- Expertise, certifications, centres d'intérêt : cartes qui montent ---------- */
function animateExtras() {
  const groups = [
    ["#exp", ".xcard"],
    ["#certs", ".cert"],
    ["#interests", ".xcard"]
  ];

  groups.forEach(([parent, items]) => {
    gsap.from(`${parent} ${items}`, {
      y: 40, opacity: 0, duration: 0.6, stagger: 0.12,
      scrollTrigger: { trigger: parent, start: "top 85%" }
    });
  });
}


/* ---------- Compétences : lignes et pastilles apparaissent ---------- */
function animateSkills() {
  gsap.utils.toArray(".scan tbody tr").forEach(row => {
    const trigger = { trigger: row, start: "top 92%" };

    gsap.from(row, { x: -30, opacity: 0, duration: 0.5, scrollTrigger: trigger });
    gsap.from(row.querySelectorAll(".chips span"), {
      y: 10, opacity: 0, scale: 0.8, duration: 0.45, stagger: 0.07, ease: "back.out(2)", scrollTrigger: trigger
    });
  });
}


/* ---------- Parcours : la ligne se dessine au scroll ---------- */
function animateTimeline() {
  gsap.from(".it", {
    x: -40, opacity: 0, duration: 0.7, stagger: 0.2,
    scrollTrigger: { trigger: "#tl", start: "top 80%" }
  });

  gsap.from("#ln", {
    scaleY: 0, ease: "none",
    scrollTrigger: { trigger: ".tl", start: "top 80%", end: "bottom 70%", scrub: true }
  });
}


/* ---------- Contact ---------- */
function animateContact() {
  gsap.from("#contact > *", {
    y: 40, opacity: 0, duration: 0.7, stagger: 0.15,
    scrollTrigger: { trigger: "#contact", start: "top 75%" }
  });
}


/* ---------- Curseur personnalisé (ordinateur seulement) ---------- */
function initCursor() {
  if (!HAS_MOUSE) return;

  const dotX  = gsap.quickTo("#dot",  "x", { duration: 0.1 });
  const dotY  = gsap.quickTo("#dot",  "y", { duration: 0.1 });
  const ringX = gsap.quickTo("#ring", "x", { duration: 0.4, ease: "power3" });
  const ringY = gsap.quickTo("#ring", "y", { duration: 0.4, ease: "power3" });

  addEventListener("pointermove", event => {
    dotX(event.clientX);
    dotY(event.clientY);
    ringX(event.clientX);
    ringY(event.clientY);

    // Halo vert qui suit la souris
    $("glow").style.transform = `translate(${event.clientX - 320}px, ${event.clientY - 320}px)`;
  });

  // L'anneau grossit et tourne au-dessus des liens et boutons
  document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () =>
      gsap.to("#ring", { scale: 1.7, rotate: 45, borderColor: css("--b"), duration: 0.3 }));

    element.addEventListener("mouseleave", () =>
      gsap.to("#ring", { scale: 1, rotate: 0, borderColor: css("--a"), duration: 0.3 }));
  });
}


/* ---------- Texte qui se brouille au survol (menu et boutons) ---------- */
function initTextHover() {
  document.querySelectorAll("nav a, .btn").forEach(element => {
    const text = element.textContent;

    element.addEventListener("mouseenter", () => scramble(element, text, 0.4));
  });
}
