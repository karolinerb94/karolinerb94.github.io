window.EKSAMEN = { id: "eng-spraak",
tittel: "Språkverkstedet",
intro: "De vanligste feilene norske elever gjør på engelsk. Finn dine, og bli kvitt dem før eksamen.",
bilde: { fil: "bilder/blyant-nokkel.svg", alt: "Tegning: en blyant og en skiftenøkkel, med bokstavene Aa og tegnene punktum, komma og spørsmålstegn." },
mal: ["Å kunne bøye verbet riktig etter subjektet", "Å kunne skille ord som likner på hverandre", "Å kunne binde setninger sammen på en variert måte"],
deler: [
{ tittel: "Verbet og subjektet", blokker: [
  { type: "husk", tittel: "He, she, it: s på verbet", tekst: "I work, you work, he works. They were, he was. There is one, there are two." },
  { type: "velgord", id: "g1", tekst: "My boss {know/knows*} everyone in town. The tools {is/are*} in the van, but the ladder {is*/are} not. ", hvorfor: "“Boss” og “ladder” er entall, “tools” er flertall." },
  { type: "fyll", id: "f1", q: "Skriv riktig form av «do»: “She ___ not work on Fridays.”", svar: ["does"], hint: "She = he/she/it." },
  { type: "fyll", id: "f2", q: "Skriv riktig form av «be»: “There ___ many reasons for this.”", svar: ["are"], hint: "“Reasons” er flertall." },
  { type: "flervalg", id: "k1", q: "Which sentence is correct?", valg: ["Everybody have to wear a helmet.", "Everybody has to wear a helmet.", "Everybody are having to wear a helmet."], riktig: 1, hvorfor: "Everybody, everyone og nobody er entall på engelsk." }] },
{ tittel: "Fortid og nåtid", blokker: [
  { type: "husk", tittel: "Tidspunkt? Bruk preteritum", tekst: "Yesterday, last year, in 2024: I finished. Ikke: I have finished yesterday.\nUten tidspunkt, med følger nå: I have finished the job." },
  { type: "velgord", id: "g2", tekst: "I {have started/started*} my work placement last August. Since then, I {learned/have learned*} a lot. Right now I {work/am working*} on a new bathroom. I usually {start*/am starting} at seven. ", hvorfor: "“Last August” er et tidspunkt. “Right now” krever ing-form, men vaner gjør ikke det." }] },
{ tittel: "Ord som lurer deg", blokker: [
  { type: "sorter", id: "s1", q: "Falske venner. Hva betyr det engelske ordet?", kategorier: ["sjef", "kokk", "til slutt", "kanskje"], saker: [["chef", 1, "Sjef heter “boss” eller “manager”."], ["boss", 0], ["eventually", 2, "Eventuelt heter “possibly” eller “if necessary”."], ["possibly", 3]] },
  { type: "velgord", id: "g3", tekst: "{Their/There/They're*} late because {their*/there/they're} car broke down over {their/there*/they're}. ", hvorfor: "They're = they are, their = deres, there = der." },
  { type: "velgord", id: "g4", tekst: "{Your/You're*} right, the machine has lost {it's/its*} cover. {Who's*/Whose} going to fix it? ", hvorfor: "Apostrofen viser at to ord er trukket sammen: you are, who is." },
  { type: "fyll", id: "f3", q: "Skriv ett ord som mangler: “This house is bigger ___ that one.”", svar: ["than"], hint: "Ikke “then”, som betyr «da» eller «så»." }] },
{ tittel: "Skriv som en som kan engelsk", blokker: [
  { type: "flervalg", id: "k2", q: "«Jeg gleder meg til å begynne.»", valg: ["I look forward to start.", "I am looking forward to starting.", "I glad me to start."], riktig: 1, hvorfor: "Etter “look forward to” kommer ing-form." },
  { type: "flervalg", id: "k3", q: "«Det er mye folk på verkstedet.»", valg: ["It is much people in the workshop.", "There are many people in the workshop.", "It are many people on the workshop."], riktig: 1, hvorfor: "Norsk «det er» blir ofte “there is” eller “there are”." },
  { type: "flervalg", id: "k4", q: "When do you use a capital letter?", valg: ["monday, norwegian, i", "Monday, Norwegian, I", "Monday, norwegian, i"], riktig: 1, hvorfor: "Dager, måneder, språk, nasjonaliteter og “I” har stor bokstav." },
  { type: "fyll", id: "f4", lang: true, noye: true, q: "Rett setningen: “in norway we speak norwegian.”", svar: ["In Norway we speak Norwegian.", "In Norway, we speak Norwegian."], hint: "Tre store bokstaver." }] },
{ tittel: "Bindeord", blokker: [
  { type: "sorter", id: "s2", q: "Hva gjør bindeordet?", kategorier: ["Legger til", "Motsetning", "Årsak og følge", "Oppsummerer"], saker: [["however", 1], ["in addition", 0], ["therefore", 2], ["although", 1], ["to sum up", 3], ["furthermore", 0], ["as a result", 2]] },
  { type: "velgord", id: "g5", tekst: "{Although*/Because/Therefore} the job was difficult, we finished on time. We were tired. {However*/For example/Furthermore}, we were proud of the result. ", hvorfor: "Begge viser en motsetning. “Although” står i samme setning som det den motsier." },
  { type: "skriv", id: "t1", q: "Join the sentences with linking words: “The lift was broken. We carried everything up the stairs. It took all day. The customer was happy.”", rader: 4 }] },
{ tittel: "Reparer avsnittet", blokker: [
  { type: "husk", tittel: "Avsnittet har minst åtte feil", tekst: "“last year i have been on a work placement in a garage. My chef was very nice and he learned me much. Their was three other apprentices and everybody were helping each other. I look forward to start my apprenticeship.”" },
  { type: "skriv", id: "t2", q: "Rewrite the paragraph correctly.", rader: 6 },
  { type: "modell", tittel: "Se et forslag", tekst: ["Last year, I was on a work placement in a garage. My boss was very nice, and he taught me a lot. There were three other apprentices, and everybody helped each other. I look forward to starting my apprenticeship."], merk: ["learned me → taught me", "much → a lot", "Their was → There were", "to start → to starting"] }] },
] };
