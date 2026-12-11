# Annexe A – Spécifications des composants partagés

> Source : Notion, "Annexe A – Spécifications des composants partagés"
> (Livrables / Cahier des charges : Refonte digitale Harmony Groupe).
> Miroir du 2026-12-11. **Notion fait foi.** Ce fichier en est une copie,
> tenue à jour en même temps que la page Notion : toute décision se reporte
> dans les deux, jamais dans un seul.

> 🎯 **Objectif** : détailler les composants réutilisables de la bibliothèque partagée, mutualisés entre les 5 sites, pour estimer précisément la charge. · 👥 **Audience** : développeurs, UI designer.

**Cette annexe pose une intention structurelle, pas une spécification UX ou technique détaillée.** Les composants listés ci-dessous sont ceux que le développeur devra construire pour l'ensemble de l'écosystème. Leur composition précise (blocs, hiérarchie visuelle, interactions détaillées) sera portée par le UI / UX designer sur la base des prototypes HTML fournis par le consultant (voir section 11.2).

---

## A.1 Logique de la bibliothèque de composants

**Principe : mutualisation forte et cohérence garantie.**

L'ensemble des 5 sites de l'écosystème Harmony repose sur une bibliothèque unique de composants partagés. Une modification d'un composant se propage à tous les sites où il est utilisé. Cette approche a trois bénéfices majeurs :

- **Économie de développement** : un composant développé une fois, utilisable sur toutes les verticales
- **Cohérence UX et de marque** : le visiteur retrouve les mêmes éléments d'interface d'une verticale à l'autre
- **Maintenance facilitée** : une évolution ou une correction se répercute automatiquement partout

**Déclinaisons contrôlées.**

