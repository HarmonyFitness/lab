# B.3 — fitness.harmony.ch

> Source : Notion, "B.3 — fitness.harmony.ch"
> (Livrables / Cahier des charges : Refonte digitale Harmony Groupe / Annexe B – Site maps et mapping fonctionnel par site).
> Miroir du 2026-12-11. **Notion fait foi.** Ce fichier en est une copie, tenue à
> jour en même temps que la page Notion : toute décision se reporte dans les deux,
> jamais dans un seul.

Site de marque, d'acquisition et d'orientation. Aucune transaction sur le site : abonnements et séances d'essai renvoient vers Echino, la réservation des soins vers l'outil du prestataire. Le nom Echino n'apparaît jamais.

Ce document dit quoi faire et pourquoi, en une phrase quand c'est utile. Le rendu visuel (couleurs, tailles, espacements) est dans le design system « Harmony Fitness ». Les points encore ouverts sont suivis dans « Questions ouvertes » (référence Qxx).

## Navigation

- **Header** : le logo, puis quatre entrées alignées à gauche (Clubs, Sport, Bien-être, Tarifs), avec menus déroulants. Une entrée qui n'a qu'un lien est un lien simple (Tarifs hors campagne). À droite, « Séance d'essai » en lien texte et « S'abonner » en seul bouton, vers /tarifs. Sur mobile, burger en accordéon, « S'abonner » reste visible.
- **Barre groupe**, au-dessus du header, commune aux cinq sites : Harmony · Fitness · Sports de combat · École de natation · Famille, et « Espace membre » à droite (icône seule sur mobile). Sous-domaines techniques inchangés (maa.harmony.ch, aqua.harmony.ch).
- **Barre promo**, pendant une campagne seulement, au-dessus de la barre groupe : voir Tarifs et offres.
- **Header collant** qui se cache en descendant et revient en remontant, sauf sur une page qui a déjà sa barre collante (Tarifs, page club) et sur la landing (Q68).
- **Footer** : Nous contacter, Questions fréquentes (vers la FAQ de la page contact), Offre entreprise, Espace membre, Actualités, pages légales, et le formulaire newsletter (commun à toutes les pages).
- Trois niveaux de navigation. Mots fixes : « S'abonner » (jamais « S'inscrire », réservé à la newsletter), « Espace membre ».

## Arborescence

```text
fitness.harmony.ch
│
├── [Barre groupe]  Harmony · Fitness · Sports de combat · École de natation · Famille   ·   à droite : Espace membre (outil métier)
│
├── Accueil  /
│
├── Clubs  /clubs
│   └── [10 pages club]  /clubs/[ville | ville-quartier]
│       (module « Catégories de clubs » : ancre /clubs#categories, pas de page dédiée)
│
├── Sport  /sport
│   ├── Plateau fitness  /sport/plateau-fitness
│   ├── Cours collectifs  /sport/cours-collectifs   (catalogue rangé par objectif)
│   │   ├── [pages de famille]  /cours/[discipline]   Pilates, Yoga, Les Mills, Aqua
│   │   └── [fiches cours]  /cours/[cours]
│   ├── Small Group Training  /sport/small-group-training
│   │   └── [fiches Small Group Training]  /cours/[cours]
│   └── Coaching personnel  /sport/coaching-personnel
│
├── Bien-être  /bien-etre
│   ├── Espaces wellness  /bien-etre/espaces
│   └── Massage & physiothérapie  /bien-etre/soins
│
├── Tarifs  (menu déroulant)
│   ├── Tous les tarifs  /tarifs
│   │   └── [état club ×10]  /tarifs/[slug du club]  (canonical vers /tarifs, hors sitemap)
│   └── Offre du moment  /offre-du-moment  (entrée masquée sans offre active)
│
├── [Lien du header]  Séance d'essai  /seance-essai
│
└── [Footer]  Nous contacter /nous-contacter   ·   Offre entreprise /offre-entreprise (renvoi corporate)   ·   Besoin d'aide ? /aide   ·   Espace membre (outil métier)   ·   Actualités /actualites   ·   Mentions légales   ·   Confidentialité
```

## Règles transverses

- **Contact** : un seul canal écrit, le formulaire de /nous-contacter. Ni e-mail ni téléphone affichés : un message par formulaire se compte, présélectionne le club et se dispatche. L'adresse du club reste sur sa page.
- **Dispatch** : le visiteur donne son sujet et son club, jamais son destinataire. Chaque sujet porte sa destination au CMS (club ou central), le destinataire est calculé et affiché sous le formulaire (« Votre message part à Harmony Meyrin »). Un sujet qui part au club rend le club obligatoire. Délai annoncé : « Nous vous répondons au plus vite. »
- **Copy** : vouvoiement, boutons à la première personne (« Choisir mon club »). Prix au format « CHF 89.– », « CHF 119.90 », « CHF 1’199.– ». Vocabulaire : club (jamais salle), formule, Abonnements, carnet d'entrées, Extra, offre du moment, club référent, tarif, catégorie (réservé aux clubs).
- **Cantons** : un regroupement s'écrit « Canton de Genève » ou « Canton de Vaud », jamais « Genève » seul (Meyrin ou Versoix ne sont pas dans la ville). Le nom d'une commune reste nu (« Genève · Pâquis »). Les titles SEO gardent « à Genève et Vaud ».
- **Une ligne d'inclusion se dit avec « dès »** (« Accessible dès la formule Essential »), jamais en énumérant les formules : la liste deviendrait fausse à la prochaine formule. Ces lignes sont déduites des formules, jamais saisies.
- **Données déduites, pas saisies** : nombre de clubs d'une formule, nombre de cours, espaces bien-être d'un club, clubs d'un cours, nombre de séances de coaching se calculent depuis le CMS. Une phrase écrite à la main est une phrase que personne ne corrigera.
- **Liens d'action précis** : un bouton dit où il mène (« Voir le club de Meyrin », « Voir les tarifs à Meyrin »). Une carte qui mène quelque part est cliquable en entier et porte un bouton qui le montre.
- **Actualités** : flux propre à Fitness, tiré de la collection unique du CMS partagé (B.1).

## Convention de nommage des clubs

Nom de page = ville seule, ou « Ville · Quartier » quand plusieurs clubs partagent la même ville (Genève seulement). Un gabarit pour tous.

| Club | Catégorie | Slug |
|---|---|---|
| Genève · Pâquis | Gym | `/clubs/geneve-paquis` |
| Genève · Eaux-Vives | Essential | `/clubs/geneve-eaux-vives` |
| Genève · La Praille | Premium | `/clubs/geneve-la-praille` |
| Blandonnet | Essential | `/clubs/blandonnet` |
| Meyrin | Essential | `/clubs/meyrin` |
| Versoix | Essential | `/clubs/versoix` |
| Gland | Essential | `/clubs/gland` |
| Signy | Essential | `/clubs/signy` |
| Veyrier | Premium | `/clubs/veyrier` |
| Denges | Premium | `/clubs/denges` |

