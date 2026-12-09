# Portfolio — Tom Koulmann

Portfolio animé (GSAP) style cybersécurité.
Ouvre `index.html` dans ton navigateur : aucune installation nécessaire
(une connexion internet est requise pour charger GSAP).

## Organisation

```
portfolio/
├── index.html          Structure de la page (les sections)
├── README.md           Ce fichier
├── assets/             Mets ton CV ici : assets/cv.pdf
├── css/
│   ├── base.css        Couleurs, base de la page, fond, curseur, écran de boot, en-tête
│   ├── sections.css    Accueil, à propos, compétences, parcours, terminal, contact
│   ├── projects.css    Section projets et carrousel
│   ├── rail.css        Rail vert de progression (côté droit)
│   └── extra.css       Expertise, certifications, centres d'intérêt
└── js/
    ├── data.js         TON CONTENU (le seul fichier à modifier en général)
    ├── utils.js        Petites fonctions réutilisées
    ├── render.js       Injecte le contenu de data.js dans la page
    ├── background.js   Fond animé : rideaux lumineux verts
    ├── terminal.js     Terminal interactif (commandes help, skills, ...)
    ├── carousel.js     Carrousels des projets (un par groupe) + effets de survol
    ├── scrollrail.js   Rail vert de scroll (repères de sections, compteur)
    ├── animations.js   Animations GSAP (scroll, curseur, textes)
    └── main.js         Démarrage : boot puis lancement de tout
```

## Comment modifier

- **Ajouter un projet** : dans `js/data.js`, section `projectGroups`, choisis le groupe
  (Tech 2 ou Tech 1), copie un bloc `{ ... }` complet, colle-le à la suite (avec la virgule)
  et change `title`, `context`, `description`, `tags`, `link`. La carte, le compteur et
  les points du carrousel se mettent à jour tout seuls.
- **Ajouter un groupe de projets** (un nouveau carrousel) : copie un groupe entier dans
  `projectGroups` (avec un `id` unique) et ajoute un lien `<a href="#ton-id">` dans le menu
  de `index.html`. Les numéros de section se mettent à jour automatiquement.
- **Mettre les vrais liens** : remplace `link: "#"` par l'adresse GitHub du projet,
  et les liens de la section `links`.
- **Ajouter une expérience** : section `timeline` de `data.js` (le plus récent en premier).
- **Ajouter une certification** : section `certifications` de `data.js`
  (les deux présentes sont des exemples à remplacer).
- **Centres d'intérêt et expertise** : sections `interests` et `expertise` de `data.js`.
- **Ton CV** : mets-le dans `assets/` sous le nom `cv.pdf`.
- **Changer les langages/technologies** : section `skills` de `js/data.js` (un groupe + une liste `items`).
- **Changer les couleurs** : en haut de `css/base.css`, bloc `:root`
  (`--a` = vert, `--b` = rouge).
- **Ajouter une commande au terminal** : `js/terminal.js`, objet `COMMANDS`.

## Le rail de scroll

Sur ordinateur, un rail vert suit le scroll sur le côté droit : ligne qui se remplit,
point lumineux avec traînée, repère par section (cliquable) et compteur « scan 042% ».
Les repères viennent du menu : ajoute un lien dans `index.html` (nav) et il apparaît.
Chaque titre de section a aussi un soulignement laser qui se dessine à l'arrivée.

## Les carrousels

Il y a un carrousel par groupe de projets (Tech 2, puis Tech 1). Sur ordinateur, la section reste fixée et les cartes défilent avec le scroll.

- **Arrivée** : les cartes volent depuis la droite en 3D.
- **Coverflow** : les cartes pivotent et reculent selon leur distance au centre.
- **Parallaxe** : titre, texte et tags bougent à des vitesses différentes dans chaque carte.
- **Carte active** : cadre qui respire, coins lumineux, contenu qui se ré-affiche.
- **Titre du projet** : le nom du projet actif s'affiche en grand au-dessus des cartes.
- **Navigation** : scroll (avec accroche sur chaque carte), glisser à la souris,
  flèches ← → du clavier, boutons et points sous les cartes.
- **Compteur** : le numéro glisse à chaque changement de carte.

Tout est dans `js/carousel.js` (comportement) et `css/projects.css` (apparence).
Sur téléphone, les cartes sont simplement empilées.
