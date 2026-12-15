window.EKSAMEN = { id: "eng-proven",
tittel: "Slik er prøven",
intro: "Engelskeksamen på vg1 yrkesfag har fire deler. Bli kjent med delene, tiden og ordene i oppgavene, så slipper du overraskelser.",
bilde: { fil: "bilder/oppgaveark.svg", alt: "Tegning: et oppgaveark med understreket tekst, blyant og tre fargeprikker." },
mal: ["Å kunne kjenne igjen de fire delene av eksamenen", "Å kunne fordele tiden slik at du blir ferdig med alt", "Å kunne forstå verbene i engelske oppgavetekster"],
deler: [
{ tittel: "De fire delene", blokker: [
  { type: "kort", tittel: "5 timer, 22 oppgaver", kort: [
    { ikon: "bilder/ikon/note.svg", tittel: "Del 1: Lytting og lesing", tekst: "10 lytteoppgaver og 9 leseoppgaver. Du skriver ingenting. 1 time.", merke: "ca. 33 %" },
    { ikon: "bilder/ikon/piler.svg", tittel: "Del 2: Videreformidling", tekst: "Hør et opptak, og gi innholdet videre til en annen. 150–200 ord. 1 time.", merke: "del 2 + 3: ca. 33 %" },
    { ikon: "bilder/ikon/bobler.svg", tittel: "Del 3: Samhandling", tekst: "Les en tråd, og skriv neste innlegg. 150–200 ord. 1 time.", merke: "del 2 + 3: ca. 33 %" },
    { ikon: "bilder/ikon/type3.svg", tittel: "Del 4: Skriftlig produksjon", tekst: "Velg én av tre oppgaver, og skriv en lengre tekst. 2 timer.", merke: "ca. 33 %" }],
    tekst: "Oversikten bygger på eksamen i ENG1009 våren 2026. Les alltid informasjonssiden på din egen eksamen, for noe kan være endret." },
  { type: "sorter", id: "s1", q: "Hvilken del hører oppgaven til?", kategorier: ["Del 1", "Del 2", "Del 3", "Del 4"], saker: [
    ["“Listen to the recording. Click on the correct alternative.”", 0, "Flervalg. Du skriver ikke noe."],
    ["“Read the thread. Write the next post.”", 2, "Du svarer andre. Det er samhandling."],
    ["“Listen to the conversation. Write a message to your boss with the main points.”", 1, "Du gir innholdet videre til en som ikke hørte det."],
    ["“Write a text about the skills you need in your profession.”", 3, "En lengre tekst der du reflekterer."],
    ["“Place the paragraphs in the correct order.”", 0, "Dette er en leseoppgave."]] },
  { type: "flervalg", nb: true, id: "k1", q: "Du har brukt to timer på del 1. Hva er det lureste nå?", valg: ["Bruke to timer til på å sjekke del 1", "Gå videre, og spare inn litt tid på de neste delene", "Hoppe over del 2 og 3 og bare skrive del 4"], riktig: 1, hvorfor: "Delene teller omtrent en tredel hver, så du trenger et svar på alle." }] },
{ tittel: "Hjelpemidler", blokker: [
  { type: "sorter", id: "s2", q: "Er dette lov på eksamen?", kategorier: ["Lov", "Ikke lov"], saker: [
    ["Egne notater på papir", 0, "Utskrifter, lærebøker og notater du har med deg, er lov."],
    ["Ordboka på ordnett.no", 0, "Ordnett, Lexin og Clarify ligger som lenker i eksamenen."],
    ["Google Translate", 1, "Oversettelsesprogrammer er ikke lov."],
    ["En KI-chat som skriver et utkast for deg", 1, "Du kan ikke bruke kunstig intelligens til å lage innhold i svaret."],
    ["Stavekontrollen i tekstboksen", 0, "Den er tilgjengelig, men den finner ikke alle feil."],
    ["Å spørre en venn på telefonen", 1, "Ingen hjelpemidler som gjør det mulig å kommunisere."]] },
  { type: "husk", tittel: "Kilder", tekst: "Bruker du en kilde i svaret, må du oppgi den. Bøker: forfatter og tittel. Nettsider: adresse og datoen du leste siden." },
  { type: "skriv", nb: true, id: "t1", q: "Lag en liste over hva du vil ha med på papir til eksamen.", rader: 4, startere: ["Bindeord på engelsk:", "Fagord fra yrket mitt:", "Faste uttrykk til forum og e-post:"] }] },
{ tittel: "Verbene i oppgavene", blokker: [
  { type: "sorter", id: "s3", q: "Hva ber verbet deg om?", kategorier: ["Introduce", "Outline", "Explain", "Discuss", "Reflect on", "Give advice"], saker: [
    ["Presentere noe kort, slik at leseren vet hva det er.", 0],
    ["Gi en ryddig oversikt over hovedpunktene, uten alle detaljene.", 1],
    ["Vise hvordan eller hvorfor, slik at leseren forstår.", 2],
    ["Se en sak fra flere sider og vurdere dem.", 3],
    ["Tenke over hva noe betyr, gjerne ut fra egne erfaringer.", 4],
    ["Fortelle noen hva de bør gjøre.", 5]] },
  { type: "flervalg", id: "k2", q: "“Comment on and question, agree or disagree with what has been written.” What must you do?", valg: ["Retell everything the others wrote", "React directly to the other posts", "Write a story about the same topic"], riktig: 1, hvorfor: "Du må vise at du har lest innleggene, og svare på dem." }] },
{ tittel: "Fargekod oppgaven", blokker: [
  { type: "husk", tittel: "Hvorfor fargekode?", tekst: "Oppgavene i del 4 har ofte tre kulepunkter. Alle tre må være med. Finn verbene først, så ser du hva teksten skal inneholde." },
  { type: "farge", id: "f1", q: "Oppgave A", kategorier: ["Verb", "Tema", "Sjanger eller mottaker"], deler: [
    ["Write", 0], " ", ["a message to your manager", 2], ". ", ["Explain", 0], " ", ["what went wrong on the job", 1], ", and ", ["suggest", 0], " ", ["a solution", 1], "."] },
  { type: "farge", id: "f2", q: "Oppgave B", kategorier: ["Verb", "Tema", "Sjanger eller mottaker"], deler: [
    ["Write", 0], " ", ["an article for a school website", 2], ". ", ["Outline", 0], " ", ["different types of online shopping", 1], ". ", ["Discuss", 0], " ", ["the consequences for local shops", 1], "."] },
  { type: "flervalg", nb: true, id: "k3", q: "Hvor mange ting må svaret på oppgave B inneholde?", valg: ["Én: noe om netthandel", "To: en oversikt over typer, og en drøfting av følgene", "Så mange du vil"], riktig: 1, hvorfor: "Ett avsnitt eller flere til hvert verb." }] },
{ tittel: "Din plan", blokker: [
  { type: "skriv", nb: true, id: "t2", q: "Lag en tidsplan for de fem timene. Husk pause, mat og tid til å lese gjennom.", rader: 6, startere: ["Kl. 09.00–10.00:"] },
  { type: "skriv", nb: true, id: "t3", q: "Hvilken del tror du blir vanskeligst? Hvilke rom vil du øve i først?", rader: 3 }] },
] };
