// English practice bank: 68 questions, 8 per topic plus 28 reading (7 passages, 4 questions each).

const EMAIL_PASSAGE =
  "Hi team, the client has asked us to change the login page. They want the new design by 18 December. " +
  "Priya will write the code and Arjun will test it. Please send your questions to me by Wednesday, " +
  "because I will be on leave from Thursday until next Monday. We will have a short meeting at 11 a.m. " +
  "on Tuesday in Room 4 to share the plan. Regards, Neha";

const NOTICE_PASSAGE =
  "Notice: Office Maintenance. The air conditioning in Block B will be repaired on Saturday, 14 December. " +
  "The work will start at 9 a.m. and will finish by 5 p.m. The lifts will also be closed during this time, " +
  "so please use the stairs. Employees who need to work on Saturday should use the Block A conference room. " +
  "Please save your work and switch off your computer on Friday evening. Thank you for your help. Facilities Team";

const TRIP_PASSAGE =
  "Riya is planning a six-day trip to Bali with her cousin Meera. They will fly from Bangalore on 3 March and stay two nights " +
  "in Ubud, near the rice terraces. After that they will take a ferry to Nusa Penida for one night, because Meera wants to " +
  "snorkel with manta rays. The last two nights are in Uluwatu, close to the cliff temple. Riya has already booked the hotels, " +
  "but she still needs to buy travel insurance before 20 February.";

const JOB_PASSAGE =
  "Wanted: part-time café assistant at Bean There Café, Indiranagar. The hours are 4 p.m. to 9 p.m., Monday to Friday. " +
  "You will take orders, make simple drinks and keep the tables clean. No experience is needed, because we will train you " +
  "for the first two weeks. You must be friendly and able to speak English and either Kannada or Hindi. The pay is ₹250 an hour. " +
  "To apply, send a short message about yourself before 15 January.";

const WATER_PASSAGE =
  "Many people wait until they feel thirsty before they drink water. Doctors say this is not a good habit, because thirst " +
  "often comes after the body is already a little dry. A simple check is the colour of your urine: pale yellow usually means " +
  "you are drinking enough, while dark yellow means you need more water. Plain water is not the only choice; fruit, soup and " +
  "milk also count. However, sweet drinks like cola add sugar, so they are not a healthy way to drink more.";

const LIBRARY_PASSAGE =
  "City Library: new rules from 1 February. Members can borrow up to four books at a time for 14 days. A book can be renewed " +
  "once online, but only if no other member has asked for it. A late fee of ₹5 per book per day will be charged. The reading " +
  "room is open from 8 a.m. to 8 p.m., but the children's section closes at 6 p.m. Food is not allowed inside, though water " +
  "bottles are fine.";

const TRAIN_PASSAGE =
  "Announcement: Train 12628 to Chennai, which was due to leave at 6:15 p.m., is running 40 minutes late. It will now leave " +
  "from Platform 3 instead of Platform 1. Passengers with seats in coaches B1 to B4 should wait near the middle of the platform. " +
  "The food stall on Platform 3 will stay open until the train leaves. We are sorry for the delay.";

