/* SGTVX24 language selector — Somali, English, Amharic and Arabic.
   Full-page translation uses Google Translate; wording is machine-translated. */
(function () {
  "use strict";
  var supported = ["so", "en", "am", "ar"];
  var names = {so:"Somali", en:"English", am:"Amharic", ar:"Arabic"};

  function readLanguage() {
    try {
      var saved = localStorage.getItem("sgtvx24-language");
      if (supported.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var match = document.cookie.match(/(?:^|;\\s*)googtrans=([^;]+)/);
    if (match) {
      var parts = decodeURIComponent(match[1]).split("/");
      if (parts.length > 2 && supported.indexOf(parts[2]) !== -1) return parts[2];
    }
    return "so";
  }

  function setLanguageCookie(lang) {
    var value = "/so/" + lang;
    document.cookie = "googtrans=" + value + "; path=/; max-age=31536000; SameSite=Lax";
  }

  function paintLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var selected = button.getAttribute("data-lang") === lang;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("aria-label", names[button.getAttribute("data-lang")] || "Language");
    });
    document.querySelectorAll(".languages").forEach(function (el) {
      el.setAttribute("translate", "no");
      el.classList.add("notranslate");
    });
  }

  function selectGoogleLanguage(lang) {
    var select = document.querySelector("#google_translate_element select");
    if (!select) return;
    var wanted = lang === "so" ? "" : lang;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === wanted) {
        select.selectedIndex = i;
        select.dispatchEvent(new Event("change", {bubbles:true}));
        return;
      }
    }
  }

  function ensureWidget() {
    var holder = document.getElementById("google_translate_element");
    if (!holder) {
      holder = document.createElement("div");
      holder.id = "google_translate_element";
      document.body.appendChild(holder);
    }
    holder.setAttribute("aria-hidden", "true");
    if (!document.getElementById("sgtvx24-translate-style")) {
      var style = document.createElement("style");
      style.id = "sgtvx24-translate-style";
      style.textContent =
        ".goog-te-banner-frame,.goog-te-balloon-frame,#goog-gt-tt{display:none!important}" +
        "body{top:0!important}.goog-te-gadget{font-size:0!important}" +
        "#google_translate_element{position:fixed!important;left:-10000px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important}" +
        ".languages{translate:no}";
      document.head.appendChild(style);
    }
    window.googleTranslateElementInit = function () {
      if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
      new window.google.translate.TranslateElement({
        pageLanguage:"so",
        includedLanguages:"en,am,ar",
        autoDisplay:false
      }, "google_translate_element");
      window.setTimeout(function () { selectGoogleLanguage(readLanguage()); }, 500);
    };
    if (!document.getElementById("sgtvx24-google-translate")) {
      var script = document.createElement("script");
      script.id = "sgtvx24-google-translate";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.onerror = function () {
        document.documentElement.setAttribute("data-translation-status", "unavailable");
      };
      document.head.appendChild(script);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var current = readLanguage();
    paintLanguage(current);
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = button.getAttribute("data-lang");
        if (supported.indexOf(next) === -1) return;
        try { localStorage.setItem("sgtvx24-language", next); } catch (e) {}
        setLanguageCookie(next);
        paintLanguage(next);
        if (next === "so") {
          window.location.reload();
        } else {
          ensureWidget();
          selectGoogleLanguage(next);
          window.location.reload();
        }
      });
    });
    ensureWidget();
  });
})();