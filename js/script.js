/* ═══════════════════════════════════════════════════════════════════
   Regarde là haut 63 — interactions du site
   Vanilla JS, aucune dépendance.

   Le fichier entier est enveloppé dans une IIFE : tout ce qui est
   déclaré ici reste privé et ne pollue pas l'objet window.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* const par défaut, let seulement si la variable doit être réaffectée.
     var est à éviter : sa portée est la fonction entière (pas le bloc)
     et il est « remonté » en haut de la fonction, source de bugs. */
  const siteHeader = document.getElementById("site-header");
  const mainNav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");

  /* Respecte le réglage système « réduire les animations ».
     À appeler avant toute animation de défilement. */
  function prefersReduced() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  /* ───────────────────────────────────────────────────────────────
     1. MENU MOBILE — fourni comme modèle
     Observe trois choses, tu les réutiliseras partout ensuite :
       · on vérifie que l'élément existe avant d'y toucher ;
       · on bascule la visibilité avec .hidden, pas avec style.display ;
       · on tient aria-expanded à jour, sinon le menu est muet pour
         un lecteur d'écran.
     ─────────────────────────────────────────────────────────────── */
  function isMobile() {
    return window.matchMedia("(max-width: 920px)").matches;
  }

  function closeNav() {
    if (!mainNav || !menuToggle) return;
    if (isMobile()) {
      mainNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    } else {
      mainNav.hidden = false;
    }
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const opening = mainNav.hidden;
      mainNav.hidden = !opening;
      menuToggle.setAttribute("aria-expanded", String(opening));
    });

    window.addEventListener("resize", function () {
      if (!isMobile()) {
        mainNav.hidden = false;
        menuToggle.setAttribute("aria-expanded", "false");
      } else if (menuToggle.getAttribute("aria-expanded") !== "true") {
        mainNav.hidden = true;
      }
    });

    closeNav();

    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".main-nav a")) closeNav();
    });
  }

  /* ───────────────────────────────────────────────────────────────
     2. OMBRE DU HEADER AU DÉFILEMENT — À ÉCRIRE
     Objectif : ajouter la classe "is-scrolled" sur #site-header dès que la page
     a défilé de plus de 12 px, la retirer sinon.

     Indices :
       · window.pageYOffset donne la position de défilement ;
       · element.classList.toggle("is-scrolled", condition) fait les deux
         sens en une ligne ;
       · l'événement scroll se déclenche des dizaines de fois par
         seconde : passe { passive: true } en 3e argument, et regarde
         requestAnimationFrame pour ne travailler qu'une fois par image.
     ─────────────────────────────────────────────────────────────── */

  /* ───────────────────────────────────────────────────────────────
     3. DÉFILEMENT DOUX SUR LES ANCRES — À ÉCRIRE
     Objectif : un clic sur <a href="#prestations"> fait défiler en douceur
     au lieu de sauter.

     Indices :
       · document.querySelectorAll('a[href^="#"]') sélectionne les liens
         dont le href COMMENCE par # ;
       · récupère l'id avec getAttribute("href").slice(1), puis
         document.getElementById ;
       · si la cible n'existe pas, ne fais rien (laisse le lien agir) ;
       · sinon e.preventDefault() puis window.scrollTo({ top, behavior }) ;
       · pour le top : t.getBoundingClientRect().top + window.pageYOffset
         moins ~70 px, sinon le header collant recouvre le titre.
     ─────────────────────────────────────────────────────────────── */

  /* ───────────────────────────────────────────────────────────────
     4. FILTRES DES RÉALISATIONS — À ÉCRIRE
     Objectif : les boutons Tout / Particuliers / Professionnels
     affichent ou masquent les cartes.

     Structure HTML prévue :
       <button data-filter="particulier" aria-pressed="false">
       <article class="work-item" data-cat="particulier">

     Indices :
       · btn.dataset.filter lit data-filter ;
       · au clic, mets aria-pressed="true" sur le bouton cliqué et
         "false" sur les autres — une boucle sur tous les boutons avec
         String(b === btn) suffit ;
       · puis masque chaque carte dont data-cat ne correspond pas,
         sauf si le filtre vaut "all" ;
       · utilise it.hidden, le CSS prévoit déjà .work-item[hidden].
     ─────────────────────────────────────────────────────────────── */

  /* ───────────────────────────────────────────────────────────────
     6. FORMULAIRE DE DEVIS — À ÉCRIRE
     Objectif : valider les champs obligatoires, afficher un message
     clair si quelque chose manque, sinon afficher la confirmation.

     Indices :
       · e.preventDefault() en premier, sinon la page se recharge ;
       · construis un tableau "missing" des champs vides, puis un seul
         message : "Il manque " + missing.join(", ") + "." — c'est plus
         utile qu'une erreur par champ ;
       · n'oublie pas la case RGPD : elle est obligatoire ;
       · mets le focus sur le premier champ fautif, c'est ce qui fait
         la différence pour la navigation au clavier ;
       · regex d'e-mail suffisante ici : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/ ;
       · un site statique n'envoie rien : la confirmation est pour plus
         tard, quand le formulaire sera branché (voir README.md).
     ─────────────────────────────────────────────────────────────── */

  /* ───────────────────────────────────────────────────────────────
     7. BOUTONS « COPIER » — À ÉCRIRE
     Objectif : copier l'adresse e-mail au clic, et le dire à l'usager.

     Indices :
       · navigator.clipboard.writeText(texte) renvoie une promesse ;
       · elle ÉCHOUE dans certains contextes : enchaîne un .catch() et
         prévois un repli, ne laisse jamais le bouton sans réaction ;
       · remets le libellé d'origine après ~1,5 s avec setTimeout.
     ─────────────────────────────────────────────────────────────── */
})();
