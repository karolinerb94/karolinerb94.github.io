window.EKSAMEN = { id: "eng-lytting",
tittel: "Del 1: Lytt og velg",
intro: "Fem opptak med spørsmål, slik de kommer på eksamen. Øv på å høre etter det viktige og ikke la deg lure av ord du kjenner igjen.",
bilde: { fil: "bilder/hodetelefoner.svg", alt: "Tegning: et par hodetelefoner med noter rundt." },
mal: ["Å kunne finne hovedpoenget i en beskjed eller samtale", "Å kunne høre hva en person føler og mener, også når det ikke blir sagt rett ut", "Å kunne unngå svar som bare likner på det du hørte"],
deler: [
{ tittel: "Oppskriften", blokker: [
  { type: "kort", tittel: "Før, under og etter", kort: [
    { ikon: "bilder/ikon/lupe.svg", tittel: "Les spørsmålet først", tekst: "Da vet du hva du skal høre etter: hvem, hvorfor, hva føler de?" },
    { ikon: "bilder/ikon/note.svg", tittel: "Hør hele opptaket", tekst: "Svaret kommer ofte til slutt, eller personen ombestemmer seg." },
    { ikon: "bilder/ikon/mot.svg", tittel: "Pass på feller", tekst: "Et svar kan bruke de samme ordene som opptaket og likevel være feil." },
    { ikon: "bilder/ikon/klokke.svg", tittel: "Hør igjen", tekst: "Sjekk svaret ditt én gang til, og gå videre." }] },
  { type: "husk", tittel: "Om stemmene her", tekst: "Opptakene leses opp av nettleseren din, så stemmene er litt mekaniske. På eksamen hører du ekte mennesker med ulike aksenter. Hør derfor på engelske podkaster og videoer i tillegg. Opplesingen fungerer best i Chrome og Edge." }] },
{ tittel: "Korte opptak", blokker: [
  { type: "lytt", id: "l1", tittel: "Tool Library", stemmer: { Announcer: "kvinne-gb" }, linjer: [
    ["Announcer", "Good morning, shoppers! Before you rush off to buy that expensive drill for one single shelf, stop by the community centre. Our tool library opens today. You can borrow saws, drills and ladders for up to a week, and it won't cost you a penny. All we ask is that you bring everything back clean. And no, we don't sell tools, so please leave your wallet at home!"]] },
  { type: "flervalg", id: "k1", q: "Why should people visit the community centre, according to the announcement?", valg: ["To buy a cheap drill", "To borrow equipment for free", "To get help with a shelf", "To hand in old tools"], riktig: 1, hvorfor: "“Borrow” og “won't cost you a penny”. Drillen blir nevnt, men ikke solgt." },
  { type: "lytt", id: "l2", tittel: "Voicemail", stemmer: { Ravi: "mann-gb" }, linjer: [
    ["Ravi", "Hi Beth, it's Ravi. Look, I'm not calling about the money, you can pay me whenever. And I don't mind that the van came back with an empty tank. But I told a customer I would be there at eight, and I was standing in the car park with no van until half past nine. If you had just sent me a text, I could have sorted something out. Anyway. Call me."]] },
  { type: "flervalg", id: "k2", q: "Why is Ravi annoyed?", valg: ["Because Beth owes him money", "Because the tank was empty", "Because Beth did not let him know", "Because the customer was late"], riktig: 2, hvorfor: "Pengene og tanken sier han at han ikke bryr seg om. “If you had just sent me a text” er poenget." },
  { type: "lytt", id: "l3", tittel: "First Day", stemmer: { Ella: "kvinne-us" }, linjer: [
    ["Ella", "So everyone keeps asking me how it went. Well, I burned the first tray of buns. I called the head chef “Mum” by accident. And at one point I managed to lock myself in the cold store. But you know what? At the end of the shift she handed me my own apron, with my name on it. I walked all the way home with it on. I didn't even feel the rain."]] },
  { type: "flervalg", id: "k3", q: "How does Ella feel when she walks home?", valg: ["Embarrassed", "Proud", "Exhausted", "Homesick"], riktig: 1, hvorfor: "Hun sier ikke ordet. Men hun går hele veien med forkleet på og merker ikke regnet." }] },
{ tittel: "Samtale med tre spørsmål", blokker: [
  { type: "lytt", id: "l4", tittel: "The Wrong Paint", stemmer: { Mrs_Doyle: "kvinne-gb", Sam: "mann-gb" }, linjer: [
    ["Mrs_Doyle", "Sam, have you got a minute? I've just been to number twelve. The hallway is green."],
    ["Sam", "Yes. Forest green. I finished it yesterday. It looks great, doesn't it?"],
    ["Mrs_Doyle", "It does look great. The trouble is that Mr Hill asked for forest grey."],
    ["Sam", "Oh no. Grey? Are you sure? Hang on, I've got the order here. Oh. It says grey. I must have read it in a hurry."],
    ["Mrs_Doyle", "It happens. I once put a kitchen in the wrong house."],
    ["Sam", "You're joking."],
    ["Mrs_Doyle", "I wish I was. So, what do you think we should do?"],
    ["Sam", "I'll go over there now and tell him. And I'll repaint it on Saturday, in my own time."],
    ["Mrs_Doyle", "Telling him is the right thing to do. But nobody works for free here. Do it on Monday, with Nadia. And next time, read the order out loud before you open the tin."],
    ["Sam", "I will. Thank you. I thought you were going to shout at me."]] },
  { type: "flervalg", id: "k4", q: "Question 1: What went wrong?", valg: ["Sam painted the wrong house.", "Sam used the wrong colour.", "The customer changed his mind.", "The paint was delivered too late."], riktig: 1, hvorfor: "Feil hus er en historie fra Mrs Doyle. Sam leste “green” i stedet for “grey”." },
  { type: "flervalg", id: "k5", q: "Question 2: What does Mrs Doyle think of Sam's plan?", valg: ["She agrees with all of it.", "She agrees with part of it.", "She thinks he should do nothing.", "She wants someone else to do it."], riktig: 1, hvorfor: "Han skal si fra til kunden, men ikke jobbe gratis på lørdag." },
  { type: "flervalg", id: "k6", q: "Question 3: How does Sam's mood change during the conversation?", valg: ["From pleased to worried to relieved", "From worried to angry to pleased", "From bored to pleased to worried", "From relieved to worried to angry"], riktig: 0, hvorfor: "“It looks great”, så “Oh no”, og til slutt “I thought you were going to shout at me”." }] },
{ tittel: "Opptak med tabell", blokker: [
  { type: "lytt", id: "l5", tittel: "Work Placement", stemmer: { Adam: "mann-gb", Lucy: "kvinne-gb" }, linjer: [
    ["Adam", "Right, Lucy, four companies have offered us a work placement. Where do you want to go?"],
    ["Lucy", "Well, not the bakery. They start at four in the morning, and there's no bus at that time."],
    ["Adam", "Fair enough. What about the garage?"],
    ["Lucy", "I would love that, but they only want people with a driving licence."],
    ["Adam", "The shipyard, then? They pay for lunch."],
    ["Lucy", "Yes, but it's an hour and a half each way, and I'd have to stand on the bus the whole time."],
    ["Adam", "So that leaves the hotel."],
    ["Lucy", "The hotel sounds nice, but the shifts are all at the weekend, and I've got football. Besides, they want someone who speaks German. I can only say “Guten Tag”."]] },
  { type: "matrise", id: "m1", q: "What does Lucy mention as problems with each work placement?", rader: ["The bakery", "The garage", "The shipyard", "The hotel"], kolonner: ["Working hours", "Travel", "Required skills or papers"], riktig: [[0, 1], [2], [1], [0, 2]], hvorfor: "Bakeriet og hotellet har to problemer hver." },
  { type: "husk", tittel: "Tabelloppgaver", tekst: "Lag den samme tabellen på kladdearket. Sett strek mens du lytter, én rad om gangen. Hør etter “besides”, “also” og “and”, for da kommer det ofte en grunn til." }] },
{ tittel: "Tenk over", blokker: [
  { type: "skriv", nb: true, id: "t1", q: "Se på et svar du fikk feil. Hva lurte deg: et ord du kjente igjen, farten, eller at personen ombestemte seg?", rader: 3 },
  { type: "sjekk", id: "c1", q: "Sjekkliste til lytteoppgavene", punkter: ["Jeg leste spørsmålet før jeg lyttet", "Jeg hørte hele opptaket før jeg svarte", "Jeg sjekket at svaret passer med hele opptaket, ikke bare ett ord", "Jeg gikk videre i stedet for å bli sittende fast"] }] },
] };
