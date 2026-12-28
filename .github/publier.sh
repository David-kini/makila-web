#!/bin/bash
# Crée les Releases qui manquent, d'après .github/versions.tsv (la dernière ligne = la version la plus récente).
# Sans argument : essai, rien n'est publié. Avec « publier » : crée les Releases.
# Un zip de plus de 100 Mio se dépose en morceaux dans la branche « morceaux » : NOM.zip.partie-aa, -ab... et NOM.zip.sha256
set -euo pipefail
derniere=$(tail -n 1 .github/versions.tsv | cut -f1)
while IFS=$'\t' read -r etiquette fichier titre notes; do
  nom=$(basename "$fichier")
  if [ "${1:-}" = publier ] && gh release view "$etiquette" >/dev/null 2>&1; then echo "Déjà publiée : $etiquette"; continue; fi
  if [ ! -f "$fichier" ]; then
    git fetch -q --depth 1 origin morceaux
    rm -rf /tmp/morceaux && mkdir -p /tmp/morceaux
    git archive FETCH_HEAD | tar x -C /tmp/morceaux
    cat /tmp/morceaux/"$nom".partie-* > "/tmp/$nom"
    (cd /tmp && sha256sum -c "/tmp/morceaux/$nom.sha256")
    fichier="/tmp/$nom"
  fi
  unzip -tq "$fichier"
  if unzip -Z1 "$fichier" | grep -vE '(/|EBOOT\.PBP|\.mkw|\.mkm|\.bin|\.raw|\.txt|/contenus\.cfg|/data/livre/[0-9a-f]{64}|/data/.*\.json)$'; then
    echo "::error::Fichiers inattendus dans $nom (listés ci-dessus)"; exit 1
  fi
  if [ "${1:-}" != publier ]; then echo "Essai : $etiquette, $(stat -c %s "$fichier") octets"; continue; fi
  latest=false; [ "$etiquette" = "$derniere" ] && latest=true
  gh release create "$etiquette" "$fichier" --title "$titre" --latest=$latest --target "$GITHUB_SHA" \
    --notes "$notes"$'\n\nTous droits réservés à David Kini (voir LICENCE.txt). Les archives « Source code » ajoutées par GitHub contiennent seulement la page du site, pas le code du jeu.' </dev/null
done < .github/versions.tsv
