// Colour theme: system, light, or dark. A cookie is written only after the visitor accepts cookies.
(function () {
  "use strict";
  var KEY = "sealward-docs-theme";
  var ALLOW = "sealward-cookies";
  var THEMES = ["system", "light", "dark"];
  var ICONS = {
    system: "M3 4h18v12H3zM8 20h8M12 16v4",
    light: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5",
    dark: "M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"
  };
  var root = document.documentElement;
  var theme = "system";

  function hostOk() {
    var host = location.hostname;
    return host === "sealward.io" || host.slice(-12) === ".sealward.io";
  }
  function readCookie(name) {
    var parts = ("; " + document.cookie).split("; " + name + "=");
    if (parts.length < 2) { return ""; }
    return decodeURIComponent(parts.pop().split(";").shift());
  }
  function allowed() {
    return readCookie(ALLOW) === "allow";
  }
  function writeCookie(name, value) {
    if (!hostOk() || !allowed()) { return; }
    document.cookie = name + "=" + encodeURIComponent(value) + "; domain=sealward.io; path=/; max-age=31536000; secure; samesite=lax";
  }
  function remember() {
    try { localStorage.setItem(KEY, theme); } catch (e) { /* this page only */ }
    writeCookie(KEY, theme);
  }

  try {
    if (allowed()) { theme = readCookie(KEY); }
    if (THEMES.indexOf(theme) < 0) { theme = localStorage.getItem(KEY); }
  } catch (e) { /* the system theme */ }
  if (THEMES.indexOf(theme) < 0) { theme = "system"; }

  function colour() {
    if (theme === "system") { root.removeAttribute("data-theme"); } else { root.setAttribute("data-theme", theme); }
  }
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
      remember();
      colour();
      show();
    });
    show();
    var bar = document.querySelector(".top");
    if (bar) { bar.appendChild(button); }

    if (allowed() || !hostOk()) { return; }
    var box = document.createElement("div");
    var text = document.createElement("p");
    var yes = document.createElement("button");
    var no = document.createElement("button");
    box.className = "cookie-ask";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookies");
    text.textContent = "This site uses cookies. Do you accept or decline?";
    yes.type = "button";
    yes.className = "cookie-yes";
    yes.textContent = "Accept";
    no.type = "button";
    no.className = "cookie-no";
    no.textContent = "Decline";
    yes.addEventListener("click", function () {
      document.cookie = ALLOW + "=allow; domain=sealward.io; path=/; max-age=31536000; secure; samesite=lax";
      remember();
      box.remove();
    });
    no.addEventListener("click", function () {
      box.remove();
    });
    box.appendChild(text);
    box.appendChild(yes);
    box.appendChild(no);
    document.body.appendChild(box);
  });
}());
