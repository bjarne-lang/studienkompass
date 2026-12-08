/* Gemeinsame Bausteine für index.html und podcast.html: Einstellungen, Fotos, Zitate, Dunkelmodus, Kopfzeile. */

// Links hier eintragen. Leer = Button wird als „bald verfügbar“ angezeigt.
const LINKS = { vwa: "", instagram: "https://www.instagram.com/dual_studienkompass/" };

/* Podcast-Folge für podcast.html.
   file: Audiodatei (M4A/AAC oder MP3) relativ zur Seite. Leer = Hinweis „Folge erscheint bald“.
   duration: Länge als „mm:ss“. Leer = wird aus der Datei gelesen.
   chapters: [{ at: "03:15", title: "Geld" }, …] – Klick springt im Player an die Stelle.
   transcriptFile: Textdatei mit dem Transkript, Absätze durch eine Leerzeile getrennt. Wichtig für Barrierefreiheit. */
const PODCAST = {
  title: "Welches Studium passt zu mir?",
  episode: "Folge 1",
  duration: "22:11",
  description: "Bjarne studiert dual, Felix in Vollzeit. Im Podcast vergleichen sie ihren Alltag: Geld, Stress, Freizeit und was sie heute anders machen würden.",
  file: "podcast/folge-1.m4a",
  chapters: [
    { at: "00:00", title: "Begrüßung" },
    { at: "00:32", title: "Warum dual, warum Vollzeit?" },
    { at: "01:37", title: "Eine Woche im dualen Studium" },
    { at: "02:41", title: "Geld: Erwartung und Realität" },
    { at: "04:07", title: "Anwesenheitspflicht und freie Tage" },
    { at: "04:46", title: "Praxistransferprojekte und Prüfungen" },
    { at: "06:39", title: "Wie viel Stress ist es wirklich?" },
    { at: "07:46", title: "Praxis im Vollzeitstudium" },
    { at: "09:35", title: "Freizeit und Semesterferien" },
    { at: "11:19", title: "Vorteile des dualen Studiums" },
    { at: "13:03", title: "Gehalt und Übernahme" },
    { at: "15:04", title: "Module und Studieninhalte" },
    { at: "16:04", title: "Für wen passt welches Studium?" },
    { at: "17:03", title: "Kurswahl, Credits und Regelstudienzeit" },
    { at: "19:30", title: "Fazit" },
    { at: "21:22", title: "Verabschiedung und Quiz-Tipp" }
  ],
  transcriptFile: "podcast/folge-1-transkript.txt"
};

// Dateinamen oder URLs der Fotos vom Drehtag. Leer = Platzhalter „Foto folgt“.
// Quellen: bjarne.jpg von marktplatz.io/unser-team, felix.jpg von lueneburg.info/unser-team (öffentliche Teamseiten).
const PHOTOS = { bjarne: "bjarne.jpg", felix: "felix.jpg" };
// true = Fotos bekommen den Poster-Effekt mit flachen Farbstufen (Filter #ba-poster), damit sie grafisch statt echt wirken.
const PHOTO_EFFECT = true;
// ENTWURF: durch echte Zitate aus dem Podcast ersetzen und dann draft auf false setzen.
const QUOTES = {
  bjarne: { text: "Ich verdiene schon während des Studiums mein eigenes Geld. Dafür ist meine Woche ziemlich voll.", draft: true },
  felix: { text: "Ich habe Zeit, mich richtig in Themen reinzufuchsen, und in den Semesterferien bin ich flexibel.", draft: true },
  break: { who: "Bjarne & Felix", text: "Es gibt kein richtig oder falsch. Es geht darum, was zu deinem Alltag passt.", draft: true }
};
const PEOPLE = {
  bjarne: { name: "Bjarne", form: "studiert dual" },
  felix: { name: "Felix", form: "studiert Vollzeit" }
};

const $ = (id) => document.getElementById(id);
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, attrs = {}, text) {
  const n = document.createElement(tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (text !== undefined) n.textContent = text;
  return n;
}

function setupLink(id, url, label) {
  const a = $(id);
  if (!a) return;
  if (url) { a.href = url; a.removeAttribute("aria-disabled"); a.textContent = label; }
  else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.textContent = `${label} (bald verfügbar)`; }
}

