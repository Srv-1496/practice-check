// The skills the page tracks. Every question (baseline paper and practice bank) names one of these keys in `topic`.

const TOPICS = [
  { key: "percentages", section: "arithmetic", en: "Percentages", hi: "Percent" },
  { key: "ratio", section: "arithmetic", en: "Ratio and sharing", hi: "Ratio" },
  { key: "averages", section: "arithmetic", en: "Averages", hi: "Average" },
  { key: "speed_distance", section: "arithmetic", en: "Speed, distance and time", hi: "Speed, doori aur samay" },
  { key: "time_work", section: "arithmetic", en: "Time and work", hi: "Samay aur kaam" },
  { key: "interest", section: "arithmetic", en: "Simple interest", hi: "Simple interest" },
  { key: "profit_loss", section: "arithmetic", en: "Profit and loss", hi: "Profit aur loss" },

  { key: "series", section: "reasoning", en: "Number series", hi: "Sankhya series" },
  { key: "coding", section: "reasoning", en: "Letter codes", hi: "Akshar code" },
  { key: "calendar", section: "reasoning", en: "Days and dates", hi: "Din aur tareekh" },
  { key: "blood_relations", section: "reasoning", en: "Family relations", hi: "Rishte" },
  { key: "directions", section: "reasoning", en: "Directions", hi: "Disha" },
  { key: "ranking", section: "reasoning", en: "Order and ranking", hi: "Kram aur sthaan" },
  { key: "seating", section: "reasoning", en: "Seating arrangement", hi: "Baithne ki vyavastha" },
  { key: "syllogism", section: "reasoning", en: "Statements and conclusions", hi: "Statement aur nishkarsh" },
  { key: "deduction", section: "reasoning", en: "If-then reasoning", hi: "Agar-toh tark" },

  { key: "vocabulary", section: "english", en: "Word meanings", hi: "Shabdon ke arth" },
  { key: "verbs", section: "english", en: "Verb forms and tenses", hi: "Verb ke roop aur tense" },
  { key: "prepositions", section: "english", en: "Prepositions (in, on, at, since, for)", hi: "Prepositions (in, on, at, since, for)" },
  { key: "quantifiers", section: "english", en: "Much, many, a, an, the", hi: "Much, many, a, an, the" },
  { key: "sentence_correction", section: "english", en: "Correct sentences", hi: "Sahi vaakya" },
  { key: "reading", section: "english", en: "Reading a short passage", hi: "Chhota passage padhna" },
];

// Topic of each baseline question in questions.js, kept here so that file stays as written.
const BASELINE_TOPIC = {
  A1: "percentages", A2: "percentages", A3: "ratio", A4: "averages", A5: "speed_distance",
  A6: "time_work", A7: "interest", A8: "profit_loss", A9: "percentages", A10: "speed_distance",
  R1: "series", R2: "series", R3: "coding", R4: "calendar", R5: "blood_relations",
  R6: "directions", R7: "ranking", R8: "seating", R9: "syllogism", R10: "deduction",
  E1: "vocabulary", E2: "vocabulary", E3: "verbs", E4: "prepositions", E5: "sentence_correction",
  E6: "quantifiers", E7: "vocabulary", E8: "prepositions", E9: "reading", E10: "reading",
};
