window.EKSAMEN = { id: "eng-yrke",
tittel: "Del 4: Skriv om yrket ditt",
intro: "Her er du eksperten. Fortell om yrket ditt på engelsk, og tenk over hva som gjør en fagarbeider god.",
bilde: { fil: "bilder/verktoy.svg", alt: "Tegning: verktøy på en arbeidsbenk." },
mal: ["Å kunne presentere yrket sitt med riktige fagord", "Å kunne reflektere, ikke bare beskrive", "Å kunne bruke egne erfaringer som eksempler"],
deler: [
{ tittel: "Oppgaven", blokker: [
  { type: "task", tittel: "Task", tekst: ["Two people can have the same education and the same tools, and still one of them does a better job than the other.", "Write a text about what makes a good professional in your chosen trade.", "In your text:"], punkter: ["Introduce your trade to a reader who does not know it.", "Explain which skills and attitudes are important, and why.", "Reflect on what you are good at and what you need to develop."] },
  { type: "sorter", id: "s1", q: "Hvilket kulepunkt svarer setningen på?", kategorier: ["Introduce", "Explain", "Reflect"], saker: [
    ["“A plumber installs and repairs water and heating systems.”", 0], ["“You have to be accurate, because a small leak can ruin a whole floor.”", 1], ["“I used to think that asking for help was a weakness, but now I see it differently.”", 2], ["“Patience is still difficult for me, especially when I am short of time.”", 2]] }] },
{ tittel: "Ordbank", blokker: [
  { type: "husk", tittel: "Lag din egen ordbank", tekst: "Skriv ut ordbanken, eller skriv den av på papir. Egne notater er lov på eksamen." },
  { type: "skriv", id: "t1", q: "List ten words from your trade in English: tools, materials, tasks and safety equipment. Explain three of them in simple English.", rader: 8, startere: ["Tools:", "Materials:", "Tasks:", "Safety equipment:", "This is used for"] },
  { type: "sorter", id: "s2", q: "Ferdighet eller holdning?", kategorier: ["Skill", "Attitude"], saker: [
    ["reading technical drawings", 0], ["being reliable", 1], ["using a measuring instrument", 0], ["taking responsibility", 1], ["being willing to learn", 1], ["communicating with customers", 0]] }] },
{ tittel: "Fra beskrivelse til refleksjon", blokker: [
  { type: "kort", tittel: "Tre spørsmål som gir refleksjon", kort: [
    { ikon: "bilder/ikon/paere.svg", tittel: "Why?", tekst: "Hvorfor er dette viktig? Hva skjer hvis du ikke kan det?" },
    { ikon: "bilder/ikon/vekt.svg", tittel: "On the other hand?", tekst: "Finnes det unntak, eller en annen side av saken?" },
    { ikon: "bilder/ikon/fot.svg", tittel: "What now?", tekst: "Hva har du lært, og hva er neste steg?" }] },
  { type: "flervalg", id: "k1", q: "Which extract shows the most reflection?", valg: [
    "I use a hammer, a saw and a spirit level. I have them in my van. They are good tools.",
    "A spirit level costs very little, but it has taught me a lot. The first time I skipped it, I saved two minutes and lost two hours. Now I think being careful is also a way of being fast.",
    "Everybody should use a spirit level. It is important. Very important."], riktig: 1, hvorfor: "Et konkret eksempel fører til en tanke om noe større." },
  { type: "skriv", id: "t2", q: "Complete and continue: “The first time I …, I learned that …” Write 5–6 sentences.", rader: 5 }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "skriv", nb: true, id: "n1", q: "Disposisjon: ett stikkord til hvert avsnitt.", rader: 6, startere: ["Innledning:", "Yrket mitt:", "Ferdigheter og holdninger:", "Meg selv:", "Avslutning:"] },
  { type: "skriv", id: "t3", q: "Write your text.", rader: 22, startere: ["Imagine a day without", "People often believe that", "In my opinion, the most important skill is", "This became clear to me when", "I still need to", "To sum up,"] },
  { type: "modell", tittel: "Se et eksempel på et avsnitt", tekst: ["Many people believe that a good cook is someone with a fine sense of taste. That is true, but it is only half the story. In a busy kitchen, the most important skill is to stay calm. Last autumn, during my work placement, three large orders came in at the same time, and I started to run. The head chef stopped me and said, “Walk. You will get there sooner.” She was right. When I slowed down, I stopped making mistakes. I still find it hard to stay calm under pressure, but I have learned that panic spreads quickly in a kitchen, and so does calm."],
    merk: ["Starter med noe folk tror, og nyanserer det.", "Bruker et lite, konkret eksempel fra praksis.", "Slutter med en tanke, ikke bare en hendelse."] },
  { type: "sjekk", id: "c1", punkter: ["Alle tre kulepunktene er med", "En som ikke kjenner yrket, vil forstå teksten", "Jeg har brukt fagord riktig", "Jeg har forklart hvorfor, ikke bare hva", "Jeg har minst ett eksempel fra skole, praksis eller fritid", "Avslutningen sier noe mer enn at teksten er ferdig"] }] },
] };
