import type { Sun } from "../types";

export const no = {
  appName: "Boligvelgeren",
  start: {
    notice: "Nå kan du velge bolig",
    intro: "Du har fått tilbud om å velge bolig i",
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
    intro: "Nr. 1 er den du helst vil ha. Bruk pilene for å flytte.",
    choice: "valg",
    moveUp: "Flytt opp",
    moveDown: "Flytt ned",
    tooFew: "Du må ha minst 2 favoritter for å rangere.",
    backToList: "‹ Tilbake til boligene",
    next: "Gå videre",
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
    UNAUTHORIZED: "Du må logge inn.",
    UNKNOWN: "Noe gikk galt. Prøv igjen.",
  },
};

export const formatKr = (n: number) =>
  new Intl.NumberFormat("nb-NO").format(n) + " kr";
