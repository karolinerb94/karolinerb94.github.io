window.EKSAMEN = { id: "eng-lesing",
tittel: "Del 1: Les og forstå",
intro: "Korte tekster med fire svar som alle kan virke riktige. Lær deg hvorfor tre av dem er feil.",
bilde: { fil: "bilder/lupe-tekst.svg", alt: "Tegning: et ark med tekst og en lupe over." },
mal: ["Å kunne finne svaret i teksten når det er skrevet med andre ord", "Å kunne forklare hvorfor et svar er feil", "Å kunne bruke både tekst og annonse for å svare"],
deler: [
{ tittel: "Oppskriften", blokker: [
  { type: "kort", tittel: "Tre vanlige feller", kort: [
    { ikon: "bilder/ikon/oye.svg", tittel: "Samme ord", tekst: "Svaret bruker et ord fra teksten, men sier noe annet." },
    { ikon: "bilder/ikon/mot.svg", tittel: "Motsatt", tekst: "Svaret sier det motsatte. Se etter not, less, unless og without." },
    { ikon: "bilder/ikon/paere.svg", tittel: "Sant, men ikke her", tekst: "Svaret kan være sant i virkeligheten, men står ikke i teksten." }],
    tekst: "Spørsmålet slutter ofte med “according to the text”. Da teller bare det som står i teksten, ikke det du vet fra før." }] },
{ tittel: "Korte tekster", blokker: [
  { type: "lesetekst", id: "v1", tittel: "Tree Rings", avsnitt: ["Cut through a tree trunk and you will find rings. Most trees in cool climates grow one ring every year, so counting them tells you the age of the tree. But the rings tell us more than that. A wide ring usually means that the tree had a good year with plenty of rain, while a narrow ring points to a hard one. Scientists who compare old timber with living trees can therefore work out what the weather was like long before anyone wrote it down. In a way, every old beam in a barn is a weather diary."] },
  { type: "flervalg", id: "k1", q: "What can a narrow ring tell us, according to the text?", valg: ["That the tree is young", "That growing conditions were poor", "That the timber came from a barn", "That the tree was cut down early"], riktig: 1, hvorfor: "“A hard one” betyr et hardt år. Svaret bruker andre ord: “poor conditions”." },
  { type: "lesetekst", id: "v2", tittel: "Steel-Toe Boots", avsnitt: ["Safety boots are not a fashion statement, although you may have seen them in music videos. The steel cap protects your toes if something heavy lands on them, and the sole stops nails from going through. Many new workers complain that the boots are stiff and uncomfortable. This is often because they buy them too small. Your feet swell during a long day, so try boots on in the afternoon, wearing the socks you use at work."] },
  { type: "flervalg", id: "k2", q: "What is the writer's advice?", valg: ["Buy boots that look good", "Wear thin socks at work", "Try on boots late in the day", "Choose boots without a steel cap"], riktig: 2, hvorfor: "“In the afternoon” er det samme som “late in the day”." },
  { type: "lesetekst", id: "v3", tittel: "The Quiet Car", avsnitt: ["Electric cars are so quiet at low speed that people who cannot see them may not hear them coming. For this reason, new electric cars in the EU must make an artificial sound when they drive slowly. Engineers could choose almost any sound, and some have worked with musicians to get it right. The point is not to annoy people, but to give them a fair warning."] },
  { type: "flervalg", id: "k3", q: "Why do new electric cars make a sound, according to the text?", valg: ["To tell the driver that the engine is on", "To make pedestrians aware of them", "To sound like petrol cars", "To entertain passengers"], riktig: 1, hvorfor: "“A fair warning” til dem som ikke ser bilen." }] },
{ tittel: "Hvorfor er svaret feil?", blokker: [
  { type: "husk", tittel: "Vær eksamenslager", tekst: "Se på spørsmålet til “Steel-Toe Boots”: What is the writer's advice? Her er fire gale svar. Hva er galt med hvert av dem?" },
  { type: "sorter", id: "s1", q: "Hvilken felle er dette?", kategorier: ["Samme ord, annen mening", "Motsatt av teksten", "Står ikke i teksten"], saker: [
    ["“Wear your boots in music videos.”", 0, "“Music videos” står i teksten, men er ikke et råd."],
    ["“Buy boots that are a little too small.”", 1, "Teksten sier at for små støvler er problemet."],
    ["“Clean your boots every Friday.”", 2, "Et godt råd, men teksten nevner det ikke."],
    ["“Safety boots are mainly about fashion.”", 1, "Teksten sier at de ikke er det."]] }] },
{ tittel: "Tekst og annonse", blokker: [
  { type: "lesetekst", id: "v4", tittel: "A Flat Tyre", avsnitt: [
    "It is Thursday, a quarter past five. You are visiting your cousin in Bristol, and you have borrowed her bike to see the harbour. Then you hear it: a long, sad hiss from the back wheel.",
    "You push the bike along the street until you see a sign with a smiling octopus holding eight spanners. Inside, a woman with oil on her nose is sweeping the floor. “We're closing the workshop in fifteen minutes,” she says, “but I can show you how to do it yourself.”",
    "You look at the poster on the wall. Then you look at your hands, which are cold and clumsy. “Will I have to pay for that?” you ask. She laughs. “Not on a Thursday. But you'll have to buy the tube, and you get to make the tea.”"] },
  { type: "annonse", id: "a1", tittel: "The Happy Octopus", under: "Bike repairs and good company, Harbour Street", bokser: [
    { h: "We fix it", linjer: ["Monday–Friday 9.00–17.30", "Flat tyre: £12 (tube included)", "Full service: £45", "Ready the next day. Book ahead!"] },
    { h: "You fix it", linjer: ["Use our tools: £4 per hour", "Help from a mechanic: £6 extra", "Thursdays 16.00–20.00: tools and help are free", "Tubes and parts are not included (tube: £5)"] }],
    bunn: "Under 16? Bring an adult. No booking needed for “You fix it”." },
  { type: "flervalg", id: "k4", q: "Question 1: How much will it cost you to repair the bike this evening?", valg: ["Nothing", "£5", "£12", "£15"], riktig: 1, hvorfor: "Det er torsdag, så verktøy og hjelp er gratis. Men du må betale for slangen." },
  { type: "flervalg", id: "k5", q: "Question 2: Why can't the workshop repair the bike for you right now?", valg: ["Because you are too young", "Because it is nearly closing time", "Because they have no tubes", "Because it is not your bike"], riktig: 1, hvorfor: "Klokka er 17.15, og verkstedet stenger 17.30. De trenger også en dag på jobben." },
  { type: "flervalg", id: "k6", q: "Question 3: How do you seem to feel about repairing the bike yourself?", valg: ["Unsure", "Excited", "Angry", "Bored"], riktig: 0, hvorfor: "Hendene er “cold and clumsy”, og du spør forsiktig. Følelsen står mellom linjene." },
  { type: "skriv", nb: true, id: "t1", q: "Hvilke opplysninger måtte du hente fra annonsen, og hvilke sto i teksten?", rader: 3 }] },
{ tittel: "Sjekk deg selv", blokker: [
  { type: "sjekk", id: "c1", q: "Sjekkliste til leseoppgavene", punkter: ["Jeg leste spørsmålet før teksten", "Jeg fant stedet i teksten som viser svaret", "Jeg vet hvorfor de tre andre svarene er feil", "Jeg brukte både teksten og bildet når begge var med"] }] },
] };
