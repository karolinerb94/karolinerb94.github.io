// Lager nettsiden i _site med samme utseende som Fellesfag.
// Utseende og fellesfag-innhold hentes fra fra-fellesfag/. Egne fag står i egne-fag.js.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const UT = "_site";
const KILDE = "fra-fellesfag";
const NAVN = "Fellesfag Karoline";
const SKJUL = new Set(["oppdrag/testoppdrag.html"]);
const TYPER = { ".html": "Opplegg", ".pdf": "PDF", ".docx": "Word", ".pptx": "PowerPoint" };
const VERSJON = Date.now();

const les = f => fs.readFileSync(f, "utf8");
const trygg = s => String(s).replace(/[&<>"']/g, t => `&#${t.charCodeAt(0)};`);
const url = s => s.split("/").map(encodeURIComponent).join("/");
const hent = (fil, uttrykk) => JSON.parse(vm.runInNewContext(`${les(fil)}\n;JSON.stringify(${uttrykk})`, {}, { timeout: 2000 }));
const filer = mappe => !fs.existsSync(mappe) ? [] :
  fs.readdirSync(mappe, { withFileTypes: true }).flatMap(f =>
    f.isDirectory() ? filer(path.posix.join(mappe, f.name)) : [path.posix.join(mappe, f.name)]);
// Stopper byggingen hvis Fellesfag er endret slik at tilpasningen ikke lenger treffer
function bytt(tekst, fra, til) {
  const ny = tekst.replaceAll(fra, () => til);
  if (ny === tekst) throw new Error(`Fant ikke «${fra}» i filene fra fellesfag. skript/bygg.mjs må oppdateres.`);
  return ny;
}

// Finner filene et opplegg fra fellesfag bruker (bilder, skript, stiler)
function avhengigheter(start) {
  const funnet = new Set([start]);
  const ko = [start];
  while (ko.length) {
    const fil = ko.pop();
    if (!/\.(html|js|css|svg)$/.test(fil) || fil.endsWith(".min.js")) continue;
    for (const [, ref] of les(path.posix.join(KILDE, fil)).matchAll(/["'(]([^"'()\s<>]+\.(?:js|css|svg|png|jpe?g|webp|gif|mp3|mp4|ttf|woff2|pdf|docx))(?:\?[^"'()\s]*)?["')]/gi)) {
      for (const base of [path.posix.dirname(fil), path.posix.dirname(start)]) {
        const mal = path.posix.join(base, ref);
        if (mal.startsWith("..") || funnet.has(mal) || !fs.existsSync(path.join(KILDE, mal))) continue;
        funnet.add(mal);
        ko.push(mal);
      }
    }
  }
  for (const m of ["felles", "fonter"])
    for (const f of filer(path.posix.join(KILDE, m))) funnet.add(path.posix.relative(KILDE, f));
  return [...funnet];
}

function lagZip(navn, rot, liste, ekstra = {}) {
  const tmp = fs.mkdtempSync(path.join(UT, "tmp-"));
  for (const f of liste) fs.cpSync(path.join(rot, f), path.join(tmp, f), { recursive: true });
  for (const [f, innhold] of Object.entries(ekstra)) fs.writeFileSync(path.join(tmp, f), innhold);
  execFileSync("zip", ["-qr", path.resolve(UT, "nedlasting", navn), "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true });
  return `nedlasting/${url(navn)}`;
}

// Egne logofarger (lilla), så FFsamarbeid er lett å skille fra Fellesfag
const LOGO = { mork: "#5a2160", lys: "#c79bd0", sol: "#ffc857" };
const IKON = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><clipPath id="s"><circle cx="17" cy="17" r="17"/></clipPath><circle cx="17" cy="17" r="17" fill="${LOGO.lys}"/><circle cx="17" cy="6" r="17" fill="${LOGO.mork}" clip-path="url(#s)"/><circle cx="23.1" cy="10.2" r="5.25" fill="${LOGO.sol}"/></svg>`);
const LOGOSTIL = `<style>.logo::before{background:radial-gradient(circle at 68% 30%,${LOGO.sol} 0 5px,transparent 5.5px),${LOGO.mork};box-shadow:inset 0 -11px 0 ${LOGO.lys}}</style>`;

if (!fs.existsSync(path.join(KILDE, "innhold.js"))) throw new Error(`Mangler mappen ${KILDE}`);
fs.rmSync(UT, { recursive: true, force: true });
fs.mkdirSync(path.join(UT, "nedlasting"), { recursive: true });
for (const mappe of [KILDE, "kolleger"])
  if (fs.existsSync(mappe)) fs.cpSync(mappe, path.join(UT, mappe), { recursive: true });
fs.copyFileSync("egne-mal.js", path.join(UT, "egne-mal.js"));

const ZIP = {};
const fellesfag = hent(path.join(KILDE, "innhold.js"), "FAG");
const deler = fag => fag.flatMap(f => f.tema.flatMap(t =>
  [[`${f.id}/${t.id}`, t], ...(t.undertema || []).map(u => [`${f.id}/${t.id}/${u.id}`, u])]));

// Ressursene fra fellesfag pekes inn i kopien, og får hver sin zip-fil
for (const [, del] of deler(fellesfag)) {
  if (del.innledning) del.innledning.bilde = `${KILDE}/${del.innledning.bilde}`;
  del.ressurser = del.ressurser.filter(r => !SKJUL.has(r.lenke));
  for (const r of del.ressurser) {
    if (/^https?:/.test(r.lenke)) continue;
    const fil = path.posix.normalize(r.lenke.split(/[?#]/)[0]);
    if (fil.startsWith("..") || !fs.existsSync(path.join(KILDE, fil))) { console.log(`::warning::Mangler ${r.lenke}`); continue; }
    const side = `<!DOCTYPE html><html lang="nb"><meta charset="utf-8"><title>${trygg(r.tittel)}</title>
<h1>${trygg(r.tittel)}</h1><p><a href="${url(fil)}">Åpne opplegget</a></p></html>`;
    r.lenke = `${KILDE}/${url(fil)}`;
    ZIP[r.lenke] = lagZip(fil.replace(/\.html$/, "").replace(/\//g, "-") + ".zip", KILDE, avhengigheter(fil), { "index.html": side });
  }
}

// Egne temaer i et fellesfag-fag (samme id) legges til i det faget
const alleEgne = hent("egne-fag.js", "EGNE_FAG");
for (const e of alleEgne) {
  const f = fellesfag.find(f => f.id === e.id);
  if (f) f.tema.push(...(e.tema || []).filter(t => !f.tema.some(x => x.id === t.id)));
}
// Egne fag settes inn foran Norskopplæring
const egne = alleEgne.filter(e => !fellesfag.some(f => f.id === e.id));
const sist = fellesfag.findIndex(f => f.id === "norskopplaering");
const FAG = [...fellesfag];
FAG.splice(sist < 0 ? FAG.length : sist, 0, ...egne);

// Bare disse fagene vises på min side
const VIS = ["norsk", "engelsk", "kroppsoving"];
for (let i = FAG.length - 1; i >= 0; i--) if (!VIS.includes(FAG[i].id)) FAG.splice(i, 1);

// Filer i kolleger/<fag>/<tema>/ vises i temaet
const BESKRIVELSER = hent("egne-fag.js", "BESKRIVELSER");
const tema = new Map(deler(FAG));
for (const fil of filer("kolleger").sort()) {
  const endelse = path.posix.extname(fil).toLowerCase();
  if (!TYPER[endelse] || fil === "kolleger/LES-MEG.md") continue;
  const mappe = path.posix.dirname(fil).slice("kolleger/".length);
  const del = tema.get(mappe);
  if (!del) {
    // Filer i vedleggsmappen til et HTML-opplegg skal ikke vises for seg
    if (![...tema.keys()].some(k => mappe.startsWith(k + "/"))) console.log(`::warning::${fil} ligger ikke i en temamappe og vises ikke`);
    continue;
  }
  const grunn = path.posix.basename(fil, path.posix.extname(fil));
  const tittel = (endelse === ".html" && les(fil).match(/<title>([^<]*)<\/title>/i)?.[1].trim()) || grunn.replace(/-/g, " ");
  // Beskrivelsen hentes fra <meta name="description" content="..."> i HTML-filen hvis den finnes
  const tekst = (endelse === ".html" && les(fil).match(/<meta name="description" content="([^"]*)"/i)?.[1].trim()) || BESKRIVELSER[fil] || "Lagt ut av en kollega.";
  const lenke = url(fil);
  del.ressurser.push({ type: TYPER[endelse], tittel, tekst, lenke });
  if (endelse === ".html") {
    const dir = path.posix.dirname(fil);
    const med = [fil, path.posix.join(dir, grunn)].filter(f => fs.existsSync(f)).map(f => path.posix.relative(dir, f));
    ZIP[lenke] = lagZip(fil.replace(/\.html$/, "").replace(/\//g, "-") + ".zip", dir, med);
  }
}

fs.writeFileSync(path.join(UT, "data.js"),
  `const FAG = ${JSON.stringify(FAG)};\nconst ZIP = ${JSON.stringify(ZIP)};\nconst EGNE_TEGN = ${JSON.stringify(hent("egne-fag.js", "EGNE_TEGN"))};\n`);

let app = les(path.join(KILDE, "app.js"));
app = bytt(app, "Fellesfag", NAVN);
app = bytt(app, '"podkast.html"', `"${KILDE}/podkast.html"`);
app = bytt(app, '"podkast-logo.svg"', `"${KILDE}/podkast-logo.svg"`);
app = bytt(app, "function tegn(id)", "Object.assign(TEGN, EGNE_TEGN);\nfunction tegn(id)");
fs.writeFileSync(path.join(UT, "app.js"), app);

// Legger «Last ned opplegget» under hver ressurs som har en zip-fil
fs.writeFileSync(path.join(UT, "tillegg.js"), `function leggTilNedlasting() {
  for (const a of document.querySelectorAll(".liste h2 a")) {
    const zip = ZIP[a.getAttribute("href")], boks = a.closest("li").querySelector("div");
    if (!zip || boks.querySelector(".last")) continue;
    const p = document.createElement("p"), l = document.createElement("a");
    l.className = "last"; l.href = zip; l.download = ""; l.textContent = "Last ned opplegget (zip)";
    l.style.cssText = "position:relative;z-index:1;font-weight:700";
    p.append(l); boks.append(p);
  }
}
new MutationObserver(leggTilNedlasting).observe(document.getElementById("innhold"), { childList: true });
leggTilNedlasting();
`);

let side = les(path.join(KILDE, "index.html"));
side = bytt(side, "<title>Fellesfag</title>", `<title>${NAVN}</title>`);
side = bytt(side, ">Fellesfag</a>", `>${NAVN}</a>`);
side = bytt(side, 'href="stil.css', `href="${KILDE}/stil.css`);
const skript = [`${KILDE}/kompetansemal.js`, "egne-mal.js", "data.js", "app.js", "tillegg.js"]
  .map(s => `<script src="${s}?v=${VERSJON}"></script>`).join("\n");
const uten = side.replace(/\s*<script\b[^>]*><\/script>/g, "");
side = bytt(uten, "</body>", `${skript}\n</body>`);
side = side.replace(/\s*<link rel="icon"[^>]*>/g, "");
side = bytt(side, "</head>", `<link rel="icon" type="image/svg+xml" href="${IKON}">\n${LOGOSTIL}\n</head>`);
fs.writeFileSync(path.join(UT, "index.html"), side);

// Tilbakelenker i opplegg og Podkast-studio skal føre til denne forsiden
fs.writeFileSync(path.join(UT, KILDE, "index.html"),
  `<!DOCTYPE html><html lang="nb"><meta charset="utf-8"><title>${NAVN}</title><script>location.replace("../" + location.hash)</script><a href="../">Til forsiden</a></html>`);
const podkast = path.join(UT, KILDE, "podkast.html");
if (fs.existsSync(podkast)) {
  let p = les(podkast);
  p = bytt(p, "– Fellesfag</title>", `– ${NAVN}</title>`);
  p = bytt(p, ">Fellesfag</a>", `>${NAVN}</a>`);
  p = bytt(p, "</head>", `${LOGOSTIL}\n</head>`);
  const meny = FAG.map(f => `<a href="./#/${f.id}" style="--farge:${trygg(f.farge)}">${trygg(f.navn)}</a>`).join("\n      ");
  p = p.replace(/(<nav id="meny"[^>]*>)[\s\S]*?(<a class="studiolenke")/, (_, a, b) => `${a}\n      ${meny}\n      ${b}`);
  fs.writeFileSync(podkast, p);
}
console.log("Ferdig");
