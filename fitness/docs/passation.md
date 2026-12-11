# Passation du lab Fitness (2026-11-30)

Pour une nouvelle session Claude qui reprend le design et le développement des
maquettes Harmony Fitness. Lire d'abord `fitness/CLAUDE.md` : règles, décisions
et méthode. Ce fichier ne dit que l'état en cours et ce qui n'est écrit nulle
part ailleurs. Il n'est pas publié (`fitness/docs/` est exclu du déploiement).

## Qui

- Hugo : consultant, décide de la structure. C'est lui qui parle à Claude.
- Christophe : designer UI. Richard : développeur. Fernando : contact Harmony
  pour Google.

## Où

- Dépôt GitHub `HarmonyFitness/lab`, dossier `fitness/`, publié sur
  lab.harmony.ch/fitness/ à chaque push sur `main` (`.github/workflows/deploy.yml`,
  FTPS). Ne pas modifier `deploy.yml` sans accord.
- Cahier des charges : pages Notion, qui font foi. Miroirs dans `docs/cdc/`.
  Questions : `docs/questions.md` et la page Notion « Questions ouvertes ».
  Identifiants Notion :
  - B.3 : 3a47b9d96f908103aad3e7522746e152
  - Section 7 : 38a7b9d96f9081c9ae8deb508eb8c6a5
  - Questions ouvertes : 3ec7b9d96f90810486c2c310a8f46ccc
  - Annexe A : 38a7b9d96f908113a40bfd79894c608c
  - Annexe C : 38a7b9d96f9081d4aa6fe19be04964cc

## Habitudes de travail (demandées par Hugo)

- Après chaque tâche : un commit en français, poussé sur `main` sans demander.
- Vérifier le rendu à 1280 et 375 px avant de pousser (Playwright).
- Après le déploiement, relire le journal du workflow : seuls des fichiers de
  `fitness/` doivent partir, jamais `docs/`, `CLAUDE.md` ni `.github/`.
- Jeton de version actuel : `2026-12-11zq`. Le changer dans toutes les pages
  dès qu'on touche `assets/` ou `data/`, puis vérifier qu'aucune page n'a gardé
  l'ancien.
- Une décision validée va dans CLAUDE.md, `docs/questions.md`, le miroir
  `docs/cdc/` concerné et Notion, dans le même mouvement.
- Jamais de tiret cadratin. Registre simple (« pour », pas « afin de »).
- Pas de fichier hors de `fitness/` sans accord.

## En cours

0. **Landing d'offre refaite le 30 novembre et publiée** (`offre-du-moment/`). Gabarit config
   (`DATA.campagnesLanding`) avec trois exemples (888 Black Friday, -250, 222),
   règles dans CLAUDE.md « Page Offre du moment ». Restent propres à la landing :
   l'encart récap du hero, les étiquettes de l'aperçu des cours, la galerie
   (à aligner sur le site si Hugo le demande). Le composant `carte` ne referme
   pas son `carte-bloc` (sans effet ailleurs, la landing ajoute le `</div>`).
   Ancienne page sauvée en local seulement (/tmp/offre-ancienne.html).
   Barre promo sur tout le site (slider si plusieurs campagnes, `?promos=toutes`
   pour la voir à plusieurs), point violet du menu retiré, démos dans
   `/components/` (3.8 et 3.9). Erreur JS déjà présente sur `/components/` :
   la démo 4.5 du compteur lit `HF.produit('bf-premium').validite`, absent.

