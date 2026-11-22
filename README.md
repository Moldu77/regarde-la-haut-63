# Regarde là haut 63

Site vitrine de **Regarde là haut 63** — photos et vidéos aériennes par drone,
secteur de Thiers (Puy-de-Dôme).

Site statique en HTML, CSS et JavaScript, sans framework ni dépendance.
Hébergement : OVHcloud mutualisé.

> **En construction.** Le header, le hero et le pied de page sont faits ;
> les huit sections du milieu et six des sept blocs JavaScript restent à
> écrire. La marche à suivre est dans **GUIDE.md**.

## Structure

```
index.html                      Accueil — sections à compléter
mentions-legales.html           Obligatoire — art. 6-III de la LCEN
politique-confidentialite.html  Obligatoire — art. 13 et 14 du RGPD
politique-cookies.html          Art. 82 de la loi Informatique et Libertés
cgv.html                        Conditions générales de vente
404.html                        Page d'erreur
css/style.css                   Feuille de styles unique, thèmes clair et sombre
js/script.js                    Interactions — blocs à compléter
img/                            Photos et vidéos
.htaccess                       HTTPS, redirections, cache, compression
.vscode/                        Extensions recommandées et réglages d'éditeur
.github/workflows/deploy.yml    Déploiement FTP automatique vers OVH
GUIDE.md                        Guide de construction, étape par étape
```

Aucune étape de build : les fichiers du dépôt sont exactement ceux qui sont servis.

## Travailler en local

Ouvrir le dossier dans VS Code, puis clic droit sur `index.html` →
_Open with Live Server_. Sans l'extension :

```bash
python3 -m http.server 8000     # puis http://localhost:8000
```

---

## Mise en ligne sur OVH

### Première fois, à la main

