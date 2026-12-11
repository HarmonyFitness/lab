#!/usr/bin/env python3
"""Garde-fou de la bibliothèque de blocs (Annexe A > A.6).

Signale tout bloc écrit à la main dans une page au lieu d'appeler
HF.blocs : une colonne, un hero, une FAQ ou des témoignages doivent avoir
un seul dessin sur tout le site. À lancer avant chaque commit :
    python3 fitness/docs/outils/verif-blocs.py
Code de sortie 1 s'il trouve quelque chose.
"""
import pathlib, re, sys
racine = pathlib.Path(__file__).resolve().parents[2]
# Pages d'outillage, qui montrent les composants isolés.
IGNORE = {'components', 'sommaire', 'docs'}
INTERDIT = [
    (r'class="colonne', 'colonne écrite à la main : HF.blocs.colonnes'),
    (r'class="hero-club[" ]', 'hero écrit à la main : HF.blocs.hero'),
    (r'class="texte-photo', 'texte et photo écrit à la main : HF.blocs.textePhoto'),
    (r'class="etapes', 'étapes écrites à la main : HF.blocs.etapes'),
    (r'class="preuves"', 'chiffres écrits à la main : HF.blocs.chiffres'),
    (r'class="cta-essai', "appel à l'action écrit à la main : HF.blocs.appel / HF.vues.ctaEssai"),
    (r'HF\.vues\.faq\(', 'FAQ hors bloc : HF.blocs.faq'),
    (r'HF\.vues\.temoignages\(', 'témoignages hors bloc : HF.blocs.temoignages'),
    (r'HF\.vues\.storiesClub\(', 'galerie hors bloc : HF.blocs.galerie'),
    (r'<h1', 'H1 hors du bloc Hero (seuls l\'accueil et les pages d\'erreur en ont un à part)'),
]
# H1 tolérés : hero immersif de l'accueil, messages « introuvable ».
H1_OK = re.compile(r'h-display|inconnu|introuvable', re.I)
trouve = 0
for p in sorted(racine.rglob('index.html')):
    if IGNORE & set(p.relative_to(racine).parts):
        continue
    for n, ligne in enumerate(p.read_text(encoding='utf-8').splitlines(), 1):
        for motif, msg in INTERDIT:
            if re.search(motif, ligne) and not (motif == '<h1' and H1_OK.search(ligne)):
                print(f'{p.relative_to(racine)}:{n}: {msg}')
                trouve += 1
print('Aucun bloc hors bibliothèque.' if not trouve else f'{trouve} écart(s).')
sys.exit(1 if trouve else 0)
