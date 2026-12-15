// KOPI fra fellesfag.github.io (felles/eksamen.js), tilpasset engelskrommene.
// ØVINGER TIL SKRIFTLIG EKSAMEN («Robust til eksamen»)
// Innholdet ligger i en egen fil per side (window.EKSAMEN) i oppdrag/eksamen/.
// En side har "deler". Hver del har en liste med "blokker" av typene:
//   husk, kort, figur, vedlegg, plakater, oppgave, kryss, sorter, farge, fyll, skriv, pef, sjekk
// Bilder: E.bilde gir toppbilde, og vedlegg kan ha "bilde". Begge er {fil, alt, kilde}.
// Foto er hentet fra Wikimedia Commons. Da MÅ "kilde" ha fotograf og lisens.
// Engelskrommene har flere blokktyper. De ligger i felles/engelsk.js og kobles på med window.EKSTRATYPER.
// E.farge gir egen farge til overskriftene i Word og PDF.
// Alle blokker som lagrer svar, må ha en unik "id". Ikke endre id etter at elever har begynt.
(() => {
const E = window.EKSAMEN;
const lag = (tag, attr = {}, ...barn) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  e.append(...barn); return e;
};
const NOKKEL = "fellesfag-eks-" + E.id;
let svar = {};
try { svar = JSON.parse(localStorage.getItem(NOKKEL)) || {}; } catch (e) {}
const lagre = () => { try { localStorage.setItem(NOKKEL, JSON.stringify(svar)); } catch (e) {} };
const antallOrd = s => (s.trim().match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) || []).length;
const norm = s => s.toLowerCase().replace(/[.!?;:«»"]/g, " ").replace(/\s+/g, " ").trim();

let kryssNr = 0; // roterer svaralternativene, så riktig svar ikke alltid står på samme plass
// Bilde med alt-tekst og en kildelinje under. b = {fil, alt, kilde}
const bilde = (b, klasse) => lag("figure", { class: "bilde " + klasse },
  lag("img", { src: b.fil, alt: b.alt, loading: "lazy" }),
  ...(b.kilde ? [lag("figcaption", {}, b.kilde)] : []));

const main = document.getElementById("side");
const harFoto = JSON.stringify(E).includes(".jpg");
// E.tilbake = {href, tekst} for sider som hører til et annet tema
const TILBAKE = E.tilbake || { href: "../../../../index.html#/engelsk/robust-til-eksamen", tekst: "Robust til eksamen: engelsk" };
const toppramme = lag("div", { class: "ramme toppramme" }, lag("div", { class: "topptekst" },
  lag("a", { href: TILBAKE.href }, "← " + TILBAKE.tekst),
  lag("h1", {}, E.tittel), lag("p", {}, E.intro),
  lag("p", { class: "grunnlag" }, "Treningen er bygd opp etter eksamen i ENG1009 våren 2026. De nye tekstene du øver på, og tegningene, er laget med kunstig intelligens (AI)."
    + (harFoto ? " Fotografiene er hentet fra Wikimedia Commons. Fotograf og lisens står under hvert foto." : "") + " Opptakene blir lest opp av nettleseren.")));
if (E.bilde) toppramme.append(bilde(E.bilde, "toppbilde"));
main.append(lag("div", { class: "topp" }, toppramme));
const ramme = lag("div", { class: "ramme" });
main.append(ramme);
ramme.append(lag("section", { class: "mal-boks", "aria-label": "Mål" }, lag("h2", {}, "Mål"),
  lag("ul", {}, ...E.mal.map(m => lag("li", {}, m)))));
const hopp = lag("nav", { class: "hopp-deler", "aria-label": "Delene på siden" });
ramme.append(hopp);

const tilbake = (p, klasse, tekst) => { p.className = "status " + klasse; p.textContent = tekst; };
// Hver blokktype tegner seg selv og returnerer en funksjon som gir innholdet til Word og PDF
const TYPER = {
  husk(b, boks) {
    boks.append(lag("div", { class: "husk" }, lag("strong", {}, b.tittel || "Husk"),
      ...(b.tekst ? [lag("p", {}, b.tekst)] : []), ...(b.punkter ? [lag("ul", {}, ...b.punkter.map(x => lag("li", {}, x)))] : [])));
  },
  kort(b, boks) { // korte kort med ikon, i stedet for en lang punktliste
    boks.append(lag("div", { class: "kortboks" }, ...(b.tittel ? [lag("h3", {}, b.tittel)] : []),
      lag("div", { class: "bildekort" }, ...b.kort.map(k => lag("div", { class: "kort" },
        lag("img", { src: k.ikon, alt: "", "aria-hidden": "true", loading: "lazy" }),
        lag("strong", {}, k.tittel), ...(k.tekst ? [lag("p", {}, k.tekst)] : []),
        ...(k.merke ? [lag("span", { class: "merkelapp" }, k.merke)] : [])))),
      ...(b.tekst ? [lag("p", { class: "kortbunn" }, b.tekst)] : [])));
  },
  figur(b, boks) { // fagtegning. "navn" er fasiten til tallene i tegningen
    const f = lag("figure", { class: "figurboks" }, bilde(b, "figurbilde"));
    if (b.navn) f.append(lag("details", {}, lag("summary", {}, "Vis hva tallene i tegningen er"),
      lag("ol", {}, ...b.navn.map(n => lag("li", {}, n)))));
    if (b.tekst) f.append(lag("figcaption", {}, b.tekst));
    boks.append(f);
  },
  vedlegg(b, boks) {
    const f = lag("figure", { class: "vedlegg" + (b.dikt ? " dikt" : "") }, lag("figcaption", {}, lag("span", {}, b.sjanger), lag("h3", {}, b.tittel)),
      ...(b.bilde ? [bilde(b.bilde, "vedleggbilde")] : []),
      ...b.avsnitt.map(a => lag("p", b.nynorsk ? { lang: "nn" } : {}, a)), lag("p", { class: "kilde" }, b.kilde || "Øvingstekst generert av AI for Fellesfag. Personer og hendelser er oppdiktet."));
    if (b.ord) f.append(lag("details", {}, lag("summary", {}, "Ordforklaringer"), lag("dl", {}, ...b.ord.flatMap(([o, t]) => [lag("dt", {}, o), lag("dd", {}, t)]))));
    boks.append(f);
  },
  plakater(b, boks) { // kampanje med egne tegninger (svg skrevet i innholdsfila)
    const rad = lag("div", { class: "plakater" });
    for (const p of b.plakater) {
      const bilde = lag("div", { class: "plakatbilde", role: "img", "aria-label": p.alt });
      bilde.innerHTML = p.svg;
      rad.append(lag("figure", { class: "plakat" }, bilde, lag("p", { class: "stor" }, p.stor), ...(p.hvem ? [lag("p", { class: "hvem" }, p.hvem)] : []),
        lag("p", {}, p.tekst), lag("p", { class: "logo" }, b.logo), lag("details", {}, lag("summary", {}, "Bildebeskrivelse"), lag("p", {}, p.alt))));
    }
    boks.append(lag("div", { class: "kampanje" }, lag("h3", {}, b.tittel), rad, lag("p", { class: "kilde" }, b.kilde)));
  },
  oppgave(b, boks) {
    boks.append(lag("div", { class: "eksamensoppgave" }, lag("h3", {}, b.tittel), ...b.tekst.map(t => lag("p", {}, t)),
      ...(b.vurdering ? [lag("p", {}, lag("strong", {}, "Dette blir vurdert:")), lag("ul", {}, ...b.vurdering.map(v => lag("li", {}, v)))] : [])));
  },
  kryss(b, boks) {
    const flere = b.riktig.length > 1, status = lag("p", { class: "status", role: "status" });
    const sett = lag("fieldset", { class: "oppg" }, lag("legend", {}, b.q), lag("p", { class: "hjelp" }, flere ? "Velg alle riktige svar." : "Velg ett svar."));
    const felt = b.valg.map((v, i) => {
      const inn = lag("input", { type: flere ? "checkbox" : "radio", name: b.id, value: i });
      inn.checked = (svar[b.id] || []).includes(i);
      inn.onchange = () => { svar[b.id] = felt.flatMap((f, j) => f.checked ? [j] : []); lagre(); vis(); };
      return inn;
    });
    const start = ++kryssNr % felt.length;
    felt.forEach((_, n) => { const i = (n + start) % felt.length; sett.append(lag("label", { class: "valg" }, felt[i], lag("span", {}, b.valg[i]))); });
    const vis = () => {
      const v = svar[b.id] || [];
      if (!v.length) return tilbake(status, "", "");
      if (v.some(i => !b.riktig.includes(i))) tilbake(status, "nei", "✘ Ikke helt. Les en gang til og prøv igjen.");
      else if (v.length < b.riktig.length) tilbake(status, "delvis", "Riktig så langt, men det er flere riktige svar.");
      else tilbake(status, "ja", "✔ Riktig! " + (b.hvorfor || ""));
    };
    sett.append(status); boks.append(sett); vis();
    return () => (svar[b.id] || []).length ? [{ t: "qa", q: b.q, a: [`${svar[b.id].map(i => b.valg[i]).join(" · ")}   (${svar[b.id].length === b.riktig.length && svar[b.id].every(i => b.riktig.includes(i)) ? "riktig" : "ikke riktig"})`], bilder: [] }] : null;
  },
  sorter(b, boks) {
    const sett = lag("div", { class: "oppg" }, lag("p", { class: "sporsmal" }, b.q));
    svar[b.id] ||= {};
    b.saker.forEach(([tekst, rett, hvorfor], n) => {
      const status = lag("p", { class: "status", role: "status" });
      const knapper = b.kategorier.map((k, i) => {
        const kn = lag("button", { type: "button", class: "valgknapp" }, k);
        kn.onclick = () => { svar[b.id][n] = i; lagre(); vis(); };
        return kn;
      });
      const vis = () => {
        const v = svar[b.id][n];
        knapper.forEach((k, i) => k.setAttribute("aria-pressed", String(i === v)));
        if (v === undefined) return;
        if (v === rett) tilbake(status, "ja", "✔ Riktig! " + (hvorfor || "")); else tilbake(status, "nei", "✘ Prøv en annen.");
      };
      sett.append(lag("div", { class: "sak", role: "group", "aria-label": tekst }, lag("p", {}, tekst), lag("div", {}, ...knapper), status));
      vis();
    });
    boks.append(sett);
    return () => {
      const rader = b.saker.flatMap(([tekst], n) => svar[b.id][n] === undefined ? [] : [{ t: "kort", q: tekst, a: `${b.kategorier[svar[b.id][n]]} (${svar[b.id][n] === b.saker[n][1] ? "riktig" : "ikke riktig"})` }]);
      return rader.length ? [{ t: "qa", q: b.q, a: [], bilder: [] }, ...rader] : null;
    };
  },
  farge(b, boks) {
    let aktiv = 0;
    svar[b.id] ||= {};
    const sett = lag("div", { class: "oppg" }, lag("p", { class: "sporsmal" }, b.q), lag("p", { class: "hjelp" }, "Velg en farge. Trykk så på ordene i oppgaveteksten som hører til fargen."));
    const velgere = b.kategorier.map((k, i) => {
      const kn = lag("button", { type: "button", class: "markor f" + i, "aria-pressed": String(i === 0) }, k);
      kn.onclick = () => { aktiv = i; velgere.forEach((v, j) => v.setAttribute("aria-pressed", String(i === j))); };
      return kn;
    });
    const status = lag("p", { class: "status", role: "status" });
    const mal = b.deler.filter(d => Array.isArray(d)).length;
    const tekst = lag("p", { class: "fargetekst" });
    const knapper = [];
    b.deler.forEach((d, n) => {
      if (!Array.isArray(d)) return tekst.append(d);
      const [ord, rett] = d, kn = lag("button", { type: "button", class: "ord" }, ord);
      kn.onclick = () => { svar[b.id][n] = aktiv; lagre(); vis(aktiv === rett ? null : ord); };
      knapper.push([kn, n, rett, ord]); tekst.append(kn);
    });
    const vis = feil => {
      let r = 0;
      for (const [kn, n, rett, ord] of knapper) {
        const v = svar[b.id][n];
        kn.className = "ord" + (v === undefined ? "" : v === rett ? " f" + v : " feil");
        kn.setAttribute("aria-label", v === undefined ? ord : `${ord}: merket som ${b.kategorier[v]}, ${v === rett ? "riktig" : "ikke riktig"}`);
        if (v === rett) r++;
      }
      if (!Object.keys(svar[b.id]).length) return;
      if (r === mal) tilbake(status, "ja", "✔ Alt er merket riktig! " + (b.hvorfor || ""));
      else if (feil) tilbake(status, "nei", `✘ «${feil}» har en annen farge.`);
      else tilbake(status, "delvis", `${r} av ${mal} er merket riktig.`);
    };
    sett.append(lag("div", { class: "markorer", role: "group", "aria-label": "Velg farge" }, ...velgere), tekst, status);
    boks.append(sett); vis();
    return () => {
      const a = b.kategorier.map((k, i) => `${k}: ${knapper.filter(([, n]) => svar[b.id][n] === i).map(x => x[3]).join(", ")}`).filter(x => !x.endsWith(": "));
      return a.length ? [{ t: "qa", q: b.q, a, bilder: [] }] : null;
    };
  },
  fyll(b, boks) {
    const inn = lag("input", { type: "text", id: b.id, autocomplete: "off", autocapitalize: "off", spellcheck: "false", class: b.lang ? "lang" : "" });
    inn.value = svar[b.id] || "";
    const status = lag("p", { class: "status", role: "status" });
    const kn = lag("button", { type: "button", class: "lys" }, "Sjekk");
    const riktig = () => b.svar.some(s => (b.noye ? inn.value.trim().replace(/\s+/g, " ") === s : norm(inn.value) === norm(s)));
    const sjekk = () => {
      if (!inn.value.trim()) return tilbake(status, "delvis", "Skriv et svar først.");
      if (riktig()) tilbake(status, "ja", "✔ Riktig! " + (b.hvorfor || ""));
      else tilbake(status, "nei", "✘ Prøv igjen." + (b.hint ? " Tips: " + b.hint : ""));
    };
    inn.oninput = () => { svar[b.id] = inn.value; lagre(); tilbake(status, "", ""); };
    inn.onkeydown = e => { if (e.key === "Enter") sjekk(); };
    kn.onclick = sjekk;
    boks.append(lag("div", { class: "oppg" }, lag("label", { for: b.id }, b.q), inn, lag("div", { class: "sjekkrad" }, kn), status));
    return () => inn.value.trim() ? [{ t: "qa", q: b.q, a: [`${inn.value.trim()}   (${riktig() ? "riktig" : "ikke riktig"})`], bilder: [] }] : null;
  },
  skriv(b, boks) {
    const felt = lag("textarea", { id: b.id, rows: b.rader || 5, "data-sporsmal": b.q });
    if (b.bilde) felt.setAttribute("data-bilde", "");
    felt.value = svar[b.id] || "";
    const teller = lag("p", { class: "teller" });
    const tell = () => { const n = antallOrd(felt.value); teller.textContent = `${n} ord` + (b.ord ? ` · anbefalt ${b.ord}` : ""); };
    const skriv = () => { svar[b.id] = felt.value; lagre(); tell(); };
    felt.oninput = skriv;
    const sett = lag("div", { class: "oppg" }, lag("label", { for: b.id }, b.q));
    if (b.hjelp) sett.append(lag("p", { class: "hjelp" }, b.hjelp));
    if (b.startere) sett.append(lag("details", { class: "startere" }, lag("summary", {}, "Setningsstartere (trykk for å sette inn)"), lag("div", {}, ...b.startere.map(s => {
      const kn = lag("button", { type: "button", class: "valgknapp" }, s + " …");
      kn.onclick = () => {
        const før = felt.value.slice(0, felt.selectionStart), etter = felt.value.slice(felt.selectionEnd);
        const inn = (før && !/\s$/.test(før) ? " " : "") + s + " ";
        felt.value = før + inn + etter; felt.focus(); felt.selectionStart = felt.selectionEnd = (før + inn).length; skriv();
      };
      return kn;
    }))));
    sett.append(felt, teller); boks.append(sett); tell();
    return bilder => {
      const a = felt.value.split("\n").filter(x => x.trim()), bb = bilder[b.id] || [];
      return a.length || bb.length ? [{ t: "qa", q: b.q + (a.length ? ` (${antallOrd(felt.value)} ord)` : ""), a, bilder: bb }] : null;
    };
  },
  pef(b, boks) {
    svar[b.id] ||= {};
    const sett = lag("fieldset", { class: "oppg pefboks" }, lag("legend", {}, b.q));
    for (const [k, navn, hjelp] of [["p", "P – Påstand", "Hva mener du?"], ["e", "E – Eksempel", b.eksempel || "Sitat fra teksten med « » rundt."], ["f", "F – Forklaring", "Hvorfor viser eksempelet dette? Hva gjør det med leseren?"]]) {
      const t = lag("textarea", { id: b.id + k, rows: 2, placeholder: hjelp });
      t.value = svar[b.id][k] || "";
      t.oninput = () => { svar[b.id][k] = t.value; lagre(); };
      sett.append(lag("label", { for: b.id + k, class: "pefdel " + k }, navn), t);
    }
    boks.append(sett);
    return () => {
      const v = k => (svar[b.id][k] || "").trim();
      return v("p") || v("e") || v("f") ? [{ t: "pef", q: b.q, p: v("p"), e: v("e"), f: v("f") }] : null;
    };
  },
  sjekk(b, boks) {
    svar[b.id] ||= [];
    const sett = lag("fieldset", { class: "oppg" }, lag("legend", {}, b.q || "Sjekk teksten før du leverer"));
    b.punkter.forEach((p, i) => {
      const inn = lag("input", { type: "checkbox" });
      inn.checked = svar[b.id].includes(i);
      inn.onchange = () => { svar[b.id] = inn.checked ? [...svar[b.id], i] : svar[b.id].filter(x => x !== i); lagre(); };
      sett.append(lag("label", { class: "valg" }, inn, lag("span", {}, p)));
    });
    boks.append(sett);
    return () => svar[b.id].length ? [{ t: "liste", x: b.punkter.filter((_, i) => svar[b.id].includes(i)), av: b.punkter.length }] : null;
  },
};

// Flere blokktyper fra en egen fil (se felles/engelsk.js)
const OPPGAVETYPER = ["kryss", "sorter", "farge", "fyll", "skriv", "pef"], TEKSTTYPER = ["vedlegg", "plakater"];
if (window.EKSTRATYPER) {
  const ekstra = window.EKSTRATYPER({ E, TYPER: { ...TYPER }, lag, svar, lagre, tilbake });
  Object.assign(TYPER, ekstra.typer); OPPGAVETYPER.push(...ekstra.oppgaver); TEKSTTYPER.push(...ekstra.tekster);
}

const samlere = E.deler.map((d, di) => {
  const id = "del" + (di + 1);
  const sek = lag("section", { class: "del", id, "aria-labelledby": id + "t" }, lag("h2", { id: id + "t", tabindex: "-1" }, d.tittel));
  const kn = lag("button", { type: "button", class: "lys" }, d.tittel);
  kn.onclick = () => { sek.scrollIntoView(); sek.firstChild.focus({ preventScroll: true }); };
  hopp.append(kn);
  // To kolonner på brede skjermer: lesetekstene til venstre (de følger med ned), oppgavene til høyre
  const erTekst = b => TEKSTTYPER.includes(b.type);
  const forste = d.blokker.findIndex(erTekst);
  const todelt = forste >= 0 && d.blokker.slice(forste).some(b => OPPGAVETYPER.includes(b.type));
  const tekster = lag("div", { class: "tekstkolonne", role: "region", tabindex: "0", "aria-label": "Lesetekster: " + d.tittel });
  const oppgaver = lag("div", { class: "oppgavekolonne" });
  const ut = d.blokker.map((b, bi) => TYPER[b.type](b, !todelt || bi < forste ? sek : erTekst(b) ? tekster : oppgaver)).filter(Boolean);
  if (todelt) { sek.classList.add("todelt"); sek.append(lag("div", { class: "kolonner" }, tekster, oppgaver)); }
  ramme.append(sek);
  return { tittel: d.tittel, ut };
});

const lever = lag("section", { class: "last-ned", id: "lever" }, lag("h2", {}, "Lever svarene"));
const tom = lag("button", { type: "button", class: "lys" }, "Slett alle svarene mine");
let sikker = false;
tom.onclick = async () => {
  if (!sikker) { sikker = true; tom.textContent = "Trykk en gang til for å slette"; return; }
  svar = {}; try { localStorage.removeItem(NOKKEL); } catch (e) {}
  if (window.Svar) await window.Svar.tom();
  location.reload();
};
ramme.append(lever, tom);
lever.append(lag("div", { id: "last-ned", class: "last-ned" }));

// Brukes av svar.js når eleven laster ned Word eller PDF
window.egenSamle = bilder => {
  const ut = [{ t: "tittel", x: `Engelsk, robust til eksamen: ${E.tittel}` }, { t: "dato", x: `Lastet ned: ${new Date().toLocaleDateString("nb-NO")}` }];
  for (const d of samlere) {
    const resultat = d.ut.map(f => f(bilder));
    const fylt = resultat.filter(Boolean);
    if (!fylt.length) continue;
    ut.push({ t: "h", x: d.tittel, farge: E.farge || "#6b2a6e" }, ...fylt.flat());
    const mangler = resultat.length - fylt.length;
    if (mangler) ut.push({ t: "mangler", x: `Ikke besvart: ${mangler} oppgaver` });
  }
  return ut;
};
})();