Chaque composant peut avoir des variantes visuelles ou fonctionnelles selon la verticale (couleurs de l'identité, contenus, options activables). Ces variations sont gouvernées par le design system produit par le UI / UX designer (voir A.4). Côté contenu, les composants communs aux cinq sites (barre groupe, header, footer, gabarit de landing, actualités) lisent ce qui change d'un site à l'autre dans une fiche « site » : verticale (qui filtre les articles), nom, logo, univers de la barre groupe et univers courant, et le mot du lieu (club pour Fitness, bassin pour Aqua) que reprennent les témoignages, la note, le bandeau d'essai, les coachs, la galerie et le sélecteur de lieu. Dans les prototypes, cette fiche est la seule chose à changer pour un autre site (revue du 28 octobre 2026). Le menu et les colonnes du footer restent propres à chaque site : ce sont ses rubriques.

**Composants partagés vs composants spécifiques.**

La majorité des composants du projet est partagée entre plusieurs sites (voir A.2). Certains composants n'existent que sur une verticale et ne relèvent pas de la bibliothèque partagée (voir A.3). Le chiffrage doit inclure les deux catégories.

## A.2 Inventaire des composants partagés

Ce tableau recense les composants mutualisés entre plusieurs sites. La colonne « Complexité relative » (S / M / L) est indicative pour orienter le chiffrage, elle n'est pas contractuelle.

**Légende.**

- Sites : FIT = Fitness, MAA = MAA, AQ = Aqua, FAM = Famille, CORP = Corporate, TOUS = les 5 sites
- Interactivité : Statique = HTML/CSS pur · Interactif = JavaScript côté client · Hybride = données via API
- Complexité : S = simple, M = moyenne, L = complexe

### Navigation et structure

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Header groupe (barre inter-sites) | Circulation entre les 5 univers de l'écosystème. Porte aussi, à droite, le lien « Espace membre », commun aux cinq sites | TOUS | Interactif | M |
| Header verticale | Navigation propre à chaque site (4 à 5 entrées alignées à gauche après le logo), menus déroulants pour les sous-rubriques (trois niveaux), une entrée à un seul lien sans menu, burger en accordéon sur mobile. Pendant une campagne, la barre promo s'affiche au-dessus | TOUS | Interactif | M |
| Footer commun | Liens Questions fréquentes (vers la FAQ de la page contact), Espace membre, Actualités, mentions légales, confidentialité, lien vers le formulaire de contact. Aucune adresse e-mail affichée : un e-mail ne se compte pas, ne présélectionne pas le club et ne se dispatche pas | TOUS | Statique | S |
| Sélecteur de langue | Bascule entre FR / DE / EN (voir section 9) | TOUS | Interactif | S |

### Conversion et formulaires

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Formulaire de demande d'essai | Formulaire de conversion principal, dispatch dynamique par club (voir 6.3.1) | FIT, MAA | Interactif | M |
| Formulaire de contact général | Contact avec dispatch dynamique par club ou centralisé (voir 6.3.2) | TOUS | Interactif | M |
| Formulaire de contact Entreprise | Formulaire B2B avec qualification du contact (voir 6.3.3) | CORP | Interactif | M |
| Formulaire d'inscription newsletter | Formulaire simple présent en footer, stockage CMS et transmission automatique à Echino ou Mizu selon la verticale (voir 6.3.4 et 8.4) | TOUS | Interactif | S |
| Page de confirmation de formulaire | Page d'atterrissage générique post-soumission avec message de succès contextualisé | TOUS | Statique | S |

### Orientation commerciale

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Comparateur de formules / page Tarifs | Fitness : page Tarifs, club référent × tarif par âge × engagement, produits non accessibles regroupés, barre récap vers Echino (voir B.3). MAA : 3 paliers × engagement (voir 6.2) | FIT, MAA | Interactif | L |
| Compteur / chronomètre d'offre | Lié à la date de fin d'une offre promotionnelle (gérée dans le CMS) | FIT, MAA | Interactif | M |
| CTA d'orientation vers checkout | Construction dynamique du lien avec paramètres (Mizu, et Echino : club référent, produit, extras) | Verticaux | Interactif | M |
| Sélecteur de club / bassin | FIT : choix du club référent (liste par canton et carte sur ordinateur, pastilles et carte plein écran sur mobile), qui détermine les produits accessibles et les extras. Réutilisé sur /tarifs, /offre-du-moment et /seance-essai. AQ : cours proposés | Verticaux | Interactif | M |

### Affichage dynamique

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Carte géographique | FIT : 10 clubs, un seul composant pour /clubs, /tarifs et l'offre du moment. Repères distingués par catégorie (lettre G, E, P : rond vide ou plein, même code que la pastille catégorie partout sur le site), chargement à la demande, compatible avec le consentement cookies, plein écran sur mobile. AQ : 3 bassins. Marqueurs aux couleurs Harmony | FIT, AQ | Interactif | M |
| Filtres multi-critères | FIT : cours par formule, club, objectif, intensité et format, plus une recherche par nom ; le filtre formule commande la liste des clubs, et l'accès aux cours est cumulatif. AQ : cours par bassin. Coaching : coachs par club / spécialité | FIT, AQ | Interactif | M |
| Grille filtrable de professionnels | Coachs, instructeurs, moniteurs saisis une fois dans le CMS, filtrables par lieu et spécialité | FIT, MAA, AQ | Interactif | M |
| Planning des cours collectifs | Planning de la semaine lu dans Echino (Hugo, 2026-10-23). Les sept jours à l'horizontale, aujourd'hui choisi par défaut, les cours du jour en dessous, les uns sous les autres. Même composant sur ordinateur et sur mobile. Navigation par semaine | FIT | Interactif | M |
| Grille des disciplines / cours | MAA : 7 disciplines. AQ : 10 cours + 5 familles de cours | MAA, AQ | Statique | S |

### Éditoriaux réutilisables

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Bloc témoignage | Témoignages clients avec verticale et contexte associés, modules dynamiques par verticale | TOUS | Statique | S |
| FAQ contextuelle | Questions liées à une page produit ou service, format accordéon | TOUS | Interactif | S |
| FAQ complète | Toutes les questions, rangées par thème, sous le formulaire de la page Nous contacter. Pas de page « Besoin d'aide ? » à part (Hugo, 2026-12-11) : une seule page pour l'aide. Questions saisies une fois, reprises en FAQ contextuelle sur la page de leur thème | Verticaux | Interactif | S |
| Bloc actualités (teaser) | Aperçu d'articles depuis la collection unique CMS, filtré par verticale | TOUS | Statique | S |
| Page article standard | Gabarit unique pour tous les articles, filtrage par tag verticale | TOUS | Statique | S |
| Galerie photos et vidéos | Médias maîtrisés, vidéos hébergées en externe (YouTube, Vimeo). Un seul dessin sur le site : stories verticales avec visionneuse (page club, espaces wellness, 2026-12-11) | TOUS | Interactif | M |
| Passerelles inter-sites | Liens contextuels entre verticales (ex : MAA vers FAM pour Baby MAA, FIT vers CORP pour Offre Entreprise) | Verticaux | Statique | S |

### Transverses techniques

| Composant | Rôle métier | Sites concernés | Interactivité | Complexité |
|---|---|---|---|---|
| Bandeau de consentement cookies | Intégration Axeptio, gestion du consentement LPD / RGPD (voir 8.3) | TOUS | Interactif | S |
| Bandeau d'alerte / promotion | Bandeau ponctuel utilisable pour communication commerciale ou institutionnelle | TOUS | Interactif | S |

### Composants mis au jour par les prototypes

L'inventaire ci-dessus traite la page Tarifs comme une seule ligne de complexité L. Les prototypes en ont sorti les pièces, qui se réutilisent en dehors d'elle et se chiffrent séparément. Ils sont tous visibles et manipulables sur https://lab.harmony.ch/fitness/ (la page `/components/` les montre isolés, la page `/sommaire/` liste toutes les pages et les états à tester).

- **Carte produit** (formule, offre, carnet) — FIT, MAA — M. Photo, nom, ligne d'accès, lignes d'inclusion identiques d'une carte à l'autre, prix alignés en pied d'une carte à sa voisine, deux pastilles au maximum sur la photo. Quatre par ligne, la largeur se règle par une variable, jamais carte par carte.
- **Ligne Extra** — FIT — S. Pleine largeur et empilée, pas une carte : on ne compare pas un Extra à ses voisins. Prix et « Ajouter » en vente en ligne, « Sur demande en club » sinon.
- **Carte de cours** — FIT, AQ — S. Cliquable sur toute sa surface, avec un bouton qui le montre (« Voir le cours ») : une surface cliquable sans bouton ne se devine pas. Règle pour toute carte cliquable du site (cours, articles, objectifs, espaces). Le lien du titre est étiré par-dessus la carte, sans JavaScript ; le bouton est visuel.
- **Cartes par objectif** — FIT, AQ — S (2026-11-30). Le nombre de cours en grand, le nom de l'objectif, sans photo ni icône. Deux modes d'un même composant : aperçu (accueil : trois exemples, carte cliquable vers la section de l'objectif du hub, défile sur mobile) et liste (page club : tous les cours en liens avec intensité et format en tags, séances par semaine au-delà d'une, lien en pied vers le hub, carte non cliquable, empilée sur mobile car la liste doit rester indexable). Objectifs lus dans le référentiel du site : une autre verticale le reprend avec le sien (bassin pour Aqua).
- **Tag** — FIT, AQ — S. Valeur fermée d'un référentiel affichée en pastille (objectif, intensité, format, marqueur Extra). Un tag porte toujours son mot, jamais une couleur ou une forme seule. C'est lui qui fait le lien entre ce qu'on a filtré et ce qu'on lit.
- **Point d'info** — TOUS — S. Panneau court au survol et au toucher, qui détaille une ligne sans l'allonger (ex. les clubs que couvre une formule). Marche sans JavaScript : vrai bouton, ouverture en `:hover` et `:focus-within`.
- **Barre récap collante** — FIT, MAA — M. Fixée en bas d'écran dès qu'un produit est choisi, elle porte le bouton qui emmène au checkout. Un espaceur de même hauteur rend au document la place qu'elle prend, sinon le pied de page devient inatteignable.
- **Catalogue de cours** — FIT — M. Rangé par objectif, avec les filtres de 6.1 et la recherche par nom. Pas de slider à la place d'une liste que le référencement doit voir.
- **Onglets d'une page** — TOUS — S. Menu d'ancres collé en haut d'une page longue (page club, Hugo, 2026-10-28), section en cours soulignée, action principale à droite une fois collé. Une liste de sections en entrée : il sert à toute page longue d'une verticale (page bassin, page discipline). Ne cache aucun contenu.
- **Fil d'Ariane** — TOUS — S. Absent de l'inventaire initial, présent sur toutes les pages sauf l'accueil et la landing (2026-12-11 : ajouté sur Clubs, Sport, Tarifs et Séance d'essai). Liste ordonnée, séparateur en CSS tu aux lecteurs d'écran, page courante en aria-current, doublé d'un BreadcrumbList en JSON-LD (2026-11-30).
- **Direction visuelle monochrome** — TOUS — S (2026-11-30). Noir, blanc, gris neutres et une seule couleur par verticale, réservée à l'action (boutons, liens, état choisi). Bloc = fond gris clair et contour fin, coins à 8 px, sans ombre, réservé aux objets cliquables ; les listes sont des lignes séparées par des filets. Un seul bloc fort par page (bandeau essai anthracite). Pied de page blanc. Inspiré de webflow.com, à confirmer par le UI designer.
- **Échelle typographique** — TOUS — S (2026-11-30). Neuf tailles en jetons (12 à 56 px), trois graisses. Rien sous 14 px pour du texte à lire. Une seule police, Instrument Sans, titres et texte (proposition Fitness du 2026-11-30, à confirmer par le UI designer). Une piste de « traits » autour des en-têtes de section a été écartée du lab et reste à proposer au UI designer.
- **Colonne** — TOUS — S (2026-11-30). Le contenu à lire (engagements, étapes, catégories, témoignages) en colonnes sur fond blanc, ouvertes par un filet. La carte est réservée à ce qu'on choisit ou ouvre. Une colonne peut s'ouvrir sur une photo, sans filet : la photo sépare déjà les colonnes (zones du plateau, espaces wellness, 2026-12-11). Bloc Colonnes de la bibliothèque (A.6). Les « Bon à savoir » et encarts d'information se lisent en colonnes, plus en blocs gris. Une action de section se place à droite du titre (en-tête de section), jamais en bouton bleu isolé sous une grille : le bleu plein reste à « S'abonner », au hero et au bandeau d'essai.
- **Hero, quatre variantes** — TOUS — M (2026-11-30). Immersif (photo plein cadre, accueil et landing), lieu (photo à droite du texte, page club, bassin, dojo), contenu (texte puis bandeau photo), outil (texte seul, l'outil suit). Répartition fixée à la revue de cohérence du 2026-12-11. Règle : le bandeau photo seulement quand la page en manque. Une page dont la première section s'ouvre déjà sur des photos garde un haut de page en texte seul (hub Sport, Plateau fitness, Espaces wellness, Massage et physiothérapie), sinon les photos s'empilent. Bandeau photo sur Coaching personnel, Small Group Training, hub Bien-être, fiches cours et séance d'essai. Texte seul aussi pour les pages outil (Tarifs, Clubs, Cours collectifs, Nous contacter, Actualités).
- **Bouton** — TOUS — S (règle du 2026-11-30). Principal plein, secondaire en contour, tertiaire en texte avec flèche, promo réservé aux offres chiffrées, discret pour les pastilles et filtres. Sur mobile (sous 480 px), principal, secondaire et promo prennent toute la largeur de leur conteneur et s'empilent, principal en premier ; tertiaire, pastilles, boutons de barre et badges des magasins gardent leur largeur. Sur ordinateur, largeur du libellé, sauf dans une carte produit.
- **En-tête de section** — TOUS — S (2026-11-30). Titre de section à gauche, une action tertiaire calée à droite sur la même ligne (« Tout le catalogue des cours », « Tous nos clubs »), sous le titre sur mobile. Remplace le lien posé seul sous une grille. Pas de surtitre.
- **État d'ouverture** — TOUS — S (2026-11-30). « Ouvert · ferme à 21:00 » ou « Fermé · ouvre à … », calculé à l'affichage depuis les horaires de la fiche Google, avec un point plein ou creux ; le mot porte le sens. Sert à tout lieu qui a des horaires (club, bassin, dojo). Rien si les horaires manquent.
- **Bande** — TOUS — S (2026-11-30). Aplat teinté sur toute la largeur de la fenêtre qui regroupe deux sections liées (infos pratiques et planning sur la page club). Une seule par page, sinon elle ne distingue plus rien.
- **Tableau de disponibilité par club** — FIT — S. Une colonne par espace bien-être, une ligne par club, déduit des équipements. Réutilisable pour toute matrice club × attribut.
- **En-tête, hero et pied de landing** — FIT, MAA — M à eux trois. Variante de gabarit pour les pages de campagne, voir 6.1 et l'Annexe B.3. À valider par Harmony.
- **Barre promo** — TOUS — S (2026-11-30). Une ligne en haut de toutes les pages pendant une campagne, dans la couleur choisie pour la campagne, lien vers sa landing. Plusieurs campagnes : un slider (une offre à la fois, pause au survol, flèches). Remplace le point de couleur sur l'entrée Tarifs du menu.
- **Gabarit de landing d'offre** — TOUS — M (2026-11-30). Une campagne est une fiche (type promo chiffre ou remise, dates, couleur de campagne, hero, formules avec leur produit, conditions, FAQ), sur le modèle des pages d'offres.harmony.ch. Assemble des composants existants : hero immersif, carte produit de Tarifs, témoignages, carte des lieux, FAQ, bandeau d'essai en bloc de fin, barre récap en barre mobile. Deux pièces propres : le compte à rebours en cases (hero et bloc de fin) et l'encart récap des formules sur la photo. Offre ouverte ou terminée, déduite des dates. Le choix du lieu n'est demandé que si l'offre en dépend.
- **Remboursement par l'assurance** — FIT — S (2026-12-10, allégé le 11). Une information, pas un engagement : la ligne d'inclusion « Remboursable par l'assurance » avec un point d'info (fourchette, « selon votre contrat »), une ligne sous les formules avec « Comment faire » vers la FAQ, une question de FAQ. Rien sous le prix. Lu dans une fiche CMS, deux versions de textes (2026 remboursement, 2027 paiement direct). Voir Annexe B.3.

## A.6 Bibliothèque de blocs de page

**Principe : peu de blocs, un seul dessin par bloc.** (Hugo, 2026-12-11.) Toutes les sections de contenu des sites, et toute page libre (template 6), s'assemblent à partir d'une liste fermée de douze blocs. Un bloc FAQ, un hero ou des colonnes n'existent qu'en un seul dessin : les pages du site et la bibliothèque de composants appellent le même code. Un besoin nouveau devient un champ ou une variante d'un bloc existant, décidé avec le UI designer et ajouté à cette liste, jamais une section dessinée pour une seule page.

| Bloc | Rôle | Champs saisis dans le CMS |
|---|---|---|
| Hero | Haut de page : H1, une phrase, une ou deux actions | titre, texte, mention, actions (2 au plus), photo, variante (outil : texte seul ; contenu : bandeau photo sous le texte ; lieu : photo à droite) |
| Texte | Un titre et un à trois paragraphes | titre, paragraphes, action |
| Texte et photo | Texte à gauche, photo à droite (ou l'inverse). Variante encadrée pour un moment mis en avant : bande bleu pâle, titre centré, photo moins large à gauche et texte en largeur de lecture à droite, une par page. Pour un outil, un grand téléphone dessiné, coupé par le bas de la bande, reçoit une capture d'écran à la place de la photo (2026-12-11) | titre, texte, puces, action, mention, photo ou capture sur téléphone, côté, encadré |
| Colonnes | Deux à six contenus de même rang à lire, avec ou sans photo, non cliquables | titre, intro, action, éléments (titre, texte, photo, mention, lien du titre), nombre par ligne (2, 3 ou 4), pied |
| Étapes | Une suite numérotée, seulement pour une vraie séquence. En ligne jusqu'à 4 étapes, en liste au-delà ; avec une photo par étape, le numéro est posé sur la photo (2026-12-11) | titre, intro, étapes (titre, texte, photo) |
| Chiffres clés | Deux à quatre valeurs et leur libellé | titre, valeurs (valeur, libellé) |
| Cartes | Liens vers d'autres pages, carte cliquable en entier | titre, intro, action, cartes (titre, texte, photo, lien, libellé du bouton) |
| Témoignages | Avis de membres (accord écrit) ou avis Google d'un lieu | titre, nombre, note Google au-dessus, variante accueil, lieu dont on montre les avis |
| Galerie | Photos et vidéos en stories verticales, avec visionneuse | titre, médias |
| FAQ | Questions en accordéon | titre, questions et réponses, ancre |
| Appel à l'action | Bandeau anthracite de fin de page, un seul par page | titre, texte, action, photo |
| Liste dynamique | Formules, cours, clubs ou actualités lus dans les données | source, nombre |

**Règles communes.** Chaque bloc a le même en-tête de section (titre à gauche, une action tertiaire à droite, une intro facultative) et les mêmes écarts. Aucune page n'ajoute de style à un bloc. Une page compte un seul Appel à l'action et une seule bande teintée. Le numérotage est réservé aux Étapes. La typographie française (espaces insécables avant « : ; ? ! ») est appliquée par le bloc, pas par le rédacteur.

**Ce qui reste hors bibliothèque.** Les outils propres à une page (sélecteur de tarifs, formulaire d'essai, planning, catalogue de cours, carte des clubs, tableau de disponibilité) et deux hauts de page de marque : le hero immersif de l'accueil et des landings, et le manifeste de l'accueil. Ils sont décrits en A.2 et ne s'utilisent pas dans une page libre.

**Prototype.** Les douze blocs sont rendus sur https://lab.harmony.ch/fitness/components/#blocs. La page https://lab.harmony.ch/fitness/notre-concept/ est une page libre montée uniquement avec eux : son contenu est une liste de blocs, ce que le CMS enregistrera. Toutes les pages du lab passent par ces blocs ; un contrôle automatique signale toute section écrite à la main.

## A.3 Composants spécifiques par verticale

Ces composants n'existent que sur une seule verticale et ne sont pas mutualisés dans la bibliothèque partagée. Ils doivent néanmoins être pris en compte dans le chiffrage.

| Composant | Rôle métier | Verticale | Interactivité | Complexité |
|---|---|---|---|---|
| Grille de niveaux pédagogique | 11 paliers (Moussaillon + Niveaux 1 à 10), format accordéon ou timeline | AQ | Interactif | M |
| Palmarès et résultats compétition | Crédibilise la marque MAA par la performance sportive | MAA | Statique | S |
| Bloc « cours par âge et niveau » | Présentation éditoriale spécifique Aqua (au lieu du comparateur de formules classique) | AQ | Statique | M |
| Composants Famille | Modèle éditorial spécifique à préciser en phase de conception (offre transversale famille) | FAM | À définir | À définir |

## A.4 Principes de déclinaison visuelle

**Identité Harmony conservée ou revisitée.**

Les composants s'appuient sur l'identité visuelle Harmony existante, à conserver ou revisiter selon accord avec le UI / UX designer et l'équipe Harmony (voir section 11.3).

**Variations par verticale.**

Chaque composant peut décliner ses attributs visuels (couleurs, iconographie, illustrations) selon la verticale, tout en gardant sa structure fonctionnelle. Ces déclinaisons sont pilotées par un design system unique produit par le UI / UX designer, avec des variables (tokens) qui portent les identités par verticale.

**Cohérence garantie.**

Le design system doit rendre impossible qu'un composant devienne visuellement incohérent avec sa verticale ou avec le groupe. Le développeur intègre ces principes dans son implémentation.

## A.5 Renvoi aux prototypes HTML fournis

Les composants listés dans cette annexe sont incarnés dans les **prototypes HTML fonctionnels** produits en interne par le consultant en charge du projet (voir section 11.2). Ces prototypes posent l'intention structurelle, la composition et l'interaction attendue pour chaque composant, et servent de référence de travail au UI / UX designer (finalisation) et au développeur (production).

Le développeur n'a donc pas à concevoir l'interaction de chaque composant ex nihilo. Il travaille à partir des prototypes fournis, en collaboration avec le designer pour la finalisation UI et la construction du design system exploitable.