1. Dans l'espace client OVH, récupérer les identifiants FTP de l'hébergement.
2. Se connecter en SFTP (FileZilla, Cyberduck).
3. Déposer **le contenu** du dépôt dans le dossier `www/`, pas le dossier lui-même.
4. Activer le certificat SSL gratuit (Let's Encrypt) dans l'espace client,
   onglet _Multisite_. **À faire avant** de tester le site : la règle HTTPS
   du `.htaccess` boucle tant que le certificat n'est pas actif.
5. Vérifier que `https://www.regardelahaut63.fr` répond, et que la version
   sans `www` redirige bien vers celle avec.

### Ensuite, automatiquement

Le workflow `deploy.yml` envoie les fichiers à chaque push sur `main`.
Il faut d'abord créer trois secrets dans GitHub
(_Settings → Secrets and variables → Actions_) :

| Secret         | Valeur                                                          |
| -------------- | --------------------------------------------------------------- |
| `FTP_SERVER`   | `ftp.cluster0XX.hosting.ovh.net` — visible dans l'espace client |
| `FTP_USERNAME` | identifiant FTP                                                 |
| `FTP_PASSWORD` | mot de passe FTP                                                |

Ces valeurs ne doivent jamais apparaître dans un fichier du dépôt.

---

## À compléter avant la mise en ligne

Les informations manquantes sont surlignées en orange sur les pages légales.
Pour les lister :

```bash
grep -rn 'class="placeholder"' *.html
```

| Où               | Information                                                         |
| ---------------- | ------------------------------------------------------------------- |
| Partout          | Prénom, nom, téléphone                                              |
| Mentions légales | Statut juridique, adresse du siège, SIRET, code APE                 |
| Mentions légales | Régime de TVA, ou mention « TVA non applicable, art. 293 B du CGI » |
| Mentions légales | N° d'exploitant UAS AlphaTango, attestation de formation télépilote |
| Mentions légales | Assureur et n° de police RC aérienne                                |
| Mentions légales | Hébergeur (OVH SAS, 2 rue Kellermann, 59100 Roubaix)                |
| Mentions légales | **Médiateur de la consommation**                                    |
| Confidentialité  | Sous-traitants réels : hébergeur, transfert de fichiers, comptable  |
| Cookies          | Outil de mesure d'audience, s'il est installé                       |
| CGV              | Régime de TVA, tarif horaire des corrections supplémentaires        |
| Partout          | Nom de domaine réel, si différent de `regardelahaut63.fr`           |

> L'adhésion à un **médiateur de la consommation** est obligatoire dès qu'on
> vend à des particuliers (art. L.612-1 du code de la consommation). C'est le
> point le plus souvent oublié, et son absence est sanctionnée par une amende
> administrative.

---

## Brancher le formulaire de devis

Le formulaire valide les champs mais n'envoie rien : un site statique ne peut
pas expédier d'e-mail. Le point d'accroche est signalé dans `js/script.js`
par le commentaire `ENVOI RÉEL`.

Trois options, de la plus simple à la plus souple :

1. **Formspree** ou **Netlify Forms** — aucun code serveur. Renseigner
   l'attribut `action` du formulaire et remplacer le bloc signalé par un `fetch`.
2. **Un script PHP** — l'hébergement OVH mutualisé le permet. Déposer un
   `envoi.php` à la racine et y pointer le `fetch`.
3. **Un service transactionnel** (Brevo, Mailjet) si le volume grandit.

Dans tous les cas, la case RGPD reste obligatoire et la **date du consentement
doit être conservée** avec le message.

---

## Remplacer les visuels

Les vignettes de la section « Réalisations » sont dessinées en SVG et en
dégradés CSS. Ce sont des placeholders. Pour mettre de vraies photos,
remplacer dans `index.html` :

```html
<div class="shot" style="--s1:#A66C86;--s2:#E3AEB4;--s3:#FBE2B8">
  <span class="tag">Immobilier</span><span class="dur">0:42</span>
  <svg style="color:#7A4A63"><use href="#ridge-a" /></svg>
</div>
```

par :

```html
<div class="shot">
  <img
    src="img/escoutoux.webp"
    alt="Vue aérienne d'une maison de bourg et de son verger, à Escoutoux"
    width="1600"
    height="1000"
    loading="lazy"
  />
  <span class="tag">Immobilier</span><span class="dur">0:42</span>
</div>
```

puis ajouter à la fin de `css/style.css` :

```css
.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

Les attributs `alt` comptent pour l'accessibilité et le référencement :
décrire ce que montre l'image, jamais « photo drone ».

Format conseillé : **WebP, 1600 px de large, moins de 250 ko**.

---

## Modifier la charte graphique

Toutes les couleurs sont des variables CSS déclarées en haut de
`css/style.css`, dans trois blocs : `:root` (thème clair),
`@media (prefers-color-scheme: dark)` et `:root[data-theme="dark"]`.

Changer la charte revient à modifier ces blocs — aucun composant ne contient
de couleur en dur, à deux exceptions près signalées par un commentaire
(le rond noir du logo et les étiquettes posées sur les images).

Palette actuelle, reprise du logo : rose framboise `#BC3A69`,
doré `#C98A14`, crème `#F7F1E8`, prune `#1E1520`.

> Le doré n'atteint pas le contraste AA sur fond clair : il est réservé aux
> fonds sombres et aux marqueurs non textuels. Ne pas l'utiliser pour du texte.

---

## Après la mise en ligne

- Déclarer le site dans la **Google Search Console** et y soumettre le sitemap.
- Créer et remplir le **profil Google Business**. Pour une activité locale,
  c'est ce qui amène le plus de demandes — davantage que le site lui-même.
- Vérifier le rendu avec [PageSpeed Insights](https://pagespeed.web.dev/).

## Accessibilité

Contrastes conformes AA, navigation au clavier avec focus visible,
`prefers-reduced-motion` respecté, aucun texte en image, aucun script tiers
en dehors de Google Fonts.

Pour supprimer la dernière requête externe — et tout dépôt de cookie tiers —
héberger les polices en local dans `css/fonts/`.
