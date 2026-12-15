window.EKSAMEN = { id: "eng-drofting",
tittel: "Del 4: Drøft et samfunnstema",
intro: "Den tredje oppgaven handler ofte om noe som er aktuelt for mange. Legg fram saken, se den fra flere sider, og gi råd.",
bilde: { fil: "bilder/tenke.svg", alt: "Tegning: en person med hjelm som tenker." },
mal: ["Å kunne gi en kort oversikt over et tema", "Å kunne drøfte fordeler og ulemper på en balansert måte", "Å kunne vise kritisk tenkning og bruke kilder riktig"],
deler: [
{ tittel: "Oppgaven", blokker: [
  { type: "task", tittel: "Task", tekst: ["More and more people use artificial intelligence (AI) at school and at work. It can save time, but it also raises questions about trust, learning and jobs.", "Write a text about using AI in working life.", "In your text:"], punkter: ["Outline some ways AI can be used in different jobs.", "Discuss advantages and disadvantages of using AI at work.", "Give advice on how to use AI in a responsible way."] },
  { type: "farge", id: "f1", q: "Fargekod kulepunktene", kategorier: ["Verb", "Tema"], deler: [["Outline", 0], " ", ["some ways AI can be used", 1], ". ", ["Discuss", 0], " ", ["advantages and disadvantages", 1], ". ", ["Give advice", 0], " on ", ["how to use AI responsibly", 1], "."] },
  { type: "flervalg", nb: true, id: "k1", q: "Er det greit å skrive at du selv er for eller mot?", valg: ["Nei, en drøfting kan ikke ha meninger", "Ja, men først når du har vist flere sider og begrunner hva du mener", "Ja, det holder å si hva du mener"], riktig: 1, hvorfor: "Drøfting betyr å veie sidene mot hverandre. Etterpå kan du konkludere." }] },
{ tittel: "Argumenter på begge sider", blokker: [
  { type: "sorter", id: "s1", q: "Fordel eller ulempe?", kategorier: ["Advantage", "Disadvantage"], saker: [
    ["It can translate a safety rule into a language a new colleague understands.", 0], ["It can give a wrong answer and still sound completely certain.", 1], ["It can do boring paperwork, so that you have more time for customers.", 0], ["You may learn less if it does the thinking for you.", 1], ["Private information about a customer may end up in the wrong place.", 1]] },
  { type: "husk", tittel: "Påstand, grunn, eksempel, motargument", tekst: "AI can save time (påstand), because it writes a first draft in seconds (grunn). A mechanic can, for instance, get help with a report in English (eksempel). However, somebody still has to check that the facts are correct (motargument)." },
  { type: "skriv", id: "t1", q: "Write one paragraph with a claim, a reason, an example and a counter-argument.", rader: 6, startere: ["One advantage is that", "This is because", "For instance,", "On the other hand,"] }] },
{ tittel: "Forsiktig og presist", blokker: [
  { type: "flervalg", id: "k2", q: "Which sentence is the most balanced?", valg: ["AI will take all our jobs.", "AI may change many jobs, but it is hard to say exactly how.", "AI is always a good thing."], riktig: 1, hvorfor: "Ord som may, many og hard to say viser at du tenker kritisk." },
  { type: "sorter", id: "s2", q: "Hvor sikker er avsenderen?", kategorier: ["Helt sikker", "Forsiktig"], saker: [["It will definitely …", 0], ["It might …", 1], ["It tends to …", 1], ["There is no doubt that …", 0], ["It seems that …", 1]] },
  { type: "skriv", id: "t2", q: "Rewrite in a more balanced way: “Robots are dangerous. Everybody will lose their job. Nobody will learn anything.”", rader: 4 }] },
{ tittel: "Kan du stole på kilden?", blokker: [
  { type: "lesetekst", id: "v1", sjanger: "Source A: company website", tittel: "SmartCrew: never write a report again!", avsnitt: ["Our AI tool writes perfect reports every time. Nine out of ten customers say that SmartCrew has changed their lives. Order today and get 50 % off!"] },
  { type: "lesetekst", id: "v2", sjanger: "Source B: trade magazine", tittel: "We tested three report tools", avsnitt: ["Our reporter asked three AI tools to write a report from the same notes. All three were quick. Two of them added measurements that nobody had made. “I would use them for a first draft, but never without checking,” says site manager Ola Brekke."] },
  { type: "flervalg", id: "k3", q: "Why should you be more careful with Source A?", valg: ["It is shorter", "It wants to sell you the product it describes", "It mentions customers"], riktig: 1, hvorfor: "Avsenderen tjener penger på at du tror på teksten." },
  { type: "flervalg", id: "k4", q: "What does Source B show that Source A does not mention?", valg: ["That the tools are quick", "That the tools can make up facts", "That the tools are expensive"], riktig: 1, hvorfor: "To av verktøyene la til mål som ingen hadde tatt." },
  { type: "skriv", id: "t3", q: "Compare the two sources. Which one would you use in your text, and why?", rader: 5, startere: ["Source A is written by", "Source B, on the other hand,", "I would trust"] }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "kort", tittel: "En enkel oppbygning", kort: [
    { ikon: "bilder/ikon/avsnitt.svg", tittel: "Innledning", tekst: "Hva handler det om, og hvorfor angår det leseren?" },
    { ikon: "bilder/ikon/kart.svg", tittel: "Outline", tekst: "To–tre måter KI blir brukt på." },
    { ikon: "bilder/ikon/vekt.svg", tittel: "Discuss", tekst: "Ett avsnitt om fordeler, ett om ulemper." },
    { ikon: "bilder/ikon/tommel.svg", tittel: "Advice", tekst: "Konkrete råd, og en avslutning som ser framover." }] },
  { type: "skriv", id: "t4", q: "Write your text.", rader: 22, startere: ["Not long ago,", "There are several ways in which", "The main advantage is", "However,", "If you decide to use AI, you should", "All in all,"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har svart på outline, discuss og give advice", "Jeg har minst én fordel og én ulempe med eksempler", "Jeg har unngått ord som all, always og never når det ikke stemmer", "Jeg har oppgitt kildene jeg brukte", "Avslutningen svarer på innledningen"] }] },
] };
