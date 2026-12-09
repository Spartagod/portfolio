/* ==========================================================
   scrollrail.js — rail vert sur le côté droit de l'écran

   - une ligne verte qui se remplit au fil du scroll
   - un point lumineux avec une traînée qui descend (ou remonte)
   - un repère par section : le repère actif s'allume et affiche
     son nom, un clic fait défiler jusqu'à la section
   - un compteur de progression "scan 042%"

   Les sections viennent du menu (nav) : si tu ajoutes un lien
   dans le menu, un repère apparaît tout seul.
   ========================================================== */

function initScrollRail() {
  const rail = $("rail");
  const items = getRailSections();


  // Un bouton par section
  $("railDots").innerHTML = items
    .map(item => `<button class="rail-dot" aria-label="${item.label}"><span>./${item.label}</span></button>`)
    .join("");

  const dots = [...$("railDots").children];

  let lastProgress = 0;
  let activeIndex = -1;


  // Liste des sections : l'accueil + tous les liens du menu
  function getRailSections() {
    const list = [{ id: "accueil", label: "home" }];

    document.querySelectorAll("header nav a").forEach(link => {
      list.push({
        id: link.getAttribute("href").slice(1),
        label: link.textContent.trim()
      });
    });

    return list;
  }


  // Allume le repère de la section visible
  function setActive(index) {
    if (index === activeIndex) return;

    activeIndex = index;
    dots.forEach((dot, i) => dot.classList.toggle("on", i === index));
  }


  // Un repère s'allume quand sa section passe au milieu de l'écran
  const markers = items.map((item, index) => {
    const section = $(item.id);

    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onToggle: self => { if (self.isActive) setActive(index); }
    });

    // Sert seulement à connaître la position de la section dans le scroll total
    return ScrollTrigger.create({ trigger: section, start: "top top", end: "+=1" });
  });


  // Place chaque repère à la bonne hauteur du rail (recalculé si la page change de taille)
  function layout() {
    const total = ScrollTrigger.maxScroll(window);

    markers.forEach((marker, i) => {
      const position = gsap.utils.clamp(0, 1, marker.start / total);
      dots[i].style.top = position * 100 + "%";
    });
  }

  ScrollTrigger.addEventListener("refresh", layout);
  layout();


  // Clic sur un repère : on descend jusqu'à la section
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      $(items[i].id).scrollIntoView({ behavior: "smooth" });
    });
  });


  // Mise à jour à chaque image : remplissage, point lumineux, pourcentage
  gsap.ticker.add(() => {
    const progress = SCROLL.progress;
    const delta = progress - lastProgress;

    if (Math.abs(delta) > 0.00005) {
      rail.classList.toggle("up", delta < 0);   // la traînée change de côté en remontant
      lastProgress = progress;
    }

    $("railFill").style.transform = `scaleY(${progress})`;
    $("railNode").style.top = progress * 100 + "%";
    $("railPct").textContent = String(Math.round(progress * 100)).padStart(3, "0") + "%";

    // Tout en bas de la page : la dernière section est forcément active
    if (scrollY >= ScrollTrigger.maxScroll(window) - 4) setActive(items.length - 1);
  });


  gsap.from(rail, { opacity: 0, x: 24, duration: 0.8, delay: 1.4 });
}
