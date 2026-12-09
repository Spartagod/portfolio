/* ==========================================================
   carousel.js — carrousels des projets

   Il y a un carrousel PAR GROUPE de projets (Tech 2, Tech 1...).
   Chaque section ".proj-section" (créée par render.js) reçoit
   son propre carrousel, tous fonctionnent de la même façon.

   Sur ordinateur : la section reste fixée pendant que les
   cartes défilent horizontalement avec le scroll.

   Effets du carrousel :
   - arrivée des cartes en volant depuis la droite (3D)
   - effet "coverflow" : les cartes pivotent et reculent selon
     leur distance au centre
   - parallaxe : titre, texte et tags bougent à des vitesses
     différentes dans chaque carte
   - la carte au centre est mise en avant (cadre lumineux,
     coins animés, contenu qui se ré-affiche)
   - le nom du projet actif s'affiche en grand AU-DESSUS des cartes
     et se remplace par un effet de glissement à chaque projet
   - le scroll "s'accroche" à chaque carte (snap)
   - compteur animé, barre de progression, points, flèches
   - on peut aussi glisser les cartes à la souris
   - flèches ← → du clavier (pour le carrousel visible à l'écran)

   Sur téléphone : les cartes s'empilent simplement.
   ========================================================== */

// Lance un carrousel dans chaque section de projets
function initCarousels() {
  document.querySelectorAll(".proj-section").forEach(initCarousel);
}