function personFigure(key) {
  const p = PEOPLE[key];
  const fig = el("figure", { class: "polaroid" });
  const photo = el("div", { class: "photo" });
  if (PHOTOS[key]) {
    const alt = PHOTO_EFFECT ? `Grafisch verfremdetes Foto von ${p.name}` : `${p.name} beim Drehtag in der VWA`;
    photo.appendChild(el("img", { src: PHOTOS[key], alt, loading: "lazy", class: PHOTO_EFFECT ? "poster" : "" }));
  } else {
    const ph = el("div", { class: "ph", role: "img", "aria-label": `Platzhalter für ein Foto von ${p.name}` });
    ph.append(el("b", { "aria-hidden": "true" }, p.name[0]), el("span", { "aria-hidden": "true" }, "Foto folgt"));
    photo.appendChild(ph);
  }
  fig.append(photo, el("figcaption", {}, `${p.name} ${p.form}`));
  return fig;
}

function fillQuote(box, quote, who) {
  box.innerHTML = "";
  const p = el("p", {}, `„${quote.text}“`);
  const foot = el("footer", {}, who);
  if (quote.draft) foot.appendChild(el("span", { class: "draft" }, "Entwurf"));
  box.append(p, foot);
}

// Füllt alle Elemente mit data-person (Polaroid + Zitat) und, falls vorhanden, das Zitat im Zwischenschritt.
function renderPeople() {
  document.querySelectorAll("[data-person]").forEach(box => {
    const k = box.dataset.person;
    const quote = el("blockquote", { class: "quote" });
    fillQuote(quote, QUOTES[k], PEOPLE[k].name);
    box.append(personFigure(k), quote);
  });
  const breakQuote = $("break-quote");
  if (breakQuote) fillQuote(breakQuote, QUOTES.break, QUOTES.break.who);
}

/* Instagram-Aufruf: füllt alle [data-instagram-cta] (großer Kasten) und [data-instagram-link] (Textlink, z. B. Fußzeile).
   Ohne LINKS.instagram werden die Platzhalter entfernt, statt einen toten Link zu zeigen. */
function renderInstagram() {
  const boxes = document.querySelectorAll("[data-instagram-cta], [data-instagram-link]");
  if (!LINKS.instagram) { boxes.forEach(b => b.remove()); return; }
  const handle = `@${new URL(LINKS.instagram).pathname.replaceAll("/", "")}`;
  const newTab = () => el("span", { class: "sr-only" }, " (öffnet in neuem Tab)");

  document.querySelectorAll("[data-instagram-cta]").forEach(box => {
    box.classList.add("insta-cta");
    const text = el("div", { class: "insta-text" });
    // Umbruch nur nach Unterstrichen erlauben („@dual_ / studienkompass“), nicht mitten im Wort
    const handleEl = el("p", { class: "insta-handle" });
    handle.split(/(?<=_)/).forEach((part, i) => { if (i) handleEl.appendChild(el("wbr")); handleEl.append(part); });
    text.append(
      el("span", { class: "insta-label" }, "Instagram"),
      handleEl,
      el("p", {}, "Reel, Stories und Karussells zur Kampagne „Welches Studium passt zu mir?“. Mit Bjarne und Felix, direkt aus dem Studienalltag.")
    );
    const link = el("a", { class: "btn dark", href: LINKS.instagram, target: "_blank", rel: "noopener" }, "Auf Instagram folgen ");
    link.append(el("span", { "aria-hidden": "true" }, "→"), newTab());
    box.append(text, link);
  });

  document.querySelectorAll("[data-instagram-link]").forEach(box => {
    const link = el("a", { href: LINKS.instagram, target: "_blank", rel: "noopener" }, handle);
    link.appendChild(newTab());
    box.append("Instagram: ", link);
  });
}
renderInstagram();

/* Poster-Effekt für Fotos: echte Farben, leicht verstärkt und je Farbkanal in 6 flache Stufen zerlegt (Siebdruck-Look).
   Der Filter muss im Dokument stehen, auf das die CSS-Regel img.poster { filter: url(#ba-poster) } verweist. */
document.body.insertAdjacentHTML("afterbegin", `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <filter id="ba-poster" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="1.15"/>
    <feComponentTransfer>
      <feFuncR type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1"/>
      <feFuncG type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1"/>
      <feFuncB type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1"/>
    </feComponentTransfer>
  </filter>
</svg>`);

// Die Kopfzeile bleibt oben stehen. Ihre Höhe geht in scroll-padding ein, damit Ankerziele nicht darunter verschwinden.
const head = document.querySelector(".site-head");
new ResizeObserver(() => document.documentElement.style.setProperty("--head-h", `${head.offsetHeight}px`)).observe(head);

// Die Wahl wird nicht gespeichert, damit „nichts wird gespeichert“ auch für Einstellungen gilt.
$("theme-toggle").addEventListener("click", e => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  e.currentTarget.setAttribute("aria-pressed", String(dark));
});
