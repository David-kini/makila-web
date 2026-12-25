# MAKILA — site de téléchargement

Site statique de présentation et de téléchargement de MAKILA, jeu PSP / PPSSPP créé par David Kini.
Les versions compilées du jeu sont dans les [Releases](https://github.com/David-kini/makila-web/releases) ; `vercel.json` y envoie les adresses `/telechargement/...` du site, et le dossier `telechargement/` en garde une copie ; la plus récente est `MAKILA_PSP_2026-12-25.zip` (aucun code source : ce dépôt est public). Vercel publie le site tel quel.

## Licence

Licence privée, tous droits réservés : voir [LICENCE.txt](LICENCE.txt). Ce dépôt est public pour distribuer le jeu, pas pour autoriser la réutilisation de son contenu. Les éléments d'autres auteurs sont dans [CREDITS.md](CREDITS.md).

## Publier les versions du jeu dans les Releases

Onglet Actions > « Publier les versions du jeu » > Run workflow. Le script `.github/publier.sh` crée les Releases qui manquent, d'après `.github/versions.tsv`. Aucune clé n'est nécessaire.

## Publier une nouvelle version du jeu

1. Ajouter le nouveau zip dans `telechargement/` sous un nom daté, par exemple `MAKILA_PSP_AAAA-MM-JJ.zip`. Y mettre `MAKILA/LICENCE.txt` et `MAKILA/CREDITS.txt` (copie de `CREDITS.md`). Ne pas supprimer ni remplacer les anciens. GitHub refuse les fichiers de plus de 100 Mio (104 857 600 octets) : au-delà, déposer le zip en morceaux dans la branche `morceaux` (voir `.github/publier.sh`). Ajouter une ligne à la fin de `.github/versions.tsv`.
2. Dans `index.html`, section « Télécharger » : mettre la nouvelle version en tête, et déplacer l'ancienne en premier dans « Versions précédentes » (bouton `btn second`).
3. Dans `vercel.json`, ajouter la redirection vers le fichier de la Release.
4. Mettre à jour le lien et la taille du bouton d'accueil, et la liste des missions si elle change.
