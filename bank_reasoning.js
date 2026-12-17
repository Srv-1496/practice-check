// Practice bank: reasoning, 72 questions (9 topics x 8). Same shape as QUESTIONS in questions.js; `answer` is the 0-based right option. `hi` is Hinglish (Roman script).
const BANK_REASONING = [
  // ---------- series ----------
  {
    id: "series-01", section: "reasoning", topic: "series", level: 1,
    en: "Find the next number: 7, 14, 21, 28, ?",
    hi: "Agli sankhya batao: 7, 14, 21, 28, ?",
    options: [{ en: "36", hi: "36" }, { en: "34", hi: "34" }, { en: "35", hi: "35" }, { en: "42", hi: "42" }],
    answer: 2,
    solution: {
      en: "Each number goes up by 7. 28 + 7 = 35.",
      hi: "Har sankhya 7 badhti hai. 28 + 7 = 35.",
    },
  },
  {
    id: "series-02", section: "reasoning", topic: "series", level: 1,
    en: "Find the next number: 100, 90, 80, 70, ?",
    hi: "Agli sankhya batao: 100, 90, 80, 70, ?",
    options: [{ en: "60", hi: "60" }, { en: "50", hi: "50" }, { en: "65", hi: "65" }, { en: "55", hi: "55" }],
    answer: 0,
    solution: {
      en: "Each number goes down by 10. 70 − 10 = 60.",
      hi: "Har sankhya 10 ghatti hai. 70 − 10 = 60.",
    },
  },
  {
    id: "series-03", section: "reasoning", topic: "series", level: 1,
    en: "Find the next number: 1, 4, 9, 16, 25, ?",
    hi: "Agli sankhya batao: 1, 4, 9, 16, 25, ?",
    options: [{ en: "30", hi: "30" }, { en: "35", hi: "35" }, { en: "42", hi: "42" }, { en: "36", hi: "36" }],
    answer: 3,
    solution: {
      en: "These are squares: 1×1, 2×2, 3×3, 4×4, 5×5. The next is 6×6 = 36.",
      hi: "Ye square hain: 1×1, 2×2, 3×3, 4×4, 5×5. Agla 6×6 = 36 hai.",
    },
  },
  {
    id: "series-04", section: "reasoning", topic: "series", level: 2,
    en: "Find the next number: 2, 6, 18, 54, ?",
    hi: "Agli sankhya batao: 2, 6, 18, 54, ?",
    options: [{ en: "108", hi: "108" }, { en: "162", hi: "162" }, { en: "148", hi: "148" }, { en: "216", hi: "216" }],
    answer: 1,
    solution: {
      en: "Each number is 3 times the one before it. 54 × 3 = 162.",
      hi: "Har sankhya pichli sankhya ki 3 guni hai. 54 × 3 = 162.",
    },
  },
  {
    id: "series-05", section: "reasoning", topic: "series", level: 2,
    en: "Find the next number: 1, 2, 4, 7, 11, 16, ?",
    hi: "Agli sankhya batao: 1, 2, 4, 7, 11, 16, ?",
    options: [{ en: "21", hi: "21" }, { en: "22", hi: "22" }, { en: "23", hi: "23" }, { en: "24", hi: "24" }],
    answer: 1,
    solution: {
      en: "The gaps are 1, 2, 3, 4, 5, so the next gap is 6. 16 + 6 = 22.",
      hi: "Gap 1, 2, 3, 4, 5 hain, isliye agla gap 6 hoga. 16 + 6 = 22.",
    },
  },
  {
    id: "series-06", section: "reasoning", topic: "series", level: 2,
    en: "Find the next number: 5, 7, 11, 13, 17, 19, ?",
    hi: "Agli sankhya batao: 5, 7, 11, 13, 17, 19, ?",
    options: [{ en: "21", hi: "21" }, { en: "22", hi: "22" }, { en: "25", hi: "25" }, { en: "23", hi: "23" }],
    answer: 3,
    solution: {
      en: "The gaps go +2, +4, +2, +4, +2, so the next gap is +4. 19 + 4 = 23. (These are also the prime numbers in order.)",
      hi: "Gap +2, +4, +2, +4, +2 ke order mein hain, isliye agla gap +4 hoga. 19 + 4 = 23. (Ye order se prime numbers bhi hain.)",
    },
  },
  {
    id: "series-07", section: "reasoning", topic: "series", level: 3,
    en: "Find the next number: 2, 3, 4, 6, 8, 12, 16, ?",
    hi: "Agli sankhya batao: 2, 3, 4, 6, 8, 12, 16, ?",
    options: [{ en: "24", hi: "24" }, { en: "20", hi: "20" }, { en: "32", hi: "32" }, { en: "28", hi: "28" }],
    answer: 0,
    solution: {
      en: "Two series are mixed. Numbers in 1st, 3rd, 5th, 7th place: 2, 4, 8, 16 (doubling). Numbers in 2nd, 4th, 6th place: 3, 6, 12, and the 8th number is 12 × 2 = 24.",
      hi: "Do series mili hui hain. 1st, 3rd, 5th, 7th jagah ki sankhya: 2, 4, 8, 16 (double hoti hain). 2nd, 4th, 6th jagah ki sankhya: 3, 6, 12 aur 8th sankhya 12 × 2 = 24 hai.",
    },
  },
  {
    id: "series-08", section: "reasoning", topic: "series", level: 3,
    en: "Find the next number: 4, 5, 7, 11, 19, ?",
    hi: "Agli sankhya batao: 4, 5, 7, 11, 19, ?",
    options: [{ en: "27", hi: "27" }, { en: "31", hi: "31" }, { en: "35", hi: "35" }, { en: "30", hi: "30" }],
    answer: 2,
    solution: {
      en: "The gaps are 1, 2, 4, 8, so each gap doubles and the next gap is 16. 19 + 16 = 35.",
      hi: "Gap 1, 2, 4, 8 hain, yaani har gap double hota hai aur agla gap 16 hoga. 19 + 16 = 35.",
    },
  },

  // ---------- coding ----------
  {
    id: "coding-01", section: "reasoning", topic: "coding", level: 1,
    en: "In a code, BAG is written as DCI. How is NET written in the same code?",
    hi: "Ek code mein BAG ko DCI likha jaata hai. Usi code mein NET kaise likha jaayega?",
    options: [{ en: "PGW", hi: "PGW" }, { en: "PGV", hi: "PGV" }, { en: "LCR", hi: "LCR" }, { en: "PFV", hi: "PFV" }],
    answer: 1,
    solution: {
      en: "Each letter moves 2 steps forward: B→D, A→C, G→I. So N→P, E→G, T→V = PGV.",
      hi: "Har letter 2 step aage badhta hai: B→D, A→C, G→I. Isliye N→P, E→G, T→V = PGV.",
    },
  },
  {
    id: "coding-02", section: "reasoning", topic: "coding", level: 1,
    en: "In a code, every letter is replaced by the letter just before it in the alphabet. How is SKY written?",
    hi: "Ek code mein har letter ki jagah alphabet mein usse theek pehle wala letter likha jaata hai. SKY kaise likha jaayega?",
    options: [{ en: "TLZ", hi: "TLZ" }, { en: "RKX", hi: "RKX" }, { en: "SJX", hi: "SJX" }, { en: "RJX", hi: "RJX" }],
    answer: 3,
    solution: {
      en: "Each letter moves one step back: S→R, K→J, Y→X = RJX.",
      hi: "Har letter ek step peeche jaata hai: S→R, K→J, Y→X = RJX.",
    },
  },
  {
    id: "coding-03", section: "reasoning", topic: "coding", level: 1,
    en: "If A = 1, B = 2, C = 3 and so on, what is the value of the word BED (add the values of its letters)?",
    hi: "Agar A = 1, B = 2, C = 3 aur aise hi aage, to word BED ki value kya hogi (uske letters ki values jodo)?",
    options: [{ en: "11", hi: "11" }, { en: "12", hi: "12" }, { en: "10", hi: "10" }, { en: "13", hi: "13" }],
    answer: 0,
    solution: {
      en: "B = 2, E = 5, D = 4. 2 + 5 + 4 = 11.",
      hi: "B = 2, E = 5, D = 4. 2 + 5 + 4 = 11.",
    },
  },
  {
    id: "coding-04", section: "reasoning", topic: "coding", level: 2,
    en: "In a code, A is written as Z, B as Y, C as X and so on. How is DOG written?",
    hi: "Ek code mein A ko Z, B ko Y, C ko X aur aise hi aage likha jaata hai. DOG kaise likha jaayega?",
    options: [{ en: "WKT", hi: "WKT" }, { en: "TLW", hi: "TLW" }, { en: "WLT", hi: "WLT" }, { en: "XLT", hi: "XLT" }],
    answer: 2,
    solution: {
      en: "Each letter is replaced by the letter the same distance from the other end of the alphabet. D (4th) → W (4th from the end), O (15th) → L, G (7th) → T. So WLT.",
      hi: "Har letter ki jagah alphabet ke doosre end se utni hi door wala letter aata hai. D (4th) → W (end se 4th), O (15th) → L, G (7th) → T. Isliye WLT.",
    },
  },
  {
    id: "coding-05", section: "reasoning", topic: "coding", level: 2,
    en: "In a code, DOG is written as EQJ. How is CAT written in the same code?",
    hi: "Ek code mein DOG ko EQJ likha jaata hai. Usi code mein CAT kaise likha jaayega?",
    options: [{ en: "DBU", hi: "DBU" }, { en: "DCV", hi: "DCV" }, { en: "DCW", hi: "DCW" }, { en: "EBW", hi: "EBW" }],
    answer: 2,
    solution: {
      en: "The 1st letter moves 1 step, the 2nd moves 2 steps, the 3rd moves 3 steps (D→E, O→Q, G→J). So C→D, A→C, T→W = DCW.",
      hi: "Pehla letter 1 step, doosra 2 step aur teesra 3 step aage jaata hai (D→E, O→Q, G→J). Isliye C→D, A→C, T→W = DCW.",
    },
  },
  {
    id: "coding-06", section: "reasoning", topic: "coding", level: 2,
    en: "In a code, TABLE is written as ELBAT. How is CHAIR written in the same code?",
    hi: "Ek code mein TABLE ko ELBAT likha jaata hai. Usi code mein CHAIR kaise likha jaayega?",
    options: [{ en: "RIAHC", hi: "RIAHC" }, { en: "RIHAC", hi: "RIHAC" }, { en: "HCAIR", hi: "HCAIR" }, { en: "RIACH", hi: "RIACH" }],
    answer: 0,
    solution: {
      en: "The word is written backwards: T-A-B-L-E becomes E-L-B-A-T. So C-H-A-I-R becomes R-I-A-H-C.",
      hi: "Word ulta likha jaata hai: T-A-B-L-E se E-L-B-A-T banta hai. Isliye C-H-A-I-R se R-I-A-H-C banega.",
    },
  },
  {
    id: "coding-07", section: "reasoning", topic: "coding", level: 3,
    en: "In a code, each letter is moved 3 steps forward in the alphabet, and then the word is written backwards. How is BOX written?",
    hi: "Ek code mein har letter ko alphabet mein 3 step aage kiya jaata hai, aur phir word ko ulta likha jaata hai. BOX kaise likha jaayega?",
    options: [{ en: "ERA", hi: "ERA" }, { en: "ARF", hi: "ARF" }, { en: "BRE", hi: "BRE" }, { en: "ARE", hi: "ARE" }],
    answer: 3,
    solution: {
      en: "Move 3 steps: B→E, O→R, X→A (after Z the alphabet starts again at A). That gives ERA. Written backwards: ARE.",
      hi: "3 step aage: B→E, O→R, X→A (Z ke baad alphabet phir A se shuru hota hai). Isse ERA banta hai. Ulta likhne par: ARE.",
    },
  },
  {
    id: "coding-08", section: "reasoning", topic: "coding", level: 3,
    en: "In a code, the first and last letters of a word swap places, and each of the middle letters moves one step forward. How is SPOT written?",
    hi: "Ek code mein word ka pehla aur aakhri letter aapas mein jagah badalte hain, aur beech ka har letter ek step aage badhta hai. SPOT kaise likha jaayega?",
    options: [{ en: "TPOS", hi: "TPOS" }, { en: "TQPS", hi: "TQPS" }, { en: "TQOS", hi: "TQOS" }, { en: "SQPT", hi: "SQPT" }],
    answer: 1,
    solution: {
      en: "Swap the ends: S-P-O-T becomes T-P-O-S. Then the middle letters move one step: P→Q, O→P. So TQPS.",
      hi: "Dono end badlo: S-P-O-T se T-P-O-S banta hai. Phir beech ke letters ek step aage: P→Q, O→P. Isliye TQPS.",
    },
  },

  // ---------- calendar ----------
  {
    id: "calendar-01", section: "reasoning", topic: "calendar", level: 1,
    en: "Today is Monday. What day will it be 10 days from today?",
    hi: "Aaj Somvaar hai. Aaj se 10 din baad (aage) kaun sa din hoga?",
    options: [{ en: "Tuesday", hi: "Mangalvaar" }, { en: "Wednesday", hi: "Budhvaar" }, { en: "Friday", hi: "Shukravaar" }, { en: "Thursday", hi: "Guruvaar" }],
    answer: 3,
    solution: {
      en: "10 = 7 + 3. After 7 days it is Monday again, and 3 more days after Monday is Thursday.",
      hi: "10 = 7 + 3. 7 din baad phir Somvaar hoga, aur Somvaar ke 3 din baad Guruvaar hota hai.",
    },
  },
  {
    id: "calendar-02", section: "reasoning", topic: "calendar", level: 1,
    en: "The 3rd of a month is a Tuesday. What day is the 20th of the same month?",
    hi: "Kisi mahine ki 3 tareekh Mangalvaar hai. Usi mahine ki 20 tareekh ko kaun sa din hoga?",
    options: [{ en: "Friday", hi: "Shukravaar" }, { en: "Thursday", hi: "Guruvaar" }, { en: "Saturday", hi: "Shanivaar" }, { en: "Wednesday", hi: "Budhvaar" }],
    answer: 0,
    solution: {
      en: "From the 3rd to the 20th is 17 days. 17 = 14 + 3, so it is 3 days after Tuesday: Friday.",
      hi: "3 tareekh se 20 tareekh tak 17 din hain. 17 = 14 + 3, yaani Mangalvaar ke 3 din baad: Shukravaar.",
    },
  },
  {
    id: "calendar-03", section: "reasoning", topic: "calendar", level: 1,
    en: "Today is Sunday. What day was it 3 days ago?",
    hi: "Aaj Ravivaar hai. 3 din pehle (beeta hua) kaun sa din tha?",
    options: [{ en: "Wednesday", hi: "Budhvaar" }, { en: "Thursday", hi: "Guruvaar" }, { en: "Friday", hi: "Shukravaar" }, { en: "Saturday", hi: "Shanivaar" }],
    answer: 1,
    solution: {
      en: "Counting back from Sunday: 1 day ago Saturday, 2 days ago Friday, 3 days ago Thursday.",
      hi: "Ravivaar se peeche gino: 1 din pehle Shanivaar, 2 din pehle Shukravaar, 3 din pehle Guruvaar.",
    },
  },
  {
    id: "calendar-04", section: "reasoning", topic: "calendar", level: 2,
    en: "1 January 2023 was a Sunday. What day was 1 March 2023? (2023 is not a leap year.)",
    hi: "1 January 2023 ko Ravivaar tha. 1 March 2023 ko kaun sa din tha? (2023 leap year nahi hai.)",
    options: [{ en: "Monday", hi: "Somvaar" }, { en: "Tuesday", hi: "Mangalvaar" }, { en: "Wednesday", hi: "Budhvaar" }, { en: "Thursday", hi: "Guruvaar" }],
    answer: 2,
    solution: {
      en: "From 1 January to 1 March is 31 + 28 = 59 days. 59 = 56 + 3, so it is 3 days after Sunday: Wednesday.",
      hi: "1 January se 1 March tak 31 + 28 = 59 din hote hain. 59 = 56 + 3, yaani Ravivaar ke 3 din baad: Budhvaar.",
    },
  },
  {
    id: "calendar-05", section: "reasoning", topic: "calendar", level: 2,
    en: "Today is Wednesday. What day was it 100 days ago?",
    hi: "Aaj Budhvaar hai. 100 din pehle (beeta hua) kaun sa din tha?",
    options: [{ en: "Monday", hi: "Somvaar" }, { en: "Tuesday", hi: "Mangalvaar" }, { en: "Sunday", hi: "Ravivaar" }, { en: "Friday", hi: "Shukravaar" }],
    answer: 0,
    solution: {
      en: "100 = 98 + 2, and 98 days is exactly 14 weeks. So it is the same as 2 days before Wednesday: Monday.",
      hi: "100 = 98 + 2, aur 98 din poore 14 hafte hote hain. Isliye ye Budhvaar se 2 din pehle jaisa hi hai: Somvaar.",
    },
  },
  {
    id: "calendar-06", section: "reasoning", topic: "calendar", level: 2,
    en: "The day before yesterday was Saturday. What day will it be 3 days from today?",
    hi: "Beeta hua parson Shanivaar tha. Aaj se 3 din baad (aage) kaun sa din hoga?",
    options: [{ en: "Tuesday", hi: "Mangalvaar" }, { en: "Wednesday", hi: "Budhvaar" }, { en: "Thursday", hi: "Guruvaar" }, { en: "Friday", hi: "Shukravaar" }],
    answer: 2,
    solution: {
      en: "The day before yesterday was Saturday, so yesterday was Sunday and today is Monday. 3 days after Monday is Thursday.",
      hi: "Beeta hua parson Shanivaar tha, to beeta hua kal Ravivaar tha aur aaj Somvaar hai. Somvaar ke 3 din baad Guruvaar hota hai.",
    },
  },
  {
    id: "calendar-07", section: "reasoning", topic: "calendar", level: 3,
    en: "15 August 2025 was a Friday. What day will 15 August 2028 be? (2028 is a leap year.)",
    hi: "15 August 2025 ko Shukravaar tha. 15 August 2028 ko kaun sa din hoga? (2028 leap year hai.)",
    options: [{ en: "Monday", hi: "Somvaar" }, { en: "Tuesday", hi: "Mangalvaar" }, { en: "Wednesday", hi: "Budhvaar" }, { en: "Sunday", hi: "Ravivaar" }],
    answer: 1,
    solution: {
      en: "A normal year of 365 days moves the day by 1. The three years from Aug 2025 to Aug 2028 add 1 + 1 + 2 = 4 days, the last year adds 2 because 29 Feb 2028 falls inside it. Friday + 4 = Tuesday.",
      hi: "365 din ka normal saal din ko 1 aage khisakata hai. August 2025 se August 2028 tak ke teen saalon mein 1 + 1 + 2 = 4 din jud jaate hain, aakhri saal mein 2 judte hain kyunki 29 Feb 2028 uske beech mein aati hai. Shukravaar + 4 = Mangalvaar.",
    },
  },
  {
    id: "calendar-08", section: "reasoning", topic: "calendar", level: 3,
    en: "In a leap year, 1 March is a Friday. What day is 1 January of that year?",
    hi: "Ek leap year mein 1 March ko Shukravaar hai. Usi saal 1 January ko kaun sa din hoga?",
    options: [{ en: "Sunday", hi: "Ravivaar" }, { en: "Tuesday", hi: "Mangalvaar" }, { en: "Saturday", hi: "Shanivaar" }, { en: "Monday", hi: "Somvaar" }],
    answer: 3,
    solution: {
      en: "In a leap year, January has 31 days and February has 29, so 1 Jan to 1 Mar is 60 days. 60 = 56 + 4, so 1 Jan is 4 days before Friday: Monday.",
      hi: "Leap year mein January ke 31 aur February ke 29 din hote hain, yaani 1 January se 1 March tak 60 din. 60 = 56 + 4, isliye 1 January Shukravaar se 4 din pehle hai: Somvaar.",
    },
  },

  // ---------- blood_relations ----------
  {
    id: "blood_relations-01", section: "reasoning", topic: "blood_relations", level: 1,
    en: "Asha is the daughter of Mohan. Mohan is the son of Kamla. How is Kamla related to Asha?",
    hi: "Asha Mohan ki beti hai. Mohan Kamla ka beta hai. Kamla Asha ki kya lagti hai?",
    options: [
      { en: "Grandmother (father's mother)", hi: "Dadi (pita ki maa)" },
      { en: "Mother", hi: "Maa" },
      { en: "Aunt (father's sister)", hi: "Bua (pita ki behen)" },
      { en: "Sister", hi: "Behen" },
    ],
    answer: 0,
    solution: {
      en: "Mohan is Asha's father, and Kamla is Mohan's mother. So Kamla is Asha's father's mother: her grandmother.",
      hi: "Mohan Asha ka pita hai, aur Kamla Mohan ki maa hai. Isliye Kamla Asha ke pita ki maa hai, yaani dadi.",
    },
  },
  {
    id: "blood_relations-02", section: "reasoning", topic: "blood_relations", level: 1,
    en: "Suresh is the brother of Geeta. Geeta is the mother of Ravi. How is Suresh related to Ravi?",
    hi: "Suresh Geeta ka bhai hai. Geeta Ravi ki maa hai. Suresh Ravi ka kya lagta hai?",
    options: [
      { en: "Father", hi: "Pita" },
      { en: "Paternal uncle (father's brother)", hi: "Chacha (pita ka bhai)" },
      { en: "Maternal uncle (mother's brother)", hi: "Mama (maa ka bhai)" },
      { en: "Brother", hi: "Bhai" },
    ],
    answer: 2,
    solution: {
      en: "Geeta is Ravi's mother, so her brother Suresh is Ravi's mother's brother: a maternal uncle.",
      hi: "Geeta Ravi ki maa hai, isliye uska bhai Suresh Ravi ki maa ka bhai hai, yaani mama.",
    },
  },
  {
    id: "blood_relations-03", section: "reasoning", topic: "blood_relations", level: 1,
    en: "Sarla is the mother of Rahul's mother. How is Sarla related to Rahul?",
    hi: "Sarla Rahul ki maa ki maa hai. Sarla Rahul ki kya lagti hai?",
    options: [
      { en: "Grandmother (father's mother)", hi: "Dadi (pita ki maa)" },
      { en: "Mother", hi: "Maa" },
      { en: "Aunt (mother's sister)", hi: "Mausi (maa ki behen)" },
      { en: "Grandmother (mother's mother)", hi: "Nani (maa ki maa)" },
    ],
    answer: 3,
    solution: {
      en: "Sarla is the mother of Rahul's mother, so she is his mother's mother.",
      hi: "Sarla Rahul ki maa ki maa hai, yaani nani.",
    },
  },
  {
    id: "blood_relations-04", section: "reasoning", topic: "blood_relations", level: 2,
    en: "A is the brother of B. B is the sister of C. C is the father of D. How is A related to D?",
    hi: "A, B ka bhai hai. B, C ki behen hai. C, D ka pita hai. A, D ka kya lagta hai?",
    options: [
      { en: "Father", hi: "Pita" },
      { en: "Paternal uncle (father's brother)", hi: "Chacha / Tau (pita ka bhai)" },
      { en: "Maternal uncle (mother's brother)", hi: "Mama (maa ka bhai)" },
      { en: "Grandfather", hi: "Dada" },
    ],
    answer: 1,
    solution: {
      en: "A and B are brother and sister, and B and C are brother and sister, so A is C's brother. C is D's father, so A is D's father's brother.",
      hi: "A aur B bhai-behen hain, aur B aur C bhai-behen hain, isliye A, C ka bhai hai. C, D ka pita hai, isliye A, D ke pita ka bhai hai.",
    },
  },
  {
    id: "blood_relations-05", section: "reasoning", topic: "blood_relations", level: 2,
    en: "Pointing to a man, Sunil says: “He is the son of my father's only sister.” How is the man related to Sunil?",
    hi: "Ek aadmi ki taraf ishaara karke Sunil kehta hai: “Ye mere pita ki iklauti behen ka beta hai.” Wo aadmi Sunil ka kya lagta hai?",
    options: [
      { en: "Brother", hi: "Bhai" },
      { en: "Maternal uncle (mother's brother)", hi: "Mama (maa ka bhai)" },
      { en: "Nephew (sister's son)", hi: "Bhanja (behen ka beta)" },
      { en: "Cousin (son of father's sister)", hi: "Phuphera bhai (bua ka beta)" },
    ],
    answer: 3,
    solution: {
      en: "Sunil's father's sister is Sunil's aunt (bua). Her son is the son of Sunil's bua, so he is Sunil's cousin.",
      hi: "Sunil ke pita ki behen Sunil ki bua hai. Uska beta Sunil ki bua ka beta hai, yaani phuphera bhai.",
    },
  },
  {
    id: "blood_relations-06", section: "reasoning", topic: "blood_relations", level: 2,
    en: "Meena is the wife of Raj. Raj is the son of Hari. Hari has only one daughter, Lata. How is Lata related to Meena?",
    hi: "Meena Raj ki patni hai. Raj Hari ka beta hai. Hari ki sirf ek beti hai, Lata. Lata Meena ki kya lagti hai?",
    options: [
      { en: "Mother-in-law", hi: "Saas" },
      { en: "Sister-in-law (husband's sister)", hi: "Nanad (pati ki behen)" },
      { en: "Daughter", hi: "Beti" },
      { en: "Sister", hi: "Behen" },
    ],
    answer: 1,
    solution: {
      en: "Raj and Lata are both children of Hari, so Lata is Raj's sister. Raj is Meena's husband, so Lata is her husband's sister.",
      hi: "Raj aur Lata dono Hari ki santaan hain, isliye Lata Raj ki behen hai. Raj Meena ka pati hai, isliye Lata uske pati ki behen yaani nanad hai.",
    },
  },
  {
    id: "blood_relations-07", section: "reasoning", topic: "blood_relations", level: 3,
    en: "P is the mother of Q. Q is the sister of R. R is the father of S. T is the brother of S. How is P related to T?",
    hi: "P, Q ki maa hai. Q, R ki behen hai. R, S ka pita hai. T, S ka bhai hai. P, T ki kya lagti hai?",
    options: [
      { en: "Grandmother (father's mother)", hi: "Dadi (pita ki maa)" },
      { en: "Mother", hi: "Maa" },
      { en: "Grandmother (mother's mother)", hi: "Nani (maa ki maa)" },
      { en: "Aunt (father's sister)", hi: "Bua (pita ki behen)" },
    ],
    answer: 0,
    solution: {
      en: "Q is R's sister, so P (Q's mother) is also R's mother. R is the father of S, and T is S's brother, so R is also T's father. So P is T's father's mother.",
      hi: "Q, R ki behen hai, isliye P (Q ki maa) R ki bhi maa hai. R, S ka pita hai aur T, S ka bhai hai, isliye R, T ka bhi pita hai. Yaani P, T ke pita ki maa hai, dadi.",
    },
  },
  {
    id: "blood_relations-08", section: "reasoning", topic: "blood_relations", level: 3,
    en: "Pointing to a girl, Dev says: “She is the daughter of the only son of my mother's father.” How is the girl related to Dev?",
    hi: "Ek ladki ki taraf ishaara karke Dev kehta hai: “Ye mere nana ke iklaute bete ki beti hai.” Wo ladki Dev ki kya lagti hai?",
    options: [
      { en: "Sister", hi: "Behen" },
      { en: "Niece (brother's daughter)", hi: "Bhatiji (bhai ki beti)" },
      { en: "Cousin (daughter of mother's brother)", hi: "Mameri behen (mama ki beti)" },
      { en: "Aunt (father's sister)", hi: "Bua (pita ki behen)" },
    ],
    answer: 2,
    solution: {
      en: "Dev's mother's father is his nana. The nana's only son is Dev's mother's brother, Dev's mama. The mama's daughter is Dev's cousin.",
      hi: "Dev ke nana uski maa ke pita hain. Nana ka iklauta beta Dev ki maa ka bhai, yaani Dev ka mama hai. Mama ki beti Dev ki mameri behen hai.",
    },
  },

  // ---------- directions ----------
  {
    id: "directions-01", section: "reasoning", topic: "directions", level: 1,
    en: "Sita is facing east. She turns to her left. Which direction is she facing now?",
    hi: "Sita east ki taraf muh karke khadi hai. Wo apne left mudti hai. Ab uska muh kis direction mein hai?",
    options: [{ en: "South", hi: "South" }, { en: "East", hi: "East" }, { en: "North", hi: "North" }, { en: "West", hi: "West" }],
    answer: 2,
    solution: {
      en: "Facing east, her left side is north. So she now faces north.",
      hi: "East ki taraf muh ho to left hand north ki taraf hota hai. Isliye ab uska muh north ki taraf hai.",
    },
  },
  {
    id: "directions-02", section: "reasoning", topic: "directions", level: 1,
    en: "Ankit is facing west. He turns half a circle (180°). Which direction is he facing now?",
    hi: "Ankit west ki taraf muh karke khada hai. Wo aadha chakkar (180°) ghoomta hai. Ab uska muh kis direction mein hai?",
    options: [{ en: "North", hi: "North" }, { en: "East", hi: "East" }, { en: "South", hi: "South" }, { en: "West", hi: "West" }],
    answer: 1,
    solution: {
      en: "A half circle turns him to face the opposite direction. The opposite of west is east.",
      hi: "Aadha chakkar ghoomne par wo ulti direction mein dekhne lagta hai. West ki ulti direction east hai.",
    },
  },
  {
    id: "directions-03", section: "reasoning", topic: "directions", level: 1,
    en: "In the morning, Rina stands facing the sun. In which direction is her right hand?",
    hi: "Subah Rina sooraj ki taraf muh karke khadi hai. Uska right hand kis direction mein hai?",
    options: [{ en: "South", hi: "South" }, { en: "North", hi: "North" }, { en: "East", hi: "East" }, { en: "West", hi: "West" }],
    answer: 0,
    solution: {
      en: "The sun rises in the east, so she faces east. When you face east, your right hand points south.",
      hi: "Sooraj east mein ugta hai, isliye wo east ki taraf dekh rahi hai. East ki taraf muh ho to right hand south ki taraf hota hai.",
    },
  },
  {
    id: "directions-04", section: "reasoning", topic: "directions", level: 2,
    en: "Mohit walks 6 km east, then turns left and walks 8 km. How far is he from his starting point?",
    hi: "Mohit 6 km east ki taraf chalta hai, phir left mudkar 8 km chalta hai. Wo shuru ki jagah se kitni door hai?",
    options: [{ en: "14 km", hi: "14 km" }, { en: "12 km", hi: "12 km" }, { en: "2 km", hi: "2 km" }, { en: "10 km", hi: "10 km" }],
    answer: 3,
    solution: {
      en: "East 6 km, then left is north 8 km. The two walks meet at a right angle, so the distance is √(6² + 8²) = √100 = 10 km.",
      hi: "East 6 km, phir left yaani north 8 km. Dono raaste right angle par milte hain, isliye doori = √(6² + 8²) = √100 = 10 km.",
    },
  },
  {
    id: "directions-05", section: "reasoning", topic: "directions", level: 2,
    en: "Neha faces north. She turns right, then turns left, then turns left again. Which direction is she facing now?",
    hi: "Neha north ki taraf muh karke khadi hai. Wo right mudti hai, phir left mudti hai, phir dobara left mudti hai. Ab uska muh kis direction mein hai?",
    options: [{ en: "North", hi: "North" }, { en: "East", hi: "East" }, { en: "South", hi: "South" }, { en: "West", hi: "West" }],
    answer: 3,
    solution: {
      en: "North, turn right: east. Turn left: north. Turn left again: west.",
      hi: "North, right mudne par: east. Left mudne par: north. Phir left mudne par: west.",
    },
  },
  {
    id: "directions-06", section: "reasoning", topic: "directions", level: 2,
    en: "Gopal walks 8 m west, turns right and walks 5 m, then turns right again and walks 8 m. Where is he now from his starting point?",
    hi: "Gopal 8 meter west ki taraf chalta hai, right mudkar 5 meter chalta hai, phir dobara right mudkar 8 meter chalta hai. Ab wo shuru ki jagah se kahan hai?",
    options: [{ en: "5 m to the north", hi: "5 meter north mein" }, { en: "5 m to the south", hi: "5 meter south mein" }, { en: "13 m to the north", hi: "13 meter north mein" }, { en: "8 m to the west", hi: "8 meter west mein" }],
    answer: 0,
    solution: {
      en: "West 8, then right is north 5, then right again is east 8. The west 8 and east 8 cancel, leaving 5 m to the north.",
      hi: "West 8, phir right yaani north 5, phir right yaani east 8. West ke 8 aur east ke 8 kat jaate hain, bachta hai 5 meter north.",
    },
  },
  {
    id: "directions-07", section: "reasoning", topic: "directions", level: 3,
    en: "Kiran walks 3 km north, then 4 km east, then 6 km south. How far is she from her starting point, and in which direction?",
    hi: "Kiran 3 km north, phir 4 km east, phir 6 km south chalti hai. Wo shuru ki jagah se kitni door aur kis direction mein hai?",
    options: [{ en: "5 km, north-east", hi: "5 km, north-east" }, { en: "5 km, south-east", hi: "5 km, south-east" }, { en: "7 km, south-east", hi: "7 km, south-east" }, { en: "5 km, south-west", hi: "5 km, south-west" }],
    answer: 1,
    solution: {
      en: "North 3 and south 6 leave her 3 km south. She is also 4 km east. So she is 3 south and 4 east of the start: distance √(3² + 4²) = 5 km, towards south-east.",
      hi: "North 3 aur south 6 ke baad wo 3 km south mein hai. Saath hi wo 4 km east mein hai. Yaani shuru se 3 south aur 4 east: doori √(3² + 4²) = 5 km, direction south-east.",
    },
  },
  {
    id: "directions-08", section: "reasoning", topic: "directions", level: 3,
    en: "In the morning, Meena's shadow falls exactly on her right side. Which direction is she facing?",
    hi: "Subah Meena ki parchhai theek uske right side par pad rahi hai. Uska muh kis direction mein hai?",
    options: [{ en: "North", hi: "North" }, { en: "East", hi: "East" }, { en: "South", hi: "South" }, { en: "West", hi: "West" }],
    answer: 2,
    solution: {
      en: "In the morning the sun is in the east, so shadows fall towards the west. West is on her right, so she faces south (facing south, your right hand is to the west).",
      hi: "Subah sooraj east mein hota hai, isliye parchhai west ki taraf padti hai. West uske right mein hai, isliye uska muh south ki taraf hai (south ki taraf muh ho to right hand west mein hota hai).",
    },
  },

  // ---------- ranking ----------
  {
    id: "ranking-01", section: "reasoning", topic: "ranking", level: 1,
    en: "Rohit is taller than Sumit. Sumit is taller than Amit. Deepak is shorter than Amit. Who is the shortest?",
    hi: "Rohit Sumit se lamba hai. Sumit Amit se lamba hai. Deepak Amit se chhota hai. Sabse chhota kaun hai?",
    options: [{ en: "Deepak", hi: "Deepak" }, { en: "Amit", hi: "Amit" }, { en: "Sumit", hi: "Sumit" }, { en: "Rohit", hi: "Rohit" }],
    answer: 0,
    solution: {
      en: "From tallest to shortest: Rohit, Sumit, Amit, Deepak. So Deepak is the shortest.",
      hi: "Sabse lambe se sabse chhote tak: Rohit, Sumit, Amit, Deepak. Isliye Deepak sabse chhota hai.",
    },
  },
  {
    id: "ranking-02", section: "reasoning", topic: "ranking", level: 1,
    en: "Neha is 7th from the top and 12th from the bottom in a class. How many students are in the class?",
    hi: "Neha class mein upar se 7th aur neeche se 12th number par hai. Class mein kul kitne students hain?",
    options: [{ en: "19", hi: "19" }, { en: "20", hi: "20" }, { en: "17", hi: "17" }, { en: "18", hi: "18" }],
    answer: 3,
    solution: {
      en: "Neha is counted in both numbers, so subtract 1: 7 + 12 − 1 = 18.",
      hi: "Neha dono ginti mein aa jaati hai, isliye 1 ghatao: 7 + 12 − 1 = 18.",
    },
  },
  {
    id: "ranking-03", section: "reasoning", topic: "ranking", level: 1,
    en: "In a queue, Mohan is 10th from the front and Sohan is 4th from the front. How many people stand between them?",
    hi: "Ek queue mein Mohan aage se 10th aur Sohan aage se 4th number par hai. Dono ke beech kitne log khade hain?",
    options: [{ en: "6", hi: "6" }, { en: "5", hi: "5" }, { en: "4", hi: "4" }, { en: "7", hi: "7" }],
    answer: 1,
    solution: {
      en: "The people between them are in places 5 to 9. That is 10 − 4 − 1 = 5 people.",
      hi: "Dono ke beech ke log 5th se 9th number par hain. Yaani 10 − 4 − 1 = 5 log.",
    },
  },
  {
    id: "ranking-04", section: "reasoning", topic: "ranking", level: 2,
    en: "Ravi is taller than Sunil. Sunil is taller than Tara. Uday is shorter than Tara. Vimal is taller than Ravi. Who is third tallest of the five?",
    hi: "Ravi Sunil se lamba hai. Sunil Tara se lamba hai. Uday Tara se chhota hai. Vimal Ravi se lamba hai. In paanchon mein teesra sabse lamba kaun hai?",
    options: [{ en: "Ravi", hi: "Ravi" }, { en: "Tara", hi: "Tara" }, { en: "Sunil", hi: "Sunil" }, { en: "Uday", hi: "Uday" }],
    answer: 2,
    solution: {
      en: "From tallest: Vimal, Ravi, Sunil, Tara, Uday. The third tallest is Sunil.",
      hi: "Sabse lambe se shuru karo: Vimal, Ravi, Sunil, Tara, Uday. Teesra sabse lamba Sunil hai.",
    },
  },
  {
    id: "ranking-05", section: "reasoning", topic: "ranking", level: 2,
    en: "In a row, Anita is 9th from the left. Binita is to the right of Anita, with 5 people between them. Binita is 12th from the right end. How many people are in the row?",
    hi: "Ek row mein Anita left se 9th number par hai. Binita Anita ke right mein hai, aur dono ke beech 5 log hain. Binita right end se 12th number par hai. Row mein kul kitne log hain?",
    options: [{ en: "25", hi: "25" }, { en: "26", hi: "26" }, { en: "27", hi: "27" }, { en: "28", hi: "28" }],
    answer: 1,
    solution: {
      en: "Binita is 5 + 1 = 6 places to the right of Anita, so she is 9 + 6 = 15th from the left. She is also 12th from the right, so the row has 15 + 12 − 1 = 26 people.",
      hi: "Binita Anita se 5 + 1 = 6 jagah right mein hai, isliye wo left se 9 + 6 = 15th hai. Wo right se 12th bhi hai, isliye row mein 15 + 12 − 1 = 26 log hain.",
    },
  },
  {
    id: "ranking-06", section: "reasoning", topic: "ranking", level: 2,
    en: "Five students scored different marks. Arun scored more than Bina but less than Charu. Dinesh scored less than Bina. Esha scored more than Charu. Who scored the lowest?",
    hi: "Paanch students ke marks alag-alag hain. Arun ke marks Bina se zyada par Charu se kam hain. Dinesh ke marks Bina se kam hain. Esha ke marks Charu se zyada hain. Sabse kam marks kiske hain?",
    options: [{ en: "Bina", hi: "Bina" }, { en: "Arun", hi: "Arun" }, { en: "Charu", hi: "Charu" }, { en: "Dinesh", hi: "Dinesh" }],
    answer: 3,
    solution: {
      en: "From highest: Esha, Charu, Arun, Bina, Dinesh. Dinesh scored the lowest.",
      hi: "Sabse zyada se shuru karo: Esha, Charu, Arun, Bina, Dinesh. Sabse kam marks Dinesh ke hain.",
    },
  },
  {
    id: "ranking-07", section: "reasoning", topic: "ranking", level: 3,
    en: "In a row, Kunal is 11th from the left and Lalit is 14th from the right. They exchange places, and now Kunal is 18th from the left. How many people are in the row?",
    hi: "Ek row mein Kunal left se 11th aur Lalit right se 14th number par hai. Dono jagah badal lete hain, aur ab Kunal left se 18th number par hai. Row mein kul kitne log hain?",
    options: [{ en: "29", hi: "29" }, { en: "30", hi: "30" }, { en: "31", hi: "31" }, { en: "32", hi: "32" }],
    answer: 2,
    solution: {
      en: "Kunal now stands where Lalit stood before. That place is 18th from the left and 14th from the right. So the row has 18 + 14 − 1 = 31 people.",
      hi: "Kunal ab usi jagah khada hai jahan pehle Lalit khada tha. Wo jagah left se 18th aur right se 14th hai. Isliye row mein 18 + 14 − 1 = 31 log hain.",
    },
  },
  {
    id: "ranking-08", section: "reasoning", topic: "ranking", level: 3,
    en: "Six friends differ in height. Dev is taller than Gita. Hari is taller than Dev but shorter than Kiran. Gita is taller than Ishaan. Jaya is shorter than Ishaan. Who is third from the shortest?",
    hi: "Chhah doston ki height alag-alag hai. Dev Gita se lamba hai. Hari Dev se lamba hai par Kiran se chhota hai. Gita Ishaan se lambi hai. Jaya Ishaan se chhoti hai. Sabse chhote se ginne par teesra kaun hai?",
    options: [{ en: "Gita", hi: "Gita" }, { en: "Dev", hi: "Dev" }, { en: "Ishaan", hi: "Ishaan" }, { en: "Hari", hi: "Hari" }],
    answer: 0,
    solution: {
      en: "From tallest: Kiran, Hari, Dev, Gita, Ishaan, Jaya. From the shortest end: Jaya, Ishaan, Gita. The third from the shortest is Gita.",
      hi: "Sabse lambe se shuru karo: Kiran, Hari, Dev, Gita, Ishaan, Jaya. Sabse chhote end se: Jaya, Ishaan, Gita. Sabse chhote se teesri Gita hai.",
    },
  },

  // ---------- seating ----------
  {
    id: "seating-01", section: "reasoning", topic: "seating", level: 1,
    en: "Four friends P, Q, R and S sit in a row facing north. P sits at the left end. S sits at the right end. Q sits next to P. Who sits second from the right end?",
    hi: "Chaar dost P, Q, R aur S north ki taraf muh karke ek row mein baithe hain. P left end par hai. S right end par hai. Q, P ke bagal mein baitha hai. Right end se doosre number par kaun baitha hai?",
    options: [{ en: "Q", hi: "Q" }, { en: "R", hi: "R" }, { en: "S", hi: "S" }, { en: "P", hi: "P" }],
    answer: 1,
    solution: {
      en: "Seats 1 to 4 from the left: P is 1, S is 4, Q is next to P so Q is 2. R takes seat 3, which is second from the right end.",
      hi: "Left se seat 1 se 4: P seat 1, S seat 4, Q, P ke bagal mein hai to Q seat 2 par hai. R seat 3 par hai, jo right end se doosri seat hai.",
    },
  },
  {
    id: "seating-02", section: "reasoning", topic: "seating", level: 1,
    en: "Anil, Bhavna, Chetan and Deepa sit in a row facing north. Deepa is at the left end. Bhavna is at the right end. Anil sits next to Bhavna. Who sits second from the left?",
    hi: "Anil, Bhavna, Chetan aur Deepa north ki taraf muh karke ek row mein baithe hain. Deepa left end par hai. Bhavna right end par hai. Anil, Bhavna ke bagal mein baitha hai. Left se doosre number par kaun baitha hai?",
    options: [{ en: "Anil", hi: "Anil" }, { en: "Bhavna", hi: "Bhavna" }, { en: "Chetan", hi: "Chetan" }, { en: "Deepa", hi: "Deepa" }],
    answer: 2,
    solution: {
      en: "Deepa is seat 1 and Bhavna is seat 4. Anil is next to Bhavna, so Anil is seat 3. Chetan is left with seat 2.",
      hi: "Deepa seat 1 aur Bhavna seat 4 par hai. Anil, Bhavna ke bagal mein hai, to Anil seat 3 par hai. Chetan ke liye seat 2 bachti hai.",
    },
  },
  {
    id: "seating-03", section: "reasoning", topic: "seating", level: 1,
    en: "Mohan, Naveen, Om, Pooja and Rani sit in a row facing north. Mohan is at the left end. Naveen is at the right end. Om sits in the middle. Rani sits immediately to the left of Om. Who sits immediately to the right of Om?",
    hi: "Mohan, Naveen, Om, Pooja aur Rani north ki taraf muh karke ek row mein baithe hain. Mohan left end par hai. Naveen right end par hai. Om beech mein baitha hai. Rani, Om ke theek left mein baithi hai. Om ke theek right mein kaun baitha hai?",
    options: [{ en: "Naveen", hi: "Naveen" }, { en: "Rani", hi: "Rani" }, { en: "Mohan", hi: "Mohan" }, { en: "Pooja", hi: "Pooja" }],
    answer: 3,
    solution: {
      en: "Seats 1 to 5 from the left: Mohan is 1, Om is 3, Naveen is 5, Rani is 2. Pooja takes seat 4, just right of Om.",
      hi: "Left se seat 1 se 5: Mohan seat 1, Om seat 3, Naveen seat 5, Rani seat 2. Pooja seat 4 par hai, yaani Om ke theek right mein.",
    },
  },
  {
    id: "seating-04", section: "reasoning", topic: "seating", level: 2,
    en: "Arun, Bela, Chitra, Dinesh and Esha sit in a row facing north. Arun is at the left end. Dinesh is at the right end. Chitra sits in the middle. Bela does not sit next to Arun. Who sits immediately to the right of Chitra?",
    hi: "Arun, Bela, Chitra, Dinesh aur Esha north ki taraf muh karke ek row mein baithe hain. Arun left end par hai. Dinesh right end par hai. Chitra beech mein baithi hai. Bela, Arun ke bagal mein nahi baithi hai. Chitra ke theek right mein kaun baitha hai?",
    options: [{ en: "Bela", hi: "Bela" }, { en: "Esha", hi: "Esha" }, { en: "Arun", hi: "Arun" }, { en: "Dinesh", hi: "Dinesh" }],
    answer: 0,
    solution: {
      en: "Arun is seat 1, Chitra is seat 3, Dinesh is seat 5. Bela and Esha take seats 2 and 4. Seat 2 is next to Arun, so Bela is not there: Bela is seat 4, just right of Chitra.",
      hi: "Arun seat 1, Chitra seat 3, Dinesh seat 5 par hai. Bela aur Esha seat 2 aur 4 par baithengi. Seat 2 Arun ke bagal mein hai, isliye Bela wahan nahi hai: Bela seat 4 par hai, yaani Chitra ke theek right mein.",
    },
  },
  {
    id: "seating-05", section: "reasoning", topic: "seating", level: 2,
    en: "Farhan, Geeta, Harsh, Isha, Jatin and Kavya sit in a row facing north. Farhan is at the right end. Harsh sits immediately to the left of Farhan. Geeta is third from the left. Kavya sits immediately to the left of Geeta. Isha is at the left end. Who sits between Geeta and Harsh?",
    hi: "Farhan, Geeta, Harsh, Isha, Jatin aur Kavya north ki taraf muh karke ek row mein baithe hain. Farhan right end par hai. Harsh, Farhan ke theek left mein baitha hai. Geeta left se teesre number par hai. Kavya, Geeta ke theek left mein baithi hai. Isha left end par hai. Geeta aur Harsh ke beech kaun baitha hai?",
    options: [{ en: "Jatin", hi: "Jatin" }, { en: "Kavya", hi: "Kavya" }, { en: "Isha", hi: "Isha" }, { en: "Farhan", hi: "Farhan" }],
    answer: 0,
    solution: {
      en: "Seats 1 to 6 from the left: Isha 1, Kavya 2, Geeta 3, Farhan 6, Harsh 5. Jatin is left with seat 4, between Geeta and Harsh.",
      hi: "Left se seat 1 se 6: Isha 1, Kavya 2, Geeta 3, Farhan 6, Harsh 5. Jatin ke liye seat 4 bachti hai, jo Geeta aur Harsh ke beech hai.",
    },
  },
  {
    id: "seating-06", section: "reasoning", topic: "seating", level: 2,
    en: "Mohan, Nisha, Omkar, Pinky and Qadir sit in a row facing north. Pinky is at the right end. Exactly one person sits between Nisha and Pinky. Omkar sits immediately to the left of Nisha. Qadir does not sit at the left end. Who sits at the left end?",
    hi: "Mohan, Nisha, Omkar, Pinky aur Qadir north ki taraf muh karke ek row mein baithe hain. Pinky right end par hai. Nisha aur Pinky ke beech theek ek vyakti baitha hai. Omkar, Nisha ke theek left mein baitha hai. Qadir left end par nahi baitha hai. Left end par kaun baitha hai?",
    options: [{ en: "Nisha", hi: "Nisha" }, { en: "Omkar", hi: "Omkar" }, { en: "Mohan", hi: "Mohan" }, { en: "Qadir", hi: "Qadir" }],
    answer: 2,
    solution: {
      en: "Pinky is seat 5. One person between Nisha and Pinky puts Nisha in seat 3, and Omkar in seat 2. Mohan and Qadir take seats 1 and 4. Qadir is not at the left end, so Mohan is seat 1.",
      hi: "Pinky seat 5 par hai. Nisha aur Pinky ke beech ek vyakti hai, to Nisha seat 3 par aur Omkar seat 2 par hai. Mohan aur Qadir seat 1 aur 4 par baithenge. Qadir left end par nahi hai, isliye Mohan seat 1 par hai.",
    },
  },
  {
    id: "seating-07", section: "reasoning", topic: "seating", level: 3,
    en: "Ajay, Bina, Chirag, Dolly, Eshan and Farida sit in a row facing north. Bina is second from the right end. Ajay sits at one of the two ends. Exactly two people sit between Chirag and Bina, and Chirag is to the left of Bina. Dolly sits immediately to the right of Chirag. Eshan does not sit next to Bina. Who sits immediately to the left of Bina?",
    hi: "Ajay, Bina, Chirag, Dolly, Eshan aur Farida north ki taraf muh karke ek row mein baithe hain. Bina right end se doosre number par hai. Ajay dono ends mein se kisi ek par baitha hai. Chirag aur Bina ke beech theek do log baithe hain, aur Chirag, Bina ke left mein hai. Dolly, Chirag ke theek right mein baithi hai. Eshan, Bina ke bagal mein nahi baitha hai. Bina ke theek left mein kaun baitha hai?",
    options: [{ en: "Dolly", hi: "Dolly" }, { en: "Farida", hi: "Farida" }, { en: "Eshan", hi: "Eshan" }, { en: "Chirag", hi: "Chirag" }],
    answer: 1,
    solution: {
      en: "Bina is seat 5. Two people between Chirag and Bina puts Chirag in seat 2, so Dolly is seat 3. Seats 1, 4 and 6 are left for Ajay, Eshan and Farida. Eshan is not next to Bina, so he is not in 4 or 6: Eshan is seat 1. Ajay must be at an end, so Ajay is seat 6 and Farida is seat 4, just left of Bina.",
      hi: "Bina seat 5 par hai. Chirag aur Bina ke beech do log hain, to Chirag seat 2 par hai aur Dolly seat 3 par. Ajay, Eshan aur Farida ke liye seat 1, 4 aur 6 bachti hain. Eshan Bina ke bagal mein nahi hai, isliye wo 4 ya 6 par nahi hai: Eshan seat 1 par hai. Ajay ko kisi end par hona hai, isliye Ajay seat 6 par aur Farida seat 4 par hai, yaani Bina ke theek left mein.",
    },
  },
  {
    id: "seating-08", section: "reasoning", topic: "seating", level: 3,
    en: "Gauri, Hemant, Indu, Jeet and Kabir sit in a row facing north. Indu is at the left end. Jeet is at the right end. Gauri sits somewhere to the right of Kabir. Hemant sits next to Kabir. Hemant does not sit next to Indu. Who sits in the middle?",
    hi: "Gauri, Hemant, Indu, Jeet aur Kabir north ki taraf muh karke ek row mein baithe hain. Indu left end par hai. Jeet right end par hai. Gauri, Kabir ke right mein kisi jagah baithi hai. Hemant, Kabir ke bagal mein baitha hai. Hemant, Indu ke bagal mein nahi baitha hai. Beech mein kaun baitha hai?",
    options: [{ en: "Gauri", hi: "Gauri" }, { en: "Kabir", hi: "Kabir" }, { en: "Indu", hi: "Indu" }, { en: "Hemant", hi: "Hemant" }],
    answer: 3,
    solution: {
      en: "Indu is seat 1 and Jeet is seat 5, so Gauri, Hemant and Kabir fill seats 2, 3, 4. Hemant is not next to Indu, so he is not seat 2. Hemant must be next to Kabir, and Kabir must be left of Gauri. Only Kabir 2, Hemant 3, Gauri 4 works. Hemant is in the middle.",
      hi: "Indu seat 1 par aur Jeet seat 5 par hai, isliye Gauri, Hemant aur Kabir seat 2, 3, 4 par hain. Hemant Indu ke bagal mein nahi hai, to wo seat 2 par nahi hai. Hemant, Kabir ke bagal mein hona chahiye aur Kabir, Gauri ke left mein. Sirf Kabir 2, Hemant 3, Gauri 4 hi theek baithta hai. Beech mein Hemant hai.",
    },
  },

  // ---------- syllogism ----------
  {
    id: "syllogism-01", section: "reasoning", topic: "syllogism", level: 1,
    en: "Statements: All dogs are animals. All animals are living things. Which conclusion definitely follows?",
    hi: "Statements: Saare kutte janwar hain. Saare janwar jeevit praani hain. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "All animals are dogs", hi: "Saare janwar kutte hain" },
      { en: "All living things are animals", hi: "Saare jeevit praani janwar hain" },
      { en: "No dog is a living thing", hi: "Koi kutta jeevit praani nahi hai" },
      { en: "All dogs are living things", hi: "Saare kutte jeevit praani hain" },
    ],
    answer: 3,
    solution: {
      en: "Dogs are inside animals, and animals are inside living things, so dogs are inside living things. The first two options are the statements turned around, which is not allowed. The third contradicts the result.",
      hi: "Kutte janwaron ke andar hain, aur janwar jeevit praaniyon ke andar hain, isliye kutte jeevit praaniyon ke andar hain. Pehle do options statements ko ulta karke bane hain, jo sahi nahi hai. Teesra option is result ke ulta hai.",
    },
  },
  {
    id: "syllogism-02", section: "reasoning", topic: "syllogism", level: 1,
    en: "Statements: All pens are tools. No tool is a toy. Which conclusion definitely follows?",
    hi: "Statements: Saare pen tools hain. Koi tool toy nahi hai. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "No pen is a toy", hi: "Koi pen toy nahi hai" },
      { en: "Some pens are toys", hi: "Kuch pen toys hain" },
      { en: "All tools are pens", hi: "Saare tools pen hain" },
      { en: "Some toys are tools", hi: "Kuch toys tools hain" },
    ],
    answer: 0,
    solution: {
      en: "Every pen is a tool, and no tool is a toy, so no pen can be a toy. “Some pens are toys” and “Some toys are tools” both contradict the second statement. “All tools are pens” is not stated anywhere.",
      hi: "Har pen tool hai, aur koi tool toy nahi hai, isliye koi pen toy nahi ho sakta. “Kuch pen toys hain” aur “Kuch toys tools hain” dono doosre statement ke ulta hain. “Saare tools pen hain” kahin kaha hi nahi gaya.",
    },
  },
  {
    id: "syllogism-03", section: "reasoning", topic: "syllogism", level: 1,
    en: "Statements: Some managers are engineers. All engineers are graduates. Which conclusion definitely follows?",
    hi: "Statements: Kuch managers engineers hain. Saare engineers graduates hain. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "All managers are graduates", hi: "Saare managers graduates hain" },
      { en: "Some managers are graduates", hi: "Kuch managers graduates hain" },
      { en: "All graduates are engineers", hi: "Saare graduates engineers hain" },
      { en: "No manager is a graduate", hi: "Koi manager graduate nahi hai" },
    ],
    answer: 1,
    solution: {
      en: "The managers who are engineers are graduates too, so some managers are graduates. We know nothing about the other managers, so “all managers” is not certain. “All graduates are engineers” turns the second statement around.",
      hi: "Jo managers engineers hain wo graduates bhi hain, isliye kuch managers graduates hain. Baaki managers ke baare mein humein kuch nahi pata, isliye “saare managers” pakka nahi hai. “Saare graduates engineers hain” doosre statement ko ulta kar deta hai.",
    },
  },
  {
    id: "syllogism-04", section: "reasoning", topic: "syllogism", level: 2,
    en: "Statements: No teacher is a student. Some students are players. Which conclusion definitely follows?",
    hi: "Statements: Koi teacher student nahi hai. Kuch students players hain. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "Some players are teachers", hi: "Kuch players teachers hain" },
      { en: "No player is a student", hi: "Koi player student nahi hai" },
      { en: "Some players are not teachers", hi: "Kuch players teachers nahi hain" },
      { en: "All players are students", hi: "Saare players students hain" },
    ],
    answer: 2,
    solution: {
      en: "The players who are students cannot be teachers, because no teacher is a student. So some players are not teachers. “Some players are teachers” is not stated, “No player is a student” contradicts statement 2, and “All players are students” is not certain.",
      hi: "Jo players students hain wo teachers nahi ho sakte, kyunki koi teacher student nahi hai. Isliye kuch players teachers nahi hain. “Kuch players teachers hain” kahin nahi kaha gaya, “Koi player student nahi hai” statement 2 ke ulta hai, aur “Saare players students hain” pakka nahi hai.",
    },
  },
  {
    id: "syllogism-05", section: "reasoning", topic: "syllogism", level: 2,
    en: "Statements: No bank is a school. All schools are buildings. (There is at least one school.) Which conclusion definitely follows?",
    hi: "Statements: Koi bank school nahi hai. Saare schools buildings hain. (Kam se kam ek school hai.) Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "All buildings are schools", hi: "Saari buildings schools hain" },
      { en: "No building is a bank", hi: "Koi building bank nahi hai" },
      { en: "Some buildings are not banks", hi: "Kuch buildings bank nahi hain" },
      { en: "Some banks are schools", hi: "Kuch banks schools hain" },
    ],
    answer: 2,
    solution: {
      en: "Schools are buildings, and no school is a bank, so those buildings are not banks. Some buildings are not banks. “No building is a bank” is too strong, since other buildings may be banks. “All buildings are schools” turns the second statement around, and “Some banks are schools” contradicts the first.",
      hi: "Schools buildings hain, aur koi school bank nahi hai, isliye wo buildings bank nahi hain. Kuch buildings bank nahi hain. “Koi building bank nahi hai” zarurat se zyada keh deta hai, kyunki doosri buildings bank ho sakti hain. “Saari buildings schools hain” doosre statement ko ulta kar deta hai, aur “Kuch banks schools hain” pehle statement ke ulta hai.",
    },
  },
  {
    id: "syllogism-06", section: "reasoning", topic: "syllogism", level: 2,
    en: "Statements: All buses are vehicles. Some vehicles are red. All red things are costly. Which conclusion definitely follows?",
    hi: "Statements: Saari buses vehicles hain. Kuch vehicles red hain. Saari red cheezein mehngi hain. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "All buses are costly", hi: "Saari buses mehngi hain" },
      { en: "Some vehicles are costly", hi: "Kuch vehicles mehngi hain" },
      { en: "Some buses are red", hi: "Kuch buses red hain" },
      { en: "No bus is costly", hi: "Koi bus mehngi nahi hai" },
    ],
    answer: 1,
    solution: {
      en: "The vehicles that are red are costly, so some vehicles are costly. The red vehicles may or may not be buses, so the other three options are not certain.",
      hi: "Jo vehicles red hain wo mehngi hain, isliye kuch vehicles mehngi hain. Red vehicles buses ho bhi sakti hain aur nahi bhi, isliye baaki teeno options pakke nahi hain.",
    },
  },
  {
    id: "syllogism-07", section: "reasoning", topic: "syllogism", level: 3,
    en: "Statements: No tablet is a phone. All devices in Room 5 are phones. Which conclusion definitely follows?",
    hi: "Statements: Koi tablet phone nahi hai. Room 5 ke saare devices phones hain. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "No device in Room 5 is a tablet", hi: "Room 5 ka koi device tablet nahi hai" },
      { en: "All phones are in Room 5", hi: "Saare phones Room 5 mein hain" },
      { en: "Some tablets are in Room 5", hi: "Kuch tablets Room 5 mein hain" },
      { en: "Some phones are tablets", hi: "Kuch phones tablets hain" },
    ],
    answer: 0,
    solution: {
      en: "Every device in Room 5 is a phone, and no phone is a tablet, so no device in Room 5 is a tablet. “Some tablets are in Room 5” and “Some phones are tablets” contradict statement 1. “All phones are in Room 5” turns statement 2 around.",
      hi: "Room 5 ka har device phone hai, aur koi phone tablet nahi hai, isliye Room 5 ka koi device tablet nahi hai. “Kuch tablets Room 5 mein hain” aur “Kuch phones tablets hain” statement 1 ke ulta hain. “Saare phones Room 5 mein hain” statement 2 ko ulta kar deta hai.",
    },
  },
  {
    id: "syllogism-08", section: "reasoning", topic: "syllogism", level: 3,
    en: "Statements: Some clerks are cashiers. All cashiers are trained. No trained person is on leave. Which conclusion definitely follows?",
    hi: "Statements: Kuch clerks cashiers hain. Saare cashiers trained hain. Koi trained vyakti leave par nahi hai. Kaun sa conclusion pakka sahi hai?",
    options: [
      { en: "All clerks are trained", hi: "Saare clerks trained hain" },
      { en: "Some cashiers are on leave", hi: "Kuch cashiers leave par hain" },
      { en: "No clerk is on leave", hi: "Koi clerk leave par nahi hai" },
      { en: "Some clerks are not on leave", hi: "Kuch clerks leave par nahi hain" },
    ],
    answer: 3,
    solution: {
      en: "The clerks who are cashiers are trained, and trained people are not on leave. So those clerks are not on leave. “All clerks” and “No clerk” go beyond the clerks who are cashiers, and “Some cashiers are on leave” contradicts the statements.",
      hi: "Jo clerks cashiers hain wo trained hain, aur trained log leave par nahi hain. Isliye wo clerks leave par nahi hain. “Saare clerks” aur “Koi clerk nahi” un clerks se aage ki baat kehte hain jo cashiers hain, aur “Kuch cashiers leave par hain” statements ke ulta hai.",
    },
  },

  // ---------- deduction ----------
  {
    id: "deduction-01", section: "reasoning", topic: "deduction", level: 1,
    en: "If it rains, the match is cancelled. It is raining today. What must be true?",
    hi: "Agar baarish hoti hai, to match cancel ho jaata hai. Aaj baarish ho rahi hai. Kya zaroor sahi hai?",
    options: [
      { en: "The match will be played", hi: "Match khela jaayega" },
      { en: "The match is cancelled", hi: "Match cancel hai" },
      { en: "It will also rain tomorrow", hi: "Aane wale kal bhi baarish hogi" },
      { en: "The match will be played in the afternoon", hi: "Match dopahar mein khela jaayega" },
    ],
    answer: 1,
    solution: {
      en: "The rule says rain means the match is cancelled. It is raining, so the match is cancelled. Nothing is said about tomorrow.",
      hi: "Rule kehta hai ki baarish hone par match cancel hota hai. Baarish ho rahi hai, isliye match cancel hai. Aane wale kal ke baare mein kuch nahi kaha gaya.",
    },
  },
  {
    id: "deduction-02", section: "reasoning", topic: "deduction", level: 1,
    en: "Every employee who sits in the blue room uses the new printer. Dev sits in the blue room. What must be true?",
    hi: "Blue room mein baithne wala har employee naya printer use karta hai. Dev blue room mein baithta hai. Kya zaroor sahi hai?",
    options: [
      { en: "Dev is a manager", hi: "Dev manager hai" },
      { en: "Dev does not like the old printer", hi: "Dev ko purana printer pasand nahi hai" },
      { en: "Every employee uses the new printer", hi: "Har employee naya printer use karta hai" },
      { en: "Dev uses the new printer", hi: "Dev naya printer use karta hai" },
    ],
    answer: 3,
    solution: {
      en: "The rule covers everyone in the blue room. Dev is in the blue room, so he uses the new printer. The rule says nothing about people in other rooms or about Dev's job or likes.",
      hi: "Rule blue room ke har vyakti par lagu hota hai. Dev blue room mein hai, isliye wo naya printer use karta hai. Rule doosre rooms ke logon, ya Dev ke post aur pasand ke baare mein kuch nahi kehta.",
    },
  },
  {
    id: "deduction-03", section: "reasoning", topic: "deduction", level: 1,
    en: "If a file is larger than 10 MB, it cannot be sent by email. The report is 15 MB. What must be true?",
    hi: "Agar koi file 10 MB se badi hai, to use email se nahi bheja ja sakta. Report 15 MB ki hai. Kya zaroor sahi hai?",
    options: [
      { en: "The report can be sent by email after one hour", hi: "Report ek ghante baad email se bheji ja sakti hai" },
      { en: "The report is a PDF file", hi: "Report ek PDF file hai" },
      { en: "The report cannot be sent by email", hi: "Report ko email se nahi bheja ja sakta" },
      { en: "The report must be deleted", hi: "Report ko delete karna hoga" },
    ],
    answer: 2,
    solution: {
      en: "15 MB is larger than 10 MB, so the rule applies: the report cannot be sent by email. Nothing is said about the file type or deleting it.",
      hi: "15 MB, 10 MB se bada hai, isliye rule lagu hota hai: report ko email se nahi bheja ja sakta. File type ya delete karne ke baare mein kuch nahi kaha gaya.",
    },
  },
  {
    id: "deduction-04", section: "reasoning", topic: "deduction", level: 2,
    en: "If the server is down, the website does not open. The website opened just now. What must be true?",
    hi: "Agar server down hai, to website nahi khulti. Website abhi khuli thi. Kya zaroor sahi hai?",
    options: [
      { en: "The server was not down", hi: "Server down nahi tha" },
      { en: "The server is down now", hi: "Server ab down hai" },
      { en: "The website will open tomorrow also", hi: "Website aane wale kal bhi khulegi" },
      { en: "The server was repaired just now", hi: "Server abhi theek kiya gaya tha" },
    ],
    answer: 0,
    solution: {
      en: "If the server had been down, the website could not have opened. It did open, so the server was not down. Nothing is said about repairs or tomorrow.",
      hi: "Agar server down hota, to website khul hi nahi sakti thi. Wo khuli, isliye server down nahi tha. Repair ya aane wale kal ke baare mein kuch nahi kaha gaya.",
    },
  },
  {
    id: "deduction-05", section: "reasoning", topic: "deduction", level: 2,
    en: "Only employees with an ID card can enter the lab. Rekha entered the lab. What must be true?",
    hi: "Sirf ID card wale employees hi lab mein ja sakte hain. Rekha lab mein gayi. Kya zaroor sahi hai?",
    options: [
      { en: "Rekha is a manager", hi: "Rekha manager hai" },
      { en: "Every employee with an ID card entered the lab", hi: "ID card wale har employee ne lab mein pravesh kiya" },
      { en: "Rekha's ID card is new", hi: "Rekha ka ID card naya hai" },
      { en: "Rekha has an ID card", hi: "Rekha ke paas ID card hai" },
    ],
    answer: 3,
    solution: {
      en: "Entering the lab needs an ID card, and Rekha entered, so she has one. The second option turns the rule around: having a card allows entry but does not mean everyone entered.",
      hi: "Lab mein jaane ke liye ID card chahiye, aur Rekha gayi, isliye uske paas card hai. Doosra option rule ko ulta kar deta hai: card hone par jaane ki ijazat hai, par iska matlab ye nahi ki sab gaye.",
    },
  },
  {
    id: "deduction-06", section: "reasoning", topic: "deduction", level: 2,
    en: "Everyone who passed the test got a bonus. Arjun did not get a bonus. Sana got a bonus. What must be true?",
    hi: "Jis-jis ne test pass kiya, use bonus mila. Arjun ko bonus nahi mila. Sana ko bonus mila. Kya zaroor sahi hai?",
    options: [
      { en: "Arjun did not pass the test", hi: "Arjun test mein pass nahi hua" },
      { en: "Sana passed the test", hi: "Sana test mein pass hui" },
      { en: "Only Sana got a bonus", hi: "Sirf Sana ko bonus mila" },
      { en: "Arjun did not take the test", hi: "Arjun ne test diya hi nahi" },
    ],
    answer: 0,
    solution: {
      en: "If Arjun had passed, he would have got a bonus. He did not, so he did not pass. Sana's bonus does not prove she passed, since a bonus may come for other reasons. Arjun may have taken the test and failed.",
      hi: "Agar Arjun pass hota, to use bonus milta. Use nahi mila, isliye wo pass nahi hua. Sana ko bonus milne se ye saabit nahi hota ki wo pass hui, kyunki bonus doosri wajah se bhi mil sakta hai. Arjun ne test diya ho aur fail hua ho, ye bhi ho sakta hai.",
    },
  },
  {
    id: "deduction-07", section: "reasoning", topic: "deduction", level: 3,
    en: "If Neha finishes the report, Om will review it. If Om reviews it, it goes to the client on Monday. The report did not go to the client on Monday. What must be true?",
    hi: "Agar Neha report poori karti hai, to Om use review karega. Agar Om use review karta hai, to wo Monday ko client ke paas jaati hai. Report Monday ko client ke paas nahi gayi. Kya zaroor sahi hai?",
    options: [
      { en: "Om reviewed the report", hi: "Om ne report review ki" },
      { en: "Neha finished the report late", hi: "Neha ne report der se poori ki" },
      { en: "Neha did not finish the report", hi: "Neha ne report poori nahi ki" },
      { en: "Om is on leave", hi: "Om leave par hai" },
    ],
    answer: 2,
    solution: {
      en: "Not sent on Monday means Om did not review it (otherwise it would have gone). If Neha had finished it, Om would have reviewed it. So Neha did not finish. Nothing says why Om did not review.",
      hi: "Monday ko nahi gayi, matlab Om ne use review nahi kiya (warna wo chali jaati). Agar Neha ne poori ki hoti, to Om use review karta. Isliye Neha ne poori nahi ki. Om ne review kyon nahi kiya, ye kahin nahi bataya gaya.",
    },
  },
  {
    id: "deduction-08", section: "reasoning", topic: "deduction", level: 3,
    en: "The training will be held either on Monday or on Tuesday, not on both days. If it is held on Monday, Reena will attend. Reena did not attend the training. What must be true?",
    hi: "Training ya to Monday ko hogi ya Tuesday ko, dono din nahi. Agar training Monday ko hoti hai, to Reena usmein shaamil hogi. Reena training mein shaamil nahi hui. Kya zaroor sahi hai?",
    options: [
      { en: "The training was held on Monday", hi: "Training Monday ko hui" },
      { en: "The training was held on Tuesday", hi: "Training Tuesday ko hui" },
      { en: "Reena was on leave on Tuesday", hi: "Reena Tuesday ko leave par thi" },
      { en: "Reena will attend the next training", hi: "Reena agli training mein shaamil hogi" },
    ],
    answer: 1,
    solution: {
      en: "If it had been on Monday, Reena would have attended. She did not, so it was not on Monday. It is Monday or Tuesday, so it was on Tuesday. Nothing is said about Reena's leave or the next training.",
      hi: "Agar training Monday ko hoti, to Reena shaamil hoti. Wo shaamil nahi hui, isliye training Monday ko nahi hui. Training Monday ya Tuesday ko honi thi, isliye wo Tuesday ko hui. Reena ki leave ya agli training ke baare mein kuch nahi kaha gaya.",
    },
  },
];
