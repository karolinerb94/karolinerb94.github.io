// EKSTRA BLOKKTYPER TIL ENGELSKROMMENE («Robust til eksamen: engelsk»)
// Lastes FØR eksamen.js. Innholdet ligger i denne mappen (rom/). Nye typer i tillegg til dem i eksamen.js:
//   lytt       {id, tittel, linjer: [["Navn", "Text"], ...], stemmer: {Navn: "mann-gb"}}  opplesing med nettleserens stemmer
//   lesetekst  som vedlegg, men står sammen med spørsmålene i stedet for i egen kolonne
//   annonse    {tittel, under, bokser: [{h, linjer}], bunn}
//   traad      {tittel, innlegg: [{navn, tekst}]}
//   task       {tittel, tekst: [...], punkter: [...], ord}    eksamensoppgave på engelsk
//   flervalg   {id, q, valg, riktig: nr, hvorfor}
//   matrise    {id, q, rader, kolonner, riktig: [[kolonnenr], ...], hvorfor}
//   frase      {id, ord, tekst: "del|del|*riktig del*|del", hvorfor}
//   velgord    {id, tekst: "I {was*/were/is} late.", hvorfor}   * etter riktig ord
//   rekkefolge {id, q, start, avsnitt: [i riktig rekkefølge], vis: [rekkefølgen de vises i]}
//   modell     {tittel, tekst: [...], merk: [...]}
//   rett       {}   knapp som retter hele del 1. Brukes sammen med E.prove = true
// E.prove = true skjuler fasiten til eleven trykker på knappen i «rett»-blokken.
(() => {
const KAN_LESE = "speechSynthesis" in window;
let stemmer = [];
const hentStemmer = () => { if (KAN_LESE) stemmer = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); };
hentStemmer();
if (KAN_LESE) speechSynthesis.addEventListener?.("voiceschanged", hentStemmer);
const KVINNE = /female|zira|hazel|susan|libby|sonia|samantha|karen|moira|tessa|fiona|aria|jenny|kate|serena|google us/i;
const MANN = /(^|[^e])male|david|mark|george|ryan|daniel|alex|guy|oliver|james|arthur/i;
// Morostemmer og robotstemmer på Mac. De brukes bare hvis det ikke finnes andre.
const UNNGA = /albert|news|bahh|bjeller|bells|bobl|bubbles|boing|cello|fred|hvisk|whisper|junior|narr|jester|orgel|organ|ralph|superst|trinoid|wobble|zarvox|kathy|grandma|grandpa|eddy|flo |rocko|sandy|shelley|reed/i;
// ønske: "kvinne-gb", "mann-us" osv.
function finnStemme(onske = "") {
  const [kjonn, land] = onske.split("-");
  const poeng = v => (land && new RegExp("[-_]" + land, "i").test(v.lang) ? 2 : 0) + ((kjonn === "mann" ? MANN : KVINNE).test(v.name) ? 3 : 0) + (/natural|google|premium|enhanced/i.test(v.name) ? 1 : 0) - (UNNGA.test(v.name) ? 10 : 0);
  return [...stemmer].sort((a, b) => poeng(b) - poeng(a))[0];
}
let stopp = null; // stopper opptaket som spiller, når et annet startes
addEventListener("pagehide", () => { if (KAN_LESE) speechSynthesis.cancel(); });

window.EKSTRATYPER = ({ E, TYPER, lag, svar, lagre, tilbake }) => {
const prove = !!E.prove, rettere = [];
const synlig = () => !prove || svar._rettet;
const en = (b, e) => { if (!b.nb) e.lang = "en"; return e; };
const status = () => lag("p", { class: "status", role: "status" });
// Viser «riktig/ikke riktig», eller ingenting i prøvemodus før eleven har rettet
function dom(b, p, besvart, rett, feil = "✘ Ikke helt. Prøv igjen.") {
  if (!synlig()) return tilbake(p, "", "");
  if (!besvart) return prove ? tilbake(p, "delvis", "Ikke besvart.") : tilbake(p, "", "");
  if (rett) tilbake(p, "ja", "✔ Riktig! " + (b.hvorfor || "")); else tilbake(p, "nei", prove ? "✘ Ikke riktig. Du kan endre svaret." : feil);
}
const resultat = (b, q, a, rett) => [{ t: "qa", q, a: [`${a}   (${rett ? "riktig" : "ikke riktig"})`], bilder: [] }];

const typer = {
  vedlegg(b, boks) {
    TYPER.vedlegg(b, boks);
    const f = boks.lastChild;
    f.querySelectorAll("h3, p:not(.kilde), dt").forEach(x => { x.lang = "en"; });
  },
  lesetekst(b, boks) { typer.vedlegg({ ...b, sjanger: b.sjanger || "Text" }, boks); boks.lastChild.classList.add("lesetekst"); },
  skriv(b, boks) {
    const ut = TYPER.skriv(b, boks), o = boks.lastChild;
    if (!b.nb) o.querySelectorAll("label, textarea, .startere button").forEach(x => { x.lang = "en"; });
    o.querySelector("textarea").spellcheck = true;
    return ut;
  },
  lytt(b, boks) {
    const navn = [...new Set(b.linjer.map(l => l[0]))];
    const biter = b.linjer.flatMap(([n, t]) => (t.match(/[^.!?…]+[.!?…]+["”’']*|[^.!?…]+$/g) || [t]).map(s => [n, s.trim()])).filter(x => x[1]);
    let nr = 0, spiller = false, okt = 0;
    const spill = lag("button", { type: "button" }, "▶ Spill av"), igjen = lag("button", { type: "button", class: "lys" }, "Fra starten");
    const fart = lag("select", { id: b.id + "fart" }, lag("option", { value: "0.95" }, "Vanlig fart"), lag("option", { value: "0.75" }, "Langsomt"));
    const linje = lag("progress", { max: biter.length, value: 0, "aria-label": "Hvor langt opptaket har kommet" });
    const info = status();
    const tekst = lag("details", {}, lag("summary", {}, "Vis teksten til opptaket (vent til du har svart)"),
      ...b.linjer.map(([n, t]) => en({}, lag("p", {}, ...(navn.length > 1 ? [lag("strong", {}, n.replaceAll("_", " ") + ": ")] : []), t))));
    const vis = () => { spill.textContent = spiller ? "❚❚ Pause" : nr ? "▶ Fortsett" : "▶ Spill av"; linje.value = nr; };
    const pause = () => { okt++; spiller = false; if (KAN_LESE) speechSynthesis.cancel(); vis(); };
    const neste = min => {
      if (min !== okt) return;
      if (nr >= biter.length) { spiller = false; nr = 0; vis(); linje.value = biter.length; return; }
      const [n, s] = biter[nr], u = new SpeechSynthesisUtterance(s), i = navn.indexOf(n);
      const onske = b.stemmer?.[n] || (i % 2 ? "mann-gb" : "kvinne-gb"), v = finnStemme(onske);
      if (v) u.voice = v;
      u.lang = v?.lang || "en-GB"; u.rate = +fart.value;
      // Finnes det bare én stemme på maskinen, skiller tonehøyden personene
      u.pitch = navn.length > 1 ? (onske.startsWith("mann") ? 0.8 : 1.15) : 1;
      u.onend = () => { if (min === okt) { nr++; vis(); setTimeout(() => neste(min), biter[nr] && biter[nr][0] !== n ? 350 : 90); } };
      u.onerror = e => { if (min === okt && !/interrupted|canceled/.test(e.error)) { pause(); tilbake(info, "delvis", "Nettleseren fikk ikke lest opp. Åpne teksten under, eller prøv Chrome eller Edge."); } };
      speechSynthesis.speak(u);
    };
    const start = () => {
      stopp?.(); stopp = pause; hentStemmer(); speechSynthesis.cancel();
      tilbake(info, stemmer.length ? "" : "delvis", stemmer.length ? "" : "Fant ingen engelsk stemme på maskinen. Uttalen kan bli rar. Da kan du heller lese teksten under.");
      spiller = true; vis(); neste(++okt);
    };
    spill.onclick = () => spiller ? pause() : start();
    igjen.onclick = () => { pause(); nr = 0; start(); };
    const rad = lag("div", { class: "lyttrad" }, spill, igjen, lag("label", { class: "fart", for: b.id + "fart" }, "Fart"), fart);
    if (!KAN_LESE) { rad.hidden = linje.hidden = true; tilbake(info, "delvis", "Denne nettleseren kan ikke lese opp tekst. Les teksten under i stedet."); tekst.open = true; }
    boks.append(lag("div", { class: "lytt" }, lag("span", { class: "sjanger" }, b.nr ? b.nr + " · Recording" : "Recording"), lag("h3", { lang: "en" }, b.tittel), rad, linje, info, tekst));
  },
  annonse(b, boks) {
    boks.append(lag("figure", { class: "annonse", lang: "en" }, lag("p", { class: "stor" }, b.tittel), lag("p", {}, b.under),
      lag("div", { class: "annonsebokser" }, ...b.bokser.map(x => lag("div", {}, lag("h4", {}, x.h), ...x.linjer.map(l => lag("p", {}, l))))),
      ...(b.bunn ? [lag("p", { class: "bunn" }, b.bunn)] : []), lag("p", { class: "kilde", lang: "nb" }, "Oppdiktet annonse, generert av AI for Fellesfag.")));
  },
  traad(b, boks) {
    boks.append(lag("figure", { class: "vedlegg traad" }, lag("figcaption", {}, lag("span", {}, "Discussion forum"), lag("h3", { lang: "en" }, b.tittel)),
      ...b.innlegg.map((i, n) => lag("div", { class: "innlegg" + (n ? " svar" : ""), lang: "en" }, lag("strong", {}, i.navn), lag("p", {}, i.tekst))),
      lag("p", { class: "kilde" }, "Øvingstekst generert av AI for Fellesfag. Personene er oppdiktet.")));
  },
  task(b, boks) {
    boks.append(lag("div", { class: "eksamensoppgave", lang: "en" }, lag("h3", {}, b.tittel), ...b.tekst.map(t => lag("p", {}, t)),
      ...(b.punkter ? [lag("ul", {}, ...b.punkter.map(p => lag("li", {}, p)))] : []), ...(b.ord ? [lag("p", {}, "Suggested text length: " + b.ord + ".")] : [])));
  },
  flervalg(b, boks) {
    const p = status(), sett = lag("fieldset", { class: "oppg" }, en(b, lag("legend", {}, b.q)));
    const felt = b.valg.map((_, i) => lag("input", { type: "radio", name: b.id, value: i }));
    const v = () => svar[b.id], vis = () => dom(b, p, v() !== undefined, v() === b.riktig);
    // Stokker svarene likt hver gang, så riktig svar ikke alltid står på samme plass
    const tall = i => [...(E.id + b.id + i + b.valg[i])].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 100003, 7);
    felt.map((_, i) => i).sort((x, y) => tall(x) - tall(y)).forEach(i => {
      const f = felt[i];
      f.checked = v() === i;
      f.onchange = () => { svar[b.id] = i; lagre(); vis(); };
      sett.append(en(b, lag("label", { class: "valg" }, f, lag("span", {}, b.valg[i]))));
    });
    sett.append(p); boks.append(sett); vis();
    rettere.push(() => { vis(); return [v() === b.riktig ? 1 : 0, 1]; });
    return () => v() === undefined ? null : resultat(b, b.q, b.valg[v()], v() === b.riktig);
  },
  matrise(b, boks) {
    svar[b.id] ||= {};
    const p = status(), sv = r => [...(svar[b.id][r] || [])].sort(), rett = r => String(sv(r)) === String([...b.riktig[r]].sort());
    const antall = () => b.rader.filter((_, r) => rett(r)).length, besvart = () => b.rader.some((_, r) => sv(r).length);
    const vis = () => {
      if (!synlig() || (!besvart() && !prove)) return tilbake(p, "", "");
      const n = antall();
      if (n === b.rader.length) tilbake(p, "ja", "✔ Riktig! " + (b.hvorfor || "")); else tilbake(p, n ? "delvis" : "nei", `${n} av ${b.rader.length} rader er riktige.`);
    };
    const tab = lag("table", { class: "matrise", lang: "en" }, lag("thead", {}, lag("tr", {}, lag("td", {}), ...b.kolonner.map(k => lag("th", { scope: "col" }, k)))));
    tab.append(lag("tbody", {}, ...b.rader.map((r, i) => lag("tr", {}, lag("th", { scope: "row" }, r), ...b.kolonner.map((k, j) => {
      const inn = lag("input", { type: "checkbox", "aria-label": `${r}: ${k}` });
      inn.checked = sv(i).includes(j);
      inn.onchange = () => { svar[b.id][i] = inn.checked ? [...sv(i), j] : sv(i).filter(x => x !== j); lagre(); vis(); };
      return lag("td", {}, inn);
    })))));
    boks.append(lag("div", { class: "oppg" }, lag("p", { class: "sporsmal", lang: "en" }, b.q), lag("p", { class: "hjelp" }, "Sett ett eller flere kryss i hver rad."), lag("div", { class: "rulle", tabindex: "0", role: "region", "aria-label": "Svartabell" }, tab), p));
    vis();
    rettere.push(() => { vis(); return [antall() === b.rader.length ? 1 : 0, 1]; });
    return () => besvart() ? [{ t: "qa", q: b.q, a: b.rader.map((r, i) => `${r}: ${sv(i).map(j => b.kolonner[j]).join(", ") || "–"}   (${rett(i) ? "riktig" : "ikke riktig"})`), bilder: [] }] : null;
  },
  frase(b, boks) {
    const p = status(), deler = b.tekst.split("|").map(d => d.replaceAll("*", "")), fasit = b.tekst.split("|").findIndex(d => d.includes("*"));
    const q = `Click on the phrase that means the same as “${b.ord}”.`, t = lag("p", { class: "frasetekst", lang: "en" });
    const v = () => svar[b.id], knapper = deler.map((d, i) => {
      const kn = lag("button", { type: "button", class: "frasedel" }, d.trim());
      kn.onclick = () => { svar[b.id] = i; lagre(); vis(); };
      return kn;
    });
    const vis = () => { knapper.forEach((k, i) => k.setAttribute("aria-pressed", String(i === v()))); dom(b, p, v() !== undefined, v() === fasit, "✘ Ikke helt. Bytt ut uttrykket med ordet. Blir meningen den samme?"); };
    knapper.forEach(k => t.append(k, " "));
    boks.append(lag("div", { class: "oppg" }, lag("p", { class: "sporsmal", lang: "en" }, q), ...(b.tittel ? [lag("h3", { class: "liten", lang: "en" }, b.tittel)] : []), lag("p", { class: "hjelp" }, "Du kan bare velge ett uttrykk."), t, p));
    vis();
    rettere.push(() => { vis(); return [v() === fasit ? 1 : 0, 1]; });
    return () => v() === undefined ? null : resultat(b, q, deler[v()].trim(), v() === fasit);
  },
  velgord(b, boks) {
    svar[b.id] ||= {};
    const p = status(), t = lag("p", { class: "velgtekst", lang: "en" }), hull = [];
    b.tekst.split(/(\{[^}]+\})/).forEach(d => {
      if (!d.startsWith("{")) return t.append(d);
      const ord = d.slice(1, -1).split("/"), fasit = ord.find(o => o.endsWith("*")).slice(0, -1), n = hull.length;
      const s = lag("select", { "aria-label": `Gap ${n + 1}` }, lag("option", { value: "" }, "…"), ...ord.map(o => o.replace("*", "")).map(o => lag("option", { value: o }, o)));
      s.value = svar[b.id][n] || "";
      s.onchange = () => { svar[b.id][n] = s.value; lagre(); vis(); };
      hull.push([s, fasit]); t.append(s);
    });
    const antall = () => hull.filter(([s, f]) => s.value === f).length, besvart = () => hull.some(([s]) => s.value);
    const vis = () => {
      const alle = hull.every(([s]) => s.value), rett = antall();
      hull.forEach(([s, f]) => { s.className = synlig() && s.value ? (s.value === f ? "ja" : "nei") : ""; });
      if (!synlig() || (!besvart() && !prove)) return tilbake(p, "", "");
      if (rett === hull.length) tilbake(p, "ja", "✔ Riktig! " + (b.hvorfor || "")); else tilbake(p, alle ? "nei" : "delvis", `${rett} av ${hull.length} er riktige.`);
    };
    const q = "Select the correct words from the boxes.";
    boks.append(lag("div", { class: "oppg" }, lag("p", { class: "sporsmal", lang: "en" }, q), ...(b.tittel ? [lag("h3", { class: "liten", lang: "en" }, b.tittel)] : []), t, p));
    vis();
    rettere.push(() => { vis(); return [antall() === hull.length ? 1 : 0, 1]; });
    return () => besvart() ? [{ t: "qa", q: (b.tittel ? b.tittel + ": " : "") + q, a: hull.map(([s, f], i) => `${i + 1}: ${s.value || "–"}   (${s.value === f ? "riktig" : "ikke riktig"})`), bilder: [] }] : null;
  },
  rekkefolge(b, boks) {
    const p = status(), liste = lag("ol", { class: "rekke", lang: "en" });
    let ordne = svar[b.id] || [...b.vis];
    const rett = () => ordne.every((x, i) => x === i), flyttet = () => !!svar[b.id];
    const vis = () => {
      liste.replaceChildren(...ordne.map((x, i) => {
        const knapp = (tekst, d) => {
          const kn = lag("button", { type: "button", class: "lys", lang: "nb", "aria-label": `Flytt avsnitt ${i + 1} ${d < 0 ? "opp" : "ned"}` }, tekst);
          kn.disabled = !ordne[i + d] && ordne[i + d] !== 0;
          kn.onclick = () => {
            ordne = [...ordne]; [ordne[i], ordne[i + d]] = [ordne[i + d], ordne[i]]; svar[b.id] = ordne; lagre(); vis();
            const ny = liste.children[i + d].querySelectorAll("button"), m = ny[d < 0 ? 0 : 1]; (m.disabled ? ny[d < 0 ? 1 : 0] : m).focus();
          };
          return kn;
        };
        return lag("li", {}, lag("p", {}, b.avsnitt[x]), lag("div", {}, knapp("↑", -1), knapp("↓", 1)));
      }));
      if (!synlig() || (!flyttet() && !prove)) return tilbake(p, "", "");
      if (rett()) tilbake(p, "ja", "✔ Riktig rekkefølge! " + (b.hvorfor || ""));
      else tilbake(p, "delvis", `${ordne.filter((x, i) => x === i).length} av ${ordne.length} avsnitt står på riktig plass.`);
    };
    const q = b.q || "Place the paragraphs in the correct order.";
    boks.append(lag("div", { class: "oppg" }, lag("p", { class: "sporsmal", lang: "en" }, q), lag("p", { class: "hjelp" }, "Flytt avsnittene med pilene. Det første avsnittet er gitt."), lag("p", { class: "gitt", lang: "en" }, b.start), liste, p));
    vis();
    rettere.push(() => { vis(); return [rett() ? 1 : 0, 1]; });
    return () => flyttet() ? resultat(b, q, ordne.map(x => b.avsnitt[x].split(" ").slice(0, 5).join(" ") + " …").join(" | "), rett()) : null;
  },
  modell(b, boks) {
    boks.append(lag("details", { class: "modell" }, lag("summary", {}, b.tittel || "Se et eksempelsvar (skriv ditt eget først)"),
      ...b.tekst.map(t => lag("p", { lang: "en" }, t)), ...(b.merk ? [lag("strong", {}, "Legg merke til:"), lag("ul", {}, ...b.merk.map(m => lag("li", {}, m)))] : [])));
  },
  rett(b, boks) {
    const p = status(), kn = lag("button", { type: "button" }, "Rett del 1");
    const gjor = () => {
      const r = rettere.map(f => f()).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]);
      tilbake(p, "delvis", `Du har ${r[0]} av ${r[1]} spørsmål riktig. ` + (r[0] === r[1] ? "Alt er riktig, bra jobba!" : "Gå tilbake og se på dem du bommet på. I oppgaver med flere felt må alle være riktige."));
    };
    kn.onclick = () => { svar._rettet = true; lagre(); gjor(); };
    boks.append(lag("div", { class: "oppg" }, lag("p", { class: "sporsmal" }, "Ferdig med del 1?"), lag("p", { class: "hjelp" }, "Knappen viser fasiten på alle lytte- og leseoppgavene. Vent til du har svart på alt."), kn, p));
    if (svar._rettet) setTimeout(gjor);
    return () => svar._rettet ? [{ t: "qa", q: "Resultat på del 1", a: [p.textContent.split(". ")[0] + "."], bilder: [] }] : null;
  },
};
return { typer, oppgaver: ["flervalg", "matrise", "frase", "velgord", "rekkefolge"], tekster: ["traad"] };
};
})();
