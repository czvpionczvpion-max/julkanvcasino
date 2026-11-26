(() => {
  const I18N = {
    pl: {
      "meta.title": "NV Casino — 150% + 50 FS ♡",
      "meta.desc": "NV Casino: 150% + 50 FS na Extra Juicy. Minimalny depozyt 10 € / 40 zł.",
      "nav.pack": "Oferta",
      "nav.how": "Jak odebrać",
      "nav.faq": "FAQ",
      "cta.register": "Odbierz bonus ♡",
      "cta.claim": "Odbierz 150% + 50 FS ♡",
      "cta.claim150": "Odbierz 150% + 50 FS ♡",
      "hero.eyebrow": "Bonus powitalny ♡",
      "hero.title": "150% + 50 FS",
      "hero.lead": "Extra Juicy od pierwszej wpłaty. Minimalny depozyt 10 € / 40 zł.",
      "gate.kicker": "Wejście ♡",
      "gate.lead": "Hazard może uzależniać. Ta strona jest tylko dla osób, które ukończyły 18 lat.",
      "gate.enter": "Wchodzę, mam 18+ ♡",
      "gate.leave": "Nie mam 18 lat",
      "gate.denied": "Dostęp zamknięty. Wróć, gdy skończysz 18 lat ♡",
      "pack.eyebrow": "Oferta ♡",
      "pack.title": "Twój bonus w NV Casino",
      "pack.lead": "150% + 50 FS na Extra Juicy. Wystarczy 10 € / 40 zł.",
      "dep1.tag": "Bonus",
      "dep1.title": "Pierwsza wpłata",
      "dep1.chip": "Extra Juicy",
      "dep2.title": "Free spiny",
      "dep2.chip": "Extra Juicy",
      "dep3.title": "Minimalny depozyt",
      "dep3.cap": "40 zł",
      "dep4.title": "Gra",
      "dep4.value": "Extra Juicy",
      "steps.eyebrow": "Kroki ♡",
      "steps.title": "Jak odebrać",
      "steps.1t": "Wejdź przez przycisk",
      "steps.1p": "Otwierasz NV Casino z tą ofertą partnerską.",
      "steps.2t": "Załóż konto",
      "steps.2p": "Rejestracja i weryfikacja 18+ są u operatora.",
      "steps.3t": "Wybierz Extra Juicy",
      "steps.3p": "Odbierz bonus powitalny przed wpłatą.",
      "steps.4t": "Wpłać i zagraj",
      "steps.4p": "Min. 10 € / 40 zł — aktywuj 150% + 50 FS.",
      "faq.title": "Krótko",
      "faq.q1": "Co dostaję na start?",
      "faq.a1": "150% bonusu i 50 FS na Extra Juicy po pierwszej wpłacie.",
      "faq.q2": "Jaki jest minimalny depozyt?",
      "faq.a2": "10 € lub 40 zł. Poniżej tej kwoty bonus nie zostanie aktywowany.",
      "faq.q3": "Gdzie zakładam konto?",
      "faq.a3": "W NV Casino, po różowym przycisku. Ta strona tylko pokazuje ofertę.",
      "footer.legal": "Graj z umiarem i dbaj o siebie ♡ Hazard może uzależniać. 18+. Warunki i obroty u operatora. Strona partnerska NV Casino.",
    },
    en: {
      "meta.title": "NV Casino — 150% + 50 FS ♡",
      "meta.desc": "NV Casino: 150% + 50 FS on Extra Juicy. Minimum deposit €10 / PLN 40.",
      "nav.pack": "Offer",
      "nav.how": "How to claim",
      "nav.faq": "FAQ",
      "cta.register": "Claim bonus ♡",
      "cta.claim": "Claim 150% + 50 FS ♡",
      "cta.claim150": "Claim 150% + 50 FS ♡",
      "hero.eyebrow": "Welcome bonus ♡",
      "hero.title": "150% + 50 FS",
      "hero.lead": "Extra Juicy from your first deposit. Minimum deposit €10 / PLN 40.",
      "gate.kicker": "Entry ♡",
      "gate.lead": "Gambling can be addictive. This page is only for people aged 18 or over.",
      "gate.enter": "Enter, I'm 18+ ♡",
      "gate.leave": "I'm under 18",
      "gate.denied": "Access closed. Come back when you turn 18 ♡",
      "pack.eyebrow": "Offer ♡",
      "pack.title": "Your bonus at NV Casino",
      "pack.lead": "150% + 50 FS on Extra Juicy. Just €10 / PLN 40.",
      "dep1.tag": "Bonus",
      "dep1.title": "First deposit",
      "dep1.chip": "Extra Juicy",
      "dep2.title": "Free spins",
      "dep2.chip": "Extra Juicy",
      "dep3.title": "Minimum deposit",
      "dep3.cap": "PLN 40",
      "dep4.title": "Game",
      "dep4.value": "Extra Juicy",
      "steps.eyebrow": "Steps ♡",
      "steps.title": "How to claim",
      "steps.1t": "Use the button",
      "steps.1p": "You open NV Casino with this partner offer.",
      "steps.2t": "Create an account",
      "steps.2p": "Sign-up and 18+ verification are handled by the operator.",
      "steps.3t": "Pick Extra Juicy",
      "steps.3p": "Claim the welcome bonus before you deposit.",
      "steps.4t": "Deposit and play",
      "steps.4p": "Min. €10 / PLN 40 — activate 150% + 50 FS.",
      "faq.title": "In short",
      "faq.q1": "What do I get at the start?",
      "faq.a1": "150% bonus and 50 FS on Extra Juicy after your first deposit.",
      "faq.q2": "What is the minimum deposit?",
      "faq.a2": "€10 or PLN 40. Below that amount the bonus will not be activated.",
      "faq.q3": "Where do I create the account?",
      "faq.a3": "At NV Casino, after the pink button. This page only shows the offer.",
      "footer.legal": "Play in moderation and take care of yourself ♡ Gambling can be addictive. 18+. Terms and wagering set by the operator. NV Casino partner page.",
    },
  };

  const buttons = document.querySelectorAll("[data-lang]");
  const metaDesc = document.querySelector('meta[name="description"]');
  let lang = "pl";

  function apply() {
    const t = I18N[lang] || I18N.pl;
    document.documentElement.lang = lang;
    document.title = t["meta.title"];
    if (metaDesc) metaDesc.setAttribute("content", t["meta.desc"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "pl";
    localStorage.setItem("lang", lang);
    const url = new URL(window.location.href);
    if (lang === "pl") url.searchParams.delete("lang");
    else url.searchParams.set("lang", "en");
    window.history.replaceState({}, "", url);
    apply();
  }

  const params = new URLSearchParams(window.location.search);
  const saved = localStorage.getItem("lang");
  lang = params.get("lang") === "en" || saved === "en" ? "en" : "pl";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
  });

  const gate = document.querySelector(".gate");
  const shell = document.querySelectorAll(".topbar, main, .footer");

  function unlock() {
    document.documentElement.classList.add("age-ok");
    shell.forEach((el) => el.removeAttribute("inert"));
  }

  if (document.documentElement.classList.contains("age-ok")) {
    unlock();
  } else if (gate) {
    const enter = gate.querySelector("[data-gate='enter']");
    if (enter) enter.focus();
    gate.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-gate]");
      if (!btn) return;
      if (btn.getAttribute("data-gate") === "enter") {
        try { sessionStorage.setItem("age18", "1"); } catch (e) {}
        gate.classList.add("is-out");
        window.setTimeout(unlock, 420);
      } else {
        gate.classList.add("is-denied");
      }
    });
  }

  apply();
})();
