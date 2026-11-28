#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════
# Convertit des photos (JPG, PNG…) en WebP optimisé pour le site.
#
# Usage (depuis la racine du projet, dans Git Bash) :
#   bash _sources/optimiser-images.sh <photo ou dossier> <dossier de sortie> [largeur max]
#
# Exemples :
#   bash _sources/optimiser-images.sh _sources/photos/portrait.jpg img/
#   bash _sources/optimiser-images.sh _sources/photos/ img/realisations/ 1200
#
# Par défaut : 1600 px de large maximum (jamais agrandie), qualité 78.
# Les originaux ne sont pas modifiés. Nécessite ffmpeg (déjà installé).
# ═══════════════════════════════════════════════════════════════════
set -euo pipefail

source_path="${1:?Indique une photo ou un dossier à convertir}"
output_dir="${2:?Indique le dossier de sortie, par exemple img/}"
max_width="${3:-1600}"
quality=78

mkdir -p "$output_dir"

convert_one() {
  local input="$1"
  # Nom du fichier : minuscules, sans accents ni espaces (adresse web propre)
  local name
  name=$(basename "${input%.*}" | iconv -f utf-8 -t ascii//TRANSLIT 2>/dev/null \
    | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-|-$//g')
  local output="$output_dir/$name.webp"

  ffmpeg -y -v error -i "$input" \
    -vf "scale='min($max_width,iw)':-2:flags=lanczos" \
    -c:v libwebp -quality "$quality" -compression_level 6 "$output"

  printf '%-40s %8d Ko  ->  %-40s %6d Ko\n' \
    "$(basename "$input")" $(( $(stat -c%s "$input") / 1024 )) \
    "$output" $(( $(stat -c%s "$output") / 1024 ))
}

if [ -d "$source_path" ]; then
  find "$source_path" -maxdepth 1 -type f \
    \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.heic' -o -iname '*.tif' -o -iname '*.tiff' \) \
    -print0 | while IFS= read -r -d '' file; do convert_one "$file"; done
else
  convert_one "$source_path"
fi