1. **Notes Google rétablies le 30 novembre (Q76 point 6 mis à jour).** Clé « lab-releve-google-github »
   créée dans Google Cloud (projet harmony-lab), Places API (New) seulement,
   sans restriction de site (l'appel part de GitHub). Posée par Hugo dans le
   secret `GOOGLE_PLACES_KEY`. Premier relevé lancé à la main : 10 fiches lues,
   0 en échec, déploiement de `data/google.js` seul. Pages club, accueil et
   landing vérifiées.
   Reste à faire :
   - Plafond quotidien : « Modifier le quota » est grisé sur ce compte (essai
     gratuit). À poser quand le compte passe en payant.
   - Ancienne clé « Places API - maquettes fitness.harmony.ch » supprimée le
     30 novembre (accord de Hugo). Plus aucun appel depuis le 20 novembre
     environ, aucun appel Maps JavaScript en 30 jours. Récupérable dans
     Google Cloud jusqu'à fin décembre.
   - La clé « harmony-site-places » sert au site actuel harmony.ch (Hugo,
     confirmé par les métriques : 20 à 45 appels par jour, le lab n'appelle
     Google que par le relevé). Ne pas y toucher. Elle partage le projet,
     donc la tranche gratuite mensuelle de Google, avec le relevé du lab.
   - Relevé passé en mensuel le 30 novembre (Hugo : c'est une maquette),
     le 1er du mois à 4 h 17 UTC. Lancement à la main toujours possible.
   Ne jamais mettre une clé dans le dépôt ni dans le chat.
   Cache : `google.js` est appelé avec la date du jour. Un navigateur qui a
   chargé la page le jour même avant un relevé garde l'ancienne copie jusqu'au
   lendemain (vu le 30 novembre). Rechargement forcé pour s'en sortir.
2. **Q76, point 2** : `docs/questions.md` et la page Notion disent que Fernando
   a lancé la demande d'accès à l'API Google Business Profile. Ce n'est pas
   confirmé : Hugo a seulement validé le 10 novembre qu'il fallait le faire.
   Demander à Hugo la réponse de Fernando, puis corriger les deux.
3. Conditions de l'API Places : le relevé mensuel reste une solution de
   maquette. En production, API Google Business Profile côté serveur.
4. **Passe haute fidélité de la page club (30 novembre).** Fait : en-tête de
   section partagé, état d'ouverture dans le hero, bande infos + planning,
   prochaine séance, étoiles exactes, JSON-LD sans note ni GPS (Q78 ouverte).
   Reste de la critique à 30/40, pas encore traité : un slug inconnu affiche
   Blandonnet ; meta description identique d'un club à l'autre (variante Gym) ;
   onglets mobiles sans indice qu'il y en a d'autres ; filtres du planning qui
   listent des valeurs absentes du club ; trainings Gym non liés dans
   `carteExtra` ; liens WhatsApp et natation en « # » qui ont l'air actifs.
   Passe visuelle faite le même jour (hero photo à droite, tags, listes, planning, boutons mobiles pleine largeur, sans icônes). À reprendre ensuite : équipe, avis, blocs de bas de page.
   Le hub Clubs ne charge pas `google.js` : ses cartes affichent `[adresse]`.
5. **Revue design appliquée (30 novembre)** : échelle typographique, carte ou colonne, grammaire des liens, variantes de hero, ombres en jetons, feuille consolidée (vérifiée par captures pixel à pixel). Prochaine étape annoncée par Hugo : **travailler la charte graphique**. Photos réelles à demander à Harmony (10 à 15), sans quoi le rendu reste celui d'une maquette.
6. **Bleu d'action Fitness passé à #006B93 (30 novembre)**. Corporate garde #204D6E, l'École de natation #0079BD. Reporté dans le design system Fitness. Suite annoncée : travailler les composants principaux.
7. **Composants principaux (30 novembre)** : carte formule, bandeau essai, carte club, avis. Prochaine étape probable : socle commun aux cinq sites et charte Harmony Corporate.
8. **Charte (30 novembre)** : titres en Instrument Sans, en ligne. Le système de traits des en-têtes (filets + intro obligatoire) a été essayé puis retiré par Hugo : à laisser au UI designer. Il vit sur la branche `piste-traits` (ne pas la fusionner). Espace autour du point médian des noms de clubs : à régler.
9. **Direction monochrome (30 novembre, en ligne)** sur le modèle de webflow.com : noir et blanc, une couleur par verticale (Fitness #0079BD), blocs gris clair à contour fin, bandeau essai anthracite, pied de page blanc, titres gras. Voir CLAUDE.md, « Fidélité attendue ». Règles regroupées en fin de `wireframe.css`. Reste : couleur de l'École de natation, sort du violet des offres, vraies photos.
10. **Remboursement par l'assurance (10 décembre, allégé le 11)** : ligne d'inclusion avec point d'info, une ligne sous les formules, question de FAQ ; pas de bloc sous le prix ni de simulateur. Clubs Gym retirés des clubs référents. Voir CLAUDE.md, « Règles métier », et B.3 > Remboursement par l'assurance. Premium Platinum remboursable aussi (11 décembre). À confirmer : fourchette, paiement direct 2027.
