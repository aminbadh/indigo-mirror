export type Store = {
  id: string;
  brand: string;
  city: string;
  venue: string;
  label: string;
  surveyName: string;
};

export const STORES: Store[] = [
  {
    id: "zara-geant-tunis-city",
    brand: "ZARA",
    city: "Tunis",
    venue: "Geant Tunis City",
    label: "ZARA (Geant Tunis City)",
    surveyName: "Zara — Geant Tunis City",
  },
  {
    id: "zara-tunisia-mall-lac",
    brand: "ZARA",
    city: "Lac",
    venue: "Tunisia Mall",
    label: "ZARA (Tunisia Mall, Lac)",
    surveyName: "Zara — Tunisia Mall, Lac",
  },
  {
    id: "pull-and-bear-sfax-mall-of-sfax",
    brand: "PULL&BEAR",
    city: "Sfax",
    venue: "Mall Of Sfax",
    label: "PULL&BEAR (Sfax, Mall Of Sfax)",
    surveyName: "Pull&Bear — Mall Of Sfax",
  },
  {
    id: "zara-mall-of-sousse",
    brand: "ZARA",
    city: "Sousse",
    venue: "Mall Of Sousse",
    label: "ZARA (Mall Of Sousse)",
    surveyName: "Zara — Mall Of Sousse",
  },
];

export const DEFAULT_STORE = STORES[0];
