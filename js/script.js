/* ═══════════════════════════════════════════════════════════════════
   Regarde là haut 63 — interactions du site
   Vanilla JS, aucune dépendance.

   Le fichier entier est enveloppé dans une IIFE : tout ce qui est
   déclaré ici reste privé et ne pollue pas l'objet window.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const siteHeader = document.getElementById("site-header");
  const mainNav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");

  /* 1. MENU MOBILE */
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

  /* 2. OMBRE DU HEADER AU DÉFILEMENT */
  if (siteHeader) {
    let ticking = false; // une mise à jour est-elle déjà prévue ?

    const updateHeader = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };

    const scrollHandler = () => {
      if (ticking) return; // déjà prévue pour la prochaine image
      ticking = true;
      requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", scrollHandler, { passive: true });
    updateHeader(); // état correct si la page est rechargée déjà défilée
  }

  /* 3. FILTRES DES RÉALISATIONS */
  const portofolioFilter = document.querySelector(".portofolio_filter");
  const videoRealisation = document.querySelectorAll(".video-card");

  const filterArr = ["Tous", "particulier", "professionnel", "patrimoine"];

  filterArr.forEach((filter) => {
    const button = document.createElement("button");
    button.classList.add("filter-video");
    button.dataset.label = filter;
    button.textContent = filter;
    button.setAttribute("aria-pressed", String(filter === "Tous")); // « Tous » actif au départ
    portofolioFilter.appendChild(button);
    button.addEventListener("click", (e) => {
      const allButtons = document.querySelectorAll(".filter-video");

      allButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");
      videoRealisation.forEach((video) => {
        if (video.dataset.label === filter || filter === "Tous") {
          video.style.display = "block";
        } else {
          video.style.display = "none";
        }
      });
    });
  });

  /* 4. BOUTON « COPIER » L'ADRESSE E-MAIL */
  const emailToCopy = document.getElementById("contact-email-address");
  const copyBtn = document.querySelector(".copy-button");

  copyBtn.addEventListener("click", (e) => {
    navigator.clipboard
      .writeText(emailToCopy.textContent)
      .then(() => {
        copyBtn.textContent = "email copié !";
        setTimeout(() => {
          copyBtn.textContent = "Copier";
        }, 1500);
      })
      .catch(() => {
        copyBtn.textContent = "échec de la copie";
      });
  });

  /* 5. ENVOI DU FORMULAIRE DE CONTACT */
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus) {
    const submitBtn = contactForm.querySelector('[type="submit"]');

    const showStatus = (message, type) => {
      contactStatus.textContent = message;
      contactStatus.classList.remove("is-success", "is-error");
      contactStatus.classList.add(type);
      contactStatus.hidden = false;
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault(); // on reste sur la page au lieu d'aller chez Formspree
      submitBtn.disabled = true;

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error();

        contactForm.reset(); // vide tous les champs
        showStatus(
          "Merci ! Votre demande a bien été envoyée, je vous réponds rapidement.",
          "is-success",
        );
      } catch {
        showStatus(
          "L'envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.",
          "is-error",
        );
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
