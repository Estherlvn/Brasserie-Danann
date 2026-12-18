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
