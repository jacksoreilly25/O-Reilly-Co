(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const animationPath = "/clover-jump-loop.gif";
  const jumpDuration = 1430;
  const navigationKey = "clover-oasis-click";
  const homeSections = new Set(["#services", "#approach", "#about"]);
  const oasisPath = /^\/oasis\/?$/;
  let sprite;
  let stopPlayback = () => {};

  function loadSprite() {
    sprite ??= fetch(animationPath).then(async (response) => {
      if (!response.ok) throw new Error("Clover animation could not load");
      return response.blob();
    }).catch(() => {
      sprite = undefined;
      return null;
    });
    return sprite;
  }

  async function playClover() {
    if (reducedMotion.matches) return;
    stopPlayback();

    const clover = new Image();
    clover.alt = "";
    clover.setAttribute("aria-hidden", "true");
    Object.assign(clover.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      width: "clamp(80px, 16vw, 128px)",
      pointerEvents: "none",
      zIndex: "1000",
    });

    let cancelled = false;
    let timer;
    let imageUrl;
    function stop() {
      cancelled = true;
      clearTimeout(timer);
      clover.remove();
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    }
    stopPlayback = stop;

    const gif = await loadSprite();
    if (!gif || cancelled || reducedMotion.matches) return;

    // A fresh object URL starts each copy of the GIF at its first frame.
    let jumps = 0;
    clover.onerror = stop;
    clover.onload = () => {
      document.body.append(clover);
      timer = setTimeout(() => {
        if (++jumps === 2) stop();
        else startJump();
      }, jumpDuration);
    };

    function startJump() {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      imageUrl = URL.createObjectURL(gif);
      clover.src = imageUrl;
    }
    startJump();
  }

  document.querySelector("#home-navigation")?.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.altKey || event.shiftKey || reducedMotion.matches) return;

    const link = event.target.closest("a[href]");
    if (!link || (link.target && link.target !== "_self")) return;
    const destination = new URL(link.href);
    if (destination.origin !== location.origin) return;

    if (destination.pathname === location.pathname && homeSections.has(destination.hash)) {
      playClover();
    } else if (oasisPath.test(destination.pathname)) {
      // Let the link navigate normally and play on the destination page.
      sessionStorage.setItem(navigationKey, String(Date.now()));
    }
  });

  if (oasisPath.test(location.pathname)) {
    const clickedAt = Number(sessionStorage.getItem(navigationKey));
    sessionStorage.removeItem(navigationKey);
    const elapsed = Date.now() - clickedAt;
    if (elapsed >= 0 && elapsed < 30000) playClover();
  }
})();