## Accueil

**Rôle.** Orienter vite vers les trois actions clés (s'abonner, trouver un club, essayer) et porter les arguments de marque. Chaque bloc est un teaser : il lit les données et renvoie vers la page qui fait foi. Rien ne se souscrit ici.

**Trame**

1. **Hero** plein écran, photo : H1 « Votre bien-être en mouvement », sous-titre, « S'abonner » (vers Tarifs) et « Trouver mon club » (vers /clubs), puis trois preuves en une ligne : nombre de clubs, nombre de cours collectifs, note Google moyenne et nombre d'avis.
2. **Chez Harmony Fitness, chacun s'entraîne à son rythme** : quatre façons de s'entraîner, en autonomie (plateau), accompagné (coaching), en groupe (cours, Small Group Training mentionné comme Extra), dans l'eau (« Inclus dès la formule Premium · dans 3 de nos 10 clubs »).
3. **Clubs** : liste par canton et carte, chaque nom et chaque repère mène à la page du club. Une ligne vers le module Catégories (/clubs#categories).
4. **Offre du moment** avec son compteur, absente sans campagne.
5. **Formules** : une ligne par formule (nom, phrase courte, ligne d'accès, prix « dès » au tarif adulte), puis « Comparer les formules » vers Tarifs. Pas de carte produit : on ne souscrit pas sans club référent.
6. **Cours par objectif** : six cartes texte (nombre de cours en grand, nom de l'objectif, trois exemples) vers la section de l'objectif dans le catalogue.
7. **Bien-être** : espaces déduits des équipements, « dans N de nos 10 clubs ».
8. **Témoignages** : note en une phrase sous le titre, citation principale à côté d'une photo d'ambiance sans visage reconnaissable.
9. **CTA séance d'essai**, juste après les témoignages.
10. **Trois dernières actualités.**

Une idée n'est dite qu'une fois sur la page. Titres, sous-titre, phrases des formules et title rédigés, à valider (Q62).

## Tarifs et offres

**Rôle.** Le cœur de conversion. Menu « Tarifs » : Tous les tarifs, et Offre du moment pendant une campagne. Pages à la racine du site, pas de dossier /offres.

| Page | Slug | Intention | Composants clés |
|---|---|---|---|
| Tarifs | `/tarifs` (état club : `/tarifs/[slug du club]`) | Montrer tous les produits et leurs prix, puis faire souscrire depuis le club référent. Seule page indexable pour les recherches de prix | Voir « Page Tarifs » |
| Offre du moment | `/offre-du-moment` | Landing des campagnes (SMA, emailing) : tenir la promesse de la pub et faire souscrire des gens qui ne connaissent pas Harmony | Voir « Page Offre du moment » |
| Séance d'essai | `/seance-essai` | Générer des demandes de rappel pour un essai (pas une réservation ferme) | Voir « Page Séance d'essai » |
| Offre entreprise | `/offre-entreprise` | Orienter le B2B vers le corporate | Accès par le footer. Pitch court, CTA vers harmony.ch, relais du formulaire entreprise |

### Page Tarifs

Une page, deux états, un gabarit. `/tarifs` : aucun club choisi. `/tarifs/[slug du club]` (même slug que la page club) : club référent présélectionné. Changer de club met à jour la page et l'adresse sans rechargement ; chaque club est un vrai lien, la page marche même si le script plante.

**Club référent** : le club où l'on gère son abonnement (terme d'Echino et des clubs). Obligatoire pour souscrire. Selon sa formule, on s'entraîne aussi ailleurs.

**Trame**

1. **Hero** : H1 « Tarifs Harmony Fitness » (état club : « Tarifs à [club] »), sous-titre « Le prix dépend des clubs que vous voulez fréquenter. »
2. **Choix du club référent**, dans la page (pas de pop-up, pas de géolocalisation). Ordinateur : liste par canton à gauche, carte à droite, survol synchronisé. Mobile : pastilles par canton et « Voir sur la carte » en plein écran. Une fois choisi, le bloc se replie en une ligne : « Club référent : [club] · Modifier ». Seuls les clubs dont la catégorie peut être club référent sont proposés (réglage de la catégorie dans le CMS). Les clubs Gym en font partie : retirés le 2026-12-10, rétablis le 2026-12-17 (Hugo). La formule Gym se souscrit depuis Pâquis, comme Essential et Premium ; le visiteur est seulement averti qu'elle n'est pas remboursée (« Non » sur la carte, « Pas remboursée par l'assurance complémentaire » dans la barre récap).
3. **Offre du moment** : les produits promo dédiés en cartes (durée aussi visible que le prix, accès en nombre de clubs, « soit env. CHF X.– par mois »). Une promotion sur des produits existants s'annonce en une ligne (« Jusqu'au [date] : [nom] ») avec un lien vers le produit. Jamais de carte en double : un produit, une carte, un bouton.
4. **Abonnements** : en tête, le sélecteur d'engagement (« 12 mois » en premier et présélectionné, puis « Sans engagement ») et « Votre tarif » (Adulte par défaut). Puis les quatre formules : Gym, Essential, Premium, Premium Platinum. Sous les formules, une ligne sur le remboursement par l'assurance (voir plus bas). Puis les **Extras** du club, bouton « Ajouter » ; ceux qui se vendent en club affichent « Sur demande en club », sans prix ni bouton, en bas de liste.
5. **Carnets d'entrées** : 5 et 10 entrées dans chacune des trois catégories (6 carnets), avec leur durée de validité. Prix ramené à l'entrée. « Acheter ce carnet ». Pas de cartes cadeaux.
6. **Fin de page** : une ligne discrète « Vous ne trouvez pas la formule qui vous convient ? » vers le formulaire de contact (club, motif et source dans le lien), le module Catégories (court), la réassurance, la FAQ tarifs (remboursement par l'assurance, engagement, frais d'inscription, résiliation, pause, accord parental), le CTA essai.

**Carte formule**

- Nom, accès en nombre de clubs (« Accès à 1 club », « Accès aux 10 clubs ») avec un point d'info qui liste les clubs par canton, ce qui est inclus, puis le prix par mois, le total et « Choisir [formule] » en pied de carte, alignés d'une carte à l'autre.
- **Mêmes lignes d'inclusion, dans le même ordre**, avec « Non inclus » quand la formule ne couvre pas la ligne : plateau fitness, cours collectifs en salle (« 25 cours »), cours aquatiques (« 4 cours »), espaces wellness (déduits des clubs couverts), séances de coaching, Extras, remboursable par l'assurance (point d'info, « Non » sur Gym). Les lignes de cours comptent des cours différents, pas des séances, avec la même règle que le catalogue.
- **Premium Platinum** est Premium plus les Extras compris. Sa carte dit « Tout ce qui est inclus dans la formule Premium, plus : » puis les Extras, un par ligne. Elle ne se souscrit que depuis un club Premium. Choisie, elle fait passer les Extras compris en « Inclus avec la formule Premium Platinum » et vide ceux déjà ajoutés, en le disant.
- Une photo d'illustration en tête de carte (champ du produit), sans cadre vide si elle manque.
- **Frais d'inscription**, sur toutes les cartes formule, sous la ligne d'accès : « + CHF 49.– de frais d'inscription » quand il y en a (Gym sans engagement), « Sans frais d'inscription » sinon (Hugo, 2026-12-11). Lu dans le champ du produit, par engagement.
- **Paiement en 12 fois** : l'engagement 12 mois se paie en une fois ou en 12 fois sans frais avec HeyLight, sous réserve d'acceptation (Hugo, 2026-12-11). Le prix par mois affiché en gros est la mensualité (total divisé par 12). Juste dessous, une seule ligne qui suit le même fil, par mois puis en une fois : « En 12 fois sans frais avec HeyLight, sous réserve d'acceptation, ou CHF 1'199.– en une fois. » Elle remplace « Total 12 mois ». En clair, pas dans un point d'info : c'est une condition sur le prix affiché. Texte, partenaire et nombre de fois dans le CMS. Les FAQ des landings qui parlent de HeyLight disent aussi « sous réserve d'acceptation ».
- **La couleur va aux informations qui font choisir** (Hugo, 2026-12-11) : « Sans frais d'inscription » (en gras, sur toutes les cartes, pour qu'il n'y ait pas de doute) et les liens vers le 12 mois dans la couleur de la verticale. Les points d'info et les encarts d'information (« Pas disponible depuis … », « Choisissez d'abord votre club ») restent en noir et blanc.

**Règles**

- **Sans club** : tous les prix visibles, aucun bouton de souscription, la ligne « Choisissez d'abord votre club pour souscrire. » et, sur chaque carte, « Choisir mon club », qui ramène au choix du club. Pas de bouton désactivé.
- **Grisé = « pas accessible depuis ce club »**, rien d'autre. L'accès vient de la catégorie du produit ; la souscription peut être restreinte à certains clubs référents. Les produits concernés sont regroupés en une ligne en fin de section : « Pas disponible depuis [club] : … Pourquoi ? ».
- **Tarif par âge** (Adulte, Ado · 16-18 ans, Jeune · 19-25 ans, Senior · 65 ans et +, âge vérifié en club) : il ne grise jamais. Sans ce tarif, le produit s'affiche au prix adulte avec « Pas de tarif [x], prix adulte ». Tarifs réduits sur Essential et Premium seulement.
- **Engagement** : deux valeurs, le composant en accepte trois sans changer la carte. L'économie du 12 mois doit se comprendre d'un coup d'œil (Hugo, 2026-12-11) : une phrase sous le sélecteur, pas de pastille. En 12 mois : « 12 mois au prix de 10 mensualités. » En sans engagement : « 12 mois au prix de 10. Passer à 12 mois », le lien bascule la page. Phrase courte : elle ne dépasse pas la largeur du sélecteur, les deux sélecteurs restent proches. Un fait sur le prix, jamais « offert », qui fait promo (Hugo, 2026-12-11). Sur ordinateur, la phrase tient sur une ligne et la colonne Engagement a une largeur fixe : les formules ne descendent pas et « Votre tarif » ne bouge pas d'un état à l'autre. En « Sans engagement », la ligne sous le prix de chaque formule devient un lien simple, sans gras, « 12 mois : CHF X / mois », qui bascule la page en 12 mois : le bouton reste la seule action forte de la carte. Le nombre de mois offerts se déduit des prix (total 12 mois divisé par le prix sans engagement), jamais saisi ; si les formules ne tombent pas d'accord, rien ne s'affiche. Pas de pourcentage.
- **Promotion** (remise sur des produits existants, saisie en pourcentage ou en montant) : prix remisé calculé, jamais saisi, prix barré toujours présent, pastille de remise sur la photo à gauche, jours restants à droite, jamais plus de deux pastilles. Sur un abonnement, elle porte sur le 12 mois seulement ; sur « Sans engagement », la pastille en contour porte sa condition (« - 15% · 12 mois »), sans prix barré.
- **Compteur** de la section Offre du moment : seulement quand la section n'a aucune carte (sinon chaque carte porte ses jours restants). Il compte les offres dédiées, ou la promotion quand elle est seule, jamais les deux.
- **Barre récap** fixée en bas d'écran dès qu'un produit est choisi : produit, engagement, tarif, Extras, total par mois, « Finaliser mon abonnement » (« Finaliser mon achat » pour un carnet) vers Echino, lien paramétré. Choisir un abonnement descend aux Extras. Un Extra qui n'est plus proposé après un changement de club est retiré avec un message.
- **Une seule barre collante en haut** : « Choisir mon club », puis « Club référent : [club] · Modifier », seulement une fois le bloc du club dépassé. Pas de barre d'ancres.
- **Mobile** : les formules défilent à l'horizontale pour se comparer d'un geste.
- **Paramètre** `?tarif=jeune` présélectionne le tarif.
- **SEO** : `/tarifs` est la seule page indexable, avec tout le catalogue en HTML. Les états club ont un canonical vers `/tarifs` et sortent du sitemap. Title type « Tarifs et abonnements fitness à Genève et Vaud | Harmony », à valider. 301 depuis l'actuelle page tarifs.

### Remboursement par l'assurance

**Pourquoi.** Les assurances complémentaires remboursent les formules Essential et Premium, de 200 à 900 CHF selon l'assurance et le contrat. La formule Gym n'est pas remboursée. Après remboursement, Essential peut coûter moins cher que Gym : un prospect qui prend Gym pour payer moins peut payer plus au final, et Harmony perd une vente. Le site donne l'information sans s'engager sur un montant : le visiteur vérifie auprès de son assurance (Hugo, 2026-12-11, après une première version avec bloc et simulateur jugée trop lourde). Sur le futur site seulement, pas sur le site actuel.

1. **Ligne d'inclusion** « Remboursable par l'assurance » sur toutes les cartes formule. Sur une formule remboursable : une coche et un point d'info (« Votre assurance complémentaire peut rembourser une partie de votre abonnement, de CHF 200.– à CHF 900.– par an selon votre contrat. Renseignez-vous auprès d'elle. »). Sur Gym : « Non ». Sur Premium Platinum, la même ligne après ses Extras (Hugo, 2026-12-11). Rien sous le prix : le bouton de souscription ne descend pas.
2. **Une ligne sous les formules**, du poids des autres mentions de la section : « Essential, Premium et Premium Platinum peuvent être remboursés en partie par votre assurance complémentaire, de CHF 200.– à CHF 900.– par an selon votre contrat. Renseignez-vous auprès d'elle avant de souscrire. » Puis « Comment faire », qui ouvre la question de FAQ.
3. **FAQ tarifs**, en première question : « Mon abonnement est-il remboursé par mon assurance ? », avec la marche à suivre en étapes.

Pas de montant exact, pas de prix après remboursement, pas de liste d'assurances : la fourchette et « selon votre contrat » suffisent.

**Deux versions du message.** 2026 : le membre paie, puis se fait rembourser. 2027 : l'assurance paie sa part directement (« … peut payer directement une partie de votre abonnement … »). Chaque texte existe dans les deux versions, la version active se choisit dans le CMS : la page ne change pas.

**Back-office** (voir 7.2, Remboursement) : montant minimum, montant maximum, texte du point d'info et de la ligne sous les formules (dans les deux versions), éligibilité par formule (oui ou non, sur le produit), question et étapes de la FAQ, version active. Tout se modifie sans développeur. Le choix des clubs référents se règle aussi dans le CMS, par catégorie.

**Critères de validation**

- La coche et le point d'info s'affichent sur Essential, Premium et Premium Platinum, « Non » sur Gym.
- Le bouton de souscription des cartes ne descend pas : rien d'ajouté sous le prix.
- Montants et textes viennent du CMS : changer un montant met à jour le point d'info, la ligne et la FAQ.
- Partout où un montant apparaît, il est donné en fourchette, « selon votre contrat ».
- Passer de la version 2026 à 2027 dans le CMS change les textes sans toucher à la page.
- Formule Gym choisie : la barre récap affiche « Pas remboursée par l'assurance complémentaire ». Retirer une catégorie des clubs référents reste un réglage du CMS, sans développement.
- Tout fonctionne sur mobile : le point d'info s'ouvre au doigt.

**À confirmer** (laissés en variables) : la fourchette de 200 à 900 CHF ; le paiement direct en 2027 (date de démarrage, assurances concernées, lien avec Echino) ; la marche à suivre exacte (attestation dans l'espace membre ?).

### Page Offre du moment

**Un gabarit pour toutes les offres de l'année**, deux types : promo chiffre (222, 888 : un prix, des durées et des clubs différents) et remise sur des produits existants (-250 : prix barré). Une campagne est une fiche du CMS (voir 7.2, Campagne). Adresse stable, contenu qui change.

**Trame** (on convertit une audience qui ne connaît pas Harmony)

1. **Hero** plein écran, comme l'accueil : badge de campagne, offre et prix, texte, compte à rebours, un seul bouton, preuves (clubs, note Google). Sur la photo, un encart « Deux formules, un seul prix » (ou « même remise ») avec durée, clubs et prix de chaque formule.
2. **Formules** : la carte formule de Tarifs. Pour une promo chiffre, la durée en grand ; pour une remise, le prix barré. Bouton direct vers le paiement.
3. **Dans les clubs** : trois photos (plateau, espaces aquatiques réservés au Premium, wellness).
4. **Aperçu des cours collectifs** par objectif, les Small Group Training à part, en supplément.
5. **Où vous entraîner** : carte des clubs (sans lien) et liste de ce que chaque formule ouvre.
6. **Témoignages**, une fois qu'on sait quoi, combien et où.
7. **FAQ et conditions**, avec le lien vers les CGV.
8. **Bloc de fin** : « L'offre [nom] se termine bientôt », compte à rebours, bouton.

**Règles**

- Le choix du club n'est demandé que si l'offre dépend du club.
- Après le hero, le compte à rebours reste visible : bandeau en haut sur ordinateur, barre en bas avec le prix et le bouton sur mobile (elle s'efface sur le bloc de fin).
- Deux états déduits des dates, sans prévente : offre ouverte ; offre terminée (« L'offre est terminée », liens Tarifs et séance d'essai). La page reste, l'entrée du menu disparaît.
- **Gabarit de landing** : header réduit au logo et à une action, pied réduit aux mentions et au contact, pas de barre groupe ni de CTA essai. Chaque sortie est un clic payé qui ne convertit pas. À valider par Harmony (Q50).
- **Couleur de campagne** : choisie à chaque campagne (violet ou jaune / orange conseillés). Elle ne tient que sur le badge et la barre promo, le reste du site reste noir et blanc.

**Barre promo.** Pendant une campagne, une ligne dans la couleur de la campagne en haut de toutes les pages, sauf la landing : nom, offre, temps restant, lien vers la landing. Plusieurs campagnes : une à la fois, en slider (pause au survol, flèches), deux ou trois au plus.

### Page Séance d'essai

**Une demande de rappel, jamais une réservation ferme.** Titre, bouton et mention le disent : « Demander à être rappelé », « la date est indicative ».

1. **Hero** : photo de l'accueil en club, H1 « Venez voir si c'est fait pour vous » (à valider), bouton vers la demande.
2. **Déroulé en cinq étapes** (accueil, entretien, accompagnement, autonomie, entretien de fin), avant le formulaire : on dit ce qu'on propose avant de demander des coordonnées.
3. **Condition tarifaire, au-dessus des champs** : « La journée d'essai Harmony est proposée au tarif de 20 CHF, déduits en cas de souscription à un abonnement avec engagement (hors abonnements mensuels sans engagement) » (client). « Journée » contre « séance » partout ailleurs : un mot à trancher (Q54).
4. **Demande** : club (composant de Tarifs, « Club où faire votre essai », obligatoire : la demande part au club), date indicative entre J+1 et J+14, objectif (repris du référentiel des cours), nom et téléphone obligatoires, e-mail facultatif. Chaque erreur sous son champ, qui dit quoi faire. Après l'envoi, une confirmation reprend le club, la date et le numéro de rappel. Le paramètre `source` du lien est transmis.
5. **Témoignages et réassurance.**

## Clubs

**Rôle.** Acquisition locale et SEO géolocalisé. La page club est là où se croisent la recherche de planning et la recherche de cours.

| Page | Slug | Intention | Composants clés |
|---|---|---|---|
| Clubs (hub) | `/clubs` | Trouver le bon club en quelques secondes et savoir avec quelle formule y aller | Liste par canton en HTML et carte (même composant que Tarifs). Pas de géolocalisation ni de recherche : 10 clubs, et on choisit souvent près de son travail. Filtres (Ma formule, Équipements, Un cours précis), cartes club, module Catégories (#categories), FAQ courte, CTA essai |
| Page club (×10) | `/clubs/[ville \| ville-quartier]` | Servir le membre qui cherche son planning, convertir le prospect local | Voir « Trame de la page club » |

### Catégories de clubs

Trois catégories : Gym, Essential, Premium. Noms non traduits, une seule graphie « Gym ». Chaque formule ouvre sa catégorie et celles qu'elle inclut : Premium couvre tous les clubs, Essential couvre Essential et Gym, Gym couvre Pâquis.

| Catégorie | Promesse | Socle garanti | Ligne d'accès |
|---|---|---|---|
| Gym | Un plateau fitness complet, sur une plage horaire plus large | Plateau complet, horaires élargis. Pas de cours collectifs (Small Group Training en Extra) | « Accessible avec toutes nos formules » |
| Essential | À compléter | Club 4 étoiles fitness-guide.ch, cours collectifs en salle | « Accessible dès la formule Essential » |
| Premium | À compléter | Club 5 étoiles fitness-guide.ch et cours aquatiques, plus les cours en salle | « Accessible dès la formule Premium » |

- **Affichage** : partout le même code, pastille lettre (G et E en rond vide, P en rond plein) et nom, sans couleur. Le même code sur les repères de la carte, avec une légende. Le mot porte le sens, jamais la forme seule.
- Le badge est cliquable : panneau court avec la promesse, la ligne d'accès et un lien vers /clubs#categories. Sur les cartes club et le hero de la page club, il est seul.
- Les étoiles fitness-guide.ch définissent Essential (4 étoiles) et Premium (5 étoiles), dans le module Catégories. Elles y portent aussi une information sur l'assurance (Hugo, 2026-12-11) : la plupart des assurances complémentaires ne participent à un abonnement que si le centre est classé (en général dès 3 étoiles), donc un abonnement Essential ou Premium peut être remboursé en partie, selon le contrat. Gym, sans classement, ne l'est pas. Une ligne courte par catégorie (« ★★★★ Label fitness-guide.ch : remboursable en partie par votre assurance complémentaire », Gym : « Sans label fitness-guide.ch »), une seule ligne d'accès (« Dès la formule Essential · Accès à 7 clubs »), plus de puces, un encart « Des clubs référencés et labellisés » (le label compte, pas seulement les étoiles, Hugo) sous les trois colonnes avec le lien vers la question de FAQ sur le remboursement. Formulation sans engagement : « peut », « selon votre contrat ».
- Gym est un concept, pas un premier niveau : pas de vocabulaire de hiérarchie (niveau, gamme).
- **Nommage des formules** : le premier mot est une catégorie (ce que la formule ouvre), la suite est le niveau, dans un style distinct (« Premium Platinum »). Pas de préfixe « Accès ».

**Module « Catégories de clubs »** (pas de page dédiée) : saisi une fois, affiché sur /clubs (#categories), sur /tarifs et en une ligne sur l'accueil. Promesse, socle, formule d'accès, et « Comment on classe Essential et Premium » repliable (label fitness-guide.ch).

### Extras et coaching

- **Extras** : services en plus d'une formule, compris dans Premium Platinum seulement. Small Group Training CHF 300.– l'an ou CHF 50.– par mois (Gym, Essential, Premium) ; Service linge CHF 300.– l'an (Essential, Premium) ; Gel de l'abonnement CHF 100.– l'an (Gym, Essential, Premium) ; Service Pressing sur demande en club (Essential, Premium). Prix annuel seul : mensuel = annuel / 10. Un Extra qui ne s'ajoute pas à la formule choisie le dit (« Pas avec la formule Gym »).
- **Un seul Extra pour tous les Small Group Training** : il porte le prix et les clubs. Les trainings sont des cours, sans prix propre. Là où l'Extra s'affiche, il nomme les trainings lus sur le planning. Sur Tarifs, deux lignes : « Dans votre club référent » et « Dans tous les clubs de la formule [nom] » (une seule si elles sont identiques). Sur la page club, une ligne : « Dans ce club ».
- **Coaching personnel** : 4 séances incluses en Essential, 6 en Premium et Premium Platinum, aucune en Gym. Les séances en plus sont un Extra vendu en club.
- **Une licence n'est pas un produit** : Hyrox et Les Mills ne sont jamais seuls comme nom de produit (« Les Mills Ceremony Hyrox » en cours collectif, « Ceremony Hyrox Max » en Small Group Training). Exception : un title SEO peut porter le nom de la licence.

### Carte club (liste /clubs)

- Cliquable en entier vers la page club, avec « Voir le club de [club] » en action tertiaire.
- « S'abonner » ouvre `/tarifs/[slug du club]`, club présélectionné. À côté, « Tarif adulte dès CHF X.– / mois » : la formule la moins chère qui ouvre le club, tarif Adulte, remise en cours comprise (sinon /clubs annonce un prix que /tarifs dément).
- Nom, badge, adresse, atouts, nombre de cours par semaine. Sur un club Gym : « Pas de cours collectifs · Small Group Training en Extra », jamais masqué.
- Un paramètre de source accompagne « S'abonner » jusqu'au lien Echino.

### Fiche club dans le CMS

Chaque club est une donnée, pas une page rédigée : une saisie, plusieurs affichages.

| Donnée | Où elle ressort |
|---|---|
| Catégorie | Badge, repère de carte, filtre « Ma formule », produits accessibles sur Tarifs, nombre de clubs des formules, lien Echino, module Catégories |
| Équipements (liste fermée) | Page club, filtres /clubs, tableau des espaces bien-être |
| Horaires, adresse, note (fiche Google) | Infos pratiques, « Ouvert · ferme à … », carte, données structurées |
| Séances | Planning, « Où le pratiquer » des fiches cours, filtre cours de /clubs, cours par semaine |
| Commune (localité postale) | Title et sous-titre de la page club |
| Soins, lien WhatsApp, clubs à proximité, présentation | Blocs de la page club |

Les Extras ne se saisissent pas sur le club : chaque Extra porte ses clubs (section 7). La liste d'équipements est fermée, sinon les filtres ne marchent plus.

### Fiche coach dans le CMS

Un coach est saisi une fois dans le back-office de harmony.ch, avec ses verticales et ses lieux : il peut apparaître sur plusieurs sites, jamais sur le corporate. Sur Fitness : équipe des pages club, grille du coaching personnel, coachs des fiches cours.

| Champ | Règle |
|---|---|
| Prénom | Prénom seul |
| Photo | Obligatoire pour apparaître, cadrage homogène |
| Badges | 3 au plus, liste fermée alignée sur les familles de cours, plus « Coach personnel ». Chaque site n'affiche que ses badges |
| Verticales et lieux | Plusieurs possibles. La verticale décide du site, le lieu de la page club |
| Mini bio | Facultative, 180 signes au plus |

Consentement écrit pour la photo, retrait sous une semaine au départ d'un coach (signalé par le manager du club). Pas de coach sur les séances au lancement (V2 avec l'API Echino). Pas de page coach.

### Trame de la page club

L'utile d'abord : beaucoup de visiteurs sont des membres qui cherchent « Harmony [club] planning ».

1. **Hero** : H1 « Harmony [club] », sous-titre « Votre salle de sport à [commune] », badge, note Google et nombre d'avis, état d'ouverture (« Ouvert · ferme à 21:00 »), « S'abonner » avec « Tarif adulte dès CHF X.– / mois » et « Demander une séance d'essai ». Photo du club à droite du texte (bandeau sous les actions sur mobile).
2. **Onglets** : menu d'ancres vers les sections présentes, collé en haut au défilement, avec « S'abonner » une fois collé. Toute la page reste lue et indexée.
3. **Infos pratiques** : adresse et « Itinéraire », horaires et jours fériés (fiche Google), transports, parking, « Écrire au club », canal WhatsApp (Q75). Pas de téléphone ni d'e-mail.
4. **Planning de la semaine** (lu dans Echino) : vraies dates, jusqu'à trois semaines à l'avance, les sept jours en rangée, aujourd'hui choisi, les séances du jour dessous (heure de début et de fin, cours, intensité, format, durée). Filtres objectif, intensité, format (seuls les formats du club). Séances de Small Group Training marquées « Extra ». Prochaine séance du jour marquée. Un jour vide propose le prochain cours. Infos pratiques et planning sont regroupés dans une même bande.
5. **Les cours du club** : une carte par objectif, une ligne par cours (lien vers sa fiche, intensité, format, séances par semaine au-delà d'une), « Tous les cours de cet objectif » vers le hub. Liste indexable : jamais remplacée par un slider.
6. **Formules et Extras du club** : formules qui ouvrent le club, Extras du club avec leur prix (sans bouton d'ajout), « Voir les tarifs à [club] ».
7. **L'équipe** : coachs du club (photo, prénom, badges vers les fiches cours), lien vers le coaching personnel.
8. **Équipements** : socle de la catégorie et « En plus à [club] », lien vers le plateau fitness.
9. **Bien-être** : espaces et soins du club, liens vers les pages bien-être. Masqué si le club n'a ni l'un ni l'autre.
10. **Passerelle école de natation** (clubs avec bassin) : un lien, aucun contenu natation sur Fitness.
11. **En images et avis Google** : galerie en stories verticales, photos et vidéos, visionneuse (Q74) ; avis Google en slider (5 étoiles d'abord), note, nombre d'avis, « Voir tous les avis sur Google ».
12. **Dans l'actualité du club** : 3 articles au plus, choisis par l'éditeur sur l'article. Masqué sinon.
13. **Offre du moment** accessible depuis ce club, masqué sinon.
14. **Harmony [club] en quelques mots** : 200 à 300 mots propres à chaque club (Q77).
15. **FAQ locale** (parking, vestiaires, enfants, piscine), **clubs à proximité** (2 ou 3), **CTA final** (tarifs et essai, avec `?club=[slug]&source=page-club`).

**Variante Gym** : les horaires élargis mis en avant ; le planning ne montre que les Small Group Training, marqués « Extra » ; pas de bloc cours ; passerelle « Envie de cours collectifs ? Ils sont inclus dès la formule Essential. »

**Un même nom, plusieurs formes.** Cross Training est une zone du plateau, un cours collectif et un Small Group Training. Les deux cours partagent **une seule fiche** (un format n'est jamais une page) qui rassemble leurs créneaux. Un club propose une forme ou l'autre, jamais les deux : règle à contrôler à la saisie. **Le caractère Extra se juge sur la séance, pas sur le cours** (Q36) ; quand une fiche mélange les deux, « Où le pratiquer » porte la mention Extra, avec « Inclus dans votre abonnement, sauf mention Extra ».

**Destination des cours.** Chaque cours a une destination : sa fiche, ou la page de famille avec ancre pour une variante. Champ du CMS.

### SEO des pages clubs

- **Hub** : liste en HTML groupée par canton (« Nos clubs dans le canton de Genève »), données structurées ItemList.
- **Page club** : H1 « Harmony [club] », title « Harmony [club] | Salle de sport à [commune] » (la commune complète le nom, ne le remplace jamais), meta description, canonical, JSON-LD HealthClub (adresse, horaires, équipements ; ni note, refusée par Google sur ses propres avis, Q78, ni GPS approximatif) et fil d'Ariane, rendus côté serveur.
- Fiche Google Business de chaque club pointée vers sa page (avec UTM), coordonnées identiques.
- 301 de chaque URL club actuelle vers sa page club, pas vers le hub (elles tiennent la position 1 sur les recherches de planning).
- Pas de pages cours × club au lancement : le planning et la liste des cours du club captent le croisement. À rouvrir selon la Search Console.

## Sport

**Rôle.** Présenter l'offre sportive et porter le SEO par pratique, dans l'ordre de ce qui est inclus : plateau fitness (toutes les formules), cours collectifs (dès Essential), Small Group Training (Extra), coaching personnel (séances incluses dès Essential).

| Page | Slug | Intention | Composants clés |
|---|---|---|---|
| Sport (hub) | `/sport` | Présenter l'offre et router vers les quatre pages | Haut de page en texte seul (les cartes qui suivent ont leurs photos), puis les quatre pages en cartes, le même dessin que les façons de s'entraîner de l'accueil (photo, texte, ce que chaque formule inclut), teaser planning en en-tête de section, CTA essai (revue de cohérence du 2026-12-11) |
| Cours collectifs (hub) | `/sport/cours-collectifs` | Présenter les cours, montrer le planning, nourrir le SEO | Catalogue par objectif, recherche par nom, filtres (formule, club, objectif, intensité, format), planning de la semaine de tous les clubs (composant de la page club), témoignages, CTA essai. Voir les règles ci-dessous |
| Pages de famille (4) | `/cours/[discipline]` | Capter la recherche générique (Pilates, Yoga, Les Mills, Aqua) et distribuer vers variantes et clubs | Description, variantes en sections avec ancres, clubs et créneaux, coachs, CTA essai, lien Tarifs |
| Fiches cours (~30) | `/cours/[cours]` | Une page SEO par cours, convertir | Trame (Hugo, 2026-12-11) : hero avec photo ou vidéo à droite, accroche d'une phrase, faits clés (intensité · format, pas de durée), ligne d'accès (« Inclus dès la formule Essential » ou Extra), boutons « Voir les créneaux » et « Essayer ce cours » ; puis En quoi consiste ce cours (2 ou 3 paragraphes), Pour qui, Comment se passe une séance (Étapes), Ce que ça vous apporte (Colonnes), variantes (famille) ou Extra, Où le pratiquer, coachs, articles qui citent le cours, « Dans le même objectif » (4 cours, en rotation), FAQ, appel à l'essai. Pas de « Réservez dans l'application » : c'est pour les membres. Pour un Small Group Training seul : on parle de « training », le prix de l'Extra est dans le haut de page (dit une fois), le second bouton devient « Ajouter à mon abonnement », pas de bloc Extra en plus ; le bloc Extra reste pour une fiche à la fois cours inclus et Extra |
| Plateau fitness | `/sport/plateau-fitness` | Le cœur de l'offre, inclus partout. SEO musculation et cardio | Haut de page en texte seul avec les deux actions (formules, essai), sans bandeau photo puisque les zones s'ouvrent sur des photos, zones (musculation, cardio, fonctionnel, cross training) en colonnes avec photo et matériel, le plateau dans 3 clubs avec « Voir les 10 clubs » en en-tête, CTA essai |
| Small Group Training (hub) | `/sport/small-group-training` | L'entraînement en petit groupe, payant en Extra. Capter « hyrox genève » | Pas de prix dans le hero (Hugo, 2026-12-11 : « c'est un site pour découvrir Harmony », on explique d'abord ce qu'est un Small Group Training) : H1, une phrase sur le format, « Voir les trainings » et « Demander une séance d'essai ». Puis « Comment ça marche », puis la liste des trainings avec leurs clubs, sans prix, vers leurs fiches, avec la recherche par nom et des filtres comme le catalogue des cours (club, objectif, intensité). Puis « Comment en profiter » : le prix de l'Extra une seule fois (par an et par mois, compris dans Premium Platinum) et « Ajouter à mon abonnement ». Puis le CTA essai. Même règle sur la fiche d'un training : le prix est dans le bloc Extra plus bas, le hero dit seulement « En Extra de votre abonnement » |
| Coaching personnel | `/sport/coaching-personnel` | Montrer que l'abonnement, c'est aussi un accompagnement | Voir « Page Coaching personnel » |

**Règles du catalogue**

- Rangement par **objectif principal** : un cours apparaît une seule fois. L'objectif secondaire informe, il ne range pas.
- **L'accès aux cours est cumulatif**, comme aux clubs : filtrer Premium remonte les cours des clubs Essential. Le filtre formule restreint la liste des clubs.
- **Les Small Group Training sont dans le catalogue**, marqués « Extra », mais ne comptent jamais dans les cours inclus d'une formule. Le compteur les annonce à part (« 51 cours, dont 5 en Extra »). Un cours inclus ici et payant ailleurs porte « Inclus, sauf dans les clubs où il est donné en Extra » ; un filtre club ou formule restreint la réponse à ce périmètre.
- Catalogue et cartes formule comptent **la même population** de cours.
- La recherche porte sur le nom du cours, de sa famille et de ses objectifs, sans casse ni accents.
- **Pas de section qui liste les familles** : elle se lirait comme l'inventaire de l'offre. On rejoint une famille par la mention sur chaque carte et par le fil d'Ariane des fiches.
- Une catégorie sans cours collectif (Gym) explique pourquoi et renvoie vers les Small Group Training.
- Sur mobile, le catalogue passe en lignes, une par cours.

### Titres de la branche Sport

Le menu parle le vocabulaire Harmony, le title les mots cherchés. À valider avec la Search Console et Google Ads.

| Page | H1 (+ sous-titre) | Title |
|---|---|---|
| Sport | Le sport chez Harmony | Musculation, cours collectifs et coaching \| Harmony |
| Plateau fitness | Plateau fitness : musculation, cardio et fonctionnel | Salle de musculation à Genève et Vaud \| Harmony |
| Cours collectifs | Cours collectifs (+ « Inclus dès la formule Essential ») | Cours collectifs fitness à Genève et Vaud \| Harmony |
| Small Group Training | Small Group Training : l'entraînement en petit groupe (+ « Un coach pour quelques personnes, en Extra de votre abonnement. ») | Small Group Training et Hyrox à Genève \| Harmony |
| Coaching personnel | Coaching personnel : un coach et un programme pour vous (+ « Des séances incluses dès la formule Essential, un suivi dans une application. ») | Coach sportif à Genève et Vaud \| Harmony |

Slug du plateau : `/sport/plateau-fitness`, ou `/sport/musculation` si la recherche le justifie. « Small Group Training » reste en anglais dans toutes les langues ; en allemand, le coaching se dit « Personal Training ».

### Page Coaching personnel

Rien ne se vend en ligne ici : les séances incluses font partie des formules, les séances en plus se prennent en club.

Le message (Hugo, 2026-12-11) : un programme fait pour vous, disponible dans une application ; vous vous entraînez en autonomie ; votre coach fait des points avec vous dans l'année. Être accompagné dans le programme et dans l'exécution est ce qui fait atteindre ses objectifs, quels qu'ils soient, et c'est l'esprit Harmony d'accompagner ses membres. Page montée uniquement avec les blocs de l'Annexe A (A.6).

Revue « visiteur » du 2026-12-11 (validée par Hugo) : dire la réalité du service dès le haut (un programme sur mesure, des rendez-vous dans l'année, compris dans l'abonnement), pour ne pas laisser croire à un coach privé à chaque séance.

1. **Hero** (photo à droite) : « Coaching personnel compris dans votre abonnement », « Un programme sur mesure et un coach qui vous suit : un bilan pour commencer, votre programme dans l'application, puis des rendez-vous dans l'année. », ligne « Des séances incluses dès la formule Essential », « Demander une séance d'essai » en principal, « Voir les formules » en secondaire
2. **Comment ça marche** (Étapes en ligne, sans photo) : intro « Accompagner ses membres, c'est l'esprit Harmony » ; bilan, programme fait pour vous, entraînement à votre rythme, rendez-vous dans l'année, cette dernière étape disant le nombre de séances par an lu sur les formules (4 Essential, 6 Premium). L'application n'y est pas citée. Plus de section Chiffres séparée (vide, trop haute, Hugo 2026-12-11)
3. **Votre programme toujours avec vous** (Texte et photo encadré, avec un téléphone dessiné qui attend une capture de l'application) : l'application, dite une seule fois sur la page
4. **Leurs résultats** (Témoignages) : un résultat concret et l'accord écrit du membre ; la preuve remplace les arguments génériques
5. **Les coachs** : grille sans filtres, « Vous pouvez demander à changer de coach »
6. **FAQ**, en tête « Je suis déjà membre : comment demander mon bilan ? »
7. **CTA final** : essai

Retirés : le tableau des programmes par objectif (vide, et « programme » y voulait dire autre chose que le programme sur mesure), le bloc « Pourquoi » en trois colonnes.

## Cours collectifs : périmètre et pages retenues

**Deux templates** : le hub `/sport/cours-collectifs` et un gabarit cours, qui sert aux 4 pages de famille (avec un bloc « variantes » en plus) et aux ~30 fiches.

**Deux axes.** Le rangement par les 6 objectifs sert la compréhension et la conversion (hub, page club, planning). Le SEO est porté par les fiches, les pages de famille et le croisement cours + commune des pages club.

**Les 6 objectifs** : Se renforcer et sculpter, Se dépenser, Se dépasser, Bouger mieux et soulager son dos, Se détendre, Danser. Chaque cours porte un objectif principal, un secondaire facultatif, une intensité (doux, modéré, intense) et un format (salle, aqua, petit groupe), affichés en tags (toujours avec leur mot). Libellés éditables, à valider par le test d'arborescence (« Se dépenser » contre « Se dépasser », longueur de « Bouger mieux et soulager son dos »).

**Pages de famille** : Pilates, Yoga, Les Mills, Aqua (discipline à variantes avec une demande générique mesurée). Stretching à vérifier en Search Console.

**Aqua reste sur Fitness** : aquagym et aquabike sont des cours inclus, réservés dans Echino. Fitness ne parle jamais de natation (« cours aquatique ») ; l'école de natation ne parle jamais d'aquagym. Chacun renvoie à l'autre par une passerelle (B.5).

**Périmètre des fiches** :

1. **On ne rétrograde pas un actif** : une page qui a des apparitions et une position en Search Console garde sa page (Body Balance, Circuit Training, Core Training, à portée de la première page).
2. **Un cours sans historique** n'a sa page que s'il coche 2 critères sur 3 : demande mesurable, compréhensible hors contexte, besoin différent. Un niveau, un format ou un accessoire n'est jamais une page.

Soit une trentaine de fiches, contre environ 80 pages aujourd'hui : une migration avec réécriture, pas une création.

**Multilingue** : FR complet au lancement ; DE et EN sur les 4 familles et les 10 fiches prioritaires, le reste en V2 (à arbitrer avec le choix Polylang ou WPML).

**Slugs** : familles et fiches sous `/cours/[...]` (court, même chemin qu'aujourd'hui). Fil d'Ariane : Sport > Cours collectifs (ou Small Group Training) > [cours]. 301 de `/cours/yoga-pilates` vers la famille Pilates.

**H1 et title** : H1 = le nom du cours, seul. Title = « Cours de [cours] à Genève et Vaud | Harmony », ou « [cours] à Genève et Vaud | Harmony » quand « cours de » sonne faux (Les Mills). Aucune commune dans le title d'une fiche.

**Orthographe** : « Les Mills » en deux mots partout, slugs compris (`/cours/les-mills`).

## Bien-être

**Rôle.** La dimension bien-être de la marque. Vitrine : rien ne se réserve sur le site.

| Page | Slug | Intention | Composants clés |
|---|---|---|---|
| Bien-être (hub) | `/bien-etre` | Porter la vision bien-être, router vers espaces et soins | Texte, blocs vers espaces et soins, clubs concernés, CTA |
| Espaces wellness | `/bien-etre/espaces` | Présenter sauna, hammam, jacuzzi, jets et leur répartition | Présentation, tableau par club déduit des équipements (ajouter un sauna à un club l'y inscrit), galerie, liens vers les pages club. Piscine comptée ou non : Q55. Données client à confirmer : Q57 |
| Massage & physiothérapie | `/bien-etre/soins` | Vitrine des soins, vers la réservation externe | Un bloc par soin : où, avec qui, remboursement, tarifs, lien de réservation. Massage à Denges (Gregory Galenc, ASCA et RME, OneDoc) ; physiothérapie avec l'Hôpital de la Tour (Denges, Gland, Meyrin, Versoix, Veyrier). Clubs lus sur la fiche club. Tarifs, durées et rendez-vous physio entre crochets (Q56) |

## Actualités, Besoin d'aide ? et pages légales

Accessibles depuis le footer, jamais depuis le header.

| Page | Slug | Intention | Composants clés |
|---|---|---|---|
| Nous contacter | `/nous-contacter` | Recevoir et router toute demande écrite | Gabarit de la séance d'essai, autre motif : sujet (liste fermée qui porte la destination), club (obligatoire si le sujet part au club, présélectionné depuis une page club ou Tarifs), nom, e-mail, téléphone facultatif, message. Destinataire affiché. Paramètres `motif`, `club`, `source` |
| Actualités | `/actualites` | Contenu frais propre à Fitness (vie des clubs, nouveaux cours, événements) | Articles tagués Fitness de la collection partagée (B.1), un article à la une (le plus récent ou celui épinglé), puis une carte par article, état vide prévu, pas de pagination au lancement. Article (gabarit partagé, B.2) : thème, date, titre, chapeau, photo, corps avec liens dans le texte, clubs concernés (choisis par l'éditeur, ils alimentent aussi les pages club), « À lire aussi » (même thème d'abord, puis en rotation), CTA essai. Un thème par article, pas de signature. Copy à valider (Q58 à Q61) |
| Besoin d'aide ? | `/aide` | Résoudre en autonomie, puis router | FAQ complète par catégories, renvoi vers les pages club, formulaire en dernier recours |
| Mentions légales | `/mentions-legales` | Conformité | Contenu légal |
| Confidentialité | `/confidentialite` | Conformité LPD/RGPD | Contenu légal, gestion des cookies |

## Volume de pages (pour le devis)

Comptage en FR. Le DE et l'EN multiplient le contenu, pas les gabarits.

| Type | Nombre | Note |
|---|---|---|
| Pages à gabarit unique | ~19 | Accueil, Tarifs, Offre du moment, Séance d'essai, Nous contacter (même gabarit que l'essai), Offre entreprise, hub Clubs, hub Sport, Plateau fitness, hub Cours collectifs, hub Small Group Training, Coaching personnel, hub Bien-être, Espaces, Soins, Actualités, Besoin d'aide ?, 2 légales. Les 10 états /tarifs/[club] ne sont pas indexables |
| Pages club (même gabarit) | 10 | Contenu multiplié, un seul gabarit |
| Pages de famille | 4 | Pilates, Yoga, Les Mills, Aqua |
| Fiches cours | ~30 | Pages qui ont déjà une position, plus les cours qui cochent 2 critères sur 3 |
| **Total pages indexables au lancement** | **~63** | Hors fiches Small Group Training (même gabarit, nombre selon l'offre) |
| Cours sans page propre | ~30 | Sections d'une page de famille (avec ancre) ou filtres. Présents au planning, jamais orphelins |
