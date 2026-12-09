/* ==========================================================
   main.js — point de départ : c'est lui qui lance tout
   Ordre : contenu → fond → terminal → séquence de boot → animations
   ========================================================== */

// Lignes tapées pendant l'écran de démarrage
const BOOT_LINES = [
  "> sudo ./portfolio --boot",
  "> scan des ports ................. OK",
  "> chargement des projets ......... OK",
  "> contournement du pare-feu ....... OK",
  "> chiffrement AES-256 ............. OK"
];


// Écran de démarrage : tape les lignes une par une, puis lance onDone()
function runBoot(onDone) {
  const box = $("bt");
  let index = 0;

  function nextLine() {
    if (index >= BOOT_LINES.length) {
      gsap.set("#grant", { opacity: 1 });          // "ACCESS GRANTED"
      setTimeout(onDone, 650);
      return;
    }

    const row = document.createElement("div");
    box.appendChild(row);

    typeText(row, BOOT_LINES[index++], () => setTimeout(nextLine, 90), 12);
  }

  nextLine();
}


// Fin du boot : on retire l'écran noir et on lance les animations
function startSite() {
  gsap.to("#boot", { opacity: 0, duration: 0.6, onComplete: () => $("boot").remove() });

  initAnimations();
  introHero();
}


// Si GSAP n'a pas pu se charger (hors ligne) : site visible, sans animations
function showWithoutAnimations() {
  $("boot").remove();

}


/* ---------- Démarrage ---------- */
renderPage();
initBackground();
initTerminal();

if (window.gsap && window.ScrollTrigger) {
  runBoot(startSite);
} else {
  showWithoutAnimations();
}
