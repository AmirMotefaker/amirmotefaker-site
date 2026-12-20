export default function ThemeBoot() {
  const script = `
    (function(){
      try {
        var key = "am-theme";
        var stored = localStorage.getItem(key);
        /* v22 (owner 2026-12-20): first-time visitors always open in DARK
           mode. Only an explicit stored choice (the theme toggle) overrides
           it — the OS color-scheme preference is intentionally ignored. */
        var theme = stored === "light" || stored === "dark"
          ? stored
          : "dark";
        document.documentElement.dataset.theme = theme;
      } catch (e) {
        document.documentElement.dataset.theme = "dark";
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
