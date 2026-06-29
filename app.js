const navItems = [
  { title: "Start", path: "/", icon: "S" },
  { title: "Kalender", path: "/veranstaltungen-2/", icon: "K" },
  { title: "Events", path: "/veranstaltungen/", icon: "E" },
  { title: "Ludothek", path: "/ludothek/", icon: "L" },
  { title: "Playtesting", path: "/playtesting/", icon: "P" },
  { title: "Fotos", path: "/fotos/", icon: "F" },
  { title: "Soziales", path: "/soziales-engagement/", icon: "+" },
  { title: "Shop", path: "/merchandise/", icon: "â‚¬" },
  { title: "Satzung", path: "/satzung/", icon: "Â§" },
  { title: "Mitgliedschaft", path: "/beitraege/", icon: "M" },
  { title: "Datenschutz", path: "/datenschutzerklaerung/", icon: "D" }
];

const events = [
  {
    date: "03.07.2026",
    title: "Das Abendspiel",
    text: "Offener Brettspielabend. Wer ein bestimmtes Spiel spielen oder anbieten will, meldet sich am besten vorher kurz.",
    link: "mailto:info@sternencrew.de?subject=Abendspiel"
  },
  {
    date: "11. - 14.06.2026",
    title: "sternencon 3 - orbital velocity",
    text: "Die Sternencon geht im Haus Andreas im HunsrÃ¼ck in die dritte Runde. Aktuell sind PlÃ¤tze fÃ¼r NachrÃ¼cker frei.",
    link: "/fotos/"
  },
  {
    date: "07.04.2026",
    title: "Feed the Kraken",
    text: "Social Deduction als Brettspiel. Solide Mechanik, viel Interaktion und thematisch schÃ¶n umgesetzt.",
    link: "https://funtails.de/feed-the-kraken-de/?srsltid=AfmBOooB9iXPnV0Uoh215OxehrE9LaHOs2sIqma3_9QFK_0FFZeP4iyY"
  },
  {
    date: "27.03.2026",
    title: "Abendspiel",
    text: "Aus der frueheren Brettspielzeit wurde das Abendspiel: offen, unkompliziert und mit Platz fuer neue Runden.",
    link: "/veranstaltungen/"
  },
  {
    date: "06.03.2026",
    title: "Brettspielzeit",
    text: "Die erste Runde beim WYC in Schierstein mit 23 Teilnehmenden, fuenf Tischen und viel Spass.",
    link: "/fotos/"
  }
];

const galleryImages = [
  "/assets/IMG_3172-scaled.jpg",
  "/assets/IMG_3176-scaled.jpg",
  "/assets/IMG_3166-scaled.jpg",
  "/assets/IMG_3168-scaled.jpg",
  "/assets/IMG_3159-2-scaled.jpg",
  "/assets/IMG_3169-scaled.jpg",
  "/assets/M1020866-scaled-1.jpg",
  "/assets/BSZ0306-scaled.jpg"
];

const products = [
  {
    title: "Sternencon 3 Tasse",
    price: "RedBubble",
    image: "/assets/work-180377107-tasse-standard.jpg",
    url: "https://www.redbubble.com/de/i/tasse/Sternencon-3-von-sternencrew/180377107/7yqg"
  },
  {
    title: "Sternencrew Hoodie",
    price: "RedBubble",
    image: "/assets/work-180396284-premium-oversized-hoodie.jpg",
    url: "https://www.redbubble.com/de/i/hoodie/Logo-von-sternencrew/180396284/ng59?asc=u"
  },
  {
    title: "Logo Sticker",
    price: "RedBubble",
    image: "/assets/work-180533812-sticker.jpg",
    url: "https://www.redbubble.com/de/i/sticker/Logo-von-sternencrew/180533812/7sgk"
  }
];

