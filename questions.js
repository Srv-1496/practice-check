// Baseline paper 1. The page reads SECTIONS and QUESTIONS; nothing else lives here.
// `answer` is the 0-based position of the right option. `hi` is null where the question is English-only.

const SECTIONS = [
  { key: "arithmetic", en: "Arithmetic", hi: "Ank ganit", minutes: 15 },
  { key: "reasoning", en: "Reasoning", hi: "Tark shakti", minutes: 15 },
  // English is tested in English only, so its score is not mixed with reasoning.
  { key: "english", en: "English", hi: "Angrezi", minutes: 10 },
];

const RELEASE_PASSAGE =
  "Our team planned to release the new feature on Friday. On Thursday the testers found a serious bug, " +
  "so the manager moved the release to next Wednesday. The client was informed by email the same day.";

const QUESTIONS = [
  // ---------- Arithmetic ----------
  {
    id: "A1", section: "arithmetic",
    en: "What is 15% of 240?",
    hi: "240 ka 15% kitna hota hai?",
    options: [{ en: "24", hi: "24" }, { en: "36", hi: "36" }, { en: "40", hi: "40" }, { en: "48", hi: "48" }],
    answer: 1,
    solution: {
      en: "10% of 240 is 24 and 5% is 12. 24 + 12 = 36.",
      hi: "240 ka 10% = 24 aur 5% = 12. 24 + 12 = 36.",
    },
  },
  {
    id: "A2", section: "arithmetic",
    en: "A shirt costs ₹800. The shop gives a 25% discount. How much do you pay?",
    hi: "Ek shirt ki keemat ₹800 hai. Dukaan 25% discount deti hai. Aapko kitne rupaye dene honge?",
    options: [{ en: "₹600", hi: "₹600" }, { en: "₹625", hi: "₹625" }, { en: "₹650", hi: "₹650" }, { en: "₹575", hi: "₹575" }],
    answer: 0,
    solution: {
      en: "25% of 800 is 200. 800 − 200 = ₹600.",
      hi: "800 ka 25% = 200. 800 − 200 = ₹600.",
    },
  },
  {
    id: "A3", section: "arithmetic",
    en: "₹1,500 is shared between A and B in the ratio 2 : 3. How much does B get?",
    hi: "₹1,500 ko A aur B ke beech 2 : 3 ke ratio mein baanta jata hai. B ko kitne rupaye milenge?",
    options: [{ en: "₹600", hi: "₹600" }, { en: "₹750", hi: "₹750" }, { en: "₹900", hi: "₹900" }, { en: "₹1,000", hi: "₹1,000" }],
    answer: 2,
    solution: {
      en: "2 + 3 = 5 parts. One part = 1500 ÷ 5 = 300. B has 3 parts = ₹900.",
      hi: "2 + 3 = 5 hisse. Ek hissa = 1500 ÷ 5 = 300. B ke 3 hisse = ₹900.",
    },
  },
  {
    id: "A4", section: "arithmetic",
    en: "What is the average of 12, 18, 24, 30 and 36?",
    hi: "12, 18, 24, 30 aur 36 ka average kitna hai?",
    options: [{ en: "22", hi: "22" }, { en: "26", hi: "26" }, { en: "24", hi: "24" }, { en: "28", hi: "28" }],
    answer: 2,
    solution: {
      en: "The total is 120. 120 ÷ 5 = 24.",
      hi: "Kul jod 120 hai. 120 ÷ 5 = 24.",
    },
  },
  {
    id: "A5", section: "arithmetic",
    en: "A car travels 180 km in 3 hours. At the same speed, how far does it travel in 5 hours?",
    hi: "Ek car 3 ghante mein 180 km chalti hai. Usi speed se woh 5 ghante mein kitni doori tay karegi?",
    options: [{ en: "240 km", hi: "240 km" }, { en: "270 km", hi: "270 km" }, { en: "360 km", hi: "360 km" }, { en: "300 km", hi: "300 km" }],
    answer: 3,
    solution: {
      en: "Speed = 180 ÷ 3 = 60 km an hour. 60 × 5 = 300 km.",
      hi: "Speed = 180 ÷ 3 = 60 km per ghanta. 60 × 5 = 300 km.",
    },
  },
  {
    id: "A6", section: "arithmetic",
    en: "A can finish a job in 10 days. B can finish the same job in 15 days. Working together, how many days do they take?",
    hi: "A ek kaam 10 din mein poora kar sakta hai. B wahi kaam 15 din mein poora kar sakta hai. Dono saath milkar kitne din mein kaam poora karenge?",
    options: [{ en: "5 days", hi: "5 din" }, { en: "6 days", hi: "6 din" }, { en: "8 days", hi: "8 din" }, { en: "12.5 days", hi: "12.5 din" }],
    answer: 1,
    solution: {
      en: "In one day A does 1/10 and B does 1/15. Together: 1/10 + 1/15 = 5/30 = 1/6 of the job. So 6 days.",
      hi: "Ek din mein A 1/10 aur B 1/15 kaam karta hai. Dono milkar: 1/10 + 1/15 = 5/30 = 1/6 kaam. Isliye 6 din.",
    },
  },
  {
    id: "A7", section: "arithmetic",
    en: "What is the simple interest on ₹5,000 at 8% per year for 3 years?",
    hi: "₹5,000 par 8% saalana rate se 3 saal ka simple interest kitna hoga?",
    options: [{ en: "₹1,000", hi: "₹1,000" }, { en: "₹1,500", hi: "₹1,500" }, { en: "₹1,600", hi: "₹1,600" }, { en: "₹1,200", hi: "₹1,200" }],
    answer: 3,
    solution: {
      en: "8% of 5000 is ₹400 for one year. 400 × 3 = ₹1,200.",
      hi: "5000 ka 8% = ₹400 ek saal ka interest. 400 × 3 = ₹1,200.",
    },
  },
  {
    id: "A8", section: "arithmetic",
    en: "A shopkeeper buys an item for ₹400 and sells it for ₹500. What is the profit percentage?",
    hi: "Ek dukaandaar koi cheez ₹400 mein kharidta hai aur ₹500 mein bechta hai. Profit percent kitna hai?",
    options: [{ en: "20%", hi: "20%" }, { en: "25%", hi: "25%" }, { en: "80%", hi: "80%" }, { en: "100%", hi: "100%" }],
    answer: 1,
    solution: {
      en: "Profit = 100. Profit % is counted on the buying price: 100 ÷ 400 = 25%.",
      hi: "Profit = 100. Profit percent kharid keemat par nikala jata hai: 100 ÷ 400 = 25%.",
    },
  },
  {
    id: "A9", section: "arithmetic",
    en: "The price of an item goes up by 20%, and then the new price goes down by 20%. Compared with the original price, the final price is:",
    hi: "Ek cheez ki keemat 20% badhti hai, aur phir nayi keemat 20% ghat jati hai. Shuruaati keemat ke muqable aakhri keemat:",
    options: [
      { en: "The same", hi: "Barabar hai" },
      { en: "4% higher", hi: "4% zyada hai" },
      { en: "2% lower", hi: "2% kam hai" },
      { en: "4% lower", hi: "4% kam hai" },
    ],
    answer: 3,
    solution: {
      en: "Take ₹100. Up 20% gives 120. 20% of 120 is 24, so it falls to 96. That is 4% lower than 100.",
      hi: "₹100 maan lein. 20% badhne par 120. 120 ka 20% = 24, toh keemat 96 ho jati hai. Yeh 100 se 4% kam hai.",
    },
  },
  {
    id: "A10", section: "arithmetic",
    en: "A train 150 metres long runs at 54 km an hour. How many seconds does it take to pass a pole?",
    hi: "150 meter lambi ek train 54 km per ghante ki speed se chal rahi hai. Ek khambe ko paar karne mein use kitne second lagenge?",
    options: [{ en: "10 seconds", hi: "10 second" }, { en: "8 seconds", hi: "8 second" }, { en: "12 seconds", hi: "12 second" }, { en: "15 seconds", hi: "15 second" }],
    answer: 0,
    solution: {
      en: "54 km an hour = 54 × 1000 ÷ 3600 = 15 metres a second. 150 ÷ 15 = 10 seconds.",
      hi: "54 km per ghanta = 54 × 1000 ÷ 3600 = 15 meter per second. 150 ÷ 15 = 10 second.",
    },
  },

  // ---------- Reasoning ----------
  {
    id: "R1", section: "reasoning",
    en: "Find the next number: 3, 6, 12, 24, ?",
    hi: "Agli sankhya batayein: 3, 6, 12, 24, ?",
    options: [{ en: "36", hi: "36" }, { en: "42", hi: "42" }, { en: "48", hi: "48" }, { en: "30", hi: "30" }],
    answer: 2,
    solution: {
      en: "Each number is double the one before it. 24 × 2 = 48.",
      hi: "Har sankhya pichli sankhya ki double hai. 24 × 2 = 48.",
    },
  },
  {
    id: "R2", section: "reasoning",
    en: "Find the next number: 2, 5, 10, 17, 26, ?",
    hi: "Agli sankhya batayein: 2, 5, 10, 17, 26, ?",
    options: [{ en: "35", hi: "35" }, { en: "37", hi: "37" }, { en: "36", hi: "36" }, { en: "39", hi: "39" }],
    answer: 1,
    solution: {
      en: "The gaps are 3, 5, 7, 9, so the next gap is 11. 26 + 11 = 37.",
      hi: "Antar 3, 5, 7, 9 hain, isliye agla antar 11 hoga. 26 + 11 = 37.",
    },
  },
  {
    id: "R3", section: "reasoning",
    en: "In a code, CAT is written as DBU. How is DOG written in the same code?",
    hi: "Ek code mein CAT ko DBU likha jata hai. Usi code mein DOG ko kaise likha jayega?",
    options: [{ en: "EPH", hi: "EPH" }, { en: "EPG", hi: "EPG" }, { en: "CNF", hi: "CNF" }, { en: "EOH", hi: "EOH" }],
    answer: 0,
    solution: {
      en: "Each letter moves one step forward: C→D, A→B, T→U. So D→E, O→P, G→H = EPH.",
      hi: "Har akshar ek kadam aage badhta hai: C→D, A→B, T→U. Isliye D→E, O→P, G→H = EPH.",
    },
  },
  {
    id: "R4", section: "reasoning",
    en: "If the day after tomorrow is Friday, what day was yesterday?",
    hi: "Agar aane wala parson Friday hai, toh beeta hua kal kaun sa din tha?",
    options: [{ en: "Monday", hi: "Somvaar" }, { en: "Tuesday", hi: "Mangalvaar" }, { en: "Wednesday", hi: "Budhvaar" }, { en: "Thursday", hi: "Guruvaar" }],
    answer: 1,
    solution: {
      en: "Day after tomorrow is Friday, so today is Wednesday. Yesterday was Tuesday.",
      hi: "Aane wala parson Shukravaar hai, toh aaj Budhvaar hai. Beeta hua kal Mangalvaar tha.",
    },
  },
  {
    id: "R5", section: "reasoning",
    en: "Pointing to a boy, Rita says: “He is the son of my mother's only daughter.” How is the boy related to Rita?",
    hi: "Ek ladke ki taraf ishara karte hue Rita kehti hai: “Yeh meri maa ki iklauti beti ka beta hai.” Woh ladka Rita ka kya lagta hai?",
    options: [{ en: "Brother", hi: "Bhai" }, { en: "Nephew", hi: "Bhatija / Bhanja" }, { en: "Cousin", hi: "Chachera / Mamera bhai" }, { en: "Son", hi: "Beta" }],
    answer: 3,
    solution: {
      en: "Rita's mother's only daughter is Rita herself. So the boy is Rita's son.",
      hi: "Rita ki maa ki iklauti beti khud Rita hai. Isliye ladka Rita ka beta hai.",
    },
  },
  {
    id: "R6", section: "reasoning",
    en: "Ravi walks 5 km north. He turns right and walks 3 km. He turns right again and walks 5 km. Where is he now from his starting point?",
    hi: "Ravi 5 km north ki taraf chalta hai. Woh right mud kar 3 km chalta hai. Phir right mud kar 5 km chalta hai. Ab woh shuruaati jagah se kahan hai?",
    options: [
      { en: "3 km to the west", hi: "3 km west mein" },
      { en: "3 km to the east", hi: "3 km east mein" },
      { en: "5 km to the north", hi: "5 km north mein" },
      { en: "13 km to the east", hi: "13 km east mein" },
    ],
    answer: 1,
    solution: {
      en: "North 5, then right is east 3, then right again is south 5. The 5 north and 5 south cancel, leaving 3 km east.",
      hi: "North 5, phir right yaani east 3, phir right yaani south 5. North ke 5 aur south ke 5 cut jate hain, bachta hai 3 km east.",
    },
  },
  {
    id: "R7", section: "reasoning",
    en: "There are 30 students in a row. Priya is 12th from the left. What is her position from the right?",
    hi: "Ek row mein 30 students hain. Priya left se 12ve sthaan par hai. Right se uska sthaan kaun sa hai?",
    options: [{ en: "17th", hi: "17va" }, { en: "18th", hi: "18va" }, { en: "19th", hi: "19va" }, { en: "20th", hi: "20va" }],
    answer: 2,
    solution: {
      en: "There are 30 − 12 = 18 students to her right. So she is 19th from the right.",
      hi: "Uske right mein 30 − 12 = 18 students hain. Isliye woh right se 19ve sthaan par hai.",
    },
  },
  {
    id: "R8", section: "reasoning",
    en: "Five friends A, B, C, D and E sit in a row facing north. C is in the middle. A is at the left end. B sits just to the right of C. D is not at either end. Who sits at the right end?",
    hi: "Paanch dost A, B, C, D aur E north ki taraf muh karke ek row mein baithe hain. C beech mein hai. A left chhor par hai. B, C ke theek right baitha hai. D kisi bhi chhor par nahin hai. Right chhor par kaun baitha hai?",
    options: [{ en: "B", hi: "B" }, { en: "D", hi: "D" }, { en: "A", hi: "A" }, { en: "E", hi: "E" }],
    answer: 3,
    solution: {
      en: "Seats 1 to 5 from the left: A is 1, C is 3, B is 4. D is not at an end, so D is 2. E takes seat 5, the right end.",
      hi: "Left se seat 1 se 5: A seat 1, C seat 3, B seat 4. D chhor par nahin hai, toh D seat 2 par hai. E seat 5 yaani right chhor par hai.",
    },
  },
  {
    id: "R9", section: "reasoning",
    en: "Statements: All roses are flowers. Some flowers fade quickly. Which conclusion is definitely true?",
    hi: "Statement: Sabhi gulab phool hain. Kuch phool jaldi murjha jate hain. Kaun sa nishkarsh pakka sahi hai?",
    options: [
      { en: "All flowers are roses", hi: "Sabhi phool gulab hain" },
      { en: "Some roses fade quickly", hi: "Kuch gulab jaldi murjha jate hain" },
      { en: "Some flowers are roses", hi: "Kuch phool gulab hain" },
      { en: "No rose fades quickly", hi: "Koi gulab jaldi nahin murjhata" },
    ],
    answer: 2,
    solution: {
      en: "Every rose is a flower, so some flowers are roses. The flowers that fade quickly may or may not be roses, so nothing about roses fading is certain.",
      hi: "Har gulab phool hai, isliye kuch phool gulab hain. Jo phool jaldi murjhate hain woh gulab ho bhi sakte hain aur nahin bhi, isliye gulab ke murjhane ke baare mein kuch pakka nahin kaha ja sakta.",
    },
  },
  {
    id: "R10", section: "reasoning",
    en: "Every employee who finished the training got a certificate. Meena is an employee and she did not get a certificate. What must be true?",
    hi: "Jis bhi employee ne training poori ki, use certificate mila. Meena ek employee hai aur use certificate nahin mila. Kya zaroor sahi hai?",
    options: [
      { en: "Meena finished the training", hi: "Meena ne training poori ki" },
      { en: "Meena did not finish the training", hi: "Meena ne training poori nahin ki" },
      { en: "Meena will get the certificate later", hi: "Meena ko certificate baad mein milega" },
      { en: "Nothing can be said", hi: "Kuch nahin kaha ja sakta" },
    ],
    answer: 1,
    solution: {
      en: "If she had finished, she would have a certificate. She has none, so she did not finish.",
      hi: "Agar usne training poori ki hoti, toh uske paas certificate hota. Certificate nahin hai, isliye usne training poori nahin ki.",
    },
  },

  // ---------- English (asked in English only; explanations also in Hindi) ----------
  {
    id: "E1", section: "english",
    en: "Which word means the same as “quick”?",
    hi: null,
    options: [{ en: "slow" }, { en: "fast" }, { en: "late" }, { en: "heavy" }],
    answer: 1,
    solution: {
      en: "“Quick” and “fast” both describe something done in little time.",
      hi: "“Quick” aur “fast” dono ka matlab hai tez, yaani kam samay mein hone wala.",
    },
  },
  {
    id: "E2", section: "english",
    en: "Which word is the opposite of “increase”?",
    hi: null,
    options: [{ en: "grow" }, { en: "add" }, { en: "reduce" }, { en: "rise" }],
    answer: 2,
    solution: {
      en: "To increase is to make bigger. To reduce is to make smaller.",
      hi: "Increase ka matlab badhana hai. Reduce ka matlab ghatana hai.",
    },
  },
  {
    id: "E3", section: "english",
    en: "Choose the right word: “She ___ to the office every day.”",
    hi: null,
    options: [{ en: "goes" }, { en: "go" }, { en: "going" }, { en: "gone" }],
    answer: 0,
    solution: {
      en: "For a daily habit with he, she or it, the verb takes -s or -es: she goes.",
      hi: "Roz ki aadat ke liye he, she ya it ke saath verb mein -s ya -es lagta hai: she goes.",
    },
  },
  {
    id: "E4", section: "english",
    en: "Choose the right word: “I have been working here ___ 2020.”",
    hi: null,
    options: [{ en: "for" }, { en: "from" }, { en: "by" }, { en: "since" }],
    answer: 3,
    solution: {
      en: "Use “since” with a starting point (since 2020). Use “for” with a length of time (for five years).",
      hi: "Shuruaat ke samay ke saath “since” aata hai (since 2020). Samay ki avadhi ke saath “for” aata hai (for five years).",
    },
  },
  {
    id: "E5", section: "english",
    en: "Which sentence is correct?",
    hi: null,
    options: [
      { en: "He don't know the answer." },
      { en: "He doesn't knows the answer." },
      { en: "He doesn't know the answer." },
      { en: "He not know the answer." },
    ],
    answer: 2,
    solution: {
      en: "With he, she or it, use “doesn't”, and the verb after it stays plain: doesn't know.",
      hi: "He, she ya it ke saath “doesn't” aata hai, aur uske baad verb saadi rehti hai: doesn't know.",
    },
  },
  {
    id: "E6", section: "english",
    en: "Choose the right word: “We didn't have ___ information to decide.”",
    hi: null,
    options: [{ en: "much" }, { en: "many" }, { en: "a few" }, { en: "several" }],
    answer: 0,
    solution: {
      en: "“Information” cannot be counted, so it takes “much”. “Many”, “a few” and “several” go with things you can count.",
      hi: "“Information” gina nahin ja sakta, isliye iske saath “much” aata hai. “Many”, “a few” aur “several” gini ja sakne wali cheezon ke saath aate hain.",
    },
  },
  {
    id: "E7", section: "english",
    en: "What is a “deadline”?",
    hi: null,
    options: [
      { en: "A line drawn at the end of a page" },
      { en: "The last date or time by which work must be finished" },
      { en: "A meeting that has been cancelled" },
      { en: "A break in the middle of work" },
    ],
    answer: 1,
    solution: {
      en: "A deadline is the latest time by which a piece of work has to be done.",
      hi: "Deadline woh aakhri tareekh ya samay hai jis tak kaam poora karna hota hai.",
    },
  },
  {
    id: "E8", section: "english",
    en: "Choose the right pair: “The meeting is ___ Monday ___ 10 a.m.”",
    hi: null,
    options: [{ en: "in, on" }, { en: "at, in" }, { en: "on, in" }, { en: "on, at" }],
    answer: 3,
    solution: {
      en: "Use “on” with days (on Monday) and “at” with clock times (at 10 a.m.).",
      hi: "Dino ke saath “on” aata hai (on Monday) aur ghadi ke samay ke saath “at” aata hai (at 10 a.m.).",
    },
  },
  {
    id: "E9", section: "english",
    passage: RELEASE_PASSAGE,
    en: "Why was the release moved?",
    hi: null,
    options: [
      { en: "The testers found a serious bug" },
      { en: "The client asked for more time" },
      { en: "The manager was on leave" },
      { en: "The feature was not needed any more" },
    ],
    answer: 0,
    solution: {
      en: "The passage says the testers found a serious bug, “so” the manager moved the release.",
      hi: "Passage mein likha hai ki testers ko ek serious bug mila, “isliye” manager ne release aage badha di.",
    },
  },
  {
    id: "E10", section: "english",
    passage: RELEASE_PASSAGE,
    en: "On which day was the client informed?",
    hi: null,
    options: [{ en: "Wednesday" }, { en: "Friday" }, { en: "Thursday" }, { en: "Monday" }],
    answer: 2,
    solution: {
      en: "The bug was found on Thursday and the client was informed “the same day”, so Thursday.",
      hi: "Bug Guruvaar (Thursday) ko mila aur client ko “usi din” bataya gaya, isliye Thursday.",
    },
  },
];
