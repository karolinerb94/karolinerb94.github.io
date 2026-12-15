window.EKSAMEN = { id: "eng-jobb",
tittel: "Del 4: Svar på en stillingsannonse",
intro: "Annonsen forteller deg hva teksten må inneholde. Vis hvem du er, hva du kan, og hvorfor de bør velge deg.",
bilde: { fil: "bilder/epost.svg", alt: "Tegning: en bærbar datamaskin med et brev." },
mal: ["Å kunne svare på alle punktene i en annonse", "Å kunne vise ferdigheter med konkrete eksempler", "Å kunne skrive formelt og høflig på engelsk"],
deler: [
{ tittel: "Annonsen", blokker: [
  { type: "annonse", id: "a1", tittel: "Help us bring the Seabird back to life!", under: "The Seabird is a 110-year-old sailing ship in a small Scottish harbour. We want her at sea again in two years.", bokser: [
    { h: "We are looking for", linjer: ["Young professionals from all trades: carpenters, electricians, cooks, mechanics, painters, health workers, media people and many more"] },
    { h: "We offer", linjer: ["Six months on the project", "Free accommodation with the rest of the crew", "Training from experienced ship builders"] },
    { h: "Tell us about", linjer: ["your trade, your skills and your experience", "why you want to join the Seabird crew", "how you work with people who are different from you"] }],
    bunn: "Write to Fiona Grant, project manager." },
  { type: "task", tittel: "Task", tekst: ["Read the advertisement, and write a text responding to it."] },
  { type: "flervalg", nb: true, id: "k1", q: "Hvor finner du disposisjonen til teksten din?", valg: ["I boksen “We offer”", "I de tre punktene under “Tell us about”", "I tittelen på annonsen"], riktig: 1, hvorfor: "Hvert punkt blir minst ett avsnitt." },
  { type: "flervalg", nb: true, id: "k2", q: "Kan du finne på erfaring du ikke har?", valg: ["Nei, alt må være sant", "Ja, men det må være troverdig og passe til oppgaven", "Ja, jo villere, jo bedre"], riktig: 1, hvorfor: "Dette er en skriveoppgave. Likevel blir teksten best når du bruker ting du kjenner fra skole og praksis." }] },
{ tittel: "Vis det, ikke bare si det", blokker: [
  { type: "kort", tittel: "Tre steg for hver ferdighet", kort: [
    { ikon: "bilder/ikon/tannhjul.svg", tittel: "Skill", tekst: "Hva kan du? “I work accurately.”" },
    { ikon: "bilder/ikon/sitat.svg", tittel: "Example", tekst: "Når viste du det? “Last autumn, I …”" },
    { ikon: "bilder/ikon/tommel.svg", tittel: "Result", tekst: "Hva førte det til? “As a result, …”" }] },
  { type: "flervalg", id: "k3", q: "Which sentence would convince Fiona most?", valg: ["I am a hard-working, social and positive person.", "When a customer's door would not close, I stayed until I had found the fault, and she later asked for me by name.", "I am the best carpenter in my class, and probably in Norway."], riktig: 1, hvorfor: "Eksempelet viser at du er grundig. Da trenger du ikke skryte." },
  { type: "skriv", id: "t1", q: "Write about one of your own skills: skill, example and result.", rader: 5, startere: ["One of my strengths is", "During my work placement, I", "As a result,"] }] },
{ tittel: "Formelt språk", blokker: [
  { type: "sorter", id: "s1", q: "Passer setningen i en søknad?", kategorier: ["Passer", "For uformelt"], saker: [
    ["I am writing to apply for a place on your project.", 0], ["Hey Fiona, what's up?", 1], ["I wanna work with you guys.", 1], ["I would be grateful for the opportunity to learn from your team.", 0], ["Gimme a call!", 1], ["I look forward to hearing from you.", 0]] },
  { type: "velgord", id: "g1", tittel: "Opening and closing", tekst: "{Dear/Hello you/Hi there/Dear Ms Grant*},\nI am writing {in/to*/for to/at} apply for a place on the Seabird project. I am {a/an*/the one/one} apprentice electrician from Norway, and I am very interested {in*/for/on/of} old ships.\nI look forward to {hear/heard/hearing*/be hearing} from you.\nYours {sincerely*/sincere/friendly/kindly},", hvorfor: "“Interested in” og “look forward to hearing” er faste uttrykk. “Yours sincerely” brukes når du vet navnet." }] },
{ tittel: "Oppbygning", blokker: [
  { type: "rekkefolge", id: "r1", start: "Dear Ms Grant,", avsnitt: [
    "I am writing to apply for a place on the Seabird project. I am a seventeen-year-old carpentry student from the west coast of Norway.",
    "At school, I have learned to read drawings and to work with both modern and traditional tools. Last year, our class rebuilt a small boathouse.",
    "It was that boathouse that made me interested in your project. I would like to learn how people built things before there were power tools.",
    "I know that a crew consists of many kinds of people. On my work placement, I worked with colleagues from four countries, and I learned to ask instead of guessing.",
    "I hope you will consider my application. I look forward to hearing from you."],
    vis: [2, 4, 1, 0, 3], hvorfor: "Hvem du er, hva du kan, hvorfor du vil, hvordan du samarbeider, og avslutning." },
  { type: "husk", tittel: "Legg merke til overgangen", tekst: "“It was that boathouse that …” peker tilbake til avsnittet før. Slike koblinger gir flyt." }] },
{ tittel: "Skriv søknaden", blokker: [
  { type: "skriv", id: "t2", q: "Write your response to the advertisement.", rader: 20, startere: ["I am writing to apply for", "I am currently training to become", "What attracts me to this project is", "I have experience in", "I believe I would be a good addition to your crew because"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har svart på alle tre punktene i annonsen", "Jeg har minst to konkrete eksempler", "Jeg har brukt fagord fra yrket mitt", "Jeg har formell hilsen først og sist", "Jeg har ikke brukt wanna, gonna eller guys", "Hvert avsnitt har ett tema"] }] },
] };
