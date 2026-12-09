/* ==========================================================
   utils.js — petites fonctions réutilisées dans tout le site
   ========================================================== */

// Raccourci : $("id") au lieu de document.getElementById("id")
function $(id) {
  return document.getElementById(id);
}


// Lit une variable CSS, par exemple css("--a") donne "#00ff66"
function css(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}


// Vrai si le visiteur a une souris (faux sur téléphone)
const HAS_MOUSE = matchMedia("(hover:hover) and (pointer:fine)").matches;

// Vrai si le visiteur a demandé moins d'animations dans son système
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion:reduce)").matches;


// Progression du scroll de toute la page (0 → 1), mise à jour par animations.js
const SCROLL = { progress: 0 };


// Faux identifiant "commit git" à partir d'un texte (ex: "a3f9c21")
function shortHash(text) {
  let hash = 5381;

  for (const char of text) {
    hash = ((hash << 5) + hash + char.charCodeAt(0)) >>> 0;
  }

  return hash.toString(16).padStart(7, "0").slice(0, 7);
}


// Effet "texte qui se décode" : des symboles se transforment en vrai texte
function scramble(element, text, duration = 0.9) {
  const symbols = "01!<>-_\\/[]{}=+*^?#";
  const state = { progress: 0 };

  gsap.to(state, {
    progress: 1,
    duration: duration,
    ease: "none",

    onUpdate() {
      const done = Math.floor(state.progress * text.length);
      const rest = [...text.slice(done)]
        .map(char => (char === " " ? " " : symbols[Math.random() * symbols.length | 0]))
        .join("");

      element.textContent = text.slice(0, done) + rest;
    },

    onComplete() {
      element.textContent = text;
    }
  });
}


// Effet machine à écrire, appelle onDone() à la fin
function typeText(element, text, onDone, speed = 22) {
  let index = 0;

  const timer = setInterval(() => {
    index++;
    element.textContent = text.slice(0, index);

    if (index >= text.length) {
      clearInterval(timer);
      if (onDone) onDone();
    }
  }, speed);
}
