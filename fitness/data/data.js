/* Harmony Fitness : données du lab de wireframes.

   Reproduit le modèle CMS de docs/cdc/07-modele-contenu.md (section 7.2).
   Règles d'affichage : docs/cdc/B3-fitness.md.

   Trois conventions, posées dans CLAUDE.md :
   - null  = donnée inconnue. Les composants affichent un placeholder visible
             entre crochets ("CHF XX.–", "[adresse]"). Jamais de valeur inventée.
   - aValider = texte rédigé mais pas encore validé par Harmony. Affiché tel
             quel avec le marqueur "à valider par Harmony".
   - Rien n'est saisi deux fois. Les clubs d'un produit se déduisent de sa
             catégorie, les clubs d'un cours se déduisent des séances, les
             clubs d'un extra sont saisis sur l'extra et nulle part ailleurs.

   Les coachs sont fictifs. Les coordonnées GPS sont au niveau de la commune,
   à remplacer par l'adresse exacte de chaque club.
*/

window.DATA = {

  /* ------------------------------------------------------------------ */
  /* Le site : ce qui change d'une verticale à l'autre dans les          */
  /* composants communs aux cinq sites (Annexe A > A.2 : barre groupe,   */
  /* header, footer, landing, actualités). Un autre site du groupe       */
  /* garde les composants et change cette fiche (revue du 2026-10-28).   */
  /* ------------------------------------------------------------------ */
  site: {
    verticale: 'fitness',            /* tag verticale des articles (B.1) */
    nom: 'Harmony Fitness',
    logo: 'harmony-fitness-logo.svg',
    /* Le mot du lieu dans les composants partagés : club pour Fitness,
       bassin pour Aqua (Annexe A, Template 1 « Lieu d'exercice »). */
    lieu: { nom: 'club', pluriel: 'clubs' },
    /* Les cinq univers de la barre groupe, dans l'ordre de B.3. Libellés
       de B.3 : « Sports de combat », jamais « Arts martiaux » (Q66). */
    groupe: [
      { id: 'harmony', nom: 'Harmony' },
      { id: 'fitness', nom: 'Fitness' },
      { id: 'maa', nom: 'Sports de combat' },
      { id: 'aqua', nom: 'École de natation' },
      { id: 'famille', nom: 'Famille' }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Référentiels : listes fermées, partagées par toutes les collections */
  /* ------------------------------------------------------------------ */
  referentiels: {

    /* B.3 > Page Tarifs > Tarifs par âge */
    tarifs: [
      { id: 'adulte', nom: 'Adulte',  mention: '',             defaut: true },
      { id: 'ado',    nom: 'Ado',     mention: '16-18 ans'  },
      { id: 'jeune',  nom: 'Jeune',   mention: '19-25 ans'  },
      { id: 'senior', nom: 'Senior',  mention: '65 ans et +' }
    ],

    /* Thème d'un article d'actualité. B.3 donne les trois sujets du flux
       Fitness, « vie des clubs, nouveaux cours, événements » : ce sont eux.
       Champ ajouté au modèle le 2026-10-22 (Hugo), il range la liste et
       se lit sur la carte. */
    themesActu: [
      { id: 'vie-des-clubs', nom: 'Vie des clubs' },
      { id: 'nouveau-cours', nom: 'Nouveau cours' },
      { id: 'evenement',     nom: 'Événement' }
    ],

    /* questions.md > Q5 */
    /* Ordre d'affichage inchangé (B.3), mais c'est "12 mois" qui est
       présélectionné : c'est l'offre que Harmony met en avant, et celle que
       les promotions d'abonnement remisent. Le défaut se lit ici, jamais
       en dur dans un composant. */
    /* 12 mois en premier : c'est le choix par défaut et celui qu'on
       conseille (Hugo, 2026-12-11). */
    engagements: [
      { id: '12mois', nom: '12 mois', defaut: true },
      { id: 'sans',   nom: 'Sans engagement' }
    ],

    /* Paiement en plusieurs fois du 12 mois (Hugo, 2026-12-11) : par
       HeyLight, sous réserve d'acceptation. Le prix par mois affiché reste
       le total / 12, la mensualité HeyLight ; la mention le dit sous le prix,
       avec le total en une fois ({total}). */
    paiementFractionne: {
      partenaire: 'HeyLight',
      fois: 12,
      mention: "En 12 fois sans frais avec HeyLight, sous réserve d'acceptation, ou {total} en une fois."
    },

    /* B.3 > Page Tarifs > trame > 4 : "plateau fitness, cours collectifs,
       aqua, séances de coaching". Les 3 cartes formule affichent ces 4
       lignes, dans cet ordre, avec "Non inclus" quand c'est le cas (Q4). */
    inclusions: [
      { id: 'plateau',  libelle: 'Plateau fitness' },
      /* format : la ligne compte les cours de ce format ouverts par la
         formule. Un cours, pas une séance. C'est ce qui sépare Essential de
         Premium quand les deux disent juste "Cours collectifs". */
      { id: 'cours',    libelle: 'Cours collectifs en salle', format: 'salle' },
      { id: 'aqua',     libelle: 'Cours aquatiques', format: 'aqua' },
      /* Ligne déduite, jamais saisie : les espaces wellness accessibles avec
         la formule sont ceux des clubs qu'elle ouvre. C'est un vrai écart
         entre Essential et Premium, et il n'apparaissait nulle part
         (Hugo, 2026-09-17). */
      { id: 'wellness', libelle: 'Espaces wellness', derive: 'wellness' },
      { id: 'coaching', libelle: 'Séances de coaching' },
      /* Ajoutée avec la formule Premium Platinum : c'est la seule chose qui la
         distingue de Premium, il faut donc que les cartes se comparent sur
         cette ligne comme sur les autres. */
      { id: 'extras',   libelle: 'Extras' },
      /* Ligne déduite du champ remboursable du produit (Hugo, 2026-12-10) :
         le comparatif dit d'un coup d'oeil quelle formule l'assurance
         rembourse. */
      { id: 'assurance', libelle: "Remboursable par l'assurance", derive: 'assurance' }
    ],

    /* questions.md > Q7, provisoires. docs/cdc/cours-collectifs.md fera foi. */
    objectifs: [
      { id: 'se-renforcer',  nom: 'Se renforcer et sculpter' },
      { id: 'se-depenser',   nom: 'Se dépenser' },
      { id: 'se-depasser',   nom: 'Se dépasser' },
      { id: 'bouger-mieux',  nom: 'Bouger mieux et soulager son dos' },
      { id: 'se-detendre',   nom: 'Se détendre' },
      { id: 'danser',        nom: 'Danser' }
    ],
    intensites: [
      { id: 'doux',    nom: 'Doux' },
      { id: 'modere',  nom: 'Modéré' },
      { id: 'intense', nom: 'Intense' }
    ],
    formats: [
      { id: 'salle',        nom: 'Salle' },
      { id: 'aqua',         nom: 'Aqua' },
      { id: 'petit-groupe', nom: 'Petit groupe' }
    ],

    /* B.3 > Cours collectifs : périmètre et pages retenues > Pages de famille.
       Une famille est une discipline à variantes. Sa page utilise le même
       gabarit qu'une fiche, avec le bloc « variantes » activé en plus.
       "coursGenerique" : l'id du cours dont la page EST la page de famille
       (Pilates et Yoga existent aussi comme séances). null quand la famille
       n'a pas de séance à son nom (Les Mills, Aqua). */
    familles: [
      { id: 'pilates',   nom: 'Pilates',   slug: 'pilates',   coursGenerique: 'pilates',
        description: 'Un travail en douceur des muscles profonds pour gagner en gainage, en posture et en souplesse. Sur tapis, avec ou sans petit matériel.' },
      { id: 'yoga',      nom: 'Yoga',      slug: 'yoga',      coursGenerique: 'yoga',
        description: 'Postures, respiration et relâchement pour gagner en mobilité et faire baisser la pression. Des séances dynamiques aux plus calmes.' },
      { id: 'les-mills', nom: 'Les Mills', slug: 'les-mills', coursGenerique: null,
        description: 'Des programmes chorégraphiés sur de la musique actuelle, renouvelés tous les trois mois : cardio, renforcement, vélo ou combat.' },
      { id: 'aqua',      nom: 'Aqua',      slug: 'aqua',      coursGenerique: null, slugAValider: true,
        description: "Des cours dans l'eau pour bouger sans choc sur les articulations, comme l'aquagym ou l'aquabike, dans nos clubs avec piscine." }
    ],

    /* B.3 > Destination des cours : « sa fiche, la page de famille avec ancre
       sur la bonne section pour une variante, la page mère pour un niveau ou
       un format ». Le traitement d'un membre de famille décide de sa
       destination, et le champ destination est résolu, pas recalculé à
       l'affichage. */
    traitements: [
      { id: 'page',            nom: 'Page dédiée' },
      { id: 'section',         nom: 'Section de la page de famille' },
      { id: 'filtre-intensite',nom: "Absorbé en filtre d'intensité" },
      { id: 'filtre-format',   nom: 'Absorbé en filtre de format' }
    ],

    /* B.3 impose une liste fermée sans la donner. Provisoire, voir Q15.
       Reconstituée depuis les mentions de B.3 (zones du plateau, espaces
       wellness, FAQ locale). */
    equipements: [
      { id: 'musculation',  nom: 'Plateau musculation', aValider: true },
      { id: 'cardio',       nom: 'Zone cardio',         aValider: true },
      { id: 'fonctionnel',  nom: 'Espace fonctionnel',  aValider: true },
      { id: 'cross',        nom: 'Cross training',      aValider: true },
      { id: 'salle-cours',  nom: 'Salle de cours',      aValider: true },
      { id: 'piscine',      nom: 'Piscine',             aValider: true, bienEtre: true },
      { id: 'sauna',        nom: 'Sauna',               aValider: true, bienEtre: true },
      { id: 'hammam',       nom: 'Hammam',              aValider: true, bienEtre: true },
      { id: 'jacuzzi',      nom: 'Jacuzzi',             aValider: true, bienEtre: true },
      { id: 'jets',         nom: 'Jets massants',       aValider: true, bienEtre: true },
      { id: 'parking',      nom: 'Parking',             aValider: true }
    ],

    jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
  },

  /* ------------------------------------------------------------------ */
  /* Catégories : B.3 > Catégories de clubs                              */
  /* couvre[] porte toute la règle d'accès. Le nombre de clubs d'une      */
  /* formule s'en déduit par comptage, il n'est jamais saisi.             */
  /* ------------------------------------------------------------------ */
  categories: [
    {
      id: 'gym',
      /* Club référent possible ou non pour les produits Fitness (champ CMS,
         Hugo, 2026-12-10). Les clubs Gym sont retirés des clubs référents
         pour le moment : la formule Gym n'est pas remboursée par les
         assurances, un prospect qui la prend pour payer moins peut payer
         plus au final. Remettre true suffit à les rendre à nouveau. */
      referent: false,
      /* Ce que la catégorie ouvre, en version courte : pastille longue
         (hero de la page club, choix du club). À valider par Harmony. */
      ouvre: 'plateau fitness en autonomie, 7 jours sur 7',
      nom: 'Gym',
      lettre: 'G',
      forme: 'triangle',
      /* Ce qui distingue Gym (Hugo, 2026-12-11) : les horaires, le 7/7,
         l'autonomie, pas de coaching, et donc le prix. « Horaires élargis »
         seul ne suffisait plus : Versoix (Essential) ouvre aussi 6h-23h. */
      promesse: "Un plateau fitness en autonomie, ouvert 7 jours sur 7 de 6h à 23h. Sans cours ni coaching, d'où un prix plus doux.",
      promesseAValider: false,
      socle: [
        'Plateau fitness en autonomie, 7 jours sur 7 de 6h à 23h',
        'Pas de cours collectifs : des Small Group Training y sont proposés en Extra'
      ],
      ligneAcces: 'Accessible avec toutes nos formules',
      couvre: ['gym'],
      etoiles: null
    },
    {
      id: 'essential',
      /* Ce que la catégorie ouvre, en version courte : pastille longue
         (hero de la page club, choix du club). À valider par Harmony. */
      ouvre: 'plateau fitness et cours collectifs en salle',
      nom: 'Essential',
      lettre: 'E',
      forme: 'carre',
      promesse: "Un club complet pour s'entraîner : plateau fitness et cours collectifs en salle.",
      promesseAValider: false,
      socle: [
        'Cours collectifs en salle'
      ],
      ligneAcces: 'Accessible dès la formule Essential',
      couvre: ['essential', 'gym'],
      etoiles: 4
    },
    {
      id: 'premium',
      /* Ce que la catégorie ouvre, en version courte : pastille longue
         (hero de la page club, choix du club). À valider par Harmony. */
      ouvre: 'plateau fitness, cours collectifs et cours aquatiques',
      nom: 'Premium',
      lettre: 'P',
      forme: 'cercle',
      promesse: "Tout pour s'entraîner, piscine comprise : plateau fitness, cours collectifs et cours aquatiques.",
      promesseAValider: false,
      socle: [
        'Cours aquatiques en piscine',
        'Cours collectifs en salle'
      ],
      ligneAcces: 'Accessible dès la formule Premium',
      couvre: ['premium', 'essential', 'gym'],
      etoiles: 5
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Clubs : B.3 > Convention de nommage des clubs (noms, slugs, catégories) */
  /* Trois champs absents volontairement, parce qu'ils se déduisent :         */
  /*  - etoiles  : découlent de la catégorie (section 7.3)                    */
  /*  - extras   : saisis sur l'Extra, qui porte ses clubs (B.3 > Fiche club) */
  /*  - coachs   : c'est le champ "lieux" du coach qui décide de la page club */
  /*               où il apparaît (B.3 > Fiche coach dans le CMS)             */
  /* ------------------------------------------------------------------ */
  clubs: [
    { id: 'blandonnet', nom: 'Blandonnet', ville: 'Blandonnet', quartier: 'Blandonnet', commune: 'Vernier', presentation: ['Harmony Blandonnet vous accueille à Vernier, dans un club au design moderne. 87 machines sur trois zones : musculation, cardio et fonctionnel.', 'Au planning : Les Mills Shapes, HIIT, Indoor Cycling, Pilates ou Hybrid Training by Harmony. Des physiothérapeutes reçoivent aussi sur place.'],
      canton: 'Genève', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJq2rv7J1kjEcRplEJLkZ90Z0',
      gps: { lat: 46.2180, lng: 6.0850 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'salle-cours', 'sauna', 'parking'],
      atouts: ['87 machines réparties sur 3 zones', 'Physiothérapeutes sur place'],
      proximite: ['meyrin', 'geneve-paquis'] },

    { id: 'geneve-eaux-vives', nom: 'Genève · Eaux-Vives', ville: 'Genève', quartier: 'Eaux-Vives', commune: 'Genève', presentation: ['Harmony Eaux-Vives est un loft sportif lumineux, à deux minutes du Jet d\'eau. Ouvert 7 jours sur 7, en plein centre de Genève.', '67 machines, un espace bien-être et une trentaine de cours par semaine, dont Les Mills Body Pump, Body Combat et RPM, Yoga et Pilates.'],
      canton: 'Genève', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJj5QgYzZljEcR0KlGgBRvmt8',
      gps: { lat: 46.2040, lng: 6.1620 },
      equipements: ['musculation', 'cardio', 'salle-cours', 'sauna'],
      atouts: ['À 2 minutes du Jet d\'eau', 'Un loft lumineux'],
      proximite: ['geneve-paquis', 'veyrier'] },

    { id: 'geneve-la-praille', nom: 'Genève · La Praille', ville: 'Genève', quartier: 'La Praille', commune: 'Carouge', presentation: ['Harmony La Praille réunit fitness, aqua et bien-être dans le centre commercial de La Praille, à Grand-Lancy.', '67 machines, une piscine, un sauna et plus de 70 cours par semaine, de l\'Aqua Bike au Body Pump. Physiothérapeutes et masseurs sur place.'],
      canton: 'Genève', categorie: 'premium', bassin: true,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJ9c-VdiJ7jEcRzngWR515s6g',
      gps: { lat: 46.1830, lng: 6.1280 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'cross', 'salle-cours', 'piscine', 'sauna', 'hammam', 'jacuzzi', 'jets', 'parking'],
      atouts: ['Piscine et espace bien-être', 'Plus de 70 cours par semaine'],
      proximite: ['veyrier', 'geneve-eaux-vives'] },

    { id: 'geneve-paquis', nom: 'Genève · Pâquis', ville: 'Genève', quartier: 'Pâquis', commune: 'Genève', presentation: ['Gym by Harmony, c\'est le fitness simple et efficace au cœur des Pâquis, ouvert tous les jours de 6h à 23h.', 'Musculation, cardio, cross training et street workout, avec du matériel récent et une équipe présente pour vous conseiller.'],
      canton: 'Genève', categorie: 'gym', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJ02aj305ljEcRvmuY4sButrc',
      gps: { lat: 46.2120, lng: 6.1480 },
      equipements: ['musculation', 'cardio', 'fonctionnel'],
      atouts: ['Ouvert 7 jours sur 7, de 6h à 23h', 'Street workout et cross training'],
      proximite: ['geneve-eaux-vives', 'blandonnet'] },

    { id: 'meyrin', nom: 'Meyrin', ville: 'Meyrin', quartier: null, commune: 'Meyrin', presentation: ['Harmony Meyrin, c\'est 1 000 m² neufs et 45 machines connectées pour suivre vos séances et vos progrès.', 'Près de 30 cours par semaine, deux espaces bien-être avec sauna et des physiothérapeutes de l\'Hôpital de la Tour sur place.'],
      canton: 'Genève', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJ1Zw1QU9jjEcRr5svqVIEeGc',
      gps: { lat: 46.2330, lng: 6.0800 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'cross', 'salle-cours', 'sauna', 'hammam', 'parking'],
      atouts: ['1 000 m² et machines connectées', 'Physiothérapie avec l\'Hôpital de la Tour'],
      soins: ['physiotherapie'],
      proximite: ['blandonnet', 'versoix'] },

    { id: 'versoix', nom: 'Versoix', ville: 'Versoix', quartier: null, commune: 'Versoix', presentation: ['Harmony Versoix est un club nouvelle génération dans un loft lumineux, ouvert tous les jours de 6h à 23h.', '81 machines connectées, un espace bien-être et des cours qu\'on ne trouve pas partout : Muay Thaï, boxe anglaise, salsa et Les Mills Grit.'],
      canton: 'Genève', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJycmIAHtmjEcR5_Um4vZnBjU',
      gps: { lat: 46.2830, lng: 6.1620 },
      equipements: ['musculation', 'cardio', 'salle-cours', 'sauna', 'parking'],
      atouts: ['Ouvert 7 jours sur 7, de 6h à 23h', '81 machines connectées'],
      soins: ['physiotherapie'],
      proximite: ['meyrin', 'gland'] },

    { id: 'veyrier', nom: 'Veyrier', ville: 'Veyrier', quartier: null, commune: 'Veyrier', presentation: ['Harmony Veyrier est un club familial au pied du Salève, avec piscine, école de natation et espace bien-être.', '89 machines et un planning qui mêle cours aquatiques et cours en salle, de l\'Aqua Palmes au Body Combat. Physiothérapeutes sur place.'],
      canton: 'Genève', categorie: 'premium', bassin: true,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJj3JCZ3dwjEcRT2bplDewJ8A',
      gps: { lat: 46.1650, lng: 6.1840 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'salle-cours', 'piscine', 'sauna', 'jacuzzi', 'parking'],
      atouts: ['Piscine et école de natation', 'Au pied du Salève, pensé pour les familles'],
      soins: ['physiotherapie'],
      proximite: ['geneve-la-praille', 'geneve-eaux-vives'] },

    { id: 'denges', nom: 'Denges', ville: 'Denges', quartier: null, commune: 'Denges', presentation: ['Harmony Denges vous accueille dans un cadre de verdure, près de Morges, avec une piscine aux deux ambiances.', 'Cours aquatiques, Body Pump, Yoga thérapeutique ou Pilates en petit groupe, école de natation, massages et physiothérapie.'],
      canton: 'Vaud', categorie: 'premium', bassin: true,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJjfDX1SUxjEcRK9e_-tE6LRU',
      gps: { lat: 46.5320, lng: 6.5350 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'cross', 'salle-cours', 'piscine', 'sauna', 'hammam', 'jets', 'parking'],
      atouts: ['Une piscine, deux ambiances', 'Dans un cadre de verdure'],
      soins: ['massage', 'physiotherapie'],
      proximite: ['gland', 'signy'] },

    { id: 'gland', nom: 'Gland', ville: 'Gland', quartier: null, commune: 'Gland', presentation: ['Harmony Gland est un loft sportif plein de lumière, à deux minutes du lac et de la plage.', '58 machines, un espace bien-être avec sauna et près de 30 cours par semaine, dont RPM, Body Pump et Yoga. Physiothérapeutes sur place.'],
      canton: 'Vaud', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJL49DL4JDjEcROHsTxqQ3D0o',
      gps: { lat: 46.4200, lng: 6.2680 },
      equipements: ['musculation', 'cardio', 'salle-cours', 'sauna', 'hammam', 'parking'],
      atouts: ['À 2 minutes du lac', 'Un loft sportif lumineux'],
      soins: ['physiotherapie'],
      proximite: ['signy', 'versoix'] },

    { id: 'signy', nom: 'Signy', ville: 'Signy', quartier: null, commune: 'Signy-Avenex', presentation: ['Harmony Signy est le club où Harmony a pris sa source, avec vue sur le lac et les Alpes.', '93 machines, trois espaces bien-être et environ 25 cours par semaine, de Body Combat à Yoga Vinyasa.'],
      canton: 'Vaud', categorie: 'essential', bassin: false,
      adresse: null, horaires: null, tel: null, email: null, whatsapp: null, googlePlaceId: 'ChIJUTdbmMJcjEcRj6MjKnJQoPM',
      gps: { lat: 46.3900, lng: 6.2260 },
      equipements: ['musculation', 'cardio', 'fonctionnel', 'salle-cours', 'sauna', 'hammam', 'parking'],
      atouts: ['Le club où Harmony est né', 'Vue sur le lac et les Alpes'],
      proximite: ['gland', 'versoix'] }
  ],

  /* Soins : B.3 > Bien-être > Massage & physiothérapie. Repris du site
     actuel (harmony.ch, relevé le 2026-10-28). Les clubs ne se saisissent
     pas ici : c'est le champ « soins » de la fiche club. Tarifs, durées et
     prise de rendez-vous en physio manquent (Q56). */
  soins: [
    { id: 'massage', nom: 'Massage', types: ['Sportif', 'Relaxant', 'Ciblé'],
      praticien: 'Gregory Galenc, masseur',
      reservation: { outil: 'OneDoc',
        url: 'https://www.onedoc.ch/fr/masseur-classique/denges/pc3ex/gregory-galenc' },
      remboursement: 'Par les assurances complémentaires, selon votre couverture. Praticien affilié ASCA et RME.' },
    { id: 'physiotherapie', nom: 'Physiothérapie', types: [],
      praticien: 'Les physiothérapeutes de l\'Hôpital de la Tour',
      partenaire: 'Hôpital de la Tour',
      reservation: null, remboursement: null }
  ],

  /* ------------------------------------------------------------------ */
  /* Remboursement par l'assurance : section 7.2 > Remboursement           */
  /* (Hugo, 2026-12-10, allégé le 2026-12-11 : on donne l'information,   */
  /* on ne s'engage pas sur un montant, le visiteur vérifie auprès de son */
  /* assurance). Une fiche unique dans le CMS. L'éligibilité se coche sur */
  /* chaque produit (champ remboursable). Textes en deux versions : 2026, */
  /* le membre paie puis se fait rembourser ; 2027, l'assurance paie sa   */
  /* part directement (à confirmer). La version active se choisit dans le */
  /* CMS. {min} et {max} sont remplacés à l'affichage, en CHF.            */
  /* ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------ */
  /* Questions fréquentes (section 7 > Question FAQ) : saisies une fois,   */
  /* reprises en FAQ contextuelle sur la page de leur thème et toutes      */
  /* ensemble sous le formulaire de contact (Hugo, 2026-12-11 : une page   */
  /* contact suffit, avec la FAQ en dessous). {seancesCoaching} est        */
  /* remplacé par le nombre de séances lu sur les formules.                */
  /* ------------------------------------------------------------------ */
  themesFaq: [
    { id: 'abonnement', nom: 'Abonnement et tarifs' },
    { id: 'clubs', nom: 'Clubs' },
    { id: 'cours', nom: 'Cours collectifs' },
    { id: 'coaching', nom: 'Coaching personnel' }
  ],
  faq: [
    { theme: 'abonnement', q: "Y a-t-il un engagement ?", r: "Vous avez le choix. Avec l'engagement 12 mois, vous payez 12 mois au prix de 10 mensualités. Sans engagement, vous payez au mois et vous pouvez arrêter quand vous voulez : le mois commencé reste dû." },
    { theme: 'abonnement', q: "Y a-t-il des frais d'inscription ?", r: "Cela dépend de la formule. Le montant est indiqué sur chaque formule, sous le prix, et certaines sont sans frais d'inscription. Les frais se paient une seule fois, à l'inscription." },
    { theme: 'abonnement', q: "Comment résilier mon abonnement ?", r: "Faites votre demande par écrit à votre club. Avec l'engagement 12 mois, l'abonnement prend fin au terme des 12 mois. Sans engagement, il s'arrête à la fin du mois en cours : un mois commencé est dû." },
    { theme: 'abonnement', q: "Puis-je mettre mon abonnement en pause ?", r: "Oui, avec l'Extra Gel de l'abonnement. Il suspend votre abonnement le temps d'un voyage ou d'une blessure, puis vous reprenez là où vous en étiez." },
    { theme: 'abonnement', q: "Mon enfant a moins de 18 ans, que faut-il ?", r: "Dès 16 ans, l'inscription est possible avec l'accord écrit d'un parent ou du représentant légal. Elle se fait au club, avec une pièce d'identité." },
    { theme: 'clubs', q: "Puis-je aller dans plusieurs clubs ?", r: "Oui, selon votre formule. Gym donne accès au club Gym, Essential aux clubs Essential et Gym, Premium à tous nos clubs." },
    { theme: 'clubs', q: "Comment changer de club référent ?", r: "Demandez-le à l'accueil de votre club. [Conditions et délai à confirmer]" },
    { theme: 'clubs', q: "Les horaires sont-ils les mêmes partout ?", r: "Non, chaque club a ses horaires. Vous les trouvez sur la page de chaque club, jours fériés compris." },
    { theme: 'cours', q: 'Faut-il réserver ?', r: "Oui, les places sont limitées. Réservez votre cours dans l'application." },
    { theme: 'cours', q: 'Faut-il un niveau particulier ?', r: "Non. Le coach propose des variantes plus simples ou plus intenses : prenez celle qui vous convient." },
    { theme: 'cours', q: 'Que faut-il apporter ?', r: "Une tenue de sport, des chaussures propres, une serviette et une bouteille d'eau. Le matériel du cours est fourni." },
    { theme: 'coaching', q: 'Je suis déjà membre : comment demander mon bilan ?', r: "À l'accueil de votre club ou dans l'application. Votre coach vous propose un créneau." },
    { theme: 'coaching', q: 'Combien de séances sont incluses ?', r: "{seancesCoaching}. Elles servent au bilan de départ puis aux points de suivi, pour faire évoluer votre programme." },
    { theme: 'coaching', q: 'Comment réserver une séance ?', r: "À l'accueil de votre club ou dans l'application, selon les disponibilités de votre coach." },
    { theme: 'coaching', q: 'Puis-je changer de coach ?', r: "Oui. Dites-le à l'accueil de votre club, l'équipe vous propose un autre coach." },
    { theme: 'coaching', q: 'Comment prendre des séances en plus ?', r: "Sur demande en club : c'est un Extra, il ne se vend pas en ligne. Demandez les tarifs à l'accueil de votre club." },
    { theme: 'coaching', q: 'Et avec la formule Gym ?', r: "La formule Gym n'inclut pas de séances de coaching. Pour en profiter, choisissez une formule Essential ou Premium." }
  ],

  /* Module « Catégories de clubs » : intro et explication du classement
     (Hugo, 2026-12-11). Les étoiles fitness-guide.ch comptent pour les
     assurances complémentaires, qui reconnaissent en général les centres
     classés dès 3 étoiles (CSS, Helsana). On donne l'information sans
     s'engager : « peut », « selon votre contrat ». */
  textesCategories: {
    intro: 'Chaque club a une catégorie. Votre formule ouvre les clubs de sa catégorie et ceux des catégories en dessous.',
    etoiles: {
      oui: 'Label fitness-guide.ch : remboursable en partie par votre assurance complémentaire',
      non: 'Sans label fitness-guide.ch : pas de remboursement par l\'assurance'
    },
    pourquoi: {
      titre: 'Des clubs référencés et labellisés',
      texte: 'Nos clubs Essential et Premium sont référencés et labellisés par fitness-guide.ch, le label de qualité des centres de fitness suisses : 4 étoiles pour Essential, 5 pour Premium. La plupart des assurances complémentaires ne participent à un abonnement que si le centre a ce label. Le montant dépend de votre contrat : renseignez-vous auprès de votre assurance avant de vous abonner.'
    }
  },

  remboursement: {
    actif: true,
    versionActive: '2026',
    min: 200,
    max: 900,
    versions: {
      '2026': {
        nom: 'Remboursement après paiement',
        infobulle: 'Votre assurance complémentaire peut rembourser une partie de votre abonnement, de {min} à {max} par an selon votre contrat. Renseignez-vous auprès d\'elle.',
        note: 'Essential, Premium et Premium Platinum peuvent être remboursés en partie par votre assurance complémentaire, de {min} à {max} par an selon votre contrat. Renseignez-vous auprès d\'elle avant de souscrire.'
      },
      '2027': {
        nom: 'Paiement direct par l\'assurance',
        infobulle: 'Votre assurance complémentaire peut payer directement une partie de votre abonnement, de {min} à {max} par an selon votre contrat. Renseignez-vous auprès d\'elle.',
        note: 'Avec certaines assurances complémentaires, une partie d\'Essential, de Premium et de Premium Platinum est payée directement par l\'assurance, de {min} à {max} par an selon votre contrat. Renseignez-vous auprès d\'elle avant de souscrire.'
      }
    },
    lienNote: 'Comment faire',
    faq: {
      q: 'Mon abonnement est-il remboursé par mon assurance ?',
      r: "Les formules Essential, Premium et Premium Platinum peuvent l'être, pas la formule Gym. Selon votre contrat d'assurance complémentaire, le remboursement va de {min} à {max} par an. Le montant dépend de votre assurance : vérifiez auprès d'elle. Pour en profiter :",
      etapes: [
        "Vérifiez dans votre contrat d'assurance complémentaire la prise en charge des abonnements de fitness.",
        'Choisissez une formule Essential, Premium ou Premium Platinum et souscrivez en ligne.',
        "Téléchargez votre attestation d'abonnement dans votre espace membre. [Point à confirmer]",
        "Envoyez-la à votre assurance, avec votre facture. Elle vous rembourse sa part."
      ]
    }
  },


  /* ------------------------------------------------------------------ */
  /* Produits : section 7.2 > Produit                                     */
  /* type formule | offre | carnet. Pas de champ club : les clubs          */
  /* accessibles découlent de la catégorie (section 7.4).                  */
  /* prix[tarif][engagement] = null quand le prix n'est pas connu.          */
  /* Prix des formules : export WooCommerce de souscription.harmony.ch,    */
  /* hors promo, relevé le 2026-10-28 (Hugo). Le prix est mensuel : le     */
  /* 12 mois se paie en une fois, il est saisi comme total / 12, le total  */
  /* affiché retombe sur le prix boutique. idMetier = ID produit boutique. */
  /* Un tarif absent de prix s'affiche au prix adulte avec la mention       */
  /* "Pas de tarif [x], prix adulte" (B.3 > Page Tarifs > Règles).          */
  /* ------------------------------------------------------------------ */
  produits: [
    {
      id: 'formule-gym', photo: 'Photo plateau musculation, ambiance libre-service', type: 'formule', nom: 'Gym', categorie: 'gym', ordre: 1,
      /* Phrase courte qui dit ce qu'est la formule, lue sur l'accueil entre
         le nom et la ligne d'accès (Hugo, 2026-10-23). Rédigée, à valider
         par Harmony (Q62). */
      accroche: 'Le plateau fitness, avec des horaires plus larges.',
      remboursable: false,
      inclus: { plateau: true, cours: false, aqua: false, coaching: false },
      prix: { adulte: { sans: 69.90, '12mois': 699 / 12 } },
      /* Frais d'inscription configurés dans la boutique, sans engagement
         seulement. Le 12 mois standard (699) est programmé mais pas en
         ligne : la boutique vend une version remisée à 599 (produit 55871). */
      fraisInscription: { sans: 49 },
      conditions: 'Engagement 12 mois ou sans engagement. Paiement mensuel par carte ou TWINT. Dès 16 ans, avec l\'accord d\'un parent avant 18 ans.',
      idMetier: { adulte: { '12mois': 42524, sans: 15961 } }
    },
    {
      id: 'formule-essential', photo: 'Photo cours collectif en salle', type: 'formule', nom: 'Essential', categorie: 'essential', ordre: 2,
      accroche: 'Le plateau fitness et les cours collectifs en salle.',
      /* Séances de coaching incluses : 4 en Essential, 6 en Premium et
         Premium Platinum (Hugo, 2026-10-28). */
      remboursable: true,
      inclus: { plateau: true, cours: true, aqua: false, coaching: '4 séances' },
      prix: {
        adulte: { sans: 119.90, '12mois': 1199 / 12 },
        ado:    { sans: 83.90,  '12mois': 839.30 / 12 },
        jeune:  { sans: 95.90,  '12mois': 959.20 / 12 },
        senior: { sans: 95.90,  '12mois': 959.20 / 12 }
      },
      conditions: 'Engagement 12 mois ou sans engagement. Paiement mensuel par carte ou TWINT. Dès 16 ans, avec l\'accord d\'un parent avant 18 ans.',
      idMetier: { adulte: { '12mois': 91, sans: 107 }, ado: { '12mois': 93, sans: 110 },
        jeune: { '12mois': 94, sans: 109 }, senior: { '12mois': 7060, sans: 7058 } }
    },
    {
      id: 'formule-premium', photo: 'Photo cours aquatique en piscine', type: 'formule', nom: 'Premium', categorie: 'premium', ordre: 3,
      accroche: 'Tout Essential, avec en plus la piscine et les cours aquatiques.',
      remboursable: true,
      inclus: { plateau: true, cours: true, aqua: true, coaching: '6 séances' },
      prix: {
        adulte: { sans: 159.90, '12mois': 1599 / 12 },
        ado:    { sans: 111.90, '12mois': 1119.30 / 12 },
        jeune:  { sans: 127.90, '12mois': 1279.20 / 12 },
        senior: { sans: 127.90, '12mois': 1279.20 / 12 }
      },
      conditions: 'Engagement 12 mois ou sans engagement. Paiement mensuel par carte ou TWINT. Dès 16 ans, avec l\'accord d\'un parent avant 18 ans.',
      idMetier: { adulte: { '12mois': 95, sans: 111 }, ado: { '12mois': 97, sans: 113 },
        jeune: { '12mois': 98, sans: 114 }, senior: { '12mois': 7061, sans: 7056 } }
    },

    /* Formule Premium Platinum, décidée par Harmony le 2026-09-15. C'est
       Premium plus les Extras inclus, et elle ne se souscrit que depuis un
       club Premium : d'où souscriptionDepuis, qui restreint la souscription
       sans toucher à l'accès.
       Le nom suit la règle posée le 2026-09-15 (Q34) : le premier mot d'une
       formule est toujours le nom d'une catégorie de club, il dit quels clubs
       la formule ouvre. Ce qui suit est le niveau. L'affichage déduit la
       coupure du nom de la catégorie, il n'y a donc pas de champ en plus. L'accès, lui, reste celui de Premium, les 10 clubs.
       inclutExtras dit que les Extras vendus en ligne sont compris dans la
       formule. Ceux vendus en club ne le sont pas : ils restent "Sur demande
       en club", c'est la règle, pas une exception écrite en dur. */
    {
      id: 'formule-platinium', photo: 'Photo espace wellness, sauna et hammam',
      type: 'formule', nom: 'Premium Platinum', categorie: 'premium', ordre: 4,
      accroche: 'Tout Premium, Extras compris.',
      souscriptionDepuis: ['premium'],
      inclutExtras: true,
      /* Remboursable comme Premium (Hugo, 2026-12-11). */
      remboursable: true,
      inclus: { plateau: true, cours: true, aqua: true, coaching: '6 séances', extras: true },
      /* Pas de tarif Ado, Jeune ni Senior en ligne (boutique, 2026-10-28) :
         la carte s'affiche au prix adulte avec « Pas de tarif [x], prix
         adulte », comme le veut la règle. La boutique l'appelle « Platinium ». */
      prix: {
        adulte: { sans: 249.90, '12mois': 2499 / 12 }
      },
      conditions: 'Engagement 12 mois ou sans engagement. Paiement mensuel par carte ou TWINT. Dès 16 ans, avec l\'accord d\'un parent avant 18 ans.',
      idMetier: { adulte: { '12mois': 99, sans: 103 } }
    },

    /* Offres Black Friday. Prix fournis par Harmony.
       dureeMois sert au calcul de "soit env. CHF X.– par mois", qui est
       toujours calculé, jamais saisi (B.3 > Page Tarifs > trame > 3). */
    {
      id: 'bf-premium', campagne: 'blackfriday-888', photo: 'Photo ambiance club, visuel de campagne', type: 'offre', nom: 'Black Friday Premium', categorie: 'premium', ordre: 1,
      duree: '7 mois', dureeMois: 7,
      inclus: { plateau: true, cours: true, aqua: true, coaching: '[X] séances' },
      prix: { adulte: { unique: 777 } },
      conditions: 'Offre réservée aux nouvelles inscriptions, pendant les dates de la campagne. Engagement 12 mois.',
      validite: { debut: '2026-11-21', fin: '2026-12-01' },
      idMetier: null
    },
    {
      id: 'bf-essential', campagne: 'blackfriday-888', photo: 'Photo ambiance club, visuel de campagne', type: 'offre', nom: 'Black Friday Essential', categorie: 'essential', ordre: 2,
      duree: '7 mois et 7 semaines', dureeMois: 8.61,
      inclus: { plateau: true, cours: true, aqua: false, coaching: '[X] séances' },
      prix: { adulte: { unique: 777 } },
      conditions: 'Offre réservée aux nouvelles inscriptions, pendant les dates de la campagne. Engagement 12 mois.',
      validite: { debut: '2026-11-21', fin: '2026-12-01' },
      idMetier: null
    },

    /* Carnets d'entrées : deux volumes, 5 et 10 entrées, dans chacune des
       trois catégories. Chaque carnet a une durée de validité, différente
       selon le volume. Volumes posés par Hugo le 2026-09-14, durées et prix
       encore inconnus, l'offre est en cours de construction (Q13, Q28).
       "duree" est le même champ que sur les offres : une durée en toutes
       lettres, affichée telle quelle. */
    { id: 'carnet-gym-5', photo: 'Photo entrée du club', type: 'carnet', nom: 'Carnet de 5 entrées Gym', categorie: 'gym', ordre: 1,
      nbEntrees: 5, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans le club Gym.', idMetier: null },
    { id: 'carnet-gym-10', photo: 'Photo entrée du club', type: 'carnet', nom: 'Carnet de 10 entrées Gym', categorie: 'gym', ordre: 2,
      nbEntrees: 10, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans le club Gym.', idMetier: null },

    { id: 'carnet-essential-5', photo: 'Photo cours collectif en salle', type: 'carnet', nom: 'Carnet de 5 entrées Essential', categorie: 'essential', ordre: 3,
      nbEntrees: 5, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans les clubs Essential et Gym.', idMetier: null },
    { id: 'carnet-essential-10', photo: 'Photo cours collectif en salle', type: 'carnet', nom: 'Carnet de 10 entrées Essential', categorie: 'essential', ordre: 4,
      nbEntrees: 10, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans les clubs Essential et Gym.', idMetier: null },

    { id: 'carnet-premium-5', photo: 'Photo cours aquatique', type: 'carnet', nom: 'Carnet de 5 entrées Premium', categorie: 'premium', ordre: 5,
      nbEntrees: 5, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans tous les clubs.', idMetier: null },
    { id: 'carnet-premium-10', photo: 'Photo cours aquatique', type: 'carnet', nom: 'Carnet de 10 entrées Premium', categorie: 'premium', ordre: 6,
      nbEntrees: 10, duree: '3 mois', prix: { adulte: { unique: null } },
      conditions: 'Valables 3 mois dans tous les clubs.', idMetier: null }
  ],

  /* ------------------------------------------------------------------ */
  /* Contact : table de routage des demandes                              */
  /*                                                                      */
  /* Le visiteur dit de quoi il s'agit et quel club le concerne. C'est le  */
  /* motif qui décide du destinataire, pas lui : demander à quelqu'un de   */
  /* choisir entre "Équipe Harmony" et dix clubs, c'est lui demander de    */
  /* connaître l'organisation d'Harmony. Le destinataire calculé est       */
  /* affiché sous le formulaire, pour qu'il n'y ait pas de surprise.       */
  /*                                                                      */
  /* La table vit ici, donc au CMS : changer le routage d'un motif est une */
  /* saisie, pas une reprise du code.                                      */
  /* Liste des motifs provisoire, à valider par Harmony (Q38).             */
  /* ------------------------------------------------------------------ */
  /* Note des avis : moyenne des dix fiches Google, calculée en direct
     (HF.google.moyenne, Hugo, 2026-11-10). Ces valeurs ne servent que si
     Google ne répond pas : relevé du 10 novembre, 4,6 sur 5 (de 4,2 à
     Veyrier à 4,9 aux Eaux-Vives), 729 avis. Elle était saisie à 4,8 le
     23 octobre. */
  avis: { note: 4.6, sur: 5, source: 'Google Maps', nombre: 729 },

  contact: {
    /* Destinataire central. Le nom est du contenu : il s'affiche. */
    central: { id: 'equipe-harmony', nom: 'Équipe Harmony', email: null },
    delai: 'Nous vous répondons au plus vite.',
    motifs: [
      { id: 'conseil',    libelle: 'Choisir ma formule ou mon abonnement', destination: 'club' },
      { id: 'club',       libelle: 'Une question sur un club : horaires, accès, planning', destination: 'club' },
      { id: 'cours',      libelle: 'Une question sur un cours ou un coach', destination: 'club' },
      { id: 'gestion',    libelle: 'Gérer mon abonnement : pause, résiliation, facture', destination: 'central' },
      { id: 'entreprise', libelle: 'Offre entreprise', destination: 'central' },
      { id: 'recrutement', libelle: 'Candidature, presse, partenariat', destination: 'central' },
      { id: 'autre',      libelle: 'Autre sujet', destination: 'central' }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Promotions : une remise sur des produits qui existent déjà            */
  /* (B.3 > Page Tarifs > Trame > 3 : "Une remise sur un produit existant  */
  /* s'affiche en pastille + prix barré sur sa carte").                    */
  /*                                                                       */
  /* À ne pas confondre avec un produit de type "offre", qui est un produit */
  /* promo dédié, avec son nom, sa durée et son prix propres. Ici on ne     */
  /* crée pas de produit : on applique un pourcentage à une liste de        */
  /* produits existants, abonnements ou carnets, indifféremment.            */
  /*                                                                       */
  /* La remise se saisit en pourcentage. Le prix remisé est calculé, jamais */
  /* saisi : un prix catalogue qui change met à jour la promo tout seul.    */
  /*                                                                       */
  /* En production, ce sont les dates de validité qui décident de la promo  */
  /* en cours. Dans le lab, c'est le sélecteur d'état qui la simule, pour   */
  /* qu'on puisse montrer les deux cas sans changer les données.           */
  /* Exemples posés par Hugo le 2026-09-14 : tous les carnets de 10 entrées */
  /* à -20%, et les abonnements Essential et Premium à -15%. Le second cas  */
  /* est un abonnement simplement remisé, sans produit dédié à la Black     */
  /* Friday. Aucune des deux n'est une vraie campagne Harmony (Q29).        */
  /* ------------------------------------------------------------------ */
  promotions: [
    {
      id: 'carnets-10',
      nom: 'Les carnets de 10 entrées à -20%',
      remise: { type: 'pourcentage', valeur: 20 },
      produits: ['carnet-gym-10', 'carnet-essential-10', 'carnet-premium-10'],
      validite: { debut: '2026-09-01', fin: '2026-09-30' },
      conditions: 'Remise valable sur les carnets achetés pendant la période de l\'offre. Non cumulable.'
    },
    {
      id: 'abos-essential-premium',
      /* La remise de rentrée réelle (Hugo, 2026-12-11 : « remplace le -15%
         par -250 CHF ») : CHF 250.– de moins sur le total du 12 mois. Elle
         renvoie à sa landing (campagne). */
      nom: 'CHF 250.– de moins sur Essential et Premium',
      remise: { type: 'montant', valeur: 250 },
      campagne: 'rentree-250',
      produits: ['formule-essential', 'formule-premium'],
      /* Tranché par Hugo le 2026-09-14, et c'est la règle pour toute promo
         d'abonnement : la remise porte sur le 12 mois, jamais sur le sans
         engagement. null vaudrait "les deux", on ne s'en sert pas ici.
         Le libellé de l'engagement se lit dans le référentiel, jamais ici. */
      engagements: ['12mois'],
      validite: { debut: '2026-08-17', fin: '2026-09-30' },
      conditions: 'Remise valable sur les nouveaux abonnements souscrits pendant la période de l\'offre. Non cumulable.'
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Extras : section 7.2 > Extra                                         */
  /* C'est ici, et nulle part ailleurs, que se saisissent les clubs où un  */
  /* extra est proposé. La fiche club, la page Tarifs et la fiche cours    */
  /* lisent cette donnée (B.3 > Fiche club dans le CMS).                   */
  /*                                                                      */
  /* Prix et inclusions donnés par Hugo le 2026-10-28 (Q27).              */
  /* prix : par mois, comme les formules. Le 12 mois se paie à l'année et  */
  /* se saisit en total / 12 ; le sans engagement est le prix mensuel. Là  */
  /* où Harmony ne donne qu'un prix annuel, le mensuel est ce prix / 10    */
  /* (Hugo, 2026-10-28).                                                  */
  /* formules : catégories des formules auxquelles l'Extra s'ajoute.       */
  /* compris : compris dans la formule qui porte inclutExtras (Premium     */
  /* Platinum), même s'il se vend en club ailleurs (Service Pressing).     */
  /* ------------------------------------------------------------------ */
  extras: [
    /* Un seul Extra pour tous les Small Group Training (Hugo, 2026-09-16).
       On n'achète pas un training à la fois : on ajoute « Small Group
       Training » à sa formule, ou on prend Premium Platinum qui l'inclut.
       Le prix se saisit donc ici, une fois, et sur aucun training.
       Les trainings eux-mêmes sont des cours de format petit groupe qui
       pointent sur cet Extra : voir cours > estExtra / extra. C'est aussi
       pour ça que « Small Group Training » ne peut pas être un training :
       c'est le nom de l'Extra qui les regroupe.
       Les clubs restent saisis ici, comme pour tout Extra ; la liste réelle
       est attendue d'Harmony (questions.md > Q27). Un club où une séance de
       Small Group Training est programmée y est ajouté d'office, plus bas. */
    { id: 'small-group-training', nom: 'Small Group Training', type: 'sgt',
      clubs: ['blandonnet', 'geneve-eaux-vives', 'geneve-la-praille', 'geneve-paquis',
              'meyrin', 'versoix', 'veyrier', 'denges', 'gland', 'signy'],
      /* CHF 300.– à l'année, CHF 50.– par mois (Hugo, 2026-10-28). */
      modeVente: 'en-ligne', prix: { '12mois': 300 / 12, sans: 50 },
      formules: ['gym', 'essential', 'premium'], compris: true,
      idMetier: null, cours: null,
      description: 'Des entraînements en petit groupe avec un coach, sur un objectif précis comme la force ou la préparation Hyrox.' },

    /* Deux services distincts, linge et pressing (Hugo, 2026-10-28, Q27) :
       « Service linge » avait été fondu dans « Service Pressing » le
       2026-09-14, il est rétabli. Linge : CHF 300.– à l'année, mensuel
       300 / 10 (Hugo). */
    { id: 'service-linge', nom: 'Service linge', type: 'service',
      clubs: ['blandonnet', 'geneve-eaux-vives', 'geneve-la-praille', 'meyrin',
              'versoix', 'veyrier', 'denges', 'gland', 'signy'],
      modeVente: 'en-ligne', prix: { '12mois': 300 / 12, sans: 300 / 10 },
      formules: ['essential', 'premium'], compris: true,
      idMetier: null, cours: null,
      description: 'Des serviettes propres à chaque visite : vous venez les mains libres et vous repartez sans linge sale.' },

    /* Sur demande en Essential et Premium, compris dans Premium Platinum
       (Hugo, 2026-10-28) : vendu en club, donc sans prix ici. */
    { id: 'service-pressing', nom: 'Service Pressing', type: 'service',
      clubs: ['blandonnet', 'geneve-eaux-vives', 'geneve-la-praille', 'meyrin',
              'versoix', 'veyrier', 'denges', 'gland', 'signy'],
      modeVente: 'en-club', prix: null,
      formules: ['essential', 'premium'], compris: true,
      idMetier: null, cours: null,
      description: 'Déposez vos vêtements au club et récupérez-les nettoyés à votre prochaine visite. Tarifs à l\'accueil.' },

    /* CHF 100.– à l'année pour Gym, Essential et Premium, mensuel 100 / 10
       (Hugo, 2026-10-28). Gym compris : il est
       donc proposé à Genève · Pâquis aussi. */
    { id: 'gel-abonnement', nom: "Gel de l'abonnement", type: 'service',
      clubs: ['blandonnet', 'geneve-eaux-vives', 'geneve-la-praille', 'geneve-paquis', 'meyrin',
              'versoix', 'veyrier', 'denges', 'gland', 'signy'],
      modeVente: 'en-ligne', prix: { '12mois': 100 / 12, sans: 100 / 10 },
      formules: ['gym', 'essential', 'premium'], compris: true,
      idMetier: null, cours: null,
      description: 'Suspendez votre abonnement le temps d\'un voyage ou d\'une blessure, puis reprenez là où vous en étiez.' },

    /* B.3 > Catégories de clubs : « Les séances en plus sont un Extra vendu
       en club uniquement. » Donc pas de prix ni de bouton. */
    { id: 'coaching-plus', nom: 'Séances de coaching en plus', type: 'service',
      clubs: ['blandonnet', 'geneve-eaux-vives', 'geneve-la-praille', 'meyrin',
              'versoix', 'veyrier', 'denges', 'gland', 'signy'],
      modeVente: 'en-club', prix: null,
      formules: ['essential', 'premium'], compris: false,
      idMetier: null, cours: null,
      description: 'Des séances avec votre coach en plus de celles comprises dans votre formule, pour aller plus loin. Sur demande au club.' }
  ],

  /* ------------------------------------------------------------------ */
  /* Cours : section 7.2 > Cours                                          */
  /*                                                                      */
  /* Mapping objectifs et familles : doc de septembre, relayé par Hugo le  */
  /* 2026-09-14. Les entrées marquées aValider sont ses propositions pour  */
  /* les trous du doc, pas des décisions.                                  */
  /*                                                                      */
  /* famille     : la discipline à variantes, ou null                      */
  /* traitement  : page | section | filtre-intensite | filtre-format       */
  /*               null quand la décision n'est pas prise                  */
  /* destination : résolue ici, jamais recalculée à l'affichage (B.3 >     */
  /*               Destination des cours)                                  */
  /*                                                                      */
  /* Un cours sans famille a toujours une page : B.3 ne décrit les cours   */
  /* sans page propre que comme des variantes de famille, et impose qu'un  */
  /* cours au planning ne soit jamais orphelin.                            */
  /*                                                                      */
  /* objectifSecondaire : le doc de septembre n'en définit aucun. Le champ */
  /* existe, il reste vide sauf sur les deux cas donnés par Hugo.          */
  /* ------------------------------------------------------------------ */
  cours: [

    /* --- Famille Pilates ------------------------------------------- */
    { id: 'pilates', nom: 'Pilates', famille: 'pilates', traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: 'bouger-mieux', objectifsAValider: true,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      /* Cours de démonstration du template fiche cours (Hugo, 2026-12-11),
         écrit à partir de harmony.ch/cours/pilates relu en entier. Champs :
         accroche (hero, une phrase), description (2 ou 3 paragraphes),
         pourQui, deroule (étapes d'une séance), benefices (titre + phrase),
         duree (minutes, absente de harmony.ch). À valider dans la base
         Notion des cours avec les autres textes. */
      texteAValider: true,
      duree: null,
      accroche: 'Un renforcement en douceur des muscles profonds, guidé par la respiration, pour un dos solide et une meilleure posture.',
      description: [
        'Le Pilates est une méthode créée au début du XXe siècle par Joseph Pilates. Chaque exercice se fait au rythme de la respiration, pour travailler à la fois la force, la souplesse et le contrôle du corps.',
        'Il cible les muscles profonds du tronc : abdominaux, bas du dos et plancher pelvien. Ce sont eux qui tiennent votre posture et votre équilibre au quotidien, et les physiothérapeutes recommandent souvent le Pilates pour prévenir les blessures ou s\'en remettre.'
      ],
      pourQui: 'Pour tous les niveaux, que vous débutiez ou que vous pratiquiez déjà. Idéal si vous voulez renforcer votre dos, améliorer votre posture ou reprendre le sport en douceur.',
      deroule: [
        { titre: 'Échauffement', texte: 'Respiration et mobilité douce pour réveiller le corps.' },
        { titre: 'Le cœur de la séance', texte: 'Des exercices allongé, assis ou debout pour les abdominaux, le dos, les fessiers et les jambes, parfois avec un anneau, un ballon ou un élastique.' },
        { titre: 'Retour au calme', texte: 'Étirements et relâchement, pour repartir détendu.' }
      ],
      benefices: [
        { titre: 'Un tronc solide', texte: 'Abdominaux, bas du dos et plancher pelvien travaillent ensemble.' },
        { titre: 'Plus de souplesse', texte: 'Des mouvements amples qui redonnent de la mobilité.' },
        { titre: 'Un corps mieux protégé', texte: 'Mieux aligné et mieux contrôlé, il se blesse moins.' }
      ] },
    /* Small Group Training, pas un cours collectif (Harmony, 2026-09-16) :
       il n'est donné qu'à Genève · La Praille, et là-bas c'est un Extra.
       Il reste membre de la famille Pilates : la famille dit la pratique,
       pas le mode d'accès. La page de famille le marque « Extra ». */
    { id: 'trx-pilates', nom: 'TRX Pilates', famille: 'pilates', traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['sofia'],
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      benefices: ['Ut enim ad minim veniam', 'Quis nostrud exercitation', 'Ullamco laboris nisi'] },
    { id: 'pilates-gym-dos', nom: 'Pilates Gym Dos', famille: 'pilates', traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      benefices: ['Duis aute irure dolor', 'In reprehenderit in voluptate', 'Velit esse cillum dolore'] },
    { id: 'swiss-ball-pilates', nom: 'Swiss Ball Pilates', famille: 'pilates', traitement: 'section',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.',
      benefices: [] },
    { id: 'pilates-stretching', nom: 'Pilates Stretching', famille: 'pilates', traitement: 'section',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.',
      benefices: [] },
    { id: 'pilates-avance', nom: 'Pilates Avancé', famille: 'pilates', traitement: 'filtre-intensite',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'], description: '', benefices: [] },
    { id: 'pilates-privilege', nom: 'Pilates Privilège', famille: 'pilates', traitement: 'filtre-format',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'petit-groupe', estExtra: false, extra: null,
      coachs: ['sofia'], description: '', benefices: [] },

    /* --- Famille Yoga ---------------------------------------------- */
    /* traitement null : page ou section n'est pas tranché pour ces
       variantes, voir questions.md > Q24. */
    { id: 'yoga', nom: 'Yoga', famille: 'yoga', traitement: 'page',
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia', 'nadia'],
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
      benefices: ['Nemo enim ipsam voluptatem', 'Quia voluptas sit aspernatur', 'Aut odit aut fugit'] },
    { id: 'hatha-yoga', nom: 'Hatha Yoga', famille: 'yoga', traitement: null,
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit.',
      benefices: [] },
    { id: 'yin-yoga', nom: 'Yin Yoga', famille: 'yoga', traitement: null,
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.',
      benefices: [] },
    { id: 'yoga-vinyasa', nom: 'Yoga Vinyasa', famille: 'yoga', traitement: null,
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
      benefices: [] },
    { id: 'air-yoga', nom: 'Air Yoga', famille: 'yoga', traitement: null,
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.',
      benefices: [] },
    { id: 'yoga-dos', nom: 'Yoga Dos', famille: 'yoga', traitement: null,
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Et harum quidem rerum facilis est et expedita distinctio, nam libero tempore cum soluta.',
      benefices: [] },

    /* --- Famille Les Mills ------------------------------------------ */
    /* « Presque tous les formats Les Mills ont du trafic, donc ce sera
       quasiment une page de liens, avec peu ou pas de sections. » */
    { id: 'les-mills-body-pump', nom: 'Les Mills Body Pump', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['marc', 'lea'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      benefices: ['Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit', 'Sed do eiusmod tempor'] },
    { id: 'les-mills-body-attack', nom: 'Les Mills Body Attack', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['karim'],
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
      benefices: ['Ut enim ad minim veniam', 'Quis nostrud exercitation', 'Ullamco laboris nisi'] },
    { id: 'les-mills-body-balance', nom: 'Les Mills Body Balance', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-detendre', objectifSecondaire: 'bouger-mieux', objectifsAValider: true,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia', 'lea'],
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.',
      benefices: ['Duis aute irure dolor', 'In reprehenderit in voluptate', 'Velit esse cillum'] },
    { id: 'les-mills-body-combat', nom: 'Les Mills Body Combat', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null, objectifsAValider: true,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['karim'],
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.',
      benefices: ['Excepteur sint occaecat', 'Cupidatat non proident', 'Sunt in culpa qui officia'] },
    { id: 'les-mills-rpm', nom: 'Les Mills RPM', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['marc', 'karim'],
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      benefices: ['Sed ut perspiciatis unde', 'Omnis iste natus error', 'Sit voluptatem accusantium'] },
    { id: 'les-mills-core', nom: 'Les Mills Core', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      benefices: ['Nemo enim ipsam voluptatem', 'Quia voluptas sit', 'Aspernatur aut odit'] },
    /* Shapes est un cours inspiré de la barre classique : ballet, Pilates et
       yoga mêlés, pour sculpter, gainer et tenir la posture. Il vise donc
       « Se renforcer et sculpter », et « Bouger mieux » en second. Pas
       « Danser » : il n'y a pas de chorégraphie à apprendre, et quelqu'un qui
       cherche à danser attend Zumba ou Salsa (Hugo, 2026-09-16, Q26). */
    /* `enAvant` : l'éditeur tient ce cours en tête des « cours en avant »
       de l'accueil. Facultatif : sans drapeau, l'accueil prend les cours
       les plus programmés (Hugo, 2026-10-22). Posé ici sur le cours qui
       vient de sortir, c'est l'usage attendu. */
    { id: 'les-mills-shapes', nom: 'Les Mills Shapes', famille: 'les-mills', traitement: 'page', enAvant: true,
      objectifPrincipal: 'se-renforcer', objectifSecondaire: 'bouger-mieux',
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur.',
      benefices: [] },
    { id: 'les-mills-ceremony-hyrox', nom: 'Les Mills Ceremony Hyrox', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-depasser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas'],
      description: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil.',
      benefices: ['Quis autem vel eum iure', 'Reprehenderit qui in ea', 'Voluptate velit esse'] },
    { id: 'les-mills-grit', nom: 'Les Mills Grit', famille: 'les-mills', traitement: 'page',
      objectifPrincipal: 'se-depasser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas', 'karim'],
      description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.',
      benefices: ['At vero eos et accusamus', 'Et iusto odio dignissimos', 'Ducimus qui blanditiis'] },

    /* --- Famille Aqua ------------------------------------------------ */
    { id: 'aqua-gym', nom: 'Aqua Gym', famille: 'aqua', traitement: null,
      objectifPrincipal: 'se-depenser', objectifSecondaire: null, objectifsAValider: true,
      intensite: 'doux', format: 'aqua', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Et harum quidem rerum facilis est et expedita distinctio, nam libero tempore.',
      benefices: [] },
    { id: 'aqua-bike', nom: 'Aqua Bike', famille: 'aqua', traitement: null,
      objectifPrincipal: 'se-depenser', objectifSecondaire: null, objectifsAValider: true,
      intensite: 'modere', format: 'aqua', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime.',
      benefices: [] },
    { id: 'aqua-zumba', nom: 'Aqua Zumba', famille: 'aqua', traitement: null,
      objectifPrincipal: 'danser', objectifSecondaire: null,
      intensite: 'modere', format: 'aqua', estExtra: false, extra: null,
      coachs: ['nadia', 'lea'],
      description: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe.',
      benefices: [] },
    { id: 'aqua-jogger', nom: 'Aqua Jogger', famille: 'aqua', traitement: null,
      objectifPrincipal: 'se-depenser', objectifSecondaire: null, objectifsAValider: true,
      intensite: 'modere', format: 'aqua', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus.',
      benefices: [] },

    /* --- Fiches sans famille ---------------------------------------- */
    { id: 'caf', nom: 'CAF', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
      benefices: ['Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit', 'Sed do eiusmod tempor'] },
    { id: 'total-sculpt', nom: 'Total Sculpt', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea', 'marc'],
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
      benefices: ['Ut enim ad minim veniam', 'Quis nostrud exercitation', 'Ullamco laboris nisi'] },
    { id: 'cardio-sculpt', nom: 'Cardio Sculpt', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['marc'],
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      benefices: ['Duis aute irure dolor', 'In reprehenderit', 'Voluptate velit esse'] },
    { id: 'core-training', nom: 'Core Training', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas'],
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      benefices: ['Excepteur sint occaecat', 'Cupidatat non proident', 'Sunt in culpa'] },
    { id: 'abdos-flash', nom: 'Abdos Flash', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.',
      benefices: ['Sed ut perspiciatis', 'Unde omnis iste natus', 'Error sit voluptatem'] },
    { id: 'hiit', nom: 'HIIT', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas', 'lea'],
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      benefices: ['Nemo enim ipsam', 'Quia voluptas sit', 'Aspernatur aut odit'] },
    { id: 'circuit-training', nom: 'Circuit Training', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas'],
      description: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur.',
      benefices: ['Neque porro quisquam', 'Est qui dolorem ipsum', 'Quia dolor sit amet'] },
    /* Cross Training existe sous trois formes, et les trois sont justes
       (client, 2026-09-16, Q42) : une zone du plateau qu'on utilise en
       autonomie, ce cours collectif encadré par un coach, et un Small Group
       Training à Genève · Pâquis. La zone vit sur la page Plateau fitness,
       les deux cours se partagent une seule fiche : un format n'est jamais
       une page, c'est un filtre (B.3). */
    { id: 'cross-training', nom: 'Cross Training', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas', 'karim'],
      description: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam.',
      benefices: ['Quis autem vel eum iure', 'Reprehenderit qui in ea', 'Voluptate velit esse'] },
    { id: 'indoor-cycling', nom: 'Indoor Cycling', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['marc', 'karim'],
      description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.',
      benefices: ['At vero eos et accusamus', 'Et iusto odio', 'Dignissimos ducimus'] },
    { id: 'step', nom: 'Step', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Et harum quidem rerum facilis est et expedita distinctio nam libero tempore.',
      benefices: ['Et harum quidem rerum', 'Facilis est et expedita', 'Distinctio nam libero'] },
    { id: 'core-bike', nom: 'Core Bike', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['marc'],
      description: 'Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id.',
      benefices: ['Cum soluta nobis', 'Est eligendi optio', 'Cumque nihil impedit'] },
    { id: 'hybrid-training', nom: 'Hybrid Training by Harmony', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depasser', objectifSecondaire: null,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['thomas', 'marc'],
      description: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus.',
      benefices: ['Temporibus autem', 'Quibusdam et aut officiis', 'Debitis aut rerum'] },
    { id: 'stretching', nom: 'Stretching', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Itaque earum rerum hic tenetur a sapiente delectus ut aut reiciendis.',
      benefices: ['Itaque earum rerum', 'Hic tenetur a sapiente', 'Delectus ut aut'] },
    { id: 'mobilite-stretching', nom: 'Mobilité Stretching', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      benefices: [] },
    { id: 'gym-douce', nom: 'Gym Douce', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      benefices: [] },
    { id: 'gym-douce-dos', nom: 'Gym Douce Dos', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
      benefices: [] },
    { id: 'move-and-mind', nom: 'Move & Mind', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.',
      benefices: [] },
    { id: 'cours-zen', nom: 'Cours Zen', famille: null, traitement: 'page',
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['nadia'],
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.',
      benefices: [] },
    { id: 'sophrologie-stretching', nom: 'Sophrologie Stretching', famille: null, traitement: 'page',
      objectifPrincipal: 'se-detendre', objectifSecondaire: null,
      intensite: 'doux', format: 'salle', estExtra: false, extra: null,
      coachs: ['sofia'],
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.',
      benefices: [] },
    { id: 'zumba', nom: 'Zumba', famille: null, traitement: 'page',
      objectifPrincipal: 'danser', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci.',
      benefices: ['Neque porro quisquam est', 'Qui dolorem ipsum quia', 'Dolor sit amet'] },
    { id: 'salsa', nom: 'Salsa', famille: null, traitement: 'page',
      objectifPrincipal: 'danser', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse.',
      benefices: [] },
    { id: 'all-styles-dance', nom: 'All Styles Dance', famille: null, traitement: 'page',
      objectifPrincipal: 'danser', objectifSecondaire: null,
      intensite: 'modere', format: 'salle', estExtra: false, extra: null,
      coachs: ['lea'],
      description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.',
      benefices: [] },
    { id: 'boxe', nom: 'Boxe', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null, objectifsAValider: true,
      intensite: 'intense', format: 'salle', estExtra: false, extra: null,
      coachs: ['karim'],
      description: 'Et harum quidem rerum facilis est et expedita distinctio nam libero.',
      benefices: [] },

    /* --- Small Group Training : un Extra, pas un cours inclus --------- */
    /* Les deux entrées ci-dessous sont des Small Group Training. Elles n'ont
       pas de prix à elles : elles pointent toutes les deux sur l'unique
       Extra « Small Group Training », qui porte le prix et les clubs. */
    /* Même nom et même fiche que le cours collectif Cross Training : c'est
       la même pratique, en petit groupe et payante ici. memeFicheQue évite
       deux pages pour un seul nom, qui se cannibaliseraient au référencement
       et sèmeraient le doute. Ce qui distingue les deux, c'est le club où la
       séance est donnée : le planning marque « Extra » à Pâquis et rien
       ailleurs. */
    { id: 'cross-training-sgt', nom: 'Cross Training', famille: null, traitement: 'page',
      memeFicheQue: 'cross-training',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['thomas', 'karim'],
      description: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam.',
      benefices: ['Quis autem vel eum iure', 'Reprehenderit qui in ea', 'Voluptate velit esse'] },

    /* Hyrox est une licence, pas un produit. Harmony l'utilise pour deux
       choses distinctes : un cours collectif, « Les Mills Ceremony Hyrox »,
       et ce Small Group Training, « Ceremony Hyrox Max ». Le nom de la
       licence seul ne désigne rien et ne doit apparaître nulle part comme
       nom de produit (client, 2026-09-16, Q42). */
    /* HIIT existe sous les deux formes : cours collectif inclus à Meyrin,
       Blandonnet, Eaux-Vives et Signy, Small Group Training payant à
       Genève · La Praille (Harmony, 2026-09-16). Même fiche pour les deux,
       comme Cross Training : c'est la même pratique, ce qui change est le
       club. Le tableau « Où le pratiquer » marque « Extra » là où elle l'est. */
    { id: 'hiit-sgt', nom: 'HIIT', famille: null, traitement: 'page',
      memeFicheQue: 'hiit',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['thomas'],
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      benefices: ['Nemo enim ipsam', 'Quia voluptas sit', 'Aspernatur aut odit'] },

    /* Deux Small Group Training qui n'existent qu'à Genève · La Praille et
       n'ont pas d'équivalent en cours collectif (Harmony, 2026-09-16). */
    { id: 'hiit-boxing', nom: 'HIIT Boxing', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depenser', objectifSecondaire: null,
      intensite: 'intense', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['thomas'],
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      benefices: ['Sed ut perspiciatis', 'Unde omnis iste', 'Natus error sit'] },

    /* Nom écrit « Flow » et non « FLOW » : on ne crie pas un nom de cours,
       comme on écrit « Gym » et non « GYM ». À confirmer si c'est une marque
       déposée qui impose ses capitales (questions.md > Q44). */
    { id: 'flow', nom: 'Flow', famille: null, traitement: 'page',
      objectifPrincipal: 'bouger-mieux', objectifSecondaire: 'se-detendre',
      intensite: 'modere', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['sofia'],
      description: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit.',
      benefices: ['Neque porro quisquam', 'Est qui dolorem', 'Ipsum quia dolor'] },

    /* Small Group Training de remplissage, en attendant la liste d'Harmony
       (Hugo, 2026-09-16, Q27). Donné partout sauf à Genève · Pâquis, pour
       qu'un club au moins montre une offre différente des autres. Son nom
       est un placeholder assumé : il part le jour où Harmony donne le vrai. */
    { id: 'lorem-ipsum', nom: 'Lorem Ipsum', famille: null, traitement: 'page',
      objectifPrincipal: 'se-renforcer', objectifSecondaire: null,
      intensite: 'modere', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['lea', 'thomas'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      benefices: ['Ut enim ad minim veniam', 'Quis nostrud exercitation', 'Ullamco laboris nisi'] },

    { id: 'ceremony-hyrox-max', nom: 'Ceremony Hyrox Max', famille: null, traitement: 'page',
      objectifPrincipal: 'se-depasser', objectifSecondaire: null,
      intensite: 'intense', format: 'petit-groupe', estExtra: true, extra: 'small-group-training',
      coachs: ['thomas'],
      description: 'Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.',
      benefices: ['Cum soluta nobis', 'Est eligendi optio', 'Cumque nihil impedit'] }
  ],

  /* ------------------------------------------------------------------ */
  /* Coachs : section 7.2, fiche détaillée en B.3 > Fiche coach dans le CMS */
  /* Personnes fictives. Prénom seul, 3 badges maximum. Mini bio           */
  /* facultative (180 signes maximum) : Marc et Karim n'en ont pas.        */
  /* ------------------------------------------------------------------ */
  coachs: [
    { id: 'lea', prenom: 'Léa', photo: 'Portrait coach',
      badges: ['Les Mills', 'Small Group Training'], verticales: ['fitness'],
      lieux: ['blandonnet', 'meyrin', 'gland'], coachingPersonnel: true,
      bio: 'Ancienne gymnaste, Léa donne des cours Les Mills depuis huit ans. Elle aime les séances qui bougent et les membres qui reviennent la semaine suivante.' },
    { id: 'marc', prenom: 'Marc', photo: 'Portrait coach',
      badges: ['Les Mills'], verticales: ['fitness'],
      lieux: ['blandonnet', 'geneve-eaux-vives', 'signy'], coachingPersonnel: false,
      bio: '' },
    { id: 'sofia', prenom: 'Sofia', photo: 'Portrait coach',
      badges: ['Yoga', 'Pilates'], verticales: ['fitness'],
      lieux: ['geneve-eaux-vives', 'geneve-la-praille', 'veyrier'], coachingPersonnel: true,
      bio: 'Professeure de yoga et de Pilates, Sofia travaille la posture et la respiration. Ses cours conviennent aussi à celles et ceux qui débutent.' },
    { id: 'nadia', prenom: 'Nadia', photo: 'Portrait coach',
      badges: ['Aqua', 'Yoga'], verticales: ['fitness', 'aqua'],
      lieux: ['geneve-la-praille', 'veyrier', 'denges'], coachingPersonnel: false,
      bio: 'Nadia vient de la natation. Elle anime les cours aquatiques et le yoga, pour bouger sans forcer sur les articulations.' },
    { id: 'thomas', prenom: 'Thomas', photo: 'Portrait coach',
      badges: ['Small Group Training', 'Coach personnel'], verticales: ['fitness'],
      lieux: ['geneve-paquis', 'geneve-la-praille', 'meyrin'], coachingPersonnel: true,
      bio: 'Préparateur physique, Thomas aide chacun à fixer un objectif et à s\'y tenir, en petit groupe comme en séance individuelle.' },
    { id: 'karim', prenom: 'Karim', photo: 'Portrait coach',
      badges: ['Les Mills', 'Coach personnel'], verticales: ['fitness'],
      lieux: ['meyrin', 'versoix', 'denges'], coachingPersonnel: true,
      bio: '' }
  ],

  /* ------------------------------------------------------------------ */
  /* Séances : section 7.2 > Club > champ "séances"                       */
  /* Planning type saisi au CMS. Un club Gym n'a que des Small Group       */
  /* Training. Le format aqua n'existe que dans les clubs Premium.         */
  /* ------------------------------------------------------------------ */
  seances: [
    /* Cross Training : un club le propose soit en cours collectif inclus,
       soit en Small Group Training payant, jamais les deux (client,
       2026-09-16). Aujourd'hui Versoix en cours collectif, Genève · La
       Praille et Genève · Pâquis en Small Group Training. Les autres clubs
       n'en proposent pas encore. */
    { club: 'versoix', jour: 'mardi',    heure: '18:30', duree: 45, cours: 'cross-training' },
    { club: 'versoix', jour: 'vendredi', heure: '12:15', duree: 45, cours: 'cross-training' },

    /* Genève · La Praille : les six Small Group Training donnés par Harmony
       le 2026-09-16. Deux d'entre eux étaient saisis en cours collectif par
       erreur : TRX Pilates, qui n'existe qu'ici et devient un Extra partout
       où il est donné, et HIIT, qui reste un cours collectif dans les quatre
       autres clubs et n'est un Extra qu'ici. */
    { club: 'geneve-la-praille', jour: 'lundi',     heure: '18:30', duree: 60, cours: 'trx-pilates' },
    { club: 'geneve-la-praille', jour: 'mardi',     heure: '12:15', duree: 45, cours: 'cross-training-sgt' },
    { club: 'geneve-la-praille', jour: 'mercredi',  heure: '07:15', duree: 45, cours: 'flow' },
    { club: 'geneve-la-praille', jour: 'mercredi',  heure: '18:00', duree: 45, cours: 'hiit-boxing' },
    { club: 'geneve-la-praille', jour: 'jeudi',     heure: '12:15', duree: 60, cours: 'ceremony-hyrox-max' },
    { club: 'geneve-la-praille', jour: 'jeudi',     heure: '18:00', duree: 45, cours: 'cross-training-sgt' },
    { club: 'geneve-la-praille', jour: 'vendredi',  heure: '12:15', duree: 45, cours: 'hiit-sgt' },
    { club: 'geneve-la-praille', jour: 'samedi',    heure: '09:00', duree: 60, cours: 'ceremony-hyrox-max' },
    { club: 'geneve-la-praille', jour: 'samedi',    heure: '11:15', duree: 45, cours: 'flow' },
    /* Genève · Pâquis, club Gym : uniquement des Small Group Training.
       Planning donné par le client le 2026-09-16. */
    { club: 'geneve-paquis', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'cross-training-sgt' },
    { club: 'geneve-paquis', jour: 'jeudi',    heure: '18:30', duree: 45, cours: 'cross-training-sgt' },
    { club: 'geneve-paquis', jour: 'vendredi', heure: '12:15', duree: 45, cours: 'cross-training-sgt' },

    /* Lorem Ipsum : tous les clubs sauf Genève · Pâquis. Les clubs de
       l'Extra Small Group Training se complètent d'eux-mêmes à partir d'ici. */
    { club: 'blandonnet',        jour: 'lundi',    heure: '12:15', duree: 45, cours: 'lorem-ipsum' },
    { club: 'blandonnet',        jour: 'jeudi',    heure: '18:30', duree: 45, cours: 'lorem-ipsum' },
    { club: 'geneve-eaux-vives', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'lorem-ipsum' },
    { club: 'geneve-eaux-vives', jour: 'vendredi', heure: '18:00', duree: 45, cours: 'lorem-ipsum' },
    { club: 'meyrin',            jour: 'mercredi', heure: '12:15', duree: 45, cours: 'lorem-ipsum' },
    { club: 'meyrin',            jour: 'vendredi', heure: '07:15', duree: 45, cours: 'lorem-ipsum' },
    { club: 'versoix',           jour: 'lundi',    heure: '18:30', duree: 45, cours: 'lorem-ipsum' },
    { club: 'veyrier',           jour: 'mardi',    heure: '18:30', duree: 45, cours: 'lorem-ipsum' },
    { club: 'veyrier',           jour: 'samedi',   heure: '10:00', duree: 45, cours: 'lorem-ipsum' },
    { club: 'denges',            jour: 'jeudi',    heure: '12:15', duree: 45, cours: 'lorem-ipsum' },
    { club: 'gland',             jour: 'lundi',    heure: '19:00', duree: 45, cours: 'lorem-ipsum' },
    { club: 'signy',             jour: 'mercredi', heure: '18:30', duree: 45, cours: 'lorem-ipsum' },

    { club: 'meyrin', jour: 'lundi',    heure: '12:15', duree: 45, cours: 'les-mills-body-pump' },
    { club: 'meyrin', jour: 'lundi',    heure: '19:00', duree: 55, cours: 'hiit' },
    { club: 'meyrin', jour: 'mardi',    heure: '09:30', duree: 60, cours: 'yoga' },
    { club: 'meyrin', jour: 'mardi',    heure: '18:30', duree: 60, cours: 'pilates' },
    { club: 'meyrin', jour: 'mercredi', heure: '18:30', duree: 50, cours: 'les-mills-rpm' },
    { club: 'meyrin', jour: 'jeudi',    heure: '19:00', duree: 60, cours: 'yoga-dos' },
    { club: 'meyrin', jour: 'vendredi', heure: '18:00', duree: 60, cours: 'zumba' },
    { club: 'meyrin', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'ceremony-hyrox-max' },
    { club: 'meyrin', jour: 'samedi',   heure: '11:15', duree: 60, cours: 'hybrid-training' },

    { club: 'geneve-la-praille', jour: 'lundi',    heure: '07:00', duree: 45, cours: 'aqua-bike' },
    { club: 'geneve-la-praille', jour: 'lundi',    heure: '12:15', duree: 45, cours: 'les-mills-body-pump' },
    { club: 'geneve-la-praille', jour: 'mardi',    heure: '10:00', duree: 45, cours: 'aqua-gym' },
    { club: 'geneve-la-praille', jour: 'mardi',    heure: '18:30', duree: 60, cours: 'yoga-vinyasa' },
    { club: 'geneve-la-praille', jour: 'mercredi', heure: '12:15', duree: 45, cours: 'pilates' },
    { club: 'geneve-la-praille', jour: 'mercredi', heure: '19:00', duree: 45, cours: 'aqua-zumba' },
    { club: 'geneve-la-praille', jour: 'jeudi',    heure: '19:00', duree: 55, cours: 'les-mills-body-combat' },
    { club: 'geneve-la-praille', jour: 'vendredi', heure: '18:30', duree: 60, cours: 'les-mills-body-balance' },
    { club: 'geneve-la-praille', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'hybrid-training' },

    { club: 'blandonnet', jour: 'lundi',    heure: '12:15', duree: 45, cours: 'hiit' },
    { club: 'blandonnet', jour: 'lundi',    heure: '18:30', duree: 60, cours: 'swiss-ball-pilates' },
    { club: 'blandonnet', jour: 'mardi',    heure: '18:30', duree: 60, cours: 'pilates' },
    { club: 'blandonnet', jour: 'mercredi', heure: '19:00', duree: 50, cours: 'indoor-cycling' },
    { club: 'blandonnet', jour: 'jeudi',    heure: '12:15', duree: 45, cours: 'les-mills-body-pump' },
    { club: 'blandonnet', jour: 'vendredi', heure: '12:15', duree: 30, cours: 'abdos-flash' },
    { club: 'blandonnet', jour: 'samedi',   heure: '10:30', duree: 60, cours: 'zumba' },

    { club: 'geneve-eaux-vives', jour: 'lundi',    heure: '18:30', duree: 60, cours: 'hatha-yoga' },
    { club: 'geneve-eaux-vives', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'les-mills-body-pump' },
    { club: 'geneve-eaux-vives', jour: 'mercredi', heure: '19:00', duree: 55, cours: 'pilates-avance' },
    { club: 'geneve-eaux-vives', jour: 'jeudi',    heure: '12:15', duree: 45, cours: 'caf' },
    { club: 'geneve-eaux-vives', jour: 'jeudi',    heure: '19:00', duree: 60, cours: 'yin-yoga' },
    { club: 'geneve-eaux-vives', jour: 'vendredi', heure: '12:15', duree: 45, cours: 'hiit' },
    { club: 'geneve-eaux-vives', jour: 'samedi',   heure: '11:00', duree: 60, cours: 'salsa' },

    { club: 'versoix', jour: 'lundi',    heure: '19:00', duree: 50, cours: 'indoor-cycling' },
    { club: 'versoix', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'stretching' },
    { club: 'versoix', jour: 'mercredi', heure: '12:15', duree: 45, cours: 'les-mills-body-combat' },
    { club: 'versoix', jour: 'jeudi',    heure: '18:30', duree: 60, cours: 'gym-douce' },
    { club: 'versoix', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'zumba' },

    { club: 'veyrier', jour: 'lundi',    heure: '10:00', duree: 45, cours: 'aqua-gym' },
    { club: 'veyrier', jour: 'mardi',    heure: '18:30', duree: 60, cours: 'yoga' },
    { club: 'veyrier', jour: 'mercredi', heure: '07:00', duree: 45, cours: 'aqua-bike' },
    { club: 'veyrier', jour: 'mercredi', heure: '19:00', duree: 45, cours: 'aqua-jogger' },
    { club: 'veyrier', jour: 'jeudi',    heure: '12:15', duree: 45, cours: 'les-mills-core' },
    { club: 'veyrier', jour: 'vendredi', heure: '18:00', duree: 60, cours: 'pilates-privilege' },
    { club: 'veyrier', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'air-yoga' },

    { club: 'denges', jour: 'lundi',    heure: '18:30', duree: 60, cours: 'pilates-gym-dos' },
    { club: 'denges', jour: 'mardi',    heure: '10:00', duree: 45, cours: 'aqua-gym' },
    { club: 'denges', jour: 'mercredi', heure: '18:30', duree: 55, cours: 'les-mills-body-attack' },
    { club: 'denges', jour: 'jeudi',    heure: '07:00', duree: 45, cours: 'aqua-bike' },
    { club: 'denges', jour: 'jeudi',    heure: '19:00', duree: 45, cours: 'les-mills-grit' },
    { club: 'denges', jour: 'vendredi', heure: '12:15', duree: 45, cours: 'circuit-training' },
    { club: 'denges', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'hybrid-training' },

    { club: 'gland', jour: 'lundi',    heure: '18:30', duree: 60, cours: 'zumba' },
    { club: 'gland', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'core-training' },
    { club: 'gland', jour: 'mercredi', heure: '12:15', duree: 45, cours: 'les-mills-body-pump' },
    { club: 'gland', jour: 'jeudi',    heure: '18:30', duree: 60, cours: 'pilates-stretching' },
    { club: 'gland', jour: 'vendredi', heure: '19:00', duree: 50, cours: 'core-bike' },

    { club: 'signy', jour: 'mardi',    heure: '12:15', duree: 45, cours: 'hiit' },
    { club: 'signy', jour: 'mercredi', heure: '19:00', duree: 45, cours: 'step' },
    { club: 'signy', jour: 'jeudi',    heure: '18:30', duree: 60, cours: 'pilates' },
    { club: 'signy', jour: 'vendredi', heure: '12:15', duree: 45, cours: 'total-sculpt' },
    { club: 'signy', jour: 'samedi',   heure: '10:00', duree: 60, cours: 'les-mills-body-pump' },

    /* Séances ajoutées le 2026-09-15 pour les 10 cours qui n'en avaient
       aucune : un cours sans séance est un cours que personne ne peut
       suivre, et il manquait aux filtres comme aux comptages. Planning de
       démonstration, à remplacer par le vrai planning. Jamais dans un club
       Gym : ces clubs n'ont pas de cours collectifs. */
    { club: 'geneve-eaux-vives', jour: 'lundi', heure: '18:00', duree: 55, cours: 'all-styles-dance' },
    { club: 'veyrier', jour: 'mercredi', heure: '18:00', duree: 55, cours: 'all-styles-dance' },
    { club: 'denges', jour: 'vendredi', heure: '10:00', duree: 55, cours: 'all-styles-dance' },
    { club: 'blandonnet', jour: 'lundi', heure: '19:00', duree: 45, cours: 'boxe' },
    { club: 'versoix', jour: 'mercredi', heure: '18:30', duree: 45, cours: 'boxe' },
    { club: 'signy', jour: 'vendredi', heure: '18:30', duree: 45, cours: 'boxe' },
    { club: 'geneve-eaux-vives', jour: 'lundi', heure: '12:15', duree: 55, cours: 'cardio-sculpt' },
    { club: 'veyrier', jour: 'mercredi', heure: '10:00', duree: 55, cours: 'cardio-sculpt' },
    { club: 'denges', jour: 'vendredi', heure: '18:00', duree: 55, cours: 'cardio-sculpt' },
    { club: 'blandonnet', jour: 'lundi', heure: '10:30', duree: 55, cours: 'cours-zen' },
    { club: 'versoix', jour: 'mercredi', heure: '10:30', duree: 55, cours: 'cours-zen' },
    { club: 'signy', jour: 'vendredi', heure: '10:30', duree: 55, cours: 'cours-zen' },
    { club: 'geneve-la-praille', jour: 'lundi', heure: '10:30', duree: 55, cours: 'gym-douce-dos' },
    { club: 'meyrin', jour: 'mercredi', heure: '09:30', duree: 55, cours: 'gym-douce-dos' },
    { club: 'gland', jour: 'vendredi', heure: '12:15', duree: 55, cours: 'gym-douce-dos' },
    { club: 'geneve-la-praille', jour: 'lundi', heure: '19:00', duree: 45, cours: 'les-mills-ceremony-hyrox' },
    { club: 'meyrin', jour: 'mercredi', heure: '19:00', duree: 45, cours: 'les-mills-ceremony-hyrox' },
    { club: 'gland', jour: 'vendredi', heure: '18:30', duree: 45, cours: 'les-mills-ceremony-hyrox' },
    { club: 'blandonnet', jour: 'lundi', heure: '18:00', duree: 55, cours: 'les-mills-shapes' },
    { club: 'versoix', jour: 'mercredi', heure: '18:00', duree: 55, cours: 'les-mills-shapes' },
    { club: 'signy', jour: 'vendredi', heure: '18:00', duree: 55, cours: 'les-mills-shapes' },
    { club: 'blandonnet', jour: 'lundi', heure: '09:30', duree: 55, cours: 'mobilite-stretching' },
    { club: 'versoix', jour: 'mercredi', heure: '09:30', duree: 55, cours: 'mobilite-stretching' },
    { club: 'signy', jour: 'vendredi', heure: '09:30', duree: 55, cours: 'mobilite-stretching' },
    { club: 'geneve-eaux-vives', jour: 'lundi', heure: '09:30', duree: 55, cours: 'move-and-mind' },
    { club: 'veyrier', jour: 'mercredi', heure: '12:15', duree: 55, cours: 'move-and-mind' },
    { club: 'denges', jour: 'vendredi', heure: '09:30', duree: 55, cours: 'move-and-mind' },
    { club: 'geneve-la-praille', jour: 'lundi', heure: '09:30', duree: 55, cours: 'sophrologie-stretching' },
    { club: 'meyrin', jour: 'mercredi', heure: '10:30', duree: 55, cours: 'sophrologie-stretching' },
    { club: 'gland', jour: 'vendredi', heure: '09:30', duree: 55, cours: 'sophrologie-stretching' }
  ],

  /* ------------------------------------------------------------------ */
  /* Articles : section 7.2 > Article (actualité)                         */
  /*                                                                      */
  /* Une seule collection pour les cinq sites (B.1). Le tag verticale dit */
  /* où l'article s'affiche : « fitness » sur fitness.harmony.ch, et le    */
  /* corporate agrège tout. Un article peut porter plusieurs tags : une    */
  /* ouverture de club est une actu Fitness et une actu groupe, saisie    */
  /* une fois.                                                            */
  /*                                                                      */
  /* Jeu de démonstration, inventé et assumé (Hugo, 2026-10-22), comme le */
  /* planning : une liste de six « [Titre de l'article] » ne montrerait   */
  /* rien de ce que le gabarit doit faire. Les sujets suivent les trois   */
  /* thèmes de B.3. Les corps sont du lorem ipsum, à longueur réaliste.   */
  /*                                                                      */
  /* Les liens sont dans le texte, comme un éditeur de CMS les pose     */
  /* (Hugo, 2026-10-22). Notation                                         */
  /* du lab : [texte](club:id), [texte](cours:id), [texte](page:chemin/), */
  /* [texte](https://…). Le CMS aura son propre sélecteur de lien.        */
  /* Pas de signature (Hugo, 2026-10-22).                                 */
  /* Back-office multisite (Hugo, 2026-10-29) : l'éditeur écrit l'article, */
  /* choisit la ou les verticales, le thème et le ou les clubs concernés   */
  /* (champ clubs, affiché en cartes en bas d'article).                   */
  /* ------------------------------------------------------------------ */
  articles: [
    { id: 'un-sauna-a-versoix', titre: 'Un sauna à Versoix dès novembre',
      date: '2026-10-14', verticales: ['fitness'], theme: 'vie-des-clubs', clubs: ['versoix'], statut: 'publie',
      photo: 'Photo sauna de Versoix',
      chapeau: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor [au club de Versoix](club:versoix) incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, comme dans [nos autres espaces bien-être](page:bien-etre/espaces/).' },
        { type: 'h2', texte: 'Lorem ipsum dolor sit amet' },
        { type: 'p', texte: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { type: 'image', legende: 'Photo du chantier' },
        { type: 'p', texte: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.' }
      ] },
    { id: 'hiit-boxing-a-la-praille', titre: 'HIIT Boxing arrive à Genève · La Praille',
      date: '2026-10-07', verticales: ['fitness'], theme: 'nouveau-cours', clubs: ['geneve-la-praille'], statut: 'publie',
      photo: 'Photo cours de HIIT Boxing',
      chapeau: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, [HIIT Boxing](cours:hiit-boxing) consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris à [Genève · La Praille](club:geneve-la-praille).' },
        { type: 'h2', texte: 'Consectetur adipiscing elit' },
        { type: 'p', texte: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.' },
        { type: 'p', texte: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.' }
      ] },
    { id: 'portes-ouvertes-a-denges', titre: 'Portes ouvertes à Denges le 15 novembre',
      date: '2026-09-30', verticales: ['fitness', 'corpo'], theme: 'evenement', clubs: ['denges'], statut: 'publie',
      photo: 'Photo accueil du club de Denges',
      chapeau: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor [à Denges](club:denges) incididunt ut labore et dolore magna aliqua, ou [demandez une séance d\'essai](page:seance-essai/).' },
        { type: 'image', legende: 'Photo de la précédente journée portes ouvertes' },
        { type: 'h2', texte: 'Sed do eiusmod tempor' },
        { type: 'p', texte: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' }
      ] },
    { id: 'les-mills-shapes-nouveau-cours', titre: 'Les Mills Shapes, le nouveau cours à la barre',
      date: '2026-09-22', verticales: ['fitness'], theme: 'nouveau-cours', clubs: ['blandonnet', 'versoix', 'signy'], statut: 'publie',
      photo: 'Photo cours Les Mills Shapes',
      chapeau: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, [Les Mills Shapes](cours:les-mills-shapes) consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, parmi [tous nos cours collectifs](page:sport/cours-collectifs/).' },
        { type: 'p', texte: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
        { type: 'h2', texte: 'Ut labore et dolore magna' },
        { type: 'p', texte: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' }
      ] },
    { id: 'paquis-ouvre-plus-tot', titre: 'Genève · Pâquis ouvre plus tôt le matin',
      date: '2026-09-15', verticales: ['fitness'], theme: 'vie-des-clubs', clubs: ['geneve-paquis'], statut: 'publie',
      photo: 'Photo plateau de Genève · Pâquis au petit matin',
      chapeau: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, [à Genève · Pâquis](club:geneve-paquis) consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, avec [la formule Gym](page:tarifs/?club=geneve-paquis).' },
        { type: 'p', texte: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.' }
      ] },
    { id: 'ceremony-hyrox-max-deux-dates', titre: 'Ceremony Hyrox Max : deux dates en octobre',
      date: '2026-09-08', verticales: ['fitness'], theme: 'evenement', clubs: ['geneve-la-praille', 'meyrin'], statut: 'publie',
      photo: 'Photo séance de Ceremony Hyrox Max',
      chapeau: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
      corps: [
        { type: 'p', texte: 'Lorem ipsum dolor sit amet, [Ceremony Hyrox Max](cours:ceremony-hyrox-max) consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, en [Small Group Training](page:sport/small-group-training/).' },
        { type: 'h2', texte: 'Quis nostrud exercitation' },
        { type: 'p', texte: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
        { type: 'image', legende: 'Photo de la dernière session' }
      ] },
    /* Deux entrées qui ne s'affichent pas sur Fitness, exprès : elles
       prouvent le filtre. Une actu du groupe seul, et un brouillon. */
    { id: 'harmony-groupe-partenariat', titre: 'Harmony Groupe signe un partenariat avec [partenaire]',
      date: '2026-10-01', verticales: ['corpo'], theme: 'vie-des-clubs', clubs: [], statut: 'publie',
      photo: 'Photo signature', chapeau: 'Lorem ipsum dolor sit amet.', corps: [] },
    { id: 'brouillon-aquabike', titre: 'Aquabike : de nouveaux créneaux à Veyrier',
      date: '2026-10-20', verticales: ['fitness'], theme: 'nouveau-cours', clubs: ['veyrier'], statut: 'brouillon',
      photo: 'Photo aquabike', chapeau: 'Lorem ipsum dolor sit amet.', corps: [] }
  ]
};

/* ------------------------------------------------------------------ */
/* Résolution du champ "destination"                                    */
/*                                                                      */
/* B.3 > Destination des cours : « Chaque cours du planning a une        */
/* destination : sa fiche, la page de famille avec ancre sur la bonne    */
/* section pour une variante, la page mère pour un niveau ou un format.  */
/* Champ destination à prévoir par cours dans le CMS. »                  */
/*                                                                      */
/* Dans le CMS, ce champ est saisi ou calculé à l'enregistrement. Ici il */
/* est résolu une fois au chargement, pour que les données restent       */
/* lisibles. Les composants lisent cours.destination et ne connaissent   */
/* jamais la règle.                                                      */
/* ------------------------------------------------------------------ */
(function () {
  var D = window.DATA;
  function famille(id) {
    return D.referentiels.familles.find(function (f) { return f.id === id; }) || null;
  }
  D.cours.forEach(function (c) {
    /* Deux entrées peuvent partager une fiche : même nom, même pratique, un
       format et un mode d'accès différents. On ne crée pas deux pages. */
    if (c.memeFicheQue) {
      c.destination = '/cours/' + c.memeFicheQue;
      c.aSaPage = false;
      return;
    }
    var f = c.famille ? famille(c.famille) : null;

    if (!f) { c.destination = '/cours/' + c.id; c.aSaPage = true; return; }

    /* La page de la famille est celle de son cours générique. */
    if (f.coursGenerique === c.id) { c.destination = '/cours/' + f.slug; c.aSaPage = true; return; }

    if (c.traitement === 'page') { c.destination = '/cours/' + c.id; c.aSaPage = true; return; }
    if (c.traitement === 'filtre-intensite' || c.traitement === 'filtre-format') {
      c.destination = '/cours/' + f.slug; c.aSaPage = false; return;
    }
    /* section, ou traitement pas encore tranché : ancre sur la page de famille */
    c.destination = '/cours/' + f.slug + '#' + c.id;
    c.aSaPage = false;
  });
})();

/* ------------------------------------------------------------------ */
/* Cohérence de l'Extra Small Group Training                            */
/*                                                                      */
/* Les clubs d'un Extra se saisissent sur l'Extra. Mais un club où une   */
/* séance de Small Group Training est programmée le propose forcément :  */
/* on complète la liste saisie, pour qu'un planning et une page Tarifs   */
/* ne puissent jamais se contredire. Jamais l'inverse : un club peut      */
/* vendre l'Extra sans séance encore au planning.                        */
/* ------------------------------------------------------------------ */
(function () {
  var D = window.DATA;
  var sgt = D.extras.find(function (e) { return e.type === 'sgt'; });
  if (!sgt) return;
  var idsCours = D.cours
    .filter(function (c) { return c.estExtra && c.extra === sgt.id; })
    .map(function (c) { return c.id; });
  D.seances.forEach(function (s) {
    if (idsCours.indexOf(s.cours) === -1) return;
    if (sgt.clubs.indexOf(s.club) === -1) sgt.clubs.push(s.club);
  });
})();

/* ------------------------------------------------------------------ */
/* Gabarit des landings d'offre (Hugo, 2026-11-30)                      */
/* Une campagne = un objet, sur le modèle du config.js d'               */
/* offres.harmony.ch : textes, dates, couleur de campagne, formules.    */
/* Deux familles d'offres : les promos chiffre (222, 888 Black Friday, */
/* un prix pour des durées différentes) et les remises sur les tarifs  */
/* existants (-250 de la rentrée, prix barré). Pas de prévente (Hugo,  */
/* 2026-11-30). Le futur CMS reprend ces champs tels quels.            */
/*   type : 'chiffre' (un prix pour des durées différentes) ou          */
/*          'remise' (prix normal barré, nouveau prix)                  */
/*   couleur : la couleur de la campagne, une seule ; elle remplace le  */
/*            violet des offres sur cette page et colore le chiffre, le */
/*            badge et le compte à rebours. texteSurCouleur : sa paire. */
/*   clubRequis : faut-il choisir son club avant d'acheter ? Seulement  */
/*            si l'offre dépend du club (décision du 2026-11-30).       */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Messages d'info de la barre du haut (Hugo, 2026-12-11) : horaires    */
/* des fêtes, fermeture, travaux. Ils passent dans la même barre que    */
/* les promos, avant elles, sur fond bleu pâle pour ne pas être pris    */
/* pour une offre. Champs : texte (ordinateur), texteCourt (mobile),    */
/* lien facultatif, dates, clubs (null = tout le site, sinon seulement  */
/* sur les pages de ces clubs). lien.texteCourt pour mobile.          */
/* Textes d'exemple, à valider.                                         */
/* ------------------------------------------------------------------ */
window.DATA.messagesBarre = [
  { id: 'horaires-fetes-2026',
    texte: 'Fêtes de fin d\'année : horaires réduits dans les clubs du 24 décembre au 2 janvier.',
    texteCourt: 'Horaires réduits du 24 déc. au 2 janv.',
    lien: { texte: 'Voir les horaires', texteCourt: 'Voir', href: 'clubs/' },
    dates: { debut: '2026-12-07T00:00:00+01:00', fin: '2027-01-02T23:59:59+01:00' }, clubs: null },
  { id: 'meyrin-sauna-janvier',
    texte: 'Harmony Meyrin : sauna fermé pour entretien du 5 au 9 janvier.',
    texteCourt: 'Sauna fermé du 5 au 9 janvier.',
    lien: null,
    dates: { debut: '2026-12-15T00:00:00+01:00', fin: '2027-01-09T23:59:59+01:00' }, clubs: ['meyrin'] }
];

/* ------------------------------------------------------------------ */
/* Pop-in (Hugo, 2026-12-11), d'après celle d'harmony.ch : une offre,   */
/* une photo, un bouton, « Non merci ». Une seule à la fois, la         */
/* première ouverte. Liée à une campagne, elle en prend les dates, le   */
/* badge, la couleur, le chiffre, la photo et le lien vers la landing ; */
/* titre et texte sont écrits pour elle, courts. Affichage après        */
/* `delai` secondes ou dès `scroll` de la page lue, puis plus pendant   */
/* `pause` heures une fois fermée. Jamais sur la landing elle-même.     */
/* ------------------------------------------------------------------ */
window.DATA.popins = [
  { id: 'popin-blackfriday-888', campagne: 'blackfriday-888',
    titre: 'Votre abonnement fitness, un seul prix',
    texte: '12 mois dans 7 clubs, ou 8 mois dans les 10 clubs. Payable sans frais en plusieurs fois.',
    cta: 'Je découvre l\'offre', delai: 8, scroll: 0.4, pause: 24 },
  { id: 'popin-rentree-250', campagne: 'rentree-250',
    titre: 'sur votre abonnement annuel',
    texte: 'Essential et Premium, engagement 12 mois. En 12 fois sans frais avec HeyLight, sous réserve d\'acceptation.',
    cta: 'Je découvre l\'offre', delai: 8, scroll: 0.4, pause: 24 }
];

window.DATA.campagnesLanding = [
  {
    id: 'blackfriday-888', nom: 'Offre Black Friday 888', type: 'chiffre', badge: 'Black Friday',
    couleur: '#FFD500', texteSurCouleur: 'var(--ink)', clubRequis: false,
    dates: { ouverture: '2026-11-25T00:00:00+01:00', fin: '2026-12-01T23:59:59+01:00' },
    hero: { h1: 'Black Friday : votre abonnement fitness à CHF 888.–', titre: "L'offre de l'année", chiffre: 'CHF 888.–',
      texte: '12 mois dans 7 clubs, ou 8 mois dans les 10 clubs Harmony des cantons de Genève et de Vaud. Payable sans frais en plusieurs fois, dès CHF 74.– par mois.',
      cta: 'Je choisis ma formule', photo: 'Photo : un coach accompagne un membre au développé couché' },
    formules: [
      { id: 'essential', titre: '888 Essential', badge: '', categories: ['gym', 'essential'],
        accroche: "Toute l'année pour vous entraîner, près de chez vous.", duree: '12 mois',
        prix: 888, sousPrix: 'ou en 12x CHF 74.– sans frais avec HeyLight',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', false], ["Linge d'entraînement", false], ['Coaching', '4 séances (valeur CHF 400.–)']],
        cta: "Je m'abonne au 888 Essential", produitId: '62269' },
      { id: 'premium', titre: '888 Premium', badge: 'Accès complet', categories: ['gym', 'essential', 'premium'],
        accroche: 'Tous les clubs, les piscines et le linge fourni.', duree: '8 mois',
        prix: 888, sousPrix: 'ou en 6x CHF 148.– sans frais avec HeyLight',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', true], ["Linge d'entraînement", true], ['Coaching', '6 séances (valeur CHF 600.–)']],
        cta: "Je m'abonne au 888 Premium", produitId: '62270' }
    ],
    reassurance: 'Paiement sécurisé, HeyLight proposé au paiement.',
    conditions: "Offre valable du 25 novembre au 1er décembre 2026, pour les nouveaux abonnements. Non cumulable avec une autre promotion. Abonnement sans reconduction tacite à l'issue de la période.",
    final: { titre: "L'offre Black Friday se termine bientôt", photo: 'Photo : un cours collectif en club' },
    faq: [
      { q: "Jusqu'à quand puis-je profiter de l'offre Black Friday ?", r: "Jusqu'au mardi 1er décembre 2026 à 23h59." },
      { q: 'Quelle différence entre Essential et Premium ?', r: '888 Essential : 12 mois dans 7 clubs. 888 Premium : 8 mois dans les 10 clubs, avec les espaces aquatiques et le linge.' },
      { q: "Puis-je prendre le 888 Premium si mon club n'est pas un club Premium ?", r: "Oui. Le 888 Premium vous ouvre les 10 clubs Harmony, votre club actuel compris. L'occasion de découvrir les espaces aquatiques et plus de cours collectifs." },
      { q: 'Quand démarre mon abonnement ?', r: "Quand vous le souhaitez : vous choisissez votre date de début, entre le jour de votre achat et le 31 décembre 2026." },
      { q: 'Comment fonctionne HeyLight ?', r: "Vous payez en 12x (Essential) ou 6x (Premium) sans frais, sous réserve d'acceptation par HeyLight. La demande se fait au moment du paiement." },
      { q: 'Je suis déjà membre, je peux en profiter ?', r: "Oui, si votre abonnement actuel est sans engagement : c'est l'occasion de passer à une formule avec engagement, au prix Black Friday." }
    ]
  },
  {
    /* Prix lus dans le catalogue et la promotion liée, jamais saisis
       (Hugo, 2026-12-11). */
    id: 'rentree-250', nom: 'Offre de rentrée -250', type: 'remise', badge: 'Rentrée', promotion: 'abos-essential-premium',
    couleur: '#7E3AA8', texteSurCouleur: '#ffffff', clubRequis: false,
    dates: { ouverture: '2026-08-17T00:00:00+02:00', fin: '2026-09-30T23:59:59+02:00' },
    hero: { h1: 'Rentrée : CHF 250.– de moins sur votre abonnement annuel', titre: 'sur votre abonnement annuel', chiffre: '- CHF 250',
      texte: "Sur Essential et Premium, avec l'engagement 12 mois. En 12 fois sans frais avec HeyLight, sous réserve d'acceptation.",
      cta: 'Je choisis ma formule', photo: 'Photo : un cours collectif à la rentrée, énergie du groupe' },
    formules: [
      { id: 'essential', titre: 'Essential', badge: '', categories: ['gym', 'essential'],
        accroche: 'Plateau fitness et cours collectifs, dans 7 clubs.', duree: '12 mois', produit: 'formule-essential',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', false], ['Coaching', '4 séances par an']],
        cta: "Je m'abonne à Essential", produitId: '[id]' },
      { id: 'premium', titre: 'Premium', badge: 'Accès complet', categories: ['gym', 'essential', 'premium'],
        accroche: 'Tous les clubs, piscines et cours aquatiques compris.', duree: '12 mois', produit: 'formule-premium',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', true], ['Coaching', '6 séances par an']],
        cta: "Je m'abonne à Premium", produitId: '[id]' }
    ],
    reassurance: 'Paiement sécurisé, HeyLight proposé au paiement.',
    conditions: "Remise de CHF 250.– sur l'abonnement annuel (12 mois), du 17 août au 30 septembre 2026 en ligne, jusqu'au 15 octobre en club. Non cumulable.",
    final: { titre: "L'offre de rentrée se termine bientôt", photo: 'Photo : un cours collectif en club' },
    faq: [
      { q: "L'offre s'applique-t-elle au renouvellement ?", r: 'Oui pour Essential : votre renouvellement passe automatiquement au tarif de rentrée.' },
      { q: 'Puis-je payer en plusieurs fois ?', r: "Oui, en 12 mensualités sans frais avec HeyLight, sous réserve d'acceptation." }
    ]
  },
  {
    id: 'ete-222', nom: 'Offre 222', type: 'chiffre', badge: 'Offre été',
    couleur: '#FF9F1C', texteSurCouleur: 'var(--ink)', clubRequis: false,
    dates: { ouverture: '2026-07-01T00:00:00+02:00', fin: '2026-07-31T23:59:59+02:00' },
    hero: { h1: 'Cet été, votre abonnement fitness à CHF 222.–', titre: "Tout l'été", chiffre: 'CHF 222.–',
      texte: "2 mois et 2 semaines dans les clubs Essential, ou 2 mois dans tous les clubs, piscines comprises. Paiement en une fois, sans engagement à l'issue.",
      cta: 'Je choisis ma formule', photo: 'Photo : un cours collectif en été, lumière naturelle' },
    formules: [
      { id: 'essential', titre: '222 Essential', badge: '', categories: ['gym', 'essential'],
        accroche: 'Les clubs Essential, deux semaines offertes.', duree: '2 mois + 2 semaines',
        prix: 222, sousPrix: 'Paiement en une fois, sans engagement à l\'issue',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', false], ['Coaching', '1 séance (valeur CHF 100.–)']],
        cta: "Je m'abonne au 222 Essential", produitId: '54395' },
      { id: 'premium', titre: '222 Premium', badge: 'Accès complet', categories: ['gym', 'essential', 'premium'],
        accroche: 'Tous les clubs, piscines et cours aquatiques compris.', duree: '2 mois',
        prix: 222, sousPrix: 'Paiement en une fois, sans engagement à l\'issue',
        inclus: [['Plateau fitness', true], ['Espaces wellness', true], ['Cours collectifs', true],
          ['Espaces et cours aquatiques', true], ['Coaching', '1 séance (valeur CHF 100.–)']],
        cta: "Je m'abonne au 222 Premium", produitId: '54400' }
    ],
    reassurance: 'Paiement sécurisé. Sans renouvellement automatique.',
    conditions: "Offre valable du 1er au 31 juillet 2026, en ligne ou en club. Paiement en une fois. Sans engagement et sans renouvellement automatique à l'issue de la période souscrite.",
    final: { titre: "L'offre d'été se termine bientôt", photo: 'Photo : un cours collectif en club' },
    faq: [
      { q: 'Y a-t-il un engagement à la fin de l\'offre ?', r: "Non. Aucun renouvellement automatique : vous restez libre de continuer ou non." },
      { q: 'Puis-je changer de formule après l\'inscription ?', r: "Oui, directement à l'accueil de votre club." },
      { q: "Jusqu'à quand puis-je m'inscrire ?", r: "Jusqu'au 31 juillet 2026. Ensuite, le tarif normal s'applique." }
    ]
  }
];


/* Aperçu des cours sur les landings d'offre, repris d'offres.harmony.ch
   (cours-harmony.xlsx, classé par objectif). premium : cours donné
   seulement dans les clubs Premium. Les Small Group Training sont en
   supplément, jamais présentés comme inclus. */
window.DATA.landingCours = {
  groupes: [
    { objectif: 'Se renforcer et sculpter', cours: [['Les Mills Body Pump'], ['Pilates'], ['Les Mills Shapes'], ['Cardio Sculpt']] },
    { objectif: 'Se dépenser', cours: [['HIIT'], ['Boxe'], ['Indoor Cycling'], ['Aqua Bike', true], ['Aqua Gym', true]] },
    { objectif: 'Se dépasser', cours: [['Hybrid Training by Harmony'], ['Les Mills Grit', true]] },
    { objectif: 'Danser', cours: [['Zumba'], ['All Styles Dance'], ['Aqua Zumba', true]] },
    { objectif: 'Bouger mieux et soulager son dos', cours: [['Mobilité Stretching'], ['Gym Douce Dos'], ['Move & Mind']] },
    { objectif: 'Se détendre', cours: [['Yoga'], ['Cours Zen'], ['Sophrologie Stretching'], ['Air Yoga', true]] }
  ],
  sgt: ['Cross Training', 'HIIT Boxing', 'TRX Pilates', 'Flow']
};
