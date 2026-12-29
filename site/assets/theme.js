// The colour theme of these pages: as the system says, light, or dark. The only script of this site; the build accepts
// this file by its checksum and no other (scripts/ci/docs-site-check.py). It keeps one word in localStorage.
(function () {
  "use strict";
  var KEY = "sealward-docs-theme";
  var THEMES = ["system", "light", "dark"];
  var ICONS = {
    system: "M3 4h18v12H3zM8 20h8M12 16v4",
    light: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5",
    dark: "M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"
  };
  var root = document.documentElement;
  var theme = "system";
  // Storage can be switched off: the icon then works for this page only.
  try { theme = localStorage.getItem(KEY); } catch (e) { /* the system theme */ }
  if (THEMES.indexOf(theme) < 0) { theme = "system"; }

  function colour() {
    if (theme === "system") { root.removeAttribute("data-theme"); } else { root.setAttribute("data-theme", theme); }
  }
  // Before the page is drawn, so the other theme does not flash up.
  colour();

  document.addEventListener("DOMContentLoaded", function () {
    var space = "http://www.w3.org/2000/svg";
    var button = document.createElement("button");
    var icon = document.createElementNS(space, "svg");
    var line = document.createElementNS(space, "path");
    var logo = document.querySelector(".brand source");
    function show() {
      var next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
      var label = "Colour theme: " + theme + ". Change to " + next + ".";
      line.setAttribute("d", ICONS[theme]);
      button.setAttribute("aria-label", label);
      button.title = label;
      if (logo) { logo.media = { system: "(prefers-color-scheme: dark)", light: "not all", dark: "all" }[theme]; }
    }
    button.type = "button";
    button.className = "theme";
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    icon.appendChild(line);
    button.appendChild(icon);
    button.addEventListener("click", function () {
      theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
      try { localStorage.setItem(KEY, theme); } catch (e) { /* for this page only */ }
      colour();
      show();
    });
    show();
    document.querySelector(".top").appendChild(button);
  });
}());
