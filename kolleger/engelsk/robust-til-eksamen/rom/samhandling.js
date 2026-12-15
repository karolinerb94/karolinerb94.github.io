window.EKSAMEN = { id: "eng-samhandling",
tittel: "Del 3: Samhandling",
intro: "Noen har skrevet, og nå er det din tur. Vis at du har lest, svar på det de faktisk sier, og kom med noe eget.",
bilde: { fil: "bilder/innlegg.svg", alt: "Tegning: en mobil med et innlegg i et sosialt medium." },
mal: ["Å kunne svare direkte på det andre har skrevet", "Å kunne være enig og uenig på en høflig måte", "Å kunne bidra med egne synspunkter og spørsmål"],
deler: [
{ tittel: "Oppskriften", blokker: [
  { type: "kort", tittel: "Et godt innlegg har fire ting", kort: [
    { ikon: "bilder/ikon/person.svg", tittel: "Navn", tekst: "Si hvem du svarer: “I agree with …”" },
    { ikon: "bilder/ikon/sitat.svg", tittel: "Henvisning", tekst: "Nevn hva de skrev, kort og med egne ord." },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Begrunnelse", tekst: "Hvorfor er du enig eller uenig? Gi et eksempel." },
    { ikon: "bilder/ikon/bobler.svg", tittel: "Bidrag", tekst: "Kom med et råd, et nytt poeng eller et spørsmål." }],
    tekst: "Et vanlig feilgrep er å skrive en fin tekst om temaet uten å svare noen. Da er det ikke samhandling." }] },
{ tittel: "Uttrykk du trenger", blokker: [
  { type: "sorter", id: "s1", q: "Hva gjør uttrykket?", kategorier: ["Enig", "Uenig", "Stiller spørsmål", "Gir råd"], saker: [
    ["You have a point there.", 0], ["I'm not so sure about that.", 1], ["What makes you think that …?", 2], ["If I were you, I would …", 3],
    ["I see what you mean, but …", 1, "En høflig måte å være uenig på."], ["I couldn't agree more.", 0, "Betyr «helt enig», selv om det står “couldn't”."], ["Have you considered talking to …?", 3, "Et spørsmål i formen, men egentlig et råd."]] },
  { type: "flervalg", id: "k1", q: "Which reply disagrees in a polite way?", valg: ["That is the dumbest thing I have ever read.", "I understand why you feel that way, but I think there is more to it.", "Whatever. You are wrong."], riktig: 1, hvorfor: "Vis at du forstår, og kom så med innvendingen." }] },
{ tittel: "Tråden", blokker: [
  { type: "traad", id: "v1", tittel: "Re: Should I say something?", innlegg: [
    { navn: "NewGuy07", tekst: "I need some advice. I've been an apprentice at a roofing company for two months, and I love it. The guy who trains me, let's call him Tom, is brilliant. He has been doing this for twenty years, and he has taught me a lot. But he never wears his safety harness. Last week he slipped, and for one second I thought he was gone. He just laughed and said, “Don't tell the boss.” Now I can't sleep. If I say something, he might get into trouble and hate me. If I don't, and he falls, I'll never forgive myself. And to be honest, I've started leaving my own harness in the van, because I feel silly being the only one who uses it. What would you do?" },
    { navn: "MindYourOwn", tekst: "Keep your mouth shut. Tom is a grown man with twenty years of experience, and you have been there for two months. Nobody likes a snitch. If you run to the boss, you can forget about getting a job there when you're done." },
    { navn: "SafetySally", tekst: "Are you serious, MindYourOwn? Report him today! People die because of attitudes like that. NewGuy07, you are just as bad as Tom if you keep quiet. And put your own harness back on!" }] },
  { type: "flervalg", id: "k2", q: "What is NewGuy07's problem?", valg: ["He does not like his job.", "He is torn between loyalty and safety.", "He has been in an accident.", "His boss is angry with him."], riktig: 1, hvorfor: "Han vil verken svike Tom eller la ham skade seg." },
  { type: "flervalg", id: "k3", q: "Which detail would be easy to miss, but good to comment on?", valg: ["NewGuy07 has stopped using his own harness.", "Tom has worked there for twenty years.", "NewGuy07 works on roofs."], riktig: 0, hvorfor: "Det viser at du har lest nøye, og det gir deg noe eget å si." },
  { type: "skriv", id: "n1", nb: true, q: "Planlegg: Hvem er du enig med, og hva er du uenig i? Hvilket råd vil du gi?", rader: 4 },
  { type: "task", tittel: "Task", tekst: ["Write the next post in the thread. In your post, refer and respond directly to some or all of the posts, and contribute with your own perspectives. Comment on and question, agree and/or disagree with what has been written."], ord: "150–200 words" },
  { type: "skriv", id: "t1", q: "Your post", rader: 11, ord: "150–200", startere: ["Hi NewGuy07,", "I understand why you", "I disagree with MindYourOwn when", "SafetySally has a point, but", "Have you considered", "One thing nobody has mentioned is"] }] },
{ tittel: "Vær sensor", blokker: [
  { type: "flervalg", id: "k4", q: "Which extract is the best example of interaction?", valg: [
    "Safety is very important. Many accidents happen at work every year. It is important to use safety equipment.",
    "MindYourOwn, I get that nobody wants to be called a snitch, but is keeping a job really worth more than Tom's life? SafetySally is right that it is urgent, although I think calling NewGuy07 “just as bad” is unfair.",
    "I agree with everyone. Good luck!"], riktig: 1, hvorfor: "Svarer to personer ved navn, viser til det de skrev, stiller et spørsmål og har en egen mening." },
  { type: "modell", tekst: ["Hi NewGuy07,\n\nI understand why you can't sleep. It is hard to be new and have to choose between a person you like and what you know is right.",
    "MindYourOwn, I get that nobody wants to be called a snitch, but is keeping a job really worth more than Tom's life? Twenty years of experience won't help him if he falls. SafetySally, I agree with you that this is urgent. Still, I think it is unfair to call NewGuy07 “just as bad” as Tom. He is asking for help, after all.",
    "If I were you, I would talk to Tom first. Tell him what you told us: that you were scared and that you would never forgive yourself. If nothing changes, go to your boss or the safety representative. That is not snitching. It is part of the job.",
    "One thing nobody has asked about is your own harness. Why do you feel silly when you use it? If you put it on tomorrow, perhaps Tom will be the one who feels silly. Please let us know how it goes!"],
    merk: ["Alle de tre personene får svar.", "Uenigheten er høflig: “I get that …, but …”", "Innlegget har både et råd, et nytt poeng og et spørsmål."] }] },
{ tittel: "Sjekk svaret", blokker: [
  { type: "sjekk", id: "c1", punkter: ["Jeg har nevnt minst to av de andre ved navn", "Jeg har vist til noe de faktisk skrev", "Jeg har både sagt hva jeg mener og hvorfor", "Jeg har stilt et spørsmål eller kommet med noe nytt", "Tonen er høflig, også når jeg er uenig", "Teksten er på 150–200 ord"] }] },
] };
