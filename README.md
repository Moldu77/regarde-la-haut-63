<h1>
  <img src="img/favicons/favicon-192.png" alt="" width="40" height="40" align="center" />
  Regarde là haut 63
</h1>

Site vitrine de **Regarde là haut 63** — photos et vidéos par drone 🚁 et au
sol 📷, à Thiers (Puy-de-Dôme) ⛰️.

Site statique en HTML, CSS et JavaScript, sans framework ni dépendance,
hébergé chez OVHcloud ☁️.

👨‍💻 Conception et réalisation : Maxym Duculty —
[LinkedIn](https://www.linkedin.com/in/maxym-duculty) ·
[GitHub](https://github.com/Moldu77)

## 📁 Structure

```
index.html                      Accueil
mentions-legales.html           Mentions légales
politique-confidentialite.html  Politique de confidentialité
politique-cookies.html          Politique de cookies
cgv.html                        Conditions générales de vente
404.html                        Page d'erreur
css/style.css                   Feuille de styles unique
js/script.js                    Interactions
img/                            Images, icônes, logo et favicons
video/                          Vidéos des réalisations (WebM)
robots.txt, sitemap.xml         Référencement
.htaccess                       HTTPS, redirections, cache, compression
.github/workflows/deploy.yml    Déploiement automatique
```

Aucune étape de build : les fichiers du dépôt sont ceux qui sont servis.

## 🛠️ Travailler en local

Ouvrir le dossier dans VS Code, puis clic droit sur `index.html` →
_Open with Live Server_. Sans l'extension :

```bash
python3 -m http.server 8000     # puis http://localhost:8000
```

## ✨ Fonctionnalités

- 📱 Menu mobile accessible, header qui s'ombre au défilement.
- 🎬 Réalisations en vidéo avec filtres par catégorie.
- ✉️ Formulaire de devis envoyé via Formspree, sans rechargement de page.
- 🗺️ Carte de la zone d'intervention en SVG.
- ❓ FAQ en `<details>` natifs.
- 🔎 Référencement local : balises meta, Open Graph et données structurées
  JSON-LD.

## 🎨 Conventions

- Classes CSS en **BEM** (`.bloc__element--variante`).
- Toutes les couleurs sont des variables déclarées dans `:root`, en haut de
  `css/style.css` : changer la charte revient à modifier ce bloc.
- ⚠️ Le doré (`--accent-2`) n'atteint pas le contraste AA sur fond clair : il
  est réservé aux filets et aux pastilles, jamais au texte.

## ♿ Accessibilité

Navigation au clavier avec focus visible, `prefers-reduced-motion` respecté,
vidéos nommées par leur titre, carte décrite par un `<title>`.
