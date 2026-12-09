/* ==========================================================
   background.js — fond animé : rideaux lumineux verts

   Deux couches, dessinées en "lumière additive" sur le noir :
   1) des halos verts qui dérivent très lentement
   2) des rideaux verticaux fins dont la hauteur ondule comme
      une aurore ; ils s'étirent et brillent près de la souris,
      et le temps s'accélère quand on scrolle vite

   Pour changer l'ambiance, modifie les constantes ci-dessous.
   ========================================================== */

function initBackground() {
  const canvas = $("gl3");
  const ctx = canvas.getContext("2d");

  const GAP = 26;                 // espace entre deux rideaux (px)
  const STRAND_ALPHA = 0.16;      // intensité des rideaux (0 → 1)
  const GLOW_ALPHA = 0.07;        // intensité des halos (0 → 1)

  // Halos : position et taille en fraction de l'écran, couleur en "r,g,b"
  const GLOWS = [
    { x: 0.20, y: 0.30, size: 0.55, speed: 0.11, phase: 0.0, color: "0,255,102" },
    { x: 0.80, y: 0.70, size: 0.60, speed: 0.08, phase: 2.1, color: "0,229,200" },
    { x: 0.55, y: 0.15, size: 0.40, speed: 0.13, phase: 4.2, color: "0,170,90" }
  ];

  let width, height, columns;
  let mouseX = -999;
  let time = 0;                   // horloge de l'animation
  let speed = 1;                  // vitesse du temps (augmente quand on scrolle)
  let lastProgress = 0;
  let lastFrame = 0;


  // Adapte le canvas à la taille de l'écran
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);

    width = innerWidth;
    height = innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    columns = Math.ceil(width / GAP) + 1;
  }


  // Intensité (0 → 1) selon la distance entre un rideau et la souris
  function nearMouse(x, range) {
    return Math.exp(-Math.pow((x - mouseX) / range, 2));
  }


  // Couche 1 : les halos qui dérivent
  function drawGlows() {
    GLOWS.forEach(glow => {
      const x = (glow.x + 0.12 * Math.sin(time * glow.speed + glow.phase)) * width;
      const y = (glow.y + 0.12 * Math.cos(time * glow.speed * 1.3 + glow.phase)) * height;
      const radius = glow.size * Math.max(width, height);

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${glow.color}, ${GLOW_ALPHA})`);
      gradient.addColorStop(1, `rgba(${glow.color}, 0)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    });
  }


  // Couche 2 : les rideaux verticaux
  function drawCurtains() {
    for (let i = 0; i < columns; i++) {
      const x = i * GAP + 0.5;

      // Trois vagues superposées donnent un mouvement naturel (valeur autour de 0 → 1)
      const wave = 0.5
        + 0.28 * Math.sin(i * 0.17 + time * 0.7)
        + 0.18 * Math.sin(i * 0.06 - time * 0.45)
        + 0.10 * Math.sin(i * 0.50 + time * 1.6);

      const near = nearMouse(x, 200);

      // Le rideau se termine par un bord bas lumineux et s'estompe vers le haut
      const bottom = height * (0.35 + 0.40 * wave) + near * 40;
      const length = height * (0.25 + 0.35 * wave) + near * 140;
      const alpha = STRAND_ALPHA * (0.35 + wave) + near * 0.30;

      const gradient = ctx.createLinearGradient(0, bottom - length, 0, bottom);
      gradient.addColorStop(0, "rgba(0,255,102,0)");
      gradient.addColorStop(1, "rgba(0,255,102,1)");

      ctx.fillStyle = gradient;

      // Trait fin et net
      ctx.globalAlpha = alpha;
      ctx.fillRect(x - 0.5, bottom - length, 1.5, length);

      // Halo doux autour du trait
      ctx.globalAlpha = alpha * 0.22;
      ctx.fillRect(x - 3, bottom - length, 6, length);
    }

    ctx.globalAlpha = 1;
  }


  // Dessine une image de l'animation
  function draw(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05) || 0.016;
    lastFrame = now;

    // Le temps s'accélère quand le scroll est rapide
    const scrollBoost = Math.abs(SCROLL.progress - lastProgress) * 400;
    speed += (1 + scrollBoost - speed) * 0.08;
    lastProgress = SCROLL.progress;

    if (!REDUCED_MOTION) time += dt * speed;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";      // les couleurs s'additionnent (effet lumière)

    drawGlows();
    drawCurtains();

    requestAnimationFrame(draw);
  }


  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", event => { mouseX = event.clientX; });
  requestAnimationFrame(draw);
}
