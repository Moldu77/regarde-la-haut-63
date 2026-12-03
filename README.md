# Regarde là haut 63

Site vitrine de **Regarde là haut 63** — photos et vidéos par drone et au sol,
réalisées par Elodie Bonfanti, télépilote à Thiers (Puy-de-Dôme).

Site statique en HTML, CSS et JavaScript, sans framework ni dépendance.
Hébergement : OVHcloud mutualisé.

Conception et réalisation : Maxym Duculty —
[LinkedIn](https://www.linkedin.com/in/maxym-duculty) ·
[GitHub](https://github.com/Moldu77)

## Contenu de la page d'accueil

Hero, puis dans l'ordre :

| Section             | Ancre                  |
| ------------------- | ---------------------- |
| Qui suis-je         | `#qui-suis-je`         |
| Prestations         | `#prestations`         |
| Réalisations        | `#realisations`        |
| Méthode (frise)     | `#methode`             |
| Cadre réglementaire | `#cadre-reglementaire` |
| Zone d'intervention | `#zone-intervention`   |
| FAQ                 | `#faq`                 |
| Contact (devis)     | `#contact`             |

## Structure

```
index.html                      Accueil
mentions-legales.html           Obligatoire — art. 6-III de la LCEN
politique-confidentialite.html  Obligatoire — art. 13 et 14 du RGPD
politique-cookies.html          Art. 82 de la loi Informatique et Libertés
cgv.html                        Conditions générales de vente
404.html                        Page d'erreur (noindex)
css/style.css                   Feuille de styles unique (BEM)
js/script.js                    Interactions
img/realisations/               Posters des vidéos (WebP)
img/icons/                      Logos Instagram et Facebook (SVG)
img/logo/, img/favicons/        Logo et favicons
img/og-image.jpg                Aperçu pour les partages (1200 × 630)
video/                          Vidéos des réalisations (WebM)
robots.txt, sitemap.xml         Référencement
.htaccess                       HTTPS, redirections, cache, compression
.github/workflows/deploy.yml    Déploiement FTP automatique vers OVH
_sources/                       Fichiers d'origine, non mis en ligne
GUIDE.md                        Guide de construction, étape par étape
MISE-EN-LIGNE.txt               Notes privées (ignoré par git)
```

Aucune étape de build : les fichiers du dépôt sont exactement ceux qui sont servis.

## Travailler en local

Ouvrir le dossier dans VS Code, puis clic droit sur `index.html` →
_Open with Live Server_. Sans l'extension :

```bash
python3 -m http.server 8000     # puis http://localhost:8000
```

---

## JavaScript

Tout le fichier `js/script.js` est dans une IIFE en `"use strict"`.

| Bloc | Rôle                                                                  |
| ---- | --------------------------------------------------------------------- |
| 1    | Menu mobile (bouton burger, `aria-expanded`)                          |
| 2    | Ombre du header au défilement (`requestAnimationFrame`)               |
| 3    | Boutons de filtre des réalisations, créés en JS (`aria-pressed`)      |
| 4    | Bouton « Copier » l'adresse e-mail                                    |
| 5    | Envoi du formulaire à Formspree en `fetch`, puis vidage des champs    |

> Les blocs 3 et 4 supposent que leurs éléments existent : sur les pages
> légales, ils provoquent une erreur dans la console. Les entourer d'un
> `if (...)` comme le bloc 5.

### Filtres des réalisations

Chaque carte vidéo porte un `data-label` qui doit correspondre à une valeur
du tableau `filterArr` (`particulier`, `professionnel`, `patrimoine`).
Une carte dont le label n'est pas dans le tableau n'apparaît qu'avec « Tous ».

### Formulaire de devis

Le formulaire est envoyé à **Formspree** (attribut `action` du `<form>`).
Le bloc 5 intercepte l'envoi, poste les données en arrière-plan, vide les
champs en cas de succès et affiche le message dans `#contact-status`.
Les messages arrivent sur l'adresse du compte Formspree.

---

## Ajouter une réalisation

1. Convertir la vidéo en WebM et la placer dans `video/`.
2. Extraire une image de la vidéo, la convertir en WebP et la placer dans
   `img/realisations/` (poster affiché avant la lecture).
3. Copier un `<article class="card video-card">` dans `index.html`, puis
   adapter le `data-label`, la durée, le titre et l'`id` du titre
   (référencé par `aria-labelledby` sur la `<video>`).

Les vidéos sont en `preload="none"` : rien n'est téléchargé avant le clic.

---

## Mise en ligne

Hébergement OVHcloud mutualisé, déploiement par FTP via le workflow
`.github/workflows/deploy.yml`. Les identifiants sont stockés dans les
secrets GitHub, jamais dans le dépôt. La procédure détaillée est dans une
note locale non versionnée.

---

## Référencement

- `<title>`, meta description et balises Open Graph / Twitter ciblent
  Thiers, Clermont-Ferrand, Vichy et les communes voisines.
- Données structurées JSON-LD `ProfessionalService` : zone desservie,
  coordonnées, réseaux sociaux.
- `og:image` doit rester une **URL absolue** : les réseaux sociaux
  ne résolvent pas les chemins relatifs.

---

## Modifier la charte graphique

Toutes les couleurs sont des variables CSS déclarées dans `:root`, en haut de
`css/style.css`. Aucun composant ne contient de couleur en dur : changer la
charte revient à modifier ce bloc.

Palette actuelle, reprise du logo : rose framboise `#BC3A69`,
doré `#C98A14`, fond crème `#FDFAF8`, prune `#1E1520`.

> Le doré n'atteint pas le contraste AA sur fond clair : il est réservé aux
> filets et aux pastilles. Ne pas l'utiliser pour du texte.

Les classes suivent la convention **BEM** (`.bloc__element--variante`),
et les propriétés CSS sont rangées dans l'ordre « recess »
(positionnement, boîte, typographie, visuel).

---

## Accessibilité

Navigation au clavier avec focus visible, `prefers-reduced-motion` respecté,
vidéos nommées par leur titre (`aria-labelledby`), carte de la zone
d'intervention décrite par un `<title>`, FAQ en `<details>` natifs.

Seules requêtes externes : Google Fonts et Formspree (à l'envoi du
formulaire). Pour supprimer la première, héberger les polices en local
dans `css/fonts/`.
