# Guide de construction

Ce dossier est une **base de travail**, pas le site fini. Le header, le hero
et le pied de page sont fournis comme modèle ; les huit sections du milieu
sont à toi.

L'idée : tu as sous les yeux un exemple complet de la manière dont ce site
est écrit, et tu reproduis la même logique sur le reste.

---

## 1. Démarrer

```bash
cd regarde-la-haut-63
code .
```

VS Code va proposer d'installer les extensions recommandées — accepte.
Les deux qui comptent vraiment :

- **Live Server** — clic droit sur `index.html` → *Open with Live Server*.
  La page se recharge à chaque sauvegarde.
- **axe Linter** — signale les erreurs d'accessibilité pendant que tu écris
  (label manquant, contraste insuffisant, ordre de titres cassé). C'est au
  programme d'OpenClassrooms et c'est posé en soutenance.

Le reste (Prettier, EditorConfig) est déjà configuré : le formatage se fait
tout seul à la sauvegarde, tu n'as pas à t'en occuper.

## 2. Méthode de travail

**Une section à la fois, et un commit par section.**

```bash
git add .
git commit -m "feat: section prestations"
```

À la fin de chaque section, deux réflexes :

1. **Réduis la fenêtre à 390 px de large.** Si ça déborde, corrige tout de
   suite — après trois sections, tu ne sauras plus laquelle a cassé quoi.
2. **Relis le CSS que tu viens d'écrire** et cherche les codes hexadécimaux.
   Il ne doit y en avoir aucun : tout passe par les variables définies en
   haut de `css/style.css`.

## 3. Ce qui est fourni, ce que tu écris

| Fourni | Pourquoi |
|---|---|
| Palette et variables CSS | Elles viennent du logo, tu ne peux pas les deviner |
| Reset, typographie, utilitaires | `.container`, `.button`, `.section-label`, `.grid`, `.card` |
| Header, hero, pied de page | Ton modèle de référence |
| Pages légales | C'est du contenu juridique, pas un exercice de code |
| `.htaccess`, workflow, SEO | De l'infrastructure, pas de l'apprentissage |

Tu écris : les huit sections, leur CSS, et six des sept blocs de `js/script.js`.

> **Le corrigé existe.** L'archive complète que je t'ai envoyée avant contient
> la version finie. Ouvre-la quand tu es bloqué plus de vingt minutes, pas
> avant — sinon tu recopies au lieu d'apprendre.

---

## 4. Les huit sections

### Étape 1 — Prestations

Deux colonnes côte à côte : Particuliers et Professionnels. Chaque colonne a
un en-tête (`.service-card__header`) et une liste d'items (`.offer`) : icône, titre,
description, fourchette de prix.

**Indices**

- Pour les deux colonnes : `grid-template-columns: repeat(auto-fit, minmax(310px, 1fr))`.
  Cette seule ligne gère le responsive — pas besoin de media query, les
  colonnes passent l'une sous l'autre quand il n'y a plus la place.
- Les icônes SVG : mets `stroke="currentColor"` dessus. Elles prendront
  automatiquement la couleur du texte parent, donc du thème clair ou sombre.
- Sépare les items par une bordure basse, et retire-la sur le dernier avec
  `.offer:last-child { border-bottom: 0 }`.

### Étape 2 — Réalisations

Une barre de filtres, puis une grille de cartes. Chaque carte : un visuel en
16/10, une étiquette de catégorie, une durée, puis titre et description.

**Indices**

- Grille : `repeat(auto-fill, minmax(278px, 1fr))`. Attention, `auto-fill`
  et `auto-fit` ne font pas la même chose — `auto-fill` garde des colonnes
  vides en réserve, `auto-fit` les écrase. Pour une galerie, `auto-fill`.
- Le visuel : `aspect-ratio: 16/10` tient la proportion sans JavaScript.
- Les crêtes dessinées : `<svg><use href="#ridge-a"/></svg>` réutilise les
  symboles déjà déclarés en haut de `index.html`. Trois variantes
  disponibles : `#ridge-a`, `#ridge-b`, `#ridge-c`.
- Prépare le filtrage dès maintenant : `data-cat="particulier"` sur chaque
  carte, `data-filter="particulier"` sur chaque bouton.

### Étape 3 — Méthode

Quatre étapes numérotées, côte à côte.

**Indice qui vaut le détour** : ne tape pas « 01 », « 02 » dans le HTML.
Utilise un compteur CSS — `counter-reset` sur le conteneur,
`counter-increment` sur chaque étape, et `content: "0" counter(nom)` dans un
`::before`. Si tu ajoutes une étape plus tard, la numérotation se refait
toute seule.

### Étape 4 — Tarifs

