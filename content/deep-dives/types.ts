export type DeepDiveContent = {
  keyMechanics: string[];
  tradeoffs: string;
  pitfalls: string[];
};

export type BilingualDeepDive = {
  en: DeepDiveContent;
  zh: DeepDiveContent;
};