function initCarousel(section) {

  // Tous les éléments sont cherchés DANS la section : plusieurs carrousels cohabitent
  const track = section.querySelector(".track");
  const slots = [...track.children];
  const cards = slots.map(slot => slot.querySelector(".card"));

  const ui = section.querySelector(".c-ui");
  const titleEl = section.querySelector(".c-title");
  const counterNow = section.querySelector(".c-now b");
  const counterTotal = section.querySelector(".c-tot");
  const fill = section.querySelector(".c-fill");
  const dotsBox = section.querySelector(".c-dots");
  const prevButton = section.querySelector(".c-prev");
  const nextButton = section.querySelector(".c-next");

  const mm = gsap.matchMedia();


  /* ---------- Ordinateur ---------- */
  mm.add("(min-width:761px)", () => {

    // Distance totale à parcourir (0 si toutes les cartes tiennent à l'écran)
    const getDistance = () => Math.max(0, track.scrollWidth - innerWidth);

    if (getDistance() === 0) {
      ui.style.display = "none";
      titleEl.style.display = "none";
      return;
    }

    ui.style.display = "";
    titleEl.style.display = "";

    let activeIndex = -1;           // -1 = aucune carte active pour l'instant


    // Points de navigation (un par carte)
    counterTotal.textContent = pad(slots.length);
    dotsBox.innerHTML = slots
      .map((slot, i) => `<button aria-label="Projet ${i + 1}"></button>`)
      .join("");
    const dots = [...dotsBox.children];


    // Numéro avec un zéro devant : 3 devient "03"
    function pad(number) {
      return String(number).padStart(2, "0");
    }


    // Progression du scroll (0 → 1) qui place chaque carte au centre
    const getStops = () => slots.map(slot => {
      const target = slot.offsetLeft + slot.offsetWidth / 2 - innerWidth / 2;
      return gsap.utils.clamp(0, 1, target / getDistance());
    });


    /* ----- Carte active : tout ce qui change quand on passe à un autre projet ----- */
    function activate(index) {
      const isFirst = activeIndex === -1;
      activeIndex = index;

      slots.forEach((slot, i) => slot.classList.toggle("on", i === index));
      dots.forEach((dot, i) => dot.classList.toggle("on", i === index));

      prevButton.disabled = index === 0;
      nextButton.disabled = index === slots.length - 1;

      // Premier affichage : on place les textes sans animation
      if (isFirst) {
        counterNow.textContent = pad(index + 1);
        titleEl.textContent = cards[index].dataset.title;
        return;
      }

      animateCounter(index);
      animateTitle(cards[index].dataset.title);
      animateCardContent(cards[index]);
    }


    // Le chiffre du compteur glisse vers le haut et est remplacé
    function animateCounter(index) {
      gsap.timeline()
        .to(counterNow, { yPercent: -80, opacity: 0, duration: 0.15, ease: "power2.in" })
        .add(() => { counterNow.textContent = pad(index + 1); })
        .fromTo(counterNow, { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, ease: "power3.out" });
    }


    // Le titre sort par le haut du cadre, le nouveau arrive du bas et se "décode"
    function animateTitle(title) {
      gsap.killTweensOf(titleEl);

      gsap.timeline()
        .to(titleEl, { yPercent: -110, duration: 0.2, ease: "power2.in" })
        .add(() => { titleEl.textContent = title; })
        .fromTo(titleEl, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power3.out" })
        .add(() => scramble(titleEl, title, 0.45), "-=0.3");
    }


    // Le contenu de la carte active se ré-affiche élément par élément
    function animateCardContent(card) {
      gsap.fromTo(card.children,
        { y: 14, opacity: 0.25 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out", overwrite: "auto" });
    }


    /* ----- Effet coverflow + parallaxe, appelé à chaque pixel de scroll ----- */

    // [élément dans la carte, décalage horizontal] : plus le chiffre est grand,
    // plus l'élément bouge vite par rapport à la carte
    const PARALLAX = [["h3", -34], ["p", -22], [".t", -12]];

    function updateFocus() {
      const x = gsap.getProperty(track, "x");
      let closest = 0;
      let smallestGap = Infinity;

      slots.forEach((slot, i) => {
        const center = slot.offsetLeft + slot.offsetWidth / 2 + x;

        // offset : -1 = carte à gauche de l'écran, 0 = au centre, +1 = à droite
        const offset = gsap.utils.clamp(-1.3, 1.3, (center - innerWidth / 2) / (innerWidth / 2));
        const distance = Math.min(Math.abs(offset), 1);

        gsap.set(slot, {
          scale: 1 - distance * 0.14,
          opacity: 1 - distance * 0.6,
          rotationY: -offset * 22,
          z: -distance * 60,
          transformPerspective: 1200
        });

        PARALLAX.forEach(([selector, amount]) => {
          gsap.set(cards[i].querySelectorAll(selector), { x: offset * amount });
        });

        if (Math.abs(offset) < smallestGap) {
          smallestGap = Math.abs(offset);
          closest = i;
        }
      });

      if (closest !== activeIndex) activate(closest);

      fill.style.transform = `scaleX(${gsap.utils.clamp(0, 1, -x / getDistance())})`;
    }


    // Le défilement horizontal lui-même
    const slide = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      onUpdate: updateFocus
    });


    // La section est fixée pendant le défilement
    const trigger = ScrollTrigger.create({
      trigger: section,
      animation: slide,
      pin: true,
      scrub: 0.6,
      end: () => "+=" + getDistance(),
      invalidateOnRefresh: true,

      // Le scroll s'arrête toujours pile sur une carte
      snap: {
        snapTo: value => gsap.utils.snap(getStops(), value),
        duration: { min: 0.2, max: 0.7 },
        delay: 0.08,
        ease: "power2.inOut"
      }
    });


    // Arrivée des cartes : elles volent depuis la droite quand la section approche
    gsap.from(cards, {
      x: 180,
      opacity: 0,
      rotationY: -35,
      transformPerspective: 900,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 70%", once: true }
    });


    /* ----- Navigation ----- */

    // Fait défiler la page jusqu'à la carte numéro "index"
    function goTo(index) {
      const target = gsap.utils.clamp(0, slots.length - 1, index);
      const y = trigger.start + getStops()[target] * (trigger.end - trigger.start);

      window.scrollTo({ top: y, behavior: "smooth" });
    }

    dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));
    prevButton.onclick = () => goTo(activeIndex - 1);
    nextButton.onclick = () => goTo(activeIndex + 1);

    // Flèches du clavier (seulement quand CE carrousel est à l'écran)
    function onKey(event) {
      if (!trigger.isActive) return;
      if (event.key === "ArrowRight") goTo(activeIndex + 1);
      if (event.key === "ArrowLeft") goTo(activeIndex - 1);
    }
    addEventListener("keydown", onKey);


    /* ----- Glisser les cartes à la souris -----
       Glisser revient à scroller la page : le snap, les effets
       et le compteur continuent de fonctionner tout seuls. */
    let dragging = false;
    let lastX = 0;
    let moved = 0;

    function onDown(event) {
      if (event.pointerType === "touch") return;     // le tactile scrolle déjà
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      track.classList.add("drag");
    }

    function onMove(event) {
      if (!dragging) return;

      const delta = event.clientX - lastX;
      lastX = event.clientX;
      moved += Math.abs(delta);

      window.scrollBy(0, -delta);
    }

    function onUp() {
      dragging = false;
      track.classList.remove("drag");
    }

    // Après un glissement, on n'ouvre pas le lien de la carte
    function onClickCapture(event) {
      if (moved > 6) {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    function onDragStart(event) {
      event.preventDefault();                         // empêche de "traîner" le lien
    }

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("click", onClickCapture, true);
    track.addEventListener("dragstart", onDragStart);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);

    updateFocus();


    // Nettoyage si la fenêtre repasse en mode téléphone
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("click", onClickCapture, true);
      track.removeEventListener("dragstart", onDragStart);

      slots.forEach(slot => slot.classList.remove("on"));
      gsap.set(slots, { clearProps: "all" });
      gsap.set(track.querySelectorAll("h3, p, .t"), { clearProps: "x" });
    };
  });


  /* ---------- Téléphone ---------- */
  mm.add("(max-width:760px)", () => {
    ui.style.display = "none";
    titleEl.style.display = "none";

    gsap.from(slots, {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: { trigger: track, start: "top 85%" }
    });
  });
}


/* ==========================================================
   Effets au survol des cartes (ordinateur seulement)
   - inclinaison 3D qui suit la souris
   - halo vert et bordure lumineuse (variables CSS --mx / --my)
   - contenu qui se détache en couches
   - titre qui se "décode"
   ========================================================== */

function initCardHover() {
  if (!HAS_MOUSE) return;

  // Profondeur de chaque élément de la carte (de haut en bas)
  const DEPTHS = [50, 36, 24, 16, 10];

  document.querySelectorAll(".card").forEach(card => {
    const layers = [...card.children];

    card.addEventListener("mousemove", event => {
      const box = card.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;

      gsap.to(card, {
        rotateY: (x / box.width - 0.5) * 16,
        rotateX: -(y / box.height - 0.5) * 16,
        transformPerspective: 900,
        duration: 0.3
      });

      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
    });

    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -6, duration: 0.3 });
      gsap.to(layers, { z: i => DEPTHS[i] || 10, duration: 0.4, stagger: 0.02 });
      scramble(card.querySelector("h3"), card.dataset.title, 0.5);
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6 });
      gsap.to(layers, { z: 0, duration: 0.4 });
    });
  });
}
