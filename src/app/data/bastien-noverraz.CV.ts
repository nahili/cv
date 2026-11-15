let nextMonth: Date = new Date();
nextMonth.setMonth(nextMonth.getMonth() + 1);

export const CV: any = {
  person: {
    lastname: "Noverraz",
    firstname: "Bastien",
    title: "Ingénieur en informatique",
    subtitle: "",
    birthday: new Date(1989, 8, 8),
    disponibility: nextMonth,
    picture: "/assets/bastien-noverraz/bastien-noverraz.jpg",
  },
  diploma: {
    title: "Bachelor in Computer Science",
    /*icon:"/assets/hepia.jpg",*/
    school: "HEPIA",
    link: "http://hepia.hesge.ch/",
    pdf: "/assets/bastien-noverraz/bastien-noverraz-diplome.pdf",
  },
  contact: {
    email: "bastien.noverraz@gmail.com",
    phone: "Sur demande",
    linkedin: "bastien-noverraz-8a13ba26",
    address: "1854 Leysin",
  },
  abilities: [
    {
      name: "Web",
      description: `
        Interfaces graphiques en HTML/CSS/JS pour le web ou pour des
        terminaux spécialisés (embarqués). Dans quasiment tous les projets liés à mon parcours professionel les
        interfaces web intervienent.
      `,
      icon: "",
      context: ["web", "GUI"],
      style: "lang",
      level: 3,
      projects: [
        {
          where: "RH/Givaudan",
          what: "Interface web interne pour Givaudan avec Webix.",
        },
        {
          where: "TL SA",
          what: "Interface des bornes et des affichages dans les bus avec Angular 1.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Diverses interfaces internes pour l'analyse des données ainsi que pour l'analyse de la plupart des applications produites par l'entreprise.",
        },
      ],
    },
    {
      name: "Angular",
      description:
        "Framework Angular (1 et 2) pour la construction d'applications web.",
      icon: "",
      context: ["web", "GUI"],
      style: "framework",
      level: 2,
      projects: [
        {
          where: "TL SA",
          what: "Modification et adaptation des interfaces des bornes aux arrêts et dans les bus.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Application pour smartphone (analyse) et autres applications web",
        },
      ],
    },
    {
      name: "React",
      description:
        "Avec React-router et React MUI, permet de faire rapidement des applications web reactives.",
      icon: "",
      context: ["web", "GUI"],
      style: "framework",
      level: 3,
      projects: [
        {
          where: "Movi+/OpenIT",
          what: "Applications internes d'analyse de données.",
        },
      ],
    },
    {
      name: "Qt",
      description:
        "Librairie généraliste en C++ orientée GUI et multi-plateformes.",
      icon: "",
      context: ["backend", "GUI"],
      style: "framework",
      level: 2,
      projects: [
        {
          where: "HEIG-VD",
          what: "Logiciel Ezechiel à but médical, avec interface graphique, base de données, XML.",
        },
        {
          where: "Travail de Diplôme",
          what: "Affichage en temps réel des informations de capteurs part wifi.",
        },
      ],
    },
    {
      name: "Rust",
      description:
        "Langage de programmation généraliste pour des applications robustes.",
      icon: "",
      context: ["backend", "embedded"],
      style: "lang",
      level: 2,
      projects: [
        {
          where: "Movi+/OpenIT",
          what: "Backend de lecture et analyse de logs en continu avec intéraction OpenSearch",
        },
        {
          where: "Note",
          what: "Ce langage me plait particulièrement et je serais heureux de pouvoir m'investir dedans.",
        },
      ],
    },
    {
      name: "AI",
      description:
        "Outils autour des algorithmes de diffusion stable",
      icon: "",
      context: ["AI", "backend"],
      style: "tool",
      level: 2,
      projects: [
        {
          where: "Personnel",
          what: "Utilisation de ComfyUI pour la génération locale de modèles en 3D et modification d'images.",
        },
      ],
    },
    {
      name: "Bash",
      description: "Langage de script utilisé pour l'automatisation des OS.",
      icon: "",
      context: ["backend", "admin", "embedded"],
      style: "lang",
      level: 3,
      projects: [
        {
          where: "TL SA",
          what: "Largement utilisé pour automatiser des tâches dans les plateformes embarquées (bus, bornes aux arrêts).",
        },
        {
          where: "Autres",
          what: "Dans toutes les expériences d'administration serveur.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Multiples scripts de gestion de serveurs, services embarqués et analyse automatique de crash.",
        },
      ],
    },
    {
      name: "C++",
      description: "Langage généraliste orienté objet",
      icon: "",
      context: ["backend"],
      style: "lang",
      level: 4,
      projects: [
        {
          where: "TL SA",
          what: "Débogage, maintenance et développement sur le logiciel métier Synthese.",
        },
        {
          where: "HEIG-VD",
          what: "Développement complet du logiciel médical Ezechiel avec la librairie Qt.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Language utilisé pour le développement de la solution interne d'information voyageur (Synthese)",
        },
      ],
    },
    {
      name: "CI/CD Gitlab",
      description: "Intégration et déploiement continu",
      icon: "",
      context: ["backend"],
      style: "tool",
      level: 4,
      projects: [
        {
          where: "Movi+/OpenIT",
          what: "Utilisation de Jenkins et GitLAB CI avec RobotFramework et GIT.",
        },
      ],
    },
    {
      name: "RobotFW",
      description:
        "Framework de tests fonctionnels automatisés basé sur Python",
      icon: "",
      context: ["backend"],
      style: "framework",
      level: 3,
      projects: [
        {
          where: "TL SA",
          what: "CI avec Jenkins, RobotFramework",
        },
        {
          where: "Movi+/OpenIT",
          what: "Tests end-to-end pour la solution interne d'information voyageur (Synthese)",
        },
      ],
    },
    {
      name: "SQL",
      description:
        "Langage pour communiquer avec une base de donnée relationnelle.",
      icon: "",
      context: ["backend"],
      style: "lang",
      level: 4,
      projects: [
        {
          where: "PMU",
          what: "Backend du site web mobile, backend de l'outil des RH.",
        },
        {
          where: "TL",
          what: "Backend du logiciel Synthese en MySQL : débogage et administration.",
        },
        {
          where: "OpenIT",
          what: "Backend du logiciel Synthese en MySQL/MariaDB : débogage et administration.",
        },
        {
          where: "HEIG-VD",
          what: "Backend du logiciel Ezechiel en SQL (MySql, sqlite).",
        },
      ],
    },
    {
      name: "SQL",
      description:
        "Langage pour communiquer avec une base de donnée relationnelle.",
      icon: "",
      context: ["backend"],
      style: "lang",
      level: 4,
      projects: [
        {
          where: "PMU",
          what: "Backend du site web mobile, backend de l'outil des RH.",
        },
        {
          where: "TL",
          what: "Backend du logiciel Synthese en MySQL : débogage et administration.",
        },
        {
          where: "OpenIT",
          what: "Backend du logiciel Synthese en MySQL/MariaDB : débogage et administration.",
        },
        {
          where: "HEIG-VD",
          what: "Backend du logiciel Ezechiel en SQL (MySql, sqlite).",
        },
      ],
    },
    {
      name: "GNU/Linux",
      description:
        "OS parfait pour un serveur en production de part sa stabilité et sa gestion de versions.",
      icon: "",
      context: ["admin", "embedded"],
      style: "os",
      level: 4,
      projects: [
        {
          where: "PMU",
          what: "Tous les serveurs web, DNS et IMAP",
        },
        {
          where: "Compassion",
          what: "Serveurs de virtualisation.",
        },
        {
          where: "TL",
          what: "Utilisation d'OpenSuse pour les serveurs embarqués et fixes.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Utilisation de Debian et Ubuntu pour les différents services proposés par l'entreprise.",
        },
        {
          where: "Personnel",
          what: "Utilisation de Archlinux pour le développement et comme OS pour mes ordinateurs personnels.",
        },
      ],
    },
    {
      name: "Proxmox",
      description:
        "Interface pour la gestion de machines virtuelles légères sous GNU/Linux.",
      icon: "",
      context: ["admin", "virtualization"],
      style: "tool",
      level: 3,
      projects: [
        {
          where: "PMU",
          what: "Gestion des machines virtuelles.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Usage en interne pour les différentes machines virtuelles liées à l'intégration continue (CI/CD) et aux tests.",
        },
      ],
    },
    {
      name: "Docker",
      description: `
        Plateforme de virtualisation parfaite pour le développement d'OS ou
        l'utilisation de machine virtuelles éphémère.
      `,
      icon: "",
      context: ["backend", "admin", "virtualization"],
      style: "tool",
      level: 4,
      projects: [
        {
          where: "TL SA",
          what: "Utilisé pour le développement de l'OS embarqué.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Utilisation pour le CI/CD, le développement, la compilation et le déployement de l'application.",
        },
      ],
    },
    {
      name: "Zabbix",
      description: "Outil de monitoring flexible et facile d'utilisation.",
      icon: "",
      context: ["admin"],
      style: "tool",
      level: 4,
      projects: [
        {
          where: "TL",
          what: "Monitoring des services de Synthese et de la performance du site web.",
        },
        {
          where: "PMU",
          what: "Monitoring de toute l'infrastucture spécifique à la PMU.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Monitoring de toute l'infrastucture avec une intégration poussée avec les logiciels métier.",
        },
      ],
    },
    {
      name: "Projets",
      description: `
        Au cours de mes différents postes j'ai eu l'occasion de participer à ou de
        gérer plusieurs projets, soit complètement comme avec le projet
        Ezechiel (HEIG-VD), ou en intégrant un projet en cours. Bien que la gestion
        de projet ne sois pas mon objectif principal, j'ai eu la chance de pouvoir
        en vivre plusieurs étapes, de la spécification à la maintenance en production.
      `,
      icon: "",
      context: ["human"],
      style: "human",
      level: 3,
      projects: [
        {
          where: "TL SA",
          what: "Travail avec une équipe de développeurs sur l'application Synthese.",
        },
        {
          where: "HEIG-VD",
          what: "Gestion du projet Ezechiel, depuis l'écriture des spécifications jusqu'à l'implémentation.",
        },
        {
          where: "PMU",
          what: "Planification et création des serveurs virtuels pour l'application web mobile.",
        },
        {
          where: "Movi+/OpenIT",
          what: "Gestion de différents projets internes, CI/CD, mise en place d'infrastructure avec Ansible, etc.",
        },
      ],
    },
    {
      name: "Autonome",
      description: `
        Être capable d'agir en autonomie, tout en étant capable de travailler
        en équipe est primordial. Savoir trouver la balance entre demander
        l'information et ainsi profiter des ressources locales et la rechercher
        par sois-même, permet un gain de temps et de savoir bien souvent nécessaire.
      `,
      icon: "",
      context: ["human"],
      style: "human",
      level: 4,
    },
    {
      name: "Proactif",
      description: `
        Tous les postes que j'ai occupés jusqu'ici demandaient beaucoup de
        proactivité. La capacité de prévenir les problèmes et prévoir les besoins est primordial.
      `,
      icon: "",
      context: ["human"],
      style: "human",
      level: 4,
    },
  ],
  languages: [
    {
      title: "Français",
      level: "Langue native",
      icon: "/assets/french.svg",
    },
    {
      title: "Anglais",
      level: "C1",
      icon: "/assets/english.svg",
    },
  ],
  experiences: [
    {
      from: new Date(2024, 6),
      to: Date.now(),
      doesNotCount: true,
      title: "Voyage / Année sabatique / Centre sportif de Leysin",
      description: `
          Certaines personnes mettent de l'argent de côté pour s'acheter une maison ou une voiture.
          Je préfère utiliser cet argent pour m'acheter du temps, faire des voyages, découvrir de nouveaux sports et hobbies.
          Pas de chômage durant cette période.
          Travail à l'heure comme animateur au centre sportif de Leysin.
        `,
      abilities: [],
    },
    {
      from: new Date(2018, 2),
      to: new Date(2024, 6),
      doesNotCount: false,
      title: "Movi+/OpenIT",
      description:
        "Plusieurs années de développement d'un logiciel spécialisé pour les transports publics en C++ (Synthese) avec des interfaces web en Angular. Puis gestion de l'infrastructure et des processus CI/CD en coopération avec les équipes de développement.",
      abilities: [
        "C++",
        "Angular",
        "React",
        "Rust",
        "Web",
        "Docker",
        "GIT",
        "Gitlab",
        "RobotFramework",
        "Travail d'équipe",
      ],
      attestation:
        "/assets/bastien-noverraz/bastien-noverraz-openit-attestation.pdf",
    },
    {
      from: new Date(2016, 6),
      to: new Date(2018, 1),
      doesNotCount: true,
      title: "Voyage",
      description: "Voyage et volontariats, en vélo, backpack, bus et voiture.",
      abilities: ["Autonomie", "Débrouillardise", "Espagnol", "Anglais"],
    },
    {
      from: new Date(2014, 4),
      to: new Date(2016, 5),
      title: "TL SA",
      description:
        "Travail au sein de l'équipe informatique des Transports publics de la région lausannoise SA pour la partie information voyageur. Logiciel libre spécialisé dans la gestion d'horaires en C++/SQL pour le backend et travail avec des intervenant·e·s externes pour le développement du site web, des paneaux d'affichage aux arrêts, dans les bus et sur l'application mobile. Au cours de ce mandat la plateforme embarquée dans les bus a été refaite afin d'être plus maintenable et flexible.",
      abilities: [
        "Gestion de projet",
        "C++",
        "Angular",
        "Web",
        "CouchDB",
        "OpenSuse",
        "Docker",
        "GIT",
        "Travail d'équipe",
        "Zabbix",
      ],
      attestation:
        "/assets/bastien-noverraz/bastien-noverraz-tl-attestation.pdf",
    },
    {
      from: new Date(2014, 4),
      to: new Date(2013, 8),
      title: "PMU",
      description:
        "Travail varié au sein de la Policlinique Médicale Universitaire en tant que civiliste, création et administration d'un système de serveurs Web virtuels pour les besoins du service informatique. Travail sur le CMS Allegro pour les RH. Création d'un site web mobile en Drupal.",
      abilities: [
        "Proxmox",
        "Apache",
        "Allegro",
        "Zabbix",
        "Observium",
        "Drupal",
        "Joomla",
        "Web",
        "MySQL",
        "Debian",
      ],
      attestation:
        "/assets/bastien-noverraz/bastien-noverraz-pmu-attestation.pdf",
    },
    {
      from: new Date(2012, 9),
      to: new Date(2013, 7),
      title: "Compassion",
      description:
        "Dans une petite équipe qu'est la branche Suisse de Compassion International en tant que civiliste, le travail consistait aussi bien au développement en Windev de l'application métier utilisée dans l'entreprise que la mise en place et gestion de serveurs physiques et virtuels.",
      abilities: [
        "Windows 7",
        "Windows Server 2008",
        "Windev",
        "ESXi",
        "Debian",
        "Archlinux",
      ],
      attestation:
        "/assets/bastien-noverraz/bastien-noverraz-compassion-attestation.pdf",
    },
    {
      from: new Date(2011, 2),
      to: new Date(2012, 6),
      title: "HEIG-VD",
      description:
        "Poste d'ingénieur assistant à la Haute École d'Ingénieurie et de Gestion du Canton de Vaud. Création d'un logiciel médical en Qt/C++, de l'écriture de la spécification avec les membres du corps médical impliqué·e·s jusqu'à une implémentation en version alpha utilisable. Ce projet continue sous le nom d'Ezechiel.",
      abilities: ["Gestion de projet", "C++", "Qt", "XML", "SQL"],
      contact: {
        name: "THOMA Yann",
        email: "yann.thoma@heig-vd.ch",
        phone: "+41245576273",
      },
      attestation:
        "/assets/bastien-noverraz/bastien-noverraz-heig-attestation.pdf",
    },
  ],
  hobbies: [
    {
      name: "Escalade",
      icon: "/assets/climbing.svg",
    },
    {
      name: "Cyclisme",
      icon: "/assets/scott.png",
    },
    {
      name: "Informatique",
      icon: "/assets/terminal.svg",
    },
  ],
  links: {
    pdf: "/assets/bastien-noverraz/bastien-noverraz.pdf",
    web: "https://nahili.github.io/",
  },
};
