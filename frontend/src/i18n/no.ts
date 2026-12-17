import type { Sun } from "../types";

export const no = {
  appName: "Boligvelgeren",
  auth: {
    login: "Logg inn med BankID",
    logout: "Logg ut",
    failed: "Innloggingen ble ikke fullført. Prøv igjen, eller kom tilbake litt senere.",
  },
  start: {
    notice: "Nå kan du velge bolig",
    intro: "Du har fått tilbud om å velge bolig i",
    about:
      "Her kan du se de ledige leilighetene, sammenligne dem og sende inn hvilke du ønsker deg mest.",
    deadlineLabel: "Frist for å sende inn",
    howTitle: "Slik fungerer det",
    steps: [
      {
        title: "Velg 2–3 favoritter",
        text: "Se boligene, sammenlign dem og trykk ♡ på de du liker best.",
      },
      {
        title: "Sett dem i rekkefølge",
        text: "Nr. 1 er den du helst vil ha.",
      },
      {
        title: "Send inn før fristen",
        text: "Boligene fordeles etter ansiennitet. Har noen med lengre ansiennitet valgt samme bolig som deg, får du ditt neste valg.",
      },
    ],
    notGuaranteed:
      "Førstevalget ditt er ikke garantert. Derfor er det lurt å velge flere favoritter.",
    cta: "Se boligene",
    loginHint: "Du kan se boligene uten å logge inn. BankID trengs først når du skal sende inn.",
  },
  list: {
    title: "Velg bolig",
    compare: "Sammenlign",
    compareSelected: "Valgt",
    compareCount: "av 2 valgt",
    compareGo: "Sammenlign",
    compareCancel: "Avbryt",
    compareMax: "Du kan sammenligne 2 om gangen. Fjern en først.",
    toRanking: "Sett i rekkefølge",
  },
  ranking: {
    title: "Sett favorittene i rekkefølge",
    intro: "Nr. 1 er den du helst vil ha. Dra i ⠿ eller bruk pilene for å flytte.",
    choice: "valg",
    moveUp: "Flytt opp",
    moveDown: "Flytt ned",
    drag: "Dra for å flytte",
    movedTo: "er nå",
    tooFew: "Du må ha minst 2 favoritter for å rangere.",
    backToList: "‹ Tilbake til boligene",
    next: "Gå videre",
  },
  confirm: {
    title: "Se over før du sender",
    intro: "Dette er rekkefølgen du sender inn:",
    deadline: "Frist",
    reminder: "Du kan endre rekkefølgen helt frem til fristen.",
    checkbox: "Jeg har sjekket at rekkefølgen er riktig",
    edit: "‹ Endre rekkefølge",
    send: "Send inn",
  },
  receipt: {
    title: "Rangeringen er sendt inn",
    sentAt: "Sendt",
    reference: "Kvitteringsnummer",
    referenceHint: "Ta vare på nummeret. Du finner det også på Min side.",
    missing: "Vi fant ingen innsending. Send inn rangeringen på nytt.",
    yourOrder: "Din rekkefølge",
    nextTitle: "Hva skjer nå?",
    nextSteps: [
      "Du får en bekreftelse på e-post.",
      "Etter fristen fordeles boligene etter ansiennitet.",
      "Du får beskjed om hvilken bolig du har fått.",
    ],
    backHome: "Til forsiden",
  },
  apartment: {
    unit: "Leilighet",
    floor: "etasje",
    rooms: "rom",
    price: "Din pris",
    marketPrice: "Markedspris",
    savings: "Du sparer",
    monthly: "per måned",
    back: "‹ Tilbake til boligene",
  },
  favorite: {
    add: "Legg til favoritt",
    remove: "Fjern favoritt",
    max: "Du kan ha maks 3 favoritter",
  },
  sun: {
    MORNING: "Morgensol",
    ALL_DAY: "Sol hele dagen",
    EVENING: "Kveldssol",
  } satisfies Record<Sun, string>,
  errors: {
    MAX_FAVORITES_REACHED: "Du kan ha maks 3 favoritter.",
    DEADLINE_PASSED: "Fristen har gått ut.",
    UNAUTHORIZED: "Du må logge inn med BankID for å sende inn.",
    RANKING_SIZE_INVALID: "Du må velge 2 eller 3 leiligheter.",
    RANKING_DUPLICATE: "Samme leilighet kan ikke stå to ganger.",
    APARTMENT_NOT_FOUND: "En av leilighetene finnes ikke lenger.",
    NETWORK: "Fikk ikke kontakt med serveren. Sjekk nettet og prøv igjen.",
    UNKNOWN: "Noe gikk galt. Prøv igjen.",
  },
};

export const formatKr = (n: number) =>
  new Intl.NumberFormat("nb-NO").format(n) + " kr";
