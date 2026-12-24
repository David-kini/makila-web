# MAKILA — site de téléchargement

Site statique de présentation et de téléchargement de MAKILA, jeu PSP / PPSSPP créé par David Kini.
Les versions compilées du jeu sont dans `telechargement/` ; la plus récente est `MAKILA_PSP_2026-12-24.zip` (aucun code source). Vercel publie le site tel quel.

## Publier une nouvelle version du jeu

1. Ajouter le nouveau zip dans `telechargement/` sous un nom daté, par exemple `MAKILA_PSP_AAAA-MM-JJ.zip`. Ne pas supprimer ni remplacer les anciens. GitHub refuse les fichiers de plus de 100 Mo.
2. Dans `index.html`, section « Télécharger » : ajouter un `<li>` en tête de liste (bouton `btn`), et passer le bouton de l'ancienne version en `btn second`.
3. Mettre à jour le lien et la taille du bouton d'accueil, et la liste des missions si elle change.
