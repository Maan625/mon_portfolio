const navbar = document.querySelector(".navbar");
const navbarCollapse = document.querySelector(".navbar-collapse");
const navbarToggler = document.querySelector(".navbar-toggler");
const currentYear = document.querySelector("[data-current-year]");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

// =========================
// NAVBAR
// =========================

const updateNavbar = () => {
  navbar?.classList.toggle("scrolled", window.scrollY > 12);
};

updateNavbar();

window.addEventListener("scroll", updateNavbar, {
  passive: true,
});

// Fermer le menu mobile après un clic sur un lien
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse?.classList.contains("show")) {
      navbarToggler?.click();
    }
  });
});

// =========================
// ANNÉE ACTUELLE
// =========================

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// =========================
// SÉCURITÉ DES LIENS EXTERNES
// =========================

document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.rel = "noopener noreferrer";
});

// =========================
// FORMULAIRE DE CONTACT
// =========================

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    const formData = new FormData(contactForm);

    const name = (formData.get("name") || "")
      .toString()
      .trim();

    const email = (formData.get("email") || "")
      .toString()
      .trim();

    const company = (formData.get("company") || "")
      .toString()
      .trim();

    const message = (formData.get("message") || "")
      .toString()
      .trim();

    // =========================
    // VALIDATION
    // =========================

    if (!name || !email || !message) {
      formFeedback.textContent =
        "Merci de remplir les champs obligatoires.";

      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      formFeedback.textContent =
        "Merci de saisir une adresse email valide.";

      return;
    }

    // =========================
    // ÉTAT : ENVOI EN COURS
    // =========================

    formFeedback.textContent =
      "Envoi du message en cours...";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Envoi...";
    }

    try {
      // =========================
      // ENVOI VERS FORMSPREE
      // =========================

      const response = await fetch(
        "https://formspree.io/f/xoeeydyy",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      // =========================
      // SUCCÈS
      // =========================

      if (response.ok) {
        formFeedback.textContent =
          "Merci pour votre message. Il a bien été envoyé.";

        contactForm.reset();
      }

      // =========================
      // ERREUR FORMSPREE
      // =========================

      else {
        const data = await response.json();

        console.error(
          "Erreur Formspree :",
          data
        );

        formFeedback.textContent =
          "Une erreur est survenue pendant l’envoi. Merci de réessayer.";
      }
    }

    // =========================
    // ERREUR RÉSEAU
    // =========================

    catch (error) {
      console.error(
        "Erreur réseau :",
        error
      );

      formFeedback.textContent =
        "Impossible d’envoyer le message. Vérifiez votre connexion puis réessayez.";
    }

    // =========================
    // RÉACTIVER LE BOUTON
    // =========================

    finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent =
          "Envoyer le message";
      }
    }
  });
}

// =========================
// ANIMATIONS AU SCROLL
// =========================

const animatedElements =
  document.querySelectorAll("[data-reveal]");

if (
  "IntersectionObserver" in window &&
  !window
    .matchMedia(
      "(prefers-reduced-motion: reduce)"
    )
    .matches
) {
  const observer = new IntersectionObserver(
    (entries, revealObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(
            "is-visible"
          );

          revealObserver.unobserve(
            entry.target
          );
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  animatedElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}