window.EKSAMEN = { id: "eng-sjekk",
tittel: "Sjekk teksten før du leverer",
intro: "De siste ti minuttene kan løfte teksten. Lær deg hva du skal se etter, og prøv det på en tekst du har skrevet.",
bilde: { fil: "bilder/sjekkliste.svg", alt: "Tegning: en sjekkliste der tre av fire punkter er krysset av." },
mal: ["Å kunne dele en engelsk tekst inn i avsnitt med temasetninger", "Å kunne variere setningene", "Å kunne finne og rette egne feil"],
deler: [
{ tittel: "Avsnitt", blokker: [
  { type: "husk", tittel: "Topic sentence", tekst: "Den første setningen sier hva avsnittet handler om. Resten av avsnittet forklarer og gir eksempler." },
  { type: "flervalg", id: "k1", q: "The paragraph is about noise, ear protection and hearing loss. Which topic sentence fits best?", valg: ["Noise at work can do more harm than most people think.", "Now I will write a paragraph.", "Our saw is blue and quite new."], riktig: 0, hvorfor: "Den dekker alt avsnittet handler om." },
  { type: "sorter", id: "s1", q: "Hvor i teksten hører setningen hjemme?", kategorier: ["Innledning", "Hoveddel", "Avslutning"], saker: [["“Have you ever wondered why some workers never get injured?”", 0], ["“Another example is the weekly safety meeting.”", 1], ["“All in all, safety is something we create together.”", 2]] }] },
{ tittel: "Variasjon", blokker: [
  { type: "flervalg", id: "k2", q: "Which version has the best flow?", valg: ["I got up. I took the bus. I came to work. I was late.", "Although I got up early and caught the first bus, I was still late for work.", "I got up and I took the bus and I came to work and I was late and it was bad."], riktig: 1, hvorfor: "Bindeordet “although” viser sammenhengen." },
  { type: "sorter", id: "s2", q: "Bytt ut slitne ord. Hva kan du skrive i stedet?", kategorier: ["good", "bad", "important", "very tired"], saker: [["essential", 2], ["excellent", 0], ["exhausted", 3], ["terrible", 1], ["skilled", 0, "A good worker = a skilled worker."], ["crucial", 2]] },
  { type: "skriv", id: "t1", q: "Improve this text: “My job is good. I like my job. My job is fun. I have good colleagues. They are nice.”", rader: 4 }] },
{ tittel: "Les som en detektiv", blokker: [
  { type: "kort", tittel: "Tre runder gjennom teksten", kort: [
    { ikon: "bilder/ikon/blink.svg", tittel: "Runde 1: Oppgaven", tekst: "Har jeg svart på alle punktene?" },
    { ikon: "bilder/ikon/lupe.svg", tittel: "Runde 2: Verbene", tekst: "He/she/it har s. Samme tid hele veien." },
    { ikon: "bilder/ikon/munn.svg", tittel: "Runde 3: Les stille med leppene", tekst: "Da hører du om en setning er for lang eller mangler et ord." }],
    tekst: "Stavekontrollen finner ikke «there» der det skulle stått «their». Det må du finne selv." },
  { type: "flervalg", id: "k3", q: "Which mistake will the spell checker not find?", valg: ["I recieved the parcel.", "I put there coats in the van.", "I worked tommorow."], riktig: 1, hvorfor: "“There” er et riktig stavet ord, men på feil sted." },
  { type: "skriv", id: "t2", q: "Paste a paragraph you have written. Go through the three rounds and improve it.", rader: 9, bilde: true }] },
{ tittel: "Sjekklister til eksamen", blokker: [
  { type: "sjekk", id: "c1", q: "Del 2: Videreformidling", punkter: ["Jeg skriver som riktig person til riktig mottaker", "Hovedpunktene er med, i mine egne ord", "Min mening er med hvis oppgaven ber om det", "150–200 ord"] },
  { type: "sjekk", id: "c2", q: "Del 3: Samhandling", punkter: ["Jeg svarer de andre ved navn", "Jeg er enig eller uenig og sier hvorfor", "Jeg bidrar med noe nytt", "150–200 ord"] },
  { type: "sjekk", id: "c3", q: "Del 4: Skriftlig produksjon", punkter: ["Jeg har valgt bare én oppgave", "Alle kulepunktene er med", "Jeg reflekterer og begrunner, ikke bare beskriver", "Jeg har innledning, avsnitt og avslutning", "Kildene er oppgitt", "Jeg har lest gjennom tre ganger"] },
  { type: "skriv", nb: true, id: "t3", q: "Hvilken feil gjør du oftest? Skriv den på notatarket du skal ha med på eksamen.", rader: 3 }] },
] };
