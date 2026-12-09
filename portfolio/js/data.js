/* ==========================================================
   data.js — TON CONTENU
   C'est LE fichier à modifier : textes, projets, parcours,
   compétences, liens. Le reste du code n'a pas besoin d'être
   touché.
   ========================================================== */

const DATA = {

  /* ---------- Identité ---------- */
  name: "Tom Koulmann",
  handle: "tom",                      // affiché dans "root@tom"
  role: "[ EPITECH 2E ANNÉE · SPÉ CYBERSÉCURITÉ ]",
  tagline: "Je construis, je casse, je sécurise. CTF, sécurité des IA, injections, fuzzing : je teste tout ce qui peut être attaqué.",


  /* ---------- À propos ----------
     Un élément = un paragraphe. Tu peux mettre du gras avec <b>...</b> */
  about: [
    "Je m’appelle <b>Tom Koulmann</b>, étudiant en deuxième année à Epitech, en spécialisation cybersécurité. J’aime comprendre comment les systèmes fonctionnent pour mieux les attaquer, puis les protéger.",
    "Ce que je préfère, ce sont les <b>CTF</b>. Je travaille sous <b>Kali Linux</b> et je m’entraîne régulièrement sur <b>Hack The Box</b> pour progresser.",
    "J’ai aussi effectué un stage au CNRS, où j’ai réalisé un trombinoscope interne. À côté, je vais à la <b>salle de sport</b> régulièrement."
  ],


  /* ---------- Chiffres clés ---------- */
  stats: [
    { value: "2e",      label: "Année à Epitech" },
    { value: "14",      label: "Projets réalisés" },       // à mettre à jour quand tu en ajoutes
    { value: "Cyber",   label: "Spécialisation" },
    { value: "670/990", label: "Anglais · équiv. TOEIC" }
  ],


  /* ---------- CV ----------
     Mets ton CV (PDF) dans le dossier assets/ sous le nom cv.pdf :
     le bouton "cat cv.pdf" de l'accueil le téléchargera. */
  cv: {
    file: "assets/cv.pdf"
  },


  /* ---------- Expertise (ce que tu sais faire, en 3 blocs) ---------- */
  expertise: [
    {
      title: "Sécurité offensive",
      description: "CTF avec Exegol : injections, fuzzing et récupération de flags avec des outils de pentest. Enquête OSINT passive à partir de sources ouvertes.",
      tags: ["CTF", "Injections", "Fuzzing", "OSINT"]
    },
    {
      title: "Sécurité des IA",
      description: "Attaque et défense de prompts sur un modèle Ollama protégé par un secret.",
      tags: ["Prompt injection", "Ollama", "Défense"]
    },
    {
      title: "Développement",
      description: "Bases solides en programmation orientée objet avec Java, et un outil interne réalisé pendant mon stage au CNRS.",
      tags: ["Java", "POO", "CNRS"]
    }
  ],


  /* ---------- Langages & technologies déjà utilisés ----------
     Un groupe = une ligne du tableau. Ajoute simplement un nom dans "items"
     (ou un nouveau groupe) pour compléter la liste. */
  skills: [
    { group: "Web",            items: ["HTML", "CSS"] },
    { group: "Langages",       items: ["Java", "Python", "PHP"] },
    { group: "Bases de données", items: ["MySQL"] },
    { group: "Cybersécurité",  items: ["Exegol", "Fuzzing", "Injections", "Prompt injection", "Wazuh", "SIEM", "OSINT"] },
    { group: "Système",        items: ["Linux", "Kali Linux"] },
    { group: "Outils",         items: ["Git", "GitHub"] }
  ],


  /* ---------- Projets ----------
     Les projets sont rangés en GROUPES : chaque groupe est un carrousel.
     Ici : Tech 2 (en haut) puis Tech 1 (en dessous).

     Pour AJOUTER un projet : copie un bloc { ... } complet dans le bon
     groupe, colle-le à la suite (sans oublier la virgule) et modifie-le.
     Pour AJOUTER un groupe : copie un bloc de groupe entier (de "{ id:" jusqu'à
     sa fermeture) ; l'id doit être unique. Pense aussi à ajouter un lien dans
     le menu de index.html : <a href="#ton-id">nom</a>.

     id : identifiant de la section (utilisé par le menu)
     command : titre animé de la section
     context : petit texte en haut de la carte
     link : adresse GitHub, ou "#" s'il n'y en a pas
     tags : peut être vide : [] */
  projectGroups: [

    /* ----- Tech 2 (année en cours) ----- */
    {
      id: "projets",
      command: "ls -la ./projets_tech2",
      projects: [
        {
          title: "2D Game",
          context: "TECH 2",
          description: "Création d’un jeu vidéo 2D en Java, entièrement conçu en programmation orientée objet : classes, héritages et polymorphisme.",
          tags: ["Java", "POO", "Jeu vidéo"],
          link: "#"
        },
        {
          title: "Codename",
          context: "TECH 2",
          description: "Contourner un modèle Ollama qui cachait un secret : 5 fichiers d’attaque de prompts différents, et un fichier de défense pour bloquer ces attaques.",
          tags: ["IA", "Prompt Injection", "Ollama"],
          link: "#"
        },
        {
          title: "Exegol",
          context: "TECH 2",
          description: "Série de CTF : récupérer un maximum de flags grâce à des outils offensifs, des injections et du fuzzing.",
          tags: ["CTF", "Exegol", "Injections", "Fuzzing"],
          link: "#"
        },
        {
          title: "CodeWash",
          context: "TECH 2",
          description: "Reprise d’un jeu legacy en binôme, avec un travail d’équipe structuré : une branche par fonctionnalité, des commits normalisés et un suivi des tâches sur un GitHub Project.",
          tags: ["Legacy", "Binôme", "Git"],
          link: "#"
        },
        {
          title: "Sentinel",
          context: "TECH 2",
          description: "Projet de cybersécurité autour de Wazuh, une solution de supervision de la sécurité (SIEM) qui centralise et analyse les événements d’un système.",
          tags: ["Wazuh", "SIEM", "Cybersécurité"],
          link: "#"
        },
        {
          title: "Needle in a Haystack",
          context: "TECH 2",
          description: "Enquête OSINT passive menée en binôme : retrouver des informations à partir de sources ouvertes uniquement, puis les restituer dans un rapport et une mindmap.",
          tags: ["OSINT", "Enquête", "Rapport"],
          link: "#"
        }
      ]
    },

    /* ----- Tech 1 (première année) ----- */
    {
      id: "projets-tech1",
      command: "ls -la ./projets_tech1",
      projects: [
        {
          title: "Tardis",
          context: "TECH 1 · B1",
          description: "Projet du module « Data Science Bootcamp » : une immersion intensive dans la science des données.",
          tags: ["Data science", "Bootcamp"],
          link: "#"
        },
        {
          title: "NextBuy",
          context: "TECH 1 · B1",
          description: "Projet du module « Applied Data Science » : la science des données appliquée à un cas concret.",
          tags: ["Data science"],
          link: "#"
        },
        {
          title: "Alice in Wonderland",
          context: "TECH 1 · B1",
          description: "Projet du module « Natural Language Processing » : le traitement automatique du langage.",
          tags: ["NLP", "IA"],
          link: "#"
        },
        {
          title: "Eliza",
          context: "TECH 1 · B1",
          description: "Projet du module « Artificial Intelligence & Conversational Systems » : intelligence artificielle et systèmes conversationnels.",
          tags: ["IA", "Systèmes conversationnels"],
          link: "#"
        },
        {
          title: "Job Aggregator",
          context: "TECH 1 · B2",
          description: "Projet de fin d’année (« Year-End Project ») de première année. Je me suis occupé de la partie cybersécurité : la défense du site.",
          tags: ["Cybersécurité", "Défense web", "Projet de fin d’année"],
          link: "#"
        },
        {
          title: "Hack and Juice",
          context: "TECH 1",
          description: "Projet de première année : des CTF (Capture The Flag) où il fallait trouver des failles pour récupérer des flags.",
          tags: ["CTF", "Cybersécurité"],
          link: "#"
        },
        {
          title: "Trombinoscope",
          context: "CNRS · STAGE",
          description: "Réalisation d’un trombinoscope en interne pendant mon stage au CNRS : un annuaire avec les photos des membres.",
          tags: ["CNRS", "Stage", "Outil interne"],
          link: "#"
        },
        {
          title: "Student Engagement",
          context: "TECH 1 · B0",
          description: "Projet du module « Networking & Communication » : réseautage et communication.",
          tags: ["Networking", "Communication"],
          link: "#"
        }
      ]
    }
  ],


  /* ---------- Parcours (le plus récent en premier) ---------- */
  timeline: [
    {
      date: "DÉBUT",
      title: "1re année · Epitech",
      description: "Tech 1 : data science, intelligence artificielle, traitement du langage, réseautage et projet de fin d’année."
    },
    {
      date: "STAGE",                  // remplace par les vraies dates
      title: "Stage · CNRS",
      description: "Réalisation d’un trombinoscope interne."
    },
    {
      date: "EN COURS",
      title: "2e année · Epitech",
      description: "Spécialisation cybersécurité : sécurité des IA, prompt injection, CTF avec Exegol, injections et fuzzing, supervision avec Wazuh et enquête OSINT."
    }
  ],


  /* ---------- Certifications et scores ----------
     status : texte du badge ("obtenue", "en cours", "score"...)
     state : "done" (badge vert) ou "wip" (badge jaune)
     year : peut être vide ("")
     link : lien vers le justificatif, ou "#" s'il n'y en a pas

     Les deux dernières sont des EXEMPLES à remplacer par tes vraies certifications. */
  certifications: [
    {
      name: "Anglais · équivalent TOEIC",
      issuer: "670 / 990",
      year: "",
      status: "score",
      state: "done",
      link: "#"
    },
    {
      name: "Certification en préparation",
      issuer: "Organisme",
      year: "En cours",
      status: "en cours",
      state: "wip",
      link: "#"
    }
  ],


  /* ---------- Centres d'intérêt ---------- */
  interests: [
    {
      title: "Cybersécurité",
      text: "CTF, Kali Linux, entraînement sur Hack The Box."
    },
    {
      title: "Sport",
      text: "Pratique régulière."
    }
  ],


  /* ---------- Contact ---------- */
  contact: "Un stage, une alternance, un CTF en équipe ?",
  links: [
    { label: "mail",     url: "mailto:ton@email.com" },       // à remplacer
    { label: "github",   url: "https://github.com/" },        // à remplacer
    { label: "linkedin", url: "https://linkedin.com/" }       // à remplacer
  ]
};