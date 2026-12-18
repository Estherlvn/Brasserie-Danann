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
let lastScrollY = window.scrollY;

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
function updateHeaderVisibility() {
  if (!siteHeader) return;
  const maxScroll = rootElement.scrollHeight - window.innerHeight;
  // bornes : évite les faux « retours en haut » du rebond sur mobile
  const y = Math.min(Math.max(window.scrollY, 0), maxScroll);
  if (y <= siteHeader.offsetHeight) {
    setHeaderHidden(false);
    lastScrollY = y;
    return;
  }
  const delta = y - lastScrollY;
  if (Math.abs(delta) < SCROLL_THRESHOLD) return;
  setHeaderHidden(delta > 0);
  lastScrollY = y;
}
window.addEventListener("scroll", updateHeaderVisibility, { passive: true });

// navigation au clavier : l'en-tête réapparaît dès qu'un de ses liens reçoit le focus
siteHeader?.addEventListener("focusin", () => setHeaderHidden(false));
// menu mobile ouvert : l'en-tête ne doit pas disparaître
menuButton?.addEventListener("click", () => setHeaderHidden(false));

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