const pages = {
  "/": {
    title: "Willkommen bei der Sternencrew",
    eyebrow: "Brett- und Rollenspielverein in Walluf",
    body: homePage
  },
  "/veranstaltungen-2/": {
    title: "Kalender",
    eyebrow: "Naechste Termine",
    body: calendarPage
  },
  "/veranstaltungen/": {
    title: "Veranstaltungen",
    eyebrow: "Offene Spielrunden und Conventions",
    body: eventsPage
  },
  "/ludothek/": {
    title: "Ludothek",
    eyebrow: "Spielesammlung",
    body: ludothekPage
  },
  "/playtesting/": {
    title: "Playtesting",
    eyebrow: "Alpha- und Beta-Tests",
    body: playtestingPage
  },
  "/fotos/": {
    title: "Fotos",
    eyebrow: "Einblicke",
    body: fotosPage
  },
  "/soziales-engagement/": {
    title: "Soziales Engagement",
    eyebrow: "Spielen verbindet",
    body: sozialesPage
  },
  "/merchandise/": {
    title: "Shop",
    eyebrow: "Merchandise",
    body: shopPage
  },
  "/satzung/": {
    title: "Satzung",
    eyebrow: "Vereinsgrundlage",
    body: satzungPage
  },
  "/beitraege/": {
    title: "Mitgliedschaft",
    eyebrow: "Beitraege und Formulare",
    body: beitraegePage
  },
  "/datenschutzerklaerung/": {
    title: "Datenschutzerklaerung",
    eyebrow: "DSGVO",
    body: datenschutzPage
  }
};

const content = document.querySelector("#content");
const nav = document.querySelector("#site-nav");
const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector(".menu-toggle");
const toast = document.querySelector(".toast");

function normalizePath(path) {
  if (path === "/index.html") return "/";
  if (!path.endsWith("/")) return `${path}/`;
  return path;
}

function renderNav() {
  nav.innerHTML = navItems
    .map(
      (item) =>
        `<a href="${item.path}" data-link data-icon="${item.icon}">${item.title}</a>`
    )
    .join("");
}

function render() {
  const path = normalizePath(window.location.pathname);
  const page = pages[path] || pages["/"];
  document.title = `${page.title} - Sternencrew e.V.`;
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.setAttribute("aria-current", normalizePath(link.getAttribute("href")) === path ? "page" : "false");
  });
  content.innerHTML = page.body(page);
  content.focus({ preventScroll: true });
  bindPageInteractions();
}

function shell(page, inner) {
  return `
    <article class="page">
      <section class="section">
        <span class="eyebrow">${page.eyebrow}</span>
        <h2>${page.title}</h2>
        ${inner}
      </section>
    </article>
  `;
}

function homePage() {
  return `
    <article class="page">
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">Walluf, Rheingau, Wiesbaden und Mainz</span>
          <h1>Sternencrew e.V.</h1>
          <p class="lead">Wir sind spielbegeisterte Erwachsene und Jugendliche. Wir spielen regelmaessige Brett- und Rollenspielrunden, fahren zusammen zu Conventions und Messen und veranstalten unsere Sternencon.</p>
          <div class="actions">
            <a class="button" href="/veranstaltungen/">Termine ansehen</a>
            <a class="button secondary" href="mailto:info@sternencrew.de">Mitspielen</a>
          </div>
        </div>
        <div class="hero-panel" aria-label="Brettspielrunde">
          <div class="hero-note">
            <strong>Jeder ist willkommen.</strong>
            <span>Mitspielen, eigene Runden anbieten oder einfach neugierig reinschauen.</span>
          </div>
        </div>
      </section>
      <section class="section grid">
        <div class="card"><strong>Regelmaessige Runden</strong><p>Offene Brett- und Rollenspielabende mit Platz fuer neue Menschen und neue Spiele.</p></div>
        <div class="card"><strong>Sternencon</strong><p>Mehrtaegige Convention im Hunsrueck, gemeinsam geplant und mit viel Spielzeit.</p></div>
        <div class="card"><strong>Keine Fotopflicht</strong><p>Da auch Jugendliche und Kinder dabei sind, werden Fotos bewusst sparsam veroeffentlicht.</p></div>
      </section>
    </article>
  `;
}

