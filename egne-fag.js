// Fagene som bare ligger i FFsamarbeid. Fellesfag-fagene hentes automatisk.
// Ny lenke: lim inn en linje mellom [ ] etter "ressurser" i riktig tema:
//   { "type": "Lenke", "tittel": "Navn", "tekst": "Kort forklaring", "lenke": "https://..." }
// Filer trenger ikke føres opp her. Se kolleger/LES-MEG.md.

const EGNE_FAG = [
  {
    "id": "norsk",
    "tema": [
      {
        "id": "arsplan",
        "navn": "Årsplaner",
        "tekst": "Årsplaner fra kolleger.",
        "ressurser": []
      }
    ]
  },
  {
    "id": "engelsk",
    "navn": "Engelsk",
    "farge": "#6b2a6e",
    "tekst": "English for work, study and everyday life.",
    "tema": [
      {
        "id": "working-life",
        "navn": "Working life",
        "tekst": "Vocabulary and communication at work.",
        "ressurser": []
      },
      {
        "id": "speaking",
        "navn": "Speaking and listening",
        "tekst": "Conversations and presentations.",
        "ressurser": []
      },
      {
        "id": "writing",
        "navn": "Reading and writing",
        "tekst": "Understanding and writing texts.",
        "ressurser": []
      },
      {
        "id": "culture",
        "navn": "Culture and society",
        "tekst": "The English-speaking world.",
        "ressurser": []
      },
      {
        "id": "robust-til-eksamen",
        "navn": "Robust til eksamen",
        "tekst": "Øv til skriftlig eksamen i engelsk på vg1 yrkesfag (ENG1009). Rommene er bygd opp etter eksamen våren 2026. Tekstene du øver på, er nye og laget med kunstig intelligens (AI).",
        "ressurser": [
          {
            "gruppe": "Start her",
            "type": "Øving",
            "tittel": "Slik er prøven",
            "tekst": "De fire delene, tiden, hjelpemidlene og verbene i oppgavene.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/slik-er-proven.html",
            "miniatyr": "bilder/oppgaveark.svg"
          },
          {
            "gruppe": "Del 1: Lytting og lesing (ca. 33 %)",
            "type": "Øving",
            "tittel": "Lytt og velg",
            "tekst": "Fem opptak: beskjeder, en samtale og en tabell. Unngå de vanligste fellene.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/lytting.html",
            "miniatyr": "bilder/hodetelefoner.svg"
          },
          {
            "gruppe": "Del 1: Lytting og lesing (ca. 33 %)",
            "type": "Øving",
            "tittel": "Les og forstå",
            "tekst": "Korte tekster og en annonse. Finn ut hvorfor tre av fire svar er feil.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/lesing.html",
            "miniatyr": "bilder/lupe-tekst.svg"
          },
          {
            "gruppe": "Del 1: Lytting og lesing (ca. 33 %)",
            "type": "Øving",
            "tittel": "Ord i sammenheng",
            "tekst": "Finn uttrykket, velg riktig ord og sett avsnittene i rekkefølge.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/ord-i-sammenheng.html",
            "miniatyr": "bilder/aapen-bok.svg"
          },
          {
            "gruppe": "Del 2 og 3: Videreformidling og samhandling (ca. 33 %)",
            "type": "Oppgave",
            "tittel": "Videreformidling",
            "tekst": "Hør en samtale, og skriv det viktigste til en annen. Forklar en fagtekst til en kunde.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/videreformidling.html",
            "miniatyr": "bilder/megafon.svg"
          },
          {
            "gruppe": "Del 2 og 3: Videreformidling og samhandling (ca. 33 %)",
            "type": "Oppgave",
            "tittel": "Samhandling",
            "tekst": "Les en tråd, og skriv neste innlegg. Vær høflig enig og uenig.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/samhandling.html",
            "miniatyr": "bilder/innlegg.svg"
          },
          {
            "gruppe": "Del 4: Skriftlig produksjon (ca. 33 %)",
            "type": "Oppgave",
            "tittel": "Svar på en stillingsannonse",
            "tekst": "Vis ferdighetene dine med eksempler, i formelt språk.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/jobbsoknad.html",
            "miniatyr": "bilder/epost.svg"
          },
          {
            "gruppe": "Del 4: Skriftlig produksjon (ca. 33 %)",
            "type": "Oppgave",
            "tittel": "Skriv om yrket ditt",
            "tekst": "Fagord, ferdigheter og refleksjon over egen utvikling.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/yrket-mitt.html",
            "miniatyr": "bilder/verktoy.svg"
          },
          {
            "gruppe": "Del 4: Skriftlig produksjon (ca. 33 %)",
            "type": "Oppgave",
            "tittel": "Drøft et samfunnstema",
            "tekst": "Kunstig intelligens i arbeidslivet: oversikt, to sider av saken, kilder og råd.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/drofting.html",
            "miniatyr": "bilder/tenke.svg"
          },
          {
            "gruppe": "Språk og sjekk",
            "type": "Øving",
            "tittel": "Språkverkstedet",
            "tekst": "Verb, falske venner, their/there/they're og bindeord.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/spraakverkstedet.html",
            "miniatyr": "bilder/blyant-nokkel.svg"
          },
          {
            "gruppe": "Språk og sjekk",
            "type": "Øving",
            "tittel": "Sjekk teksten før du leverer",
            "tekst": "Avsnitt, variasjon og sjekklister til hver del.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/sjekk-teksten.html",
            "miniatyr": "bilder/sjekkliste.svg"
          },
          {
            "gruppe": "Øvingssett: hele prøven",
            "type": "Prøve",
            "tittel": "Øvingssett: hele prøven",
            "tekst": "22 nye oppgaver bygd opp som eksamen, med knapp som retter del 1.",
            "lenke": "kolleger/engelsk/robust-til-eksamen/rom/ovingssett.html",
            "miniatyr": "bilder/kalender.svg"
          }
        ]
      }
    ]
  },
  {
    "id": "geografi",
    "navn": "Geografi",
    "farge": "#2f6130",
    "tekst": "Natur, mennesker og ressurser.",
    "tema": [
      {
        "id": "landskap",
        "navn": "Landskap og naturprosesser",
        "tekst": "Hvordan landskapet blir formet.",
        "ressurser": []
      },
      {
        "id": "krefter",
        "navn": "Indre og ytre krefter",
        "tekst": "Krefter i og på jorda som former landskapet.",
        "ressurser": [
          {
            "type": "Oppdrag",
            "tittel": "Tema 3: Indre og ytre krefter",
            "tekst": "Videooppgave: Velg et landskap.",
            "lenke": "https://tema3-geo.netlify.app/"
          }
        ]
      },
      {
        "id": "klima",
        "navn": "Vær og klima",
        "tekst": "Klimasystemet og klimaendringer.",
        "ressurser": []
      },
      {
        "id": "befolkning",
        "navn": "Befolkning og flytting",
        "tekst": "Hvor folk bor, og hvorfor de flytter.",
        "ressurser": []
      },
      {
        "id": "ressurser",
        "navn": "Ressurser og bærekraft",
        "tekst": "Arealbruk, næringer og naturressurser.",
        "ressurser": []
      }
    ]
  },
  {
    "id": "kroppsoving",
    "navn": "Kroppsøving",
    "farge": "#0f5c63",
    "tekst": "Bevegelse, trening, friluftsliv og helse.",
    "tema": [
      {
        "id": "aktivitet",
        "navn": "Bevegelsesaktiviteter",
        "tekst": "Lek, idrett, dans og samarbeid.",
        "ressurser": []
      },
      {
        "id": "trening",
        "navn": "Trening og helse",
        "tekst": "Planlegging av egen trening.",
        "ressurser": []
      },
      {
        "id": "friluftsliv",
        "navn": "Friluftsliv",
        "tekst": "Ferdsel og opphold i naturen.",
        "ressurser": []
      },
      {
        "id": "ergonomi",
        "navn": "Arbeidsstillinger og belastning",
        "tekst": "Ta vare på kroppen i yrket.",
        "ressurser": []
      }
    ]
  }
];

const EGNE_TEGN = {
  "engelsk": "M5 8h26v18H17l-7 6v-6H5z M31 18h12v18h-5v6l-7-6H19v-4",
  "geografi": "M24 43a19 19 0 1 0 0-38 19 19 0 0 0 0 38z M5 24h38 M24 5c-12 11-12 27 0 38 M24 5c12 11 12 27 0 38",
  "kroppsoving": "M3 39 17 16l8 12 6-8 14 19z M35 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"
};

// Beskrivelser av Word-, PDF- og PowerPoint-filer i kolleger/. HTML-filer har beskrivelsen i <meta name="description">.
//   "kolleger/fag/tema/filnavn.docx": "Kort forklaring"
const BESKRIVELSER = {
  "kolleger/norsk/arsplan/ÅP2627 Norsk.docx": "Årsplan i norsk for Vg2 elektro 2026–2027, med temaer, kompetansemål, innhold og vurdering for hver periode."
};