const BANK_ENGLISH = [
  // ---------- vocabulary ----------
  {
    id: "vocabulary-01", section: "english", topic: "vocabulary", level: 1,
    en: "What does “postpone” mean?", hi: null,
    options: [{ en: "Cancel for ever" }, { en: "Move to a later time" }, { en: "Do it very fast" }, { en: "Do it again" }],
    answer: 1,
    solution: {
      en: "To postpone is to move something to a later time. “We postponed the meeting to Friday.”",
      hi: "“Postpone” ka matlab hai kisi kaam ya meeting ko baad ke time par taal dena. Jaise “We postponed the meeting to Friday” yaani meeting Friday tak taal di gayi.",
    },
  },
  {
    id: "vocabulary-02", section: "english", topic: "vocabulary", level: 1,
    en: "Which word is the opposite of “available”?", hi: null,
    options: [{ en: "free" }, { en: "ready" }, { en: "busy" }, { en: "early" }],
    answer: 2,
    solution: {
      en: "“Available” means free to talk or work. A person who has no time is “busy”.",
      hi: "“Available” ka matlab hai jiske paas abhi time hai. Iska ulta hai “busy” yaani jo vyast hai aur time nahin de sakta.",
    },
  },
  {
    id: "vocabulary-03", section: "english", topic: "vocabulary", level: 1,
    en: "What is “feedback”?", hi: null,
    options: [
      { en: "A payment for extra work" },
      { en: "A list of tasks for the week" },
      { en: "A meeting room" },
      { en: "Comments about how well someone did a task" },
    ],
    answer: 3,
    solution: {
      en: "Feedback is a comment on someone's work that tells them what was good and what to improve.",
      hi: "“Feedback” kisi ke kaam par di gayi raay hai, jisme bataya jata hai ki kya accha tha aur kya improve karna hai.",
    },
  },
  {
    id: "vocabulary-04", section: "english", topic: "vocabulary", level: 2,
    en: "If a task is “urgent”, it:", hi: null,
    options: [
      { en: "needs attention immediately" },
      { en: "can wait until next month" },
      { en: "is very expensive" },
      { en: "is easy to understand" },
    ],
    answer: 0,
    solution: {
      en: "“Urgent” means it must be done now or very soon. “This is urgent, please reply today.”",
      hi: "“Urgent” ka matlab hai bahut zaroori aur turant karne wala kaam. Jaise “This is urgent, please reply today” yaani yeh bahut zaroori hai, aaj hi reply karein.",
    },
  },
  {
    id: "vocabulary-05", section: "english", topic: "vocabulary", level: 2,
    en: "Which meaning is closest to “confirm”?", hi: null,
    options: [{ en: "Cancel a plan" }, { en: "Say that something is definitely true or fixed" }, { en: "Ask the same question again" }, { en: "Forget about it" }],
    answer: 1,
    solution: {
      en: "To confirm is to say that something is certain. “Please confirm the time of the call.”",
      hi: "“Confirm” ka matlab hai kisi baat ko pakka karna. Jaise “Please confirm the time of the call” yaani call ka time pakka bataiye.",
    },
  },
  {
    id: "vocabulary-06", section: "english", topic: "vocabulary", level: 2,
    en: "In an office email, “There is an issue with the server” means there is:", hi: null,
    options: [{ en: "a new version of the server" }, { en: "a holiday for the server team" }, { en: "a problem with the server" }, { en: "a reply from the server" }],
    answer: 2,
    solution: {
      en: "At work, an “issue” is a problem that needs to be solved.",
      hi: "Office mein “issue” ka matlab aam taur par problem hota hai, jise theek karna hai. “An issue with the server” yaani server mein koi dikkat hai.",
    },
  },
  {
    id: "vocabulary-07", section: "english", topic: "vocabulary", level: 3,
    en: "Which word is the opposite of “approve”?", hi: null,
    options: [{ en: "accept" }, { en: "support" }, { en: "allow" }, { en: "reject" }],
    answer: 3,
    solution: {
      en: "To approve is to say yes to something. To reject is to say no. “The manager rejected the plan.”",
      hi: "“Approve” ka matlab hai manzoori dena, yaani yes kehna. Iska ulta “reject” hai, yaani mana kar dena. “The manager rejected the plan” yaani manager ne plan manzoor nahin kiya.",
    },
  },
  {
    id: "vocabulary-08", section: "english", topic: "vocabulary", level: 3,
    en: "What does “reschedule a meeting” mean?", hi: null,
    options: [
      { en: "Change the time or date of the meeting" },
      { en: "Cancel the meeting for ever" },
      { en: "Arrive late to the meeting" },
      { en: "Write the notes of the meeting" },
    ],
    answer: 0,
    solution: {
      en: "To reschedule is to set a new time or date. “Can we reschedule the meeting to 4 p.m.?”",
      hi: "“Reschedule” ka matlab hai time ya date badal kar nayi tay karna. “Can we reschedule the meeting to 4 p.m.?” yaani kya meeting shaam 4 baje kar sakte hain?",
    },
  },

  // ---------- verbs ----------
  {
    id: "verbs-01", section: "english", topic: "verbs", level: 1,
    en: "Choose the right form: “My manager ___ in Pune.”", hi: null,
    options: [{ en: "live" }, { en: "lives" }, { en: "living" }, { en: "are living" }],
    answer: 1,
    solution: {
      en: "For one person (he, she, my manager) in the present, add -s: “lives”.",
      hi: "Jab ek person (he, she, my manager) ki rozana ki sthiti batani ho, to verb mein -s lagta hai: “lives”.",
    },
  },
  {
    id: "verbs-02", section: "english", topic: "verbs", level: 1,
    en: "Choose the right form: “Yesterday we ___ the code review.”", hi: null,
    options: [{ en: "finishing" }, { en: "finish" }, { en: "finishes" }, { en: "finished" }],
    answer: 3,
    solution: {
      en: "“Yesterday” shows the past, so use the past form: “finished”.",
      hi: "“Yesterday” yaani beeta hua kal, isliye verb ka past form aata hai: “finished”.",
    },
  },
  {
    id: "verbs-03", section: "english", topic: "verbs", level: 1,
    en: "Choose the right word: “___ she work from home on Fridays?”", hi: null,
    options: [{ en: "Does" }, { en: "Do" }, { en: "Is" }, { en: "Are" }],
    answer: 0,
    solution: {
      en: "For a question about a habit with he, she or it, start with “Does” and keep the verb plain: Does she work?",
      hi: "He, she ya it ke saath habit ka question “Does” se shuru hota hai, aur uske baad verb simple rehta hai: Does she work?",
    },
  },
  {
    id: "verbs-04", section: "english", topic: "verbs", level: 2,
    en: "Choose the right form: “I ___ on this project since January.”", hi: null,
    options: [{ en: "work" }, { en: "am working" }, { en: "have been working" }, { en: "worked" }],
    answer: 2,
    solution: {
      en: "“Since January” means from a past time until now. Use the present perfect: “have been working”.",
      hi: "“Since January” ka matlab hai pichle time se ab tak. Aise mein present perfect aata hai: “have been working”.",
    },
  },
  {
    id: "verbs-05", section: "english", topic: "verbs", level: 2,
    en: "Choose the right word: “It is the company rule. You ___ wear a helmet on the site.”", hi: null,
    options: [{ en: "can" }, { en: "must" }, { en: "may" }, { en: "might" }],
    answer: 1,
    solution: {
      en: "“Must” is for a rule or a strong need. “Can”, “may” and “might” only show ability or possibility.",
      hi: "Rule ya bahut zaroori baat ke liye “must” aata hai. “Can”, “may” aur “might” sirf ability ya possibility batate hain.",
    },
  },
  {
    id: "verbs-06", section: "english", topic: "verbs", level: 2,
    en: "Choose the right form: “He ___ the file to the client two days ago.”", hi: null,
    options: [{ en: "sent" }, { en: "has sent" }, { en: "sends" }, { en: "is sending" }],
    answer: 0,
    solution: {
      en: "“Two days ago” is a finished time in the past, so use the simple past: “sent”.",
      hi: "“Two days ago” beete hue tay time ko batata hai, isliye simple past aata hai: “sent”.",
    },
  },
  {
    id: "verbs-07", section: "english", topic: "verbs", level: 3,
    en: "Choose the right form: “If the client agrees, we ___ the work next week.”", hi: null,
    options: [{ en: "started" }, { en: "have started" }, { en: "will start" }, { en: "would started" }],
    answer: 2,
    solution: {
      en: "For a real possibility in the future: “If” + present (agrees), then “will” + verb (will start).",
      hi: "Future ki asli possibility ke liye: “If” ke saath present (agrees), aur result mein “will” + verb (will start).",
    },
  },
  {
    id: "verbs-08", section: "english", topic: "verbs", level: 3,
    en: "Choose the right word: “The list of tasks ___ on the board.”", hi: null,
    options: [{ en: "are" }, { en: "were" }, { en: "be" }, { en: "is" }],
    answer: 3,
    solution: {
      en: "The main word is “list”, which is one thing, so use “is”. Ignore “tasks”, which only describes the list.",
      hi: "Yahan main word “list” hai, jo ek cheez hai, isliye “is” aata hai. “Tasks” sirf list ke baare mein batata hai, us par dhyan mat do.",
    },
  },

  // ---------- prepositions ----------
  {
    id: "prepositions-01", section: "english", topic: "prepositions", level: 1,
    en: "Choose the right word: “I wake up ___ 6 o'clock.”", hi: null,
    options: [{ en: "at" }, { en: "on" }, { en: "in" }, { en: "by" }],
    answer: 0,
    solution: {
      en: "Use “at” with a clock time: at 6 o'clock, at 10 a.m.",
      hi: "Clock time ke saath “at” aata hai: at 6 o'clock, at 10 a.m.",
    },
  },
  {
    id: "prepositions-02", section: "english", topic: "prepositions", level: 1,
    en: "Choose the right word: “The deadline is ___ 5 December.”", hi: null,
    options: [{ en: "at" }, { en: "in" }, { en: "on" }, { en: "to" }],
    answer: 2,
    solution: {
      en: "Use “on” with a date or a day: on 5 December, on Monday. Use “in” with a month alone: in December.",
      hi: "Date ya din ke saath “on” aata hai: on 5 December, on Monday. Sirf month ke saath “in” aata hai: in December.",
    },
  },
  {
    id: "prepositions-03", section: "english", topic: "prepositions", level: 1,
    en: "Choose the right word: “She lives ___ Bengaluru.”", hi: null,
    options: [{ en: "on" }, { en: "at" }, { en: "to" }, { en: "in" }],
    answer: 3,
    solution: {
      en: "Use “in” with a city or a country: in Bengaluru, in India.",
      hi: "City ya country ke saath “in” aata hai: in Bengaluru, in India.",
    },
  },
  {
    id: "prepositions-04", section: "english", topic: "prepositions", level: 2,
    en: "Choose the right word: “He has been absent ___ Monday.”", hi: null,
    options: [{ en: "for" }, { en: "since" }, { en: "from" }, { en: "by" }],
    answer: 1,
    solution: {
      en: "“Since” goes with a starting point (since Monday). “For” goes with a length of time (for three days).",
      hi: "Starting point ke saath “since” aata hai (since Monday). Time ki length ke saath “for” aata hai (for three days).",
    },
  },
  {
    id: "prepositions-05", section: "english", topic: "prepositions", level: 2,
    en: "Choose the right word: “I have worked here ___ three years.”", hi: null,
    options: [{ en: "for" }, { en: "since" }, { en: "from" }, { en: "during" }],
    answer: 0,
    solution: {
      en: "“Three years” is a length of time, so use “for”. (“Since 2023” would be a starting point.)",
      hi: "“Three years” time ki length hai, isliye “for” aata hai. (“Since 2023” starting point hota.)",
    },
  },
  {
    id: "prepositions-06", section: "english", topic: "prepositions", level: 2,
    en: "Choose the right word: “The report must be ready ___ Friday, not later.”", hi: null,
    options: [{ en: "until" }, { en: "in" }, { en: "by" }, { en: "at" }],
    answer: 2,
    solution: {
      en: "“By” means not later than a time: by Friday. “Until” means continuing up to a time: I will stay until Friday.",
      hi: "“By” ka matlab hai us time tak ya usse pehle: by Friday. “Until” ka matlab hai us time tak lagatar chalna: I will stay until Friday.",
    },
  },
  {
    id: "prepositions-07", section: "english", topic: "prepositions", level: 3,
    en: "Choose the right word: “I will wait here ___ the meeting ends.”", hi: null,
    options: [{ en: "by" }, { en: "at" }, { en: "in" }, { en: "until" }],
    answer: 3,
    solution: {
      en: "Waiting continues up to a point in time, so use “until”: wait until the meeting ends.",
      hi: "Intezaar kisi time tak lagatar chalta hai, isliye “until” aata hai: wait until the meeting ends.",
    },
  },
  {
    id: "prepositions-08", section: "english", topic: "prepositions", level: 3,
    en: "Choose the right word: “I am waiting ___ your reply.”", hi: null,
    options: [{ en: "to" }, { en: "for" }, { en: "at" }, { en: "from" }],
    answer: 1,
    solution: {
      en: "The verb “wait” always takes “for”: wait for a reply, wait for a call.",
      hi: "“Wait” verb ke saath hamesha “for” aata hai: wait for a reply, wait for a call.",
    },
  },

  // ---------- quantifiers ----------
  {
    id: "quantifiers-01", section: "english", topic: "quantifiers", level: 1,
    en: "Choose the right word: “I need ___ advice.”", hi: null,
    options: [{ en: "an" }, { en: "many" }, { en: "some" }, { en: "a few" }],
    answer: 2,
    solution: {
      en: "“Advice” cannot be counted (no “advices”), so use “some”. “An”, “many” and “a few” need countable nouns.",
      hi: "“Advice” countable nahin hai (“advices” nahin hota), isliye “some” aata hai. “An”, “many” aur “a few” countable nouns ke saath aate hain.",
    },
  },
  {
    id: "quantifiers-02", section: "english", topic: "quantifiers", level: 1,
    en: "Choose the right word: “She has ___ idea for the project.”", hi: null,
    options: [{ en: "an" }, { en: "a" }, { en: "many" }, { en: "much" }],
    answer: 0,
    solution: {
      en: "Use “an” before a vowel sound (a, e, i, o, u): an idea, an email. Use “a” before other sounds: a plan.",
      hi: "Vowel sound (a, e, i, o, u) se pehle “an” aata hai: an idea, an email. Baaki sounds se pehle “a” aata hai: a plan.",
    },
  },
  {
    id: "quantifiers-03", section: "english", topic: "quantifiers", level: 1,
    en: "Choose the right word: “How ___ people came to the meeting?”", hi: null,
    options: [{ en: "much" }, { en: "little" }, { en: "a little" }, { en: "many" }],
    answer: 3,
    solution: {
      en: "“People” can be counted, so ask “How many”. Use “How much” for things you cannot count: How much time?",
      hi: "“People” ko gin sakte hain, isliye “How many” puchte hain. Jo cheez gin nahin sakte unke liye “How much” aata hai: How much time?",
    },
  },
  {
    id: "quantifiers-04", section: "english", topic: "quantifiers", level: 2,
    en: "Choose the right word: “We don't have ___ equipment in the lab.”", hi: null,
    options: [{ en: "many" }, { en: "much" }, { en: "few" }, { en: "several" }],
    answer: 1,
    solution: {
      en: "“Equipment” cannot be counted, so use “much”. In a negative sentence we say “don't have much”.",
      hi: "“Equipment” countable nahin hai, isliye “much” aata hai. Negative sentence mein hum kehte hain “don't have much”.",
    },
  },
  {
    id: "quantifiers-05", section: "english", topic: "quantifiers", level: 2,
    en: "Choose the right word: “Can you give me ___ feedback on my code?”", hi: null,
    options: [{ en: "a" }, { en: "an" }, { en: "many" }, { en: "some" }],
    answer: 3,
    solution: {
      en: "“Feedback” is uncountable: no “a feedback”, no “feedbacks”. Use “some feedback”.",
      hi: "“Feedback” countable nahin hai: “a feedback” ya “feedbacks” nahin bolte. Sahi hai “some feedback”.",
    },
  },
  {
    id: "quantifiers-06", section: "english", topic: "quantifiers", level: 2,
    en: "Choose the right word: “We have very ___ time left. Please hurry.”", hi: null,
    options: [{ en: "little" }, { en: "few" }, { en: "many" }, { en: "several" }],
    answer: 0,
    solution: {
      en: "“Time” is uncountable, so use “little” (almost none). “Few” is for countable things: very few people.",
      hi: "“Time” countable nahin hai, isliye “little” aata hai (lagbhag nahin ke barabar). “Few” countable cheezon ke liye hai: very few people.",
    },
  },
  {
    id: "quantifiers-07", section: "english", topic: "quantifiers", level: 3,
    en: "Choose the right phrase: “I installed three ___ yesterday.”", hi: null,
    options: [{ en: "softwares" }, { en: "software" }, { en: "pieces of software" }, { en: "a software" }],
    answer: 2,
    solution: {
      en: "“Software” is uncountable, so it has no plural. To count it, say “pieces of software”.",
      hi: "“Software” countable nahin hai, isliye uska plural nahin hota. Ginne ke liye “pieces of software” bolte hain.",
    },
  },
  {
    id: "quantifiers-08", section: "english", topic: "quantifiers", level: 3,
    en: "Choose the right word: “The company bought new ___ for the office.”", hi: null,
    options: [{ en: "equipments" }, { en: "equipment" }, { en: "an equipment" }, { en: "a equipment" }],
    answer: 1,
    solution: {
      en: "“Equipment” is uncountable: no “s”, no “a” or “an”. The same is true of “information”, “advice” and “data” in everyday use.",
      hi: "“Equipment” countable nahin hai: usme “s” nahin lagta aur “a” ya “an” bhi nahin aata. “Information”, “advice” aur “data” ke saath bhi yahi rule hai.",
    },
  },

  // ---------- sentence_correction ----------
  {
    id: "sentence_correction-01", section: "english", topic: "sentence_correction", level: 1,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "I agree with you." },
      { en: "I am agree with you." },
      { en: "I agree to you." },
      { en: "I am agreeing with you." },
    ],
    answer: 0,
    solution: {
      en: "“Agree” is already a verb, so do not add “am”. We say “agree with” a person.",
      hi: "“Agree” khud ek verb hai, isliye “am” nahin lagta. Kisi person se sehmat hone ke liye “agree with” bolte hain: I agree with you.",
    },
  },
  {
    id: "sentence_correction-02", section: "english", topic: "sentence_correction", level: 1,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "Let us discuss about the plan." },
      { en: "Let us discuss on the plan." },
      { en: "Let us discuss the plan." },
      { en: "Let us discussing the plan." },
    ],
    answer: 2,
    solution: {
      en: "“Discuss” already means “talk about”, so no “about” after it: discuss the plan.",
      hi: "“Discuss” ka matlab hi “talk about” hai, isliye uske baad “about” nahin lagta: discuss the plan.",
    },
  },
  {
    id: "sentence_correction-03", section: "english", topic: "sentence_correction", level: 1,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "Please explain me the process." },
      { en: "Please explain the process to me." },
      { en: "Please explain to me about process." },
      { en: "Please explain me about the process." },
    ],
    answer: 1,
    solution: {
      en: "We “explain something to someone”. Say “explain the process to me”, never “explain me”.",
      hi: "Hum “explain something to someone” bolte hain. Sahi hai “explain the process to me”, “explain me” nahin.",
    },
  },
  {
    id: "sentence_correction-04", section: "english", topic: "sentence_correction", level: 2,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "She did not went to the meeting." },
      { en: "She did not goes to the meeting." },
      { en: "She not went to the meeting." },
      { en: "She did not go to the meeting." },
    ],
    answer: 3,
    solution: {
      en: "After “did not”, the verb goes back to its plain form: did not go. “Did” already shows the past.",
      hi: "“Did not” ke baad verb apne simple form mein aata hai: did not go. “Did” pehle hi past bata deta hai, isliye “went” nahin lagta.",
    },
  },
  {
    id: "sentence_correction-05", section: "english", topic: "sentence_correction", level: 2,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "One of my colleagues is a tester." },
      { en: "One of my colleague is a tester." },
      { en: "One of my colleagues are a tester." },
      { en: "One of my colleague are a tester." },
    ],
    answer: 0,
    solution: {
      en: "After “one of my”, the noun is plural (colleagues), but the verb follows “one”, so it is singular: is.",
      hi: "“One of my” ke baad noun plural mein aata hai (colleagues), par verb “one” ke hisaab se singular rehta hai: is.",
    },
  },
  {
    id: "sentence_correction-06", section: "english", topic: "sentence_correction", level: 2,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "Please reply me by evening." },
      { en: "Please revert me back by evening." },
      { en: "Please reply to me by evening." },
      { en: "Please reply back me by evening." },
    ],
    answer: 2,
    solution: {
      en: "“Back” is not needed, and “reply” takes “to”: reply to me. Plain words like “reply” are clearer than “revert”.",
      hi: "Yahan “back” ki zaroorat nahin hai, aur “reply” ke saath “to” aata hai: reply to me. “Revert” ki jagah seedha “reply” bolna zyada clear hai.",
    },
  },
  {
    id: "sentence_correction-07", section: "english", topic: "sentence_correction", level: 3,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "Can you tell me where is the meeting room?" },
      { en: "Can you tell me where the meeting room is?" },
      { en: "Can you tell me where the meeting is room?" },
      { en: "Can you tell me where is meeting room?" },
    ],
    answer: 1,
    solution: {
      en: "Inside a polite question, use statement order: “where the room is”, not “where is the room”.",
      hi: "Polite question ke andar sentence normal order mein aata hai: “where the meeting room is”, “where is the meeting room” nahin.",
    },
  },
  {
    id: "sentence_correction-08", section: "english", topic: "sentence_correction", level: 3,
    en: "Which sentence is correct?", hi: null,
    options: [
      { en: "She said me that the server was down." },
      { en: "She told to me that the server was down." },
      { en: "She told that the server was down." },
      { en: "She told me that the server was down." },
    ],
    answer: 3,
    solution: {
      en: "“Tell” needs a person straight after it: told me. With “said” we need “to”: said to me.",
      hi: "“Tell” ke turant baad person aata hai: told me. “Said” ke saath “to” lagta hai: said to me. Isliye “She told me that…” sahi hai.",
    },
  },

  // ---------- reading ----------
  {
    id: "reading-01", section: "english", topic: "reading", level: 1, passage: EMAIL_PASSAGE,
    en: "What does the client want?", hi: null,
    options: [
      { en: "A new payment page" },
      { en: "A test plan by Wednesday" },
      { en: "A new design for the login page" },
      { en: "A new meeting room" },
    ],
    answer: 2,
    solution: {
      en: "The email says the client asked to “change the login page” and wants “the new design” by 18 December.",
      hi: "Email mein likha hai ki client ne “login page” badalne ko kaha hai aur “new design” 18 December tak chahiye.",
    },
  },
  {
    id: "reading-02", section: "english", topic: "reading", level: 1, passage: EMAIL_PASSAGE,
    en: "Who will test the new page?", hi: null,
    options: [{ en: "Arjun" }, { en: "Priya" }, { en: "Neha" }, { en: "The client" }],
    answer: 0,
    solution: {
      en: "“Priya will write the code and Arjun will test it.” So Arjun tests.",
      hi: "“Priya will write the code and Arjun will test it.” Yaani code Priya likhegi aur test Arjun karega.",
    },
  },
  {
    id: "reading-03", section: "english", topic: "reading", level: 2, passage: EMAIL_PASSAGE,
    en: "When is the meeting?", hi: null,
    options: [
      { en: "On Wednesday at 11 a.m." },
      { en: "On Tuesday at 11 a.m." },
      { en: "On Tuesday at 4 p.m." },
      { en: "On Thursday at 11 a.m." },
    ],
    answer: 1,
    solution: {
      en: "The email says “at 11 a.m. on Tuesday in Room 4”. Room 4 is the place, not the time.",
      hi: "Email mein likha hai “at 11 a.m. on Tuesday in Room 4”. Room 4 jagah hai, time nahin.",
    },
  },
  {
    id: "reading-04", section: "english", topic: "reading", level: 3, passage: EMAIL_PASSAGE,
    en: "Will Neha be in the office on Friday?", hi: null,
    options: [
      { en: "Yes, she will be there all day" },
      { en: "Yes, but only in the morning" },
      { en: "We cannot know from the email" },
      { en: "No, she will be on leave" },
    ],
    answer: 3,
    solution: {
      en: "She is on leave “from Thursday until next Monday”. Friday is between those days, so she will be away.",
      hi: "Woh “from Thursday until next Monday” leave par hai. Friday inhi dino ke beech aata hai, isliye woh office mein nahin hogi.",
    },
  },
  {
    id: "reading-05", section: "english", topic: "reading", level: 1, passage: NOTICE_PASSAGE,
    en: "What will be repaired on Saturday?", hi: null,
    options: [
      { en: "The air conditioning in Block B" },
      { en: "The lifts in Block A" },
      { en: "The computers in Block B" },
      { en: "The stairs in Block A" },
    ],
    answer: 0,
    solution: {
      en: "The notice says “The air conditioning in Block B will be repaired on Saturday”. The lifts are only closed.",
      hi: "Notice mein likha hai “The air conditioning in Block B will be repaired on Saturday”. Lifts sirf band rahengi, unki repair nahin ho rahi.",
    },
  },
  {
    id: "reading-06", section: "english", topic: "reading", level: 2, passage: NOTICE_PASSAGE,
    en: "At what time will the work finish?", hi: null,
    options: [{ en: "At 9 a.m." }, { en: "At 11 a.m." }, { en: "At 5 p.m." }, { en: "At 7 p.m." }],
    answer: 2,
    solution: {
      en: "“The work will start at 9 a.m. and will finish by 5 p.m.” 9 a.m. is the start, not the end.",
      hi: "“The work will start at 9 a.m. and will finish by 5 p.m.” Subah 9 baje shuru hoga aur shaam 5 baje tak khatam hoga.",
    },
  },
  {
    id: "reading-07", section: "english", topic: "reading", level: 2, passage: NOTICE_PASSAGE,
    en: "Where should people who work on Saturday go?", hi: null,
    options: [
      { en: "To their own desks in Block B" },
      { en: "To the Block A conference room" },
      { en: "To the stairs" },
      { en: "To Room 4" },
    ],
    answer: 1,
    solution: {
      en: "The notice says employees who need to work on Saturday “should use the Block A conference room”.",
      hi: "Notice mein likha hai ki jinko Saturday ko kaam karna hai woh “Block A conference room” use karein.",
    },
  },
  {
    id: "reading-08", section: "english", topic: "reading", level: 3, passage: NOTICE_PASSAGE,
    en: "What can we understand from the notice?", hi: null,
    options: [
      { en: "Everyone must come to the office on Saturday" },
      { en: "The work will take two days" },
      { en: "Block A has no lifts" },
      { en: "Not every employee works on Saturday" },
    ],
    answer: 3,
    solution: {
      en: "The notice talks only about “employees who need to work on Saturday”, so Saturday is not a normal working day for everyone.",
      hi: "Notice sirf un “employees who need to work on Saturday” ki baat karta hai, yaani Saturday sabke liye normal working day nahin hai.",
    },
  },
  {
    id: "reading-09", section: "english", topic: "reading", level: 1, passage: TRIP_PASSAGE,
    en: "How many nights will they stay in Ubud?", hi: null,
    options: [{ en: "One" }, { en: "Two" }, { en: "Three" }, { en: "Five" }],
    answer: 1,
    solution: {
      en: "“stay two nights in Ubud”.",
      hi: "Passage mein likha hai: “stay two nights in Ubud”, yaani do raat.",
    },
  },
  {
    id: "reading-10", section: "english", topic: "reading", level: 1, passage: TRIP_PASSAGE,
    en: "Why are they going to Nusa Penida?", hi: null,
    options: [{ en: "To see the cliff temple" }, { en: "Because Meera wants to snorkel with manta rays" }, { en: "To see the rice terraces" }, { en: "Because the Ubud hotels are full" }],
    answer: 1,
    solution: {
      en: "“because Meera wants to snorkel with manta rays”.",
      hi: "“because Meera wants to snorkel with manta rays”: wajah yahi likhi hai.",
    },
  },
  {
    id: "reading-11", section: "english", topic: "reading", level: 2, passage: TRIP_PASSAGE,
    en: "What does Riya still need to do?", hi: null,
    options: [{ en: "Book the hotels" }, { en: "Buy the flight tickets" }, { en: "Buy travel insurance" }, { en: "Pack her bags" }],
    answer: 2,
    solution: {
      en: "The hotels are already booked; she “still needs to buy travel insurance before 20 February”.",
      hi: "Hotel book ho chuke hain; abhi “travel insurance” khareedna baaki hai, 20 February se pehle.",
    },
  },
  {
    id: "reading-12", section: "english", topic: "reading", level: 3, passage: TRIP_PASSAGE,
    en: "Which statement is true?", hi: null,
    options: [{ en: "They stay longest in Nusa Penida" }, { en: "They spend the same number of nights in Ubud and Uluwatu" }, { en: "Meera has already bought insurance" }, { en: "They fly back to Bangalore on 3 March" }],
    answer: 1,
    solution: {
      en: "Ubud: two nights. Uluwatu: the last two nights. So the number is the same; Nusa Penida is only one night.",
      hi: "Ubud mein 2 raat, Uluwatu mein bhi 2 raat, isliye barabar. Nusa Penida sirf 1 raat.",
    },
  },
  {
    id: "reading-13", section: "english", topic: "reading", level: 1, passage: JOB_PASSAGE,
    en: "How many hours a day is the job?", hi: null,
    options: [{ en: "Four" }, { en: "Five" }, { en: "Six" }, { en: "Nine" }],
    answer: 1,
    solution: {
      en: "4 p.m. to 9 p.m. is 5 hours.",
      hi: "4 p.m. se 9 p.m. tak = 5 ghante.",
    },
  },
  {
    id: "reading-14", section: "english", topic: "reading", level: 1, passage: JOB_PASSAGE,
    en: "Why is no experience needed?", hi: null,
    options: [{ en: "The work is very easy" }, { en: "The café will train new staff for two weeks" }, { en: "Only students can apply" }, { en: "The pay is low" }],
    answer: 1,
    solution: {
      en: "“No experience is needed, because we will train you for the first two weeks.”",
      hi: "Advert kehta hai “we will train you for the first two weeks”, isliye experience nahin chahiye.",
    },
  },
  {
    id: "reading-15", section: "english", topic: "reading", level: 2, passage: JOB_PASSAGE,
    en: "In the advert, “apply” means:", hi: null,
    options: [{ en: "use something" }, { en: "ask formally for the job" }, { en: "pay money" }, { en: "clean the tables" }],
    answer: 1,
    solution: {
      en: "To apply for a job is to ask for it formally, here by sending a short message about yourself.",
      hi: "“Apply” ka matlab hai job ke liye formally maangna, yahan apne baare mein message bhejkar.",
    },
  },
  {
    id: "reading-16", section: "english", topic: "reading", level: 3, passage: JOB_PASSAGE,
    en: "Who could NOT do this job?", hi: null,
    options: [{ en: "A student who is free every evening" }, { en: "Someone who speaks English and Hindi" }, { en: "Someone who can only work in the mornings" }, { en: "Someone who has never worked in a café" }],
    answer: 2,
    solution: {
      en: "The hours are 4 p.m. to 9 p.m., so a person free only in the mornings cannot do it. No experience is needed, so the last option can.",
      hi: "Kaam 4 p.m. se 9 p.m. hai, isliye sirf subah free insaan yeh nahin kar sakta. Experience zaroori nahin.",
    },
  },
  {
    id: "reading-17", section: "english", topic: "reading", level: 1, passage: WATER_PASSAGE,
    en: "Why do doctors say waiting until you are thirsty is not a good habit?", hi: null,
    options: [{ en: "Thirst comes only at night" }, { en: "The body may already be a little dry" }, { en: "Water is bad when you are thirsty" }, { en: "Thirst means you drank too much" }],
    answer: 1,
    solution: {
      en: "“thirst often comes after the body is already a little dry”.",
      hi: "“thirst often comes after the body is already a little dry”: pyaas lagne tak body thodi dry ho chuki hoti hai.",
    },
  },
  {
    id: "reading-18", section: "english", topic: "reading", level: 1, passage: WATER_PASSAGE,
    en: "What does pale yellow urine usually show?", hi: null,
    options: [{ en: "You need more water" }, { en: "You are drinking enough" }, { en: "You drank cola" }, { en: "You are ill" }],
    answer: 1,
    solution: {
      en: "“pale yellow usually means you are drinking enough”.",
      hi: "“pale yellow usually means you are drinking enough”.",
    },
  },
  {
    id: "reading-19", section: "english", topic: "reading", level: 2, passage: WATER_PASSAGE,
    en: "Which of these does the passage say also counts?", hi: null,
    options: [{ en: "Cola" }, { en: "Soup" }, { en: "Energy drinks" }, { en: "Sweets" }],
    answer: 1,
    solution: {
      en: "“fruit, soup and milk also count.” Cola is named as not healthy.",
      hi: "Passage mein “fruit, soup and milk also count” likha hai. Cola ko healthy nahin bataya.",
    },
  },
  {
    id: "reading-20", section: "english", topic: "reading", level: 3, passage: WATER_PASSAGE,
    en: "In the last sentence, “However” shows:", hi: null,
    options: [{ en: "an example" }, { en: "a contrast with the sentence before" }, { en: "a reason" }, { en: "the order of events" }],
    answer: 1,
    solution: {
      en: "The sentence before says many drinks count; “However” turns to drinks that are not a good choice. That is a contrast.",
      hi: "Pichhla sentence kehta hai kai drinks count hote hain; “However” ulti baat laata hai, yaani contrast.",
    },
  },
  {
    id: "reading-21", section: "english", topic: "reading", level: 1, passage: LIBRARY_PASSAGE,
    en: "How long can a member keep a book before renewing it?", hi: null,
    options: [{ en: "7 days" }, { en: "10 days" }, { en: "14 days" }, { en: "30 days" }],
    answer: 2,
    solution: {
      en: "“borrow up to four books at a time for 14 days”.",
      hi: "“for 14 days”: kitaab 14 din rakh sakte hain.",
    },
  },
  {
    id: "reading-22", section: "english", topic: "reading", level: 1, passage: LIBRARY_PASSAGE,
    en: "When can a book NOT be renewed?", hi: null,
    options: [{ en: "On weekends" }, { en: "When another member has asked for it" }, { en: "After 6 p.m." }, { en: "When it is a children's book" }],
    answer: 1,
    solution: {
      en: "“only if no other member has asked for it”. So if someone has asked for it, no renewal.",
      hi: "“only if no other member has asked for it”: agar kisi aur ne maangi hai to renew nahin hogi.",
    },
  },
  {
    id: "reading-23", section: "english", topic: "reading", level: 2, passage: LIBRARY_PASSAGE,
    en: "Priya returns 2 books 3 days late. How much is the late fee?", hi: null,
    options: [{ en: "₹10" }, { en: "₹15" }, { en: "₹30" }, { en: "₹60" }],
    answer: 2,
    solution: {
      en: "₹5 per book per day: 5 × 2 books × 3 days = ₹30.",
      hi: "₹5 har kitaab har din: 5 × 2 × 3 = ₹30.",
    },
  },
  {
    id: "reading-24", section: "english", topic: "reading", level: 3, passage: LIBRARY_PASSAGE,
    en: "Which of these is allowed?", hi: null,
    options: [{ en: "Eating a sandwich in the reading room" }, { en: "Bringing a water bottle inside" }, { en: "Borrowing six books at once" }, { en: "Using the children's section at 7 p.m." }],
    answer: 1,
    solution: {
      en: "“Food is not allowed inside, though water bottles are fine.” The limit is four books, and the children's section closes at 6 p.m.",
      hi: "Khana mana hai par “water bottles are fine”. Chaar kitaab tak, aur children's section 6 p.m. band.",
    },
  },
  {
    id: "reading-25", section: "english", topic: "reading", level: 1, passage: TRAIN_PASSAGE,
    en: "At what time will the train leave now?", hi: null,
    options: [{ en: "6:15 p.m." }, { en: "6:55 p.m." }, { en: "7:15 p.m." }, { en: "5:35 p.m." }],
    answer: 1,
    solution: {
      en: "Due at 6:15 p.m., 40 minutes late: 6:15 + 0:40 = 6:55 p.m.",
      hi: "6:15 p.m. + 40 minute = 6:55 p.m.",
    },
  },
  {
    id: "reading-26", section: "english", topic: "reading", level: 1, passage: TRAIN_PASSAGE,
    en: "From which platform will the train leave?", hi: null,
    options: [{ en: "Platform 1" }, { en: "Platform 2" }, { en: "Platform 3" }, { en: "Platform 4" }],
    answer: 2,
    solution: {
      en: "“It will now leave from Platform 3 instead of Platform 1.”",
      hi: "“from Platform 3 instead of Platform 1”: ab Platform 3 se.",
    },
  },
  {
    id: "reading-27", section: "english", topic: "reading", level: 2, passage: TRAIN_PASSAGE,
    en: "A passenger in coach B2 should wait:", hi: null,
    options: [{ en: "at the start of Platform 1" }, { en: "near the middle of the platform" }, { en: "at the food stall on Platform 1" }, { en: "at the end of the platform" }],
    answer: 1,
    solution: {
      en: "Coaches B1 to B4 “should wait near the middle of the platform”, and B2 is one of them.",
      hi: "B1 se B4 coach wale “near the middle of the platform” khade hon; B2 inhi mein hai.",
    },
  },
  {
    id: "reading-28", section: "english", topic: "reading", level: 3, passage: TRAIN_PASSAGE,
    en: "What is the main purpose of the announcement?", hi: null,
    options: [{ en: "To sell food on the platform" }, { en: "To tell passengers about a delay and a platform change" }, { en: "To cancel the train" }, { en: "To announce a new train to Bangalore" }],
    answer: 1,
    solution: {
      en: "It gives the new time (40 minutes late) and the new platform, then says sorry for the delay.",
      hi: "Announcement naya time aur naya platform batata hai, aur delay ke liye sorry kehta hai.",
    },
  },
];
