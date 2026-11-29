const header = document.querySelector("[data-site-menu]");
const toggle = header.querySelector(".menu-toggle");
const links = document.getElementById(toggle.getAttribute("aria-controls"));
const mobile = matchMedia("(max-width: 960px)");

function setMenuOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.hidden = false;
header.dataset.menuReady = "";

toggle.addEventListener("click", () => {
  setMenuOpen(toggle.getAttribute("aria-expanded") === "false");
});

links.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobile.matches || !link || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  setMenuOpen(false);
  const target = link.hash && document.getElementById(link.hash.slice(1));
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
  setMenuOpen(false);
  toggle.focus();
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target) && toggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  }
});

mobile.addEventListener("change", () => setMenuOpen(false));
