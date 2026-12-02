(() => {
  if (!document.referrer) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const previousPage = new URL(document.referrer);
  const navigation = performance.getEntriesByType("navigation")[0];

  if (previousPage.origin !== location.origin) return;
  if (previousPage.pathname === location.pathname) return;
  if (navigation && navigation.type !== "navigate") return;

  const clover = new Image();
  clover.alt = "";
  Object.assign(clover.style, {
    position: "fixed",
    right: "16px",
    bottom: "16px",
    width: "clamp(80px, 16vw, 128px)",
    pointerEvents: "none",
    zIndex: "1000",
  });

  clover.onload = () => {
    document.body.append(clover);
    setTimeout(() => clover.remove(), 1000);
  };

  clover.src = "/clover-jump-loop.gif";
})();

