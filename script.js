/* JavaScript limité au menu mobile et au lecteur vidéo.
   Tout le contenu et tous les liens restent présents dans le HTML. */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
}

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  navigation?.classList.toggle("is-open", open);
});
navigation?.addEventListener("click", (event) => {
  if (event.target.closest("a[href]")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton?.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeMenu();
});
window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

// La connexion à YouTube commence après le clic sur l’aperçu.
document.querySelectorAll("[data-video]").forEach((poster) => {
  poster.addEventListener("click", (event) => {
    event.preventDefault();
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(poster.dataset.video)}?autoplay=1`;
    player.title = "Clip promotionnel de la brasserie Danann";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    poster.parentElement.replaceChildren(player);
    player.focus();
  });
});

// En-tête fixe : ombre légère dès que la page défile.
const siteHeader = document.querySelector(".site-header");
function updateHeaderShadow() {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", updateHeaderShadow, { passive: true });
updateHeaderShadow();

// En-tête : se masque quand on descend, réapparaît dès qu'on remonte.
// Il reste visible en haut de page, quand le menu mobile est ouvert
// et quand on navigue au clavier dans l'en-tête.
const rootElement = document.documentElement;
const SCROLL_THRESHOLD = 8; // pixels à parcourir avant de changer d'état
const AUTO_HIDE_DELAY = 1500; // ms avant que l'en-tête réapparu se rétracte
let lastScrollY = window.scrollY;
let autoHideTimer;

function headerMustStay() {
  return (
    menuButton?.getAttribute("aria-expanded") === "true" ||
    siteHeader?.contains(document.activeElement)
  );
}
function setHeaderHidden(hidden, force = false) {
  if (!siteHeader) return;
  if (hidden && !force && headerMustStay()) hidden = false;
  siteHeader.classList.toggle("is-hidden", hidden);
  // les ancres s'arrêtent en haut de l'écran quand l'en-tête est masqué
  rootElement.classList.toggle("header-hidden", hidden);
}
// Après un défilement vers le haut, l'en-tête se rétracte de lui-même
// au bout de 1,5 s, sauf si la souris est dessus, si le menu est ouvert
// ou si le focus clavier s'y trouve.
function scheduleAutoHide() {
  clearTimeout(autoHideTimer);
  autoHideTimer = setTimeout(() => {
    if (!siteHeader || window.scrollY <= siteHeader.offsetHeight) return;
    if (siteHeader.matches(":hover")) return;
    setHeaderHidden(true);
  }, AUTO_HIDE_DELAY);
}
function updateHeaderVisibility() {
  if (!siteHeader) return;
  const maxScroll = rootElement.scrollHeight - window.innerHeight;
  // bornes : évite les faux « retours en haut » du rebond sur mobile
  const y = Math.min(Math.max(window.scrollY, 0), maxScroll);
  if (y <= siteHeader.offsetHeight) {
    clearTimeout(autoHideTimer);
    setHeaderHidden(false);
    lastScrollY = y;
    return;
  }
  const delta = y - lastScrollY;
  if (Math.abs(delta) < SCROLL_THRESHOLD) return;
  setHeaderHidden(delta > 0);
  if (delta < 0) scheduleAutoHide();
  else clearTimeout(autoHideTimer);
  lastScrollY = y;
}
window.addEventListener("scroll", updateHeaderVisibility, { passive: true });

// navigation au clavier : l'en-tête réapparaît dès qu'un de ses liens reçoit le focus
siteHeader?.addEventListener("focusin", () => setHeaderHidden(false));
siteHeader?.addEventListener("focusout", scheduleAutoHide);
// souris sur l'en-tête : on suspend la rétractation, elle reprend à la sortie
siteHeader?.addEventListener("mouseenter", () => clearTimeout(autoHideTimer));
siteHeader?.addEventListener("mouseleave", scheduleAutoHide);
// menu mobile ouvert : l'en-tête ne doit pas disparaître ;
// une fois le menu refermé, le délai de rétractation repart
menuButton?.addEventListener("click", () => {
  setHeaderHidden(false);
  if (menuButton.getAttribute("aria-expanded") !== "true") scheduleAutoHide();
});

// Liens vers une ancre de la même page : on décide de l'état de l'en-tête
// avant le défilement, pour que la section ne se cache pas dessous.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href*='#']");
  if (!link) return;
  const url = new URL(link.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  const goingDown = target.getBoundingClientRect().top > 0;
  const nearTop = target.getBoundingClientRect().top + window.scrollY <= siteHeader.offsetHeight;
  setHeaderHidden(goingDown && !nearTop, true);
});

// Formulaire de contact : vérification des champs avant l'envoi.
// Le site étant statique, l'envoi est simulé (aucun message n'est transmis).
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  const rules = [
    ["contact-name", (f) => (f.value.trim() ? "" : "Indiquez votre nom et prénom.")],
    [
      "contact-email",
      (f) =>
        !f.value.trim()
          ? "Indiquez votre adresse e-mail."
          : f.validity.typeMismatch
            ? "Cette adresse e-mail ne semble pas valide (exemple : nom@domaine.fr)."
            : "",
    ],
    ["contact-subject", (f) => (f.value ? "" : "Choisissez l’objet de votre message.")],
    ["contact-message", (f) => (f.value.trim() ? "" : "Écrivez votre message.")],
    [
      "contact-consent",
      (f) => (f.checked ? "" : "Cochez cette case pour que nous puissions vous répondre."),
    ],
  ];
  function checkField(id, rule) {
    const field = document.getElementById(id);
    const error = document.getElementById(`${id}-error`);
    const message = rule(field);
    error.textContent = message;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
    } else {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    return !message;
  }
  // l'erreur disparaît dès que le champ est corrigé
  rules.forEach(([id, rule]) => {
    const field = document.getElementById(id);
    field.addEventListener(field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input", () => {
      if (field.getAttribute("aria-invalid") === "true") checkField(id, rule);
    });
  });
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    const invalid = rules.filter(([id, rule]) => !checkField(id, rule));
    if (invalid.length) {
      document.getElementById(invalid[0][0]).focus();
      return;
    }
    contactForm.reset();
    status.textContent =
      "Merci, votre message a bien été envoyé ! Nous vous répondrons sous 48 heures.";
  });
}

// Arrivée depuis « Devenir partenaire » (page Nos bières) :
// l'objet « Partenariat professionnel » est présélectionné.
const subjectSelect = document.querySelector("#contact-subject");
if (subjectSelect && new URLSearchParams(location.search).get("objet") === "partenaire") {
  const option = [...subjectSelect.options].find((o) => o.text === "Partenariat professionnel");
  if (option) subjectSelect.value = option.value;
}

// Arrivée sur une ancre depuis une autre page (ex. « Visiter la Brasserie ») :
// l'en-tête est masqué d'emblée pour que la section s'aligne en haut de l'écran.
if (location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))) {
  setHeaderHidden(true, true);
}