La plus grosse. Un bandeau coloré (`.band`), trois forfaits, puis
l'estimateur de budget.

**Indices**

- Les trois cartes doivent avoir la même hauteur et leur bouton aligné en
  bas, quelle que soit la longueur de la liste. La recette :
  `display: flex; flex-direction: column` sur la carte, puis
  `margin-top: auto` sur le bouton. C'est le réflexe flexbox le plus utile
  à retenir de tout ce projet.
- La carte mise en avant porte une pastille positionnée en absolu
  (`position: absolute; top: -10px`), donc sa parente a besoin de
  `position: relative`.
- L'estimateur : deux colonnes, les contrôles à gauche, l'affichage à
  droite en `position: sticky`.
- Mets `aria-live="polite"` sur le bloc d'affichage du total. Sans ça, un
  lecteur d'écran ne dira jamais que le montant a changé.

### Étape 5 — Cadre réglementaire

Quatre blocs courts, séparés par une barre verticale colorée. La section la
plus simple — fais-la après les tarifs, ça repose.

**Indice** : `border-left: 2px solid var(--accent-2)` plus un `padding-left`.
Pas de carte, pas d'ombre : le filet suffit à marquer le bloc.

### Étape 6 — Zone d'intervention

Deux colonnes : du texte avec des pastilles de communes à gauche, une carte
schématique à droite.

**Indice** : la carte SVG est une trentaine de lignes de coordonnées, ça ne
t'apprendra rien de les retrouver. Récupère le bloc `<svg>` dans le corrigé
et concentre-toi sur la mise en page autour.

### Étape 7 — FAQ

Six questions dépliantes.

**Indice important** : utilise `<details>` et `<summary>`, pas du JavaScript.
Le natif gère déjà le clavier, l'accessibilité et l'état ouvert/fermé. Pour
styler : masque le marqueur par défaut avec
`summary::-webkit-details-marker { display: none }` et `list-style: none`,
puis dessine un chevron en `::after` avec deux bordures et une rotation de
45°. `details[open] summary::after` le retourne.

C'est la leçon de la section : **tout n'a pas besoin de JavaScript.**

### Étape 8 — Contact

Le formulaire et le bloc de coordonnées.

**Indices**

- Chaque champ a un `<label for="x">` relié à un `id="x"`. Pas de
  placeholder à la place du label : il disparaît dès qu'on tape.
- Mets `novalidate` sur le `<form>`. Sinon le navigateur affiche ses propres
  messages et ton JavaScript ne sert à rien.
- La case RGPD est `required`, et son libellé renvoie à la politique de
  confidentialité.
- Les liens `mailto:` ne marchent pas partout : affiche l'adresse en texte
  sélectionnable, avec un bouton « Copier » à côté.

---

## 5. Puis le JavaScript

Ouvre `js/script.js`. Le bloc 1 (menu mobile) est écrit, les six autres sont
balisés avec leurs indices. Fais-les dans l'ordre : ils vont du plus simple
au plus délicat.

Le bloc 5, l'estimateur, est le plus formateur. Un conseil avant de
commencer : écris **une seule fonction** `compute()` qui lit l'état des
champs et réécrit les textes, puis branche-la sur chaque événement. Si tu te
retrouves à dupliquer du calcul dans trois gestionnaires, c'est que le
découpage est mauvais.

---

## 6. Les pièges classiques

- **Un hexadécimal dans ton CSS.** Il y en aura un qui passe. Cherche-les en
  fin de section : `#` suivi de six caractères.
- **Oublier le mobile.** Vérifie à 390 px après chaque section, pas à la fin.
- **`style.display = "none"` au lieu de `.hidden`.** Le second est plus court,
  plus lisible, et le CSS du projet le prend déjà en compte.
- **Les titres dans le désordre.** Un seul `<h1>` par page, puis `<h2>` par
  section, `<h3>` à l'intérieur. Ne saute pas de niveau pour une raison
  visuelle — c'est la taille en CSS qu'on ajuste, pas la balise.
- **`dataset` renvoie du texte.** `+o.dataset.lo` pour obtenir un nombre.

## 7. Avant de considérer que c'est fini

- [ ] Les six blocs JavaScript fonctionnent
- [ ] Rien ne déborde à 390 px
- [ ] Navigation au clavier : `Tab` atteint tout, le focus se voit
- [ ] Aucun avertissement de l'extension axe Linter
- [ ] HTML validé sur [validator.w3.org](https://validator.w3.org/)
- [ ] Aucune couleur en dur dans le CSS
- [ ] Les liens entre pages légales et accueil fonctionnent dans les deux sens

Ensuite seulement : les vraies images, les infos légales de ta sœur, et la
mise en ligne. Le reste est dans `README.md`.