function calendarPage(page) {
  return shell(
    page,
    `<p class="lead">Eine kompakte Monatsansicht der naechsten bekannten Termine. Die Detailseite bleibt ueber Events erreichbar.</p>
    <div class="calendar" aria-label="Kalender Juli 2026">
      <div class="calendar-head">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((d) => `<span>${d}</span>`).join("")}</div>
      <div class="calendar-grid">${calendarDays()}</div>
    </div>`
  );
}

function calendarDays() {
  const cells = [
    ["29", true], ["30", true], ["1"], ["2"], ["3", false, "Abendspiel"], ["4"], ["5"],
    ["6"], ["7"], ["8"], ["9"], ["10"], ["11"], ["12"],
    ["13"], ["14"], ["15"], ["16"], ["17"], ["18"], ["19"],
    ["20"], ["21"], ["22"], ["23"], ["24"], ["25"], ["26"],
    ["27"], ["28"], ["29"], ["30"], ["31"], ["1", true], ["2", true]
  ];
  return cells
    .map(([day, muted, label]) => `<div class="day ${muted ? "is-muted" : ""}"><strong>${day}</strong>${label ? `<span class="badge">${label}</span>` : ""}</div>`)
    .join("");
}

function eventsPage(page) {
  return shell(
    page,
    `<p class="lead">Zu den Veranstaltungen seid ihr auch ohne Anmeldung herzlich willkommen. Wenn ihr ein bestimmtes Spiel spielen oder anbieten wollt, meldet euch gern vorher.</p>
    <div class="grid two">${events.map(eventCard).join("")}</div>
    <div class="section">
      <img src="/assets/abendspiel-a4-querformat.png" alt="Abendspiel Ankuendigung" loading="lazy" />
    </div>`
  );
}

function eventCard(event) {
  return `
    <article class="event">
      <time>${event.date}</time>
      <div>
        <h3>${event.title}</h3>
        <p>${event.text}</p>
        <a href="${event.link}">${event.link.startsWith("http") ? "Externe Seite oeffnen" : "Mehr ansehen"}</a>
      </div>
    </article>
  `;
}

function ludothekPage(page) {
  return shell(
    page,
    `<p class="lead">Das ist die aktuelle Liste unserer Spiele. Wenn ihr davon etwas spielen wollt oder Vorschlaege habt, gebt uns einfach Bescheid.</p>
    <div class="embed">
      <iframe title="Sternencrew Ludothek auf Gameshelf" src="https://gameshelf.io/user/sternencrew?sort=alphabet,asc&vert&players-s-s&maxPlayTime-m-s&type-i-h&status-i-s=Owned" loading="lazy"></iframe>
    </div>
    <p class="muted">Falls die Einbettung blockiert wird: <a href="https://gameshelf.io/user/sternencrew?sort=alphabet,asc&vert&players-s-s&maxPlayTime-m-s&type-i-h&status-i-s=Owned" target="_blank" rel="noreferrer">Ludothek direkt oeffnen</a>.</p>`
  );
}

function playtestingPage(page) {
  return shell(
    page,
    `<p class="lead">Wir sind Alpha- und Beta-Tester fuer Fantasy Flight Games. Tests laufen nach Vorgaben innerhalb festgelegter Zeitraeume.</p>
    <div class="grid">
      <div class="card"><strong>Content</strong><p>Material und Dokumentation sind in Englisch.</p></div>
      <div class="card"><strong>Sessions</strong><p>Die Testabende finden teils vor Ort und teils online statt.</p></div>
      <div class="card"><strong>Interesse</strong><p>Meldet euch per Mail, wenn ihr beim Playtesting dabei sein wollt.</p><a class="button secondary" href="mailto:info@sternencrew.de?subject=Playtesting">Mail schreiben</a></div>
    </div>`
  );
}

