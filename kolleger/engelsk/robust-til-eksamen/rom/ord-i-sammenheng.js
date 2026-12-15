window.EKSAMEN = { id: "eng-ord",
tittel: "Del 1: Ord i sammenheng",
intro: "Finn uttrykket som betyr det samme, velg ordet som passer, og sett avsnittene i rekkefølge. Her er det sammenhengen som gir svaret.",
bilde: { fil: "bilder/aapen-bok.svg", alt: "Tegning: en åpen bok med tekst og et lite landskap." },
mal: ["Å kunne gjette hva et uttrykk betyr ut fra setningene rundt", "Å kunne velge riktig ord når flere likner på hverandre", "Å kunne bruke bindeord og henvisninger til å finne rekkefølgen i en tekst"],
deler: [
{ tittel: "Finn uttrykket", blokker: [
  { type: "husk", tittel: "Bytt ut og les høyt", tekst: "Sett ordet fra oppgaven inn i stedet for uttrykket du vil velge. Passer det i setningen, og er meningen den samme? Da har du svaret." },
  { type: "frase", id: "p1", ord: "exhausted", tittel: "The Late Shift", tekst: "Jonas|had worked|three late shifts|in a row.|His feet hurt,|and he was in a hurry|to catch|the last bus.|When he finally|sat down,|he was|*worn out*,|but he was also|in high spirits.|Tomorrow|was his day off.", hvorfor: "“Worn out” betyr utslitt. “In high spirits” betyr i godt humør." },
  { type: "frase", id: "p2", ord: "expensive", tittel: "The Jacket", tekst: "Mia|fell in love|with the jacket|at first sight.|It was|warm,|well made|and exactly her size.|Then she saw|the price tag.|It|*cost an arm and a leg*!|She put it back,|but she kept|an eye on it|until the sales|in January.", hvorfor: "Et bildeuttrykk. Prislappen rett foran gir deg hjelp." },
  { type: "frase", id: "p3", ord: "honest", tittel: "Feedback", tekst: "My supervisor|is not a man|of many words.|When I asked|how I was doing,|he scratched his head|and looked|at the wall|I had built.|“I'll be|*straight with you*,”|he said.|“It isn't straight.|But you are|getting there.”", hvorfor: "“Be straight with someone” betyr å være ærlig. Like etter betyr “straight” rett." },
  { type: "sorter", id: "s1", q: "Vanlige uttrykk. Hva betyr de?", kategorier: ["veldig lett", "sjelden", "syk", "si fra på forhånd"], saker: [
    ["a piece of cake", 0], ["once in a blue moon", 1], ["under the weather", 2], ["give someone a heads-up", 3]] }] },
{ tittel: "Velg riktig ord", blokker: [
  { type: "velgord", id: "g1", tittel: "The Workshop", tekst: "The workshop was {quieter*/quiet/more quiet than/quietly} than usual that morning. Two of the apprentices {was/were*/is/has been} off sick, and the radio {who/what/which*/whose} normally played all day was switched off. I put on my ear protection {therefore/anyway*/unless/despite}, because you never know when someone will start the saw.", hvorfor: "Gradbøying, flertall, “which” om ting og “anyway” = likevel." },
  { type: "velgord", id: "g2", tittel: "Small Talk", tekst: "In some countries, people are happy to talk {with/to/about*/on} the weather with complete strangers. In others, small talk may be {seen as*/looked for/put off/taken up} a waste of time. If you work with customers from abroad, it is a good idea to pay {focus/attention*/interest/notice to} to how they greet you. {They're/There/Their*/Theirs} first sentence often tells you what they expect.", hvorfor: "Flere av dem er faste uttrykk: “talk about”, “seen as”, “pay attention to”." },
  { type: "kort", tittel: "Slik finner du ordet", kort: [
    { ikon: "bilder/ikon/mot.svg", tittel: "Se på begge sider", tekst: "Ordet etter hullet avgjør ofte: attention to, interested in." },
    { ikon: "bilder/ikon/person.svg", tittel: "Finn subjektet", tekst: "Én eller flere? he was, they were." },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Finn sammenhengen", tekst: "Er det årsak, motsetning eller vilkår? because, although, if." }] }] },
{ tittel: "Riktig rekkefølge", blokker: [
  { type: "husk", tittel: "Se etter spor", punkter: ["Ord som peker bakover: this, that, they, the same, such", "Tidsord: first, then, a week later, finally", "Et spørsmål blir ofte besvart i avsnittet etter"] },
  { type: "rekkefolge", id: "r1", q: "Text: The Chair. Place the paragraphs in the correct order.", start: "Last winter, my grandfather gave me an old kitchen chair with three legs. “If you can fix it, you can keep it,” he said.",
    avsnitt: [
      "I had no idea where to begin. I had never made a chair leg in my life, so I asked my teacher if I could bring the chair to school.",
      "She said yes, but on one condition: I had to make a drawing first. So I measured the three legs that were left and drew a fourth one.",
      "With the drawing on the wall, I started on the wood itself. My first leg was too short. The second one split down the middle.",
      "The third attempt was different. This time I worked slowly, and when I pushed the leg into place, it fitted perfectly.",
      "That weekend I carried the chair back to my grandfather. He sat down, rocked from side to side and smiled. “Well,” he said, “now you'll have to fix the table.”"],
    vis: [3, 0, 4, 2, 1], hvorfor: "Sporene er “She” (læreren), “With the drawing” og “The third attempt”." },
  { type: "skriv", nb: true, id: "t1", q: "Hvilke ord hjalp deg med å finne rekkefølgen?", rader: 3 }] },
{ tittel: "Samle ord", blokker: [
  { type: "skriv", id: "t2", q: "Choose five words or phrases from this room. Write a sentence about your own work or school with each of them.", rader: 7 }] },
] };
