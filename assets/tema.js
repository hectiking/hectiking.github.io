(() => {
  const STORAGE_KEY = "hectiking.theme";
  const root = document.documentElement;
  const systemMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const toggle = document.querySelector("[data-theme-toggle]");

  const savedTheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const systemTheme = () => (systemMedia.matches ? "dark" : "light");

  const sync = (theme) => {
    root.dataset.theme = theme;

    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#0f151b" : "#f2f4f1");
    }

    if (toggle) {
      const next = theme === "dark" ? "claro" : "oscuro";
      toggle.setAttribute("aria-label", `Cambiar a tema ${next}`);
      toggle.setAttribute("title", `Cambiar a tema ${next}`);
    }
  };

  const select = (theme, persist = false) => {
    sync(theme);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        /* Si localStorage no está disponible, el tema dura esta visita. */
      }
    }
  };

  sync(root.dataset.theme === "dark" ? "dark" : "light");

  if (toggle) {
    toggle.addEventListener("click", () => {
      select(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  systemMedia.addEventListener("change", () => {
    if (!savedTheme()) select(systemTheme());
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && (event.newValue === "light" || event.newValue === "dark")) {
      select(event.newValue);
    }
  });
})();