function fotosPage(page) {
  return shell(
    page,
    `<p class="lead">Auswahl von Eindruecken der Sternencon 3 - Orbital Velocity und vom Abendspiel beim WYC.</p>
    <div class="gallery">
      ${galleryImages.map((src, index) => `<button type="button" data-lightbox="${src}" aria-label="Foto ${index + 1} vergroessern"><img src="${src}" alt="Sternencrew Foto ${index + 1}" loading="lazy" /></button>`).join("")}
    </div>
    <div class="lightbox" hidden><button type="button" aria-label="Schliessen">Ã—</button><img alt="" /></div>`
  );
}

function sozialesPage(page) {
  return shell(
    page,
    `<p class="lead">Wir unterstuetzen einmal im Monat die Fluechtlingsunterkunft in Walluf und veranstalten dort das Freitagsspiel.</p>
    <div class="grid two">
      <div class="card"><strong>Freitagsspiel</strong><p>Gemeinsame Spielzeit, bei der Begegnung und leichte Zugangswege im Mittelpunkt stehen.</p></div>
      <div class="card"><strong>Mithelfen</strong><p>Wenn ihr euch ebenfalls engagieren wollt, meldet euch einfach bei uns.</p><a class="button secondary" href="mailto:info@sternencrew.de?subject=Soziales%20Engagement">Kontakt aufnehmen</a></div>
    </div>`
  );
}

function shopPage(page) {
  return shell(
    page,
    `<p class="lead">Tassen, Shirts, Hoodies und Sticker koennt ihr direkt bei RedBubble bestellen. Die Buttons springen wie auf der Originalseite in den externen Shop.</p>
    <div class="grid">
      ${products.map((product) => `
        <article class="product">
          <img src="${product.image}" alt="${product.title}" loading="lazy" />
          <div>
            <h3>${product.title}</h3>
            <p class="price">${product.price}</p>
          </div>
          <a class="button" href="${product.url}" target="_blank" rel="noreferrer">Bei RedBubble oeffnen</a>
        </article>`).join("")}
    </div>`
  );
}

function satzungPage(page) {
  return shell(
    page,
    `<div class="doc-box">
      <h3>Â§ 1 Name, Sitz, Geschaeftsjahr</h3>
      <p>Der Verein fuehrt den Namen "Sternencrew e.V.". Er hat seinen Sitz in Walluf. Das Geschaeftsjahr ist das Kalenderjahr.</p>
      <h3>Â§ 2 Ziele und Aufgaben des Vereins</h3>
      <p>Vorrangiges Ziel ist es, das Kulturgut "Analoges Spiel" zu erhalten und zu foerdern. Spielen trainiert soziales Miteinander sowie kognitive Faehigkeiten. Offenheit, Toleranz, Integration und Inklusion sind dabei zentrale Werte.</p>
      <p>Der Verein erreicht seine Ziele insbesondere durch ein jaehrliches mehrtaegiges Treffen, oeffentliche Spielabende, Spielmaterialien fuer Interessierte sowie Kooperationen fuer integrative und inklusive Veranstaltungen.</p>
      <h3>Â§ 3 Steuerbeguenstigung</h3>
      <p>Der Verein verfolgt ausschliesslich und unmittelbar gemeinnuetzige Zwecke. Mittel duerfen nur fuer satzungsmaessige Zwecke verwendet werden.</p>
      <h3>Â§ 4 Mitgliedschaft</h3>
      <p>Mitglieder koennen alle natuerlichen und juristischen Personen werden, die die Ziele des Vereins unterstuetzen. Es gibt ordentliche Mitglieder und Foerdermitglieder.</p>
      <h3>Â§ 5 Beginn und Ende der Mitgliedschaft</h3>
      <p>Die Aufnahme ist schriftlich beim Vorstand zu beantragen. Austritt und Wechsel der Mitgliedschaft erfolgen durch schriftliche Erklaerung gegenueber dem Vorstand.</p>
    </div>`
  );
}

function beitraegePage(page) {
  return shell(
    page,
    `<div class="actions">
      <a class="button" href="https://forms.vereinsantrag.de/53000e4d-5214-4b2d-9cb5-c493d24430ab/membership" target="_blank" rel="noreferrer">Aufnahmeantrag</a>
      <a class="button secondary" href="https://forms.vereinsantrag.de/53000e4d-5214-4b2d-9cb5-c493d24430ab/cancellation" target="_blank" rel="noreferrer">Kuendigung</a>
    </div>
    <p class="lead">Die Beitrags- und Gebuehrenordnung gilt seit dem 01.07.2025 laut Mitgliederversammlung vom 28.06.2025.</p>
    <table class="table">
      <thead><tr><th>Mitgliedschaft</th><th>Beitrag pro Jahr</th></tr></thead>
      <tbody>
        <tr><td>Ordentliche Vereinsmitgliedschaft fuer natuerliche Personen ab 18 Jahren</td><td>29,00 Euro</td></tr>
        <tr><td>Familienmitgliedschaft</td><td>49,00 Euro</td></tr>
        <tr><td>Kinder unter 18 Jahren sowie Schueler, Studierende, Auszubildende, Rentner, Buergergeld-Empfaenger, Personen ab GDB 30, Asylbewerber und vergleichbare Gruppen</td><td>beitragsfrei</td></tr>
        <tr><td>Ehrenmitgliedschaft</td><td>beitragsfrei</td></tr>
      </tbody>
    </table>`
  );
}

function datenschutzPage(page) {
  return shell(
    page,
    `<div class="doc-box">
      <h3>Informationspflichten nach Artikel 13 DSGVO</h3>
      <p>Verantwortlich fuer Erhebung, Verarbeitung und Nutzung personenbezogener Daten im Rahmen der Mitgliedschaft ist Sternencrew e.V., E-Mail info@sternencrew.de.</p>
      <h3>Datenschutzbeauftragter</h3>
      <p>Ein Datenschutzbeauftragter ist nicht benannt, da keine gesetzliche Verpflichtung besteht. Ansprechpartner in Datenschutzfragen ist der Vorstand.</p>
      <h3>Zwecke und Rechtsgrundlagen</h3>
      <p>Personenbezogene Daten werden erhoben und verarbeitet, um Mitgliedschaften zu begruenden, durchzufuehren und zu beenden. Dazu gehoeren Mitgliederverwaltung, Beitragspruefung, Veranstaltungsorganisation und Kommunikation.</p>
      <h3>Kategorien personenbezogener Daten</h3>
      <p>Verarbeitet werden Stammdaten, Kontaktdaten, Angaben zur Vereinszugehoerigkeit, Zahlungsdaten sowie nur bei ausdruecklicher Einwilligung weitere erforderliche Angaben.</p>
      <h3>Empfaenger und Auftragsverarbeitung</h3>
      <p>Innerhalb des Vereins erhalten nur Funktionstraeger Zugriff, die diese Daten zur Erfuellung ihrer Aufgaben benoetigen. Externe Dienstleister verarbeiten Daten nur im erforderlichen Umfang.</p>
    </div>`
  );
}

function bindPageInteractions() {
  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const box = document.querySelector(".lightbox");
      const image = box.querySelector("img");
      image.src = button.dataset.lightbox;
      image.alt = button.querySelector("img").alt;
      box.hidden = false;
    });
  });

  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.tagName === "BUTTON") {
        lightbox.hidden = true;
      }
    });
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  const url = new URL(link.href);
  if (url.origin === window.location.origin && pages[normalizePath(url.pathname)]) {
    event.preventDefault();
    history.pushState({}, "", url.pathname);
    sidebar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (url.origin !== window.location.origin) {
    showToast("Externer Link wird geoeffnet.");
  }
});

menuToggle.addEventListener("click", () => {
  const open = sidebar.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

window.addEventListener("popstate", render);

renderNav();
render();
