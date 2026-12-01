export type Hub = "study" | "language" | "learning";
export type Resource = {
  id: string;
  name: string;
  hub: Hub;
  description: string;
  descriptionAr: string;
  categories: string[];
  url: string;
  cost: "free" | "freemium" | "paid";
  recommended?: boolean;
  discord?: string;
  monogram: string;
  color: string;
};
export const categoryLabels: Record<string, string> = {
  Community: "مجتمعات",
  Accountability: "شريك دراسة",
  Timers: "مؤقتات",
  Speaking: "محادثة",
  Listening: "استماع",
  Vocabulary: "مفردات",
  Grammar: "قواعد",
  Pronunciation: "نطق",
  "Language exchange": "تبادل لغوي",
  Programming: "برمجة",
  "Artificial Intelligence": "ذكاء اصطناعي",
  Mathematics: "رياضيات",
  Design: "تصميم",
  Communication: "تواصل",
  Leadership: "قيادة",
  "Personal Development": "تطوير الذات",
  "Career Development": "تطوير مهني",
};
export const resources: Resource[] = [
  {
    id: "studystream",
    name: "StudyStream",
    hub: "study",
    description:
      "A shared virtual study room. Settle in alongside people quietly working toward their own goals.",
    descriptionAr:
      "غرفة دراسة افتراضية مشتركة. ادرس بهدوء بجوار أشخاص يعملون لتحقيق أهدافهم.",
    categories: ["Community"],
    url: "https://www.studystream.live/",
    cost: "freemium",
    recommended: true,
    monogram: "ss",
    color: "#486959",
  },
  {
    id: "studytogether",
    name: "Study Together",
    hub: "study",
    description:
      "Now part of StudyStream. Discover their study community and continue at its new home.",
    descriptionAr:
      "أصبحت جزءًا من StudyStream. اكتشف مجتمع الدراسة وانتقل إلى منصته الجديدة.",
    categories: ["Community"],
    url: "https://www.studytogether.com/",
    cost: "freemium",
    discord: "https://discord.gg/study",
    monogram: "st",
    color: "#806b51",
  },
  {
    id: "focusmate",
    name: "Focusmate",
    hub: "study",
    description:
      "Book a quiet video session with an accountability partner. Share an intention, then get to work.",
    descriptionAr:
      "احجز جلسة فيديو هادئة مع شريك للمساءلة. شارك هدفك ثم ابدأ العمل.",
    categories: ["Accountability"],
    url: "https://www.focusmate.com/",
    cost: "freemium",
    recommended: true,
    monogram: "fm",
    color: "#675c82",
  },
  {
    id: "pomofocus",
    name: "Pomofocus",
    hub: "study",
    description:
      "A simple browser timer for alternating focused work and restorative breaks.",
    descriptionAr: "مؤقت بسيط في المتصفح للتناوب بين العمل المركز والاستراحات.",
    categories: ["Timers"],
    url: "https://pomofocus.io/",
    cost: "freemium",
    monogram: "pf",
    color: "#a65b4b",
  },
  {
    id: "english-discord",
    name: "English Community",
    hub: "language",
    description:
      "Join the English Discord community for live conversation, questions, and speaking practice.",
    descriptionAr:
      "انضم إلى مجتمع الإنجليزية في ديسكورد للمحادثة المباشرة والأسئلة والتدرب على التحدث.",
    categories: ["Speaking", "Grammar"],
    url: "https://discord.com/servers/363985050578190336",
    discord: "https://discord.gg/english",
    cost: "free",
    recommended: true,
    monogram: "En",
    color: "#556491",
  },
  {
    id: "bbc",
    name: "BBC Learning English",
    hub: "language",
    description:
      "Short lessons, everyday conversations, grammar explanations, and listening practice from the BBC.",
    descriptionAr:
      "دروس قصيرة ومحادثات يومية وشرح للقواعد وتدريب على الاستماع من بي بي سي.",
    categories: ["Listening", "Grammar", "Vocabulary"],
    url: "https://www.bbc.co.uk/learningenglish/",
    cost: "free",
    recommended: true,
    monogram: "BBC",
    color: "#253d57",
  },
  {
    id: "duolingo",
    name: "Duolingo",
    hub: "language",
    description:
      "Bite-sized lessons to build a regular vocabulary and grammar practice in your chosen language.",
    descriptionAr:
      "دروس قصيرة لبناء عادة منتظمة لتعلم المفردات والقواعد في اللغة التي تختارها.",
    categories: ["Vocabulary", "Grammar"],
    url: "https://www.duolingo.com/",
    cost: "freemium",
    monogram: "duo",
    color: "#587b34",
  },
  {
    id: "youglish",
    name: "YouGlish",
    hub: "language",
    description:
      "Hear words and phrases in real video contexts. Compare pronunciation and build your ear.",
    descriptionAr:
      "استمع إلى الكلمات والعبارات في سياق فيديو حقيقي وقارن النطق وطوّر استماعك.",
    categories: ["Pronunciation", "Listening"],
    url: "https://youglish.com/",
    cost: "freemium",
    monogram: "yg",
    color: "#945642",
  },
  {
    id: "tandem",
    name: "Tandem",
    hub: "language",
    description:
      "Find a language exchange partner and learn through conversation with each other.",
    descriptionAr: "اعثر على شريك للتبادل اللغوي وتعلما من خلال المحادثة معًا.",
    categories: ["Language exchange", "Speaking"],
    url: "https://tandem.net/",
    cost: "freemium",
    monogram: "ta",
    color: "#8a5364",
  },
  {
    id: "coursera",
    name: "Coursera",
    hub: "learning",
    description:
      "Explore university and industry courses. Access, certificates, and pricing vary by course.",
    descriptionAr:
      "استكشف دورات جامعية ومهنية. يختلف الوصول والشهادات والسعر حسب الدورة.",
    categories: ["Artificial Intelligence", "Leadership", "Career Development"],
    url: "https://www.coursera.org/",
    cost: "freemium",
    recommended: true,
    monogram: "C",
    color: "#345d91",
  },
  {
    id: "edx",
    name: "edX",
    hub: "learning",
    description:
      "University-level courses across disciplines. Check each course for free access and paid options.",
    descriptionAr:
      "دورات بمستوى جامعي في تخصصات متنوعة. تحقق من الخيارات المجانية والمدفوعة لكل دورة.",
    categories: ["Artificial Intelligence", "Mathematics", "Leadership"],
    url: "https://www.edx.org/",
    cost: "freemium",
    monogram: "edX",
    color: "#496662",
  },
  {
    id: "khan",
    name: "Khan Academy",
    hub: "learning",
    description:
      "Build strong foundations with free lessons and practice in mathematics, science, and more.",
    descriptionAr:
      "ابنِ أساسًا قويًا بدروس وتمارين مجانية في الرياضيات والعلوم وغيرها.",
    categories: ["Mathematics"],
    url: "https://www.khanacademy.org/",
    cost: "free",
    recommended: true,
    monogram: "ka",
    color: "#3d796b",
  },
  {
    id: "edraak",
    name: "Edraak · إدراك",
    hub: "learning",
    description:
      "Arabic-language courses in technology, work readiness, communication, and personal growth.",
    descriptionAr:
      "دورات باللغة العربية في التكنولوجيا والاستعداد للعمل والتواصل وتطوير الذات.",
    categories: ["Communication", "Personal Development", "Career Development"],
    url: "https://www.edraak.org/",
    cost: "free",
    recommended: true,
    monogram: "إ",
    color: "#3d7a85",
  },
  {
    id: "freecodecamp",
    name: "freeCodeCamp",
    hub: "learning",
    description:
      "Learn to code by building projects, with a free curriculum and hands-on exercises.",
    descriptionAr:
      "تعلم البرمجة من خلال المشاريع عبر منهج مجاني وتمارين عملية.",
    categories: ["Programming"],
    url: "https://www.freecodecamp.org/",
    cost: "free",
    monogram: "fc",
    color: "#343d58",
  },
  {
    id: "roadmap",
    name: "roadmap.sh",
    hub: "learning",
    description:
      "Follow community-built learning roadmaps for development, AI, design, and technical careers.",
    descriptionAr:
      "اتبع خرائط تعلم من المجتمع للبرمجة والذكاء الاصطناعي والتصميم والمسارات التقنية.",
    categories: [
      "Programming",
      "Artificial Intelligence",
      "Design",
      "Career Development",
    ],
    url: "https://roadmap.sh/",
    cost: "freemium",
    monogram: "r.",
    color: "#745f3c",
  },
  {
    id: "ted",
    name: "TED",
    hub: "learning",
    description:
      "Thoughtful talks that open a new perspective on communication, creativity, and personal growth.",
    descriptionAr: "أحاديث تفتح آفاقًا جديدة في التواصل والإبداع والنمو الشخصي.",
    categories: [
      "Communication",
      "Personal Development",
      "Leadership",
      "Design",
    ],
    url: "https://www.ted.com/",
    cost: "free",
    monogram: "TED",
    color: "#a94639",
  },
];
export const learningPaths = [
  {
    title: "Your first line of code",
    ar: "خطوتك الأولى في البرمجة",
    steps: ["Khan Academy", "freeCodeCamp", "roadmap.sh"],
    ids: ["khan", "freecodecamp", "roadmap"],
    description:
      "Understand the basics. Build something small. Choose your next direction.",
    descriptionAr: "افهم الأساسيات. ابنِ مشروعًا صغيرًا. اختر اتجاهك القادم.",
  },
  {
    title: "Find your voice in English",
    ar: "عبّر عن نفسك بالإنجليزية",
    steps: ["BBC Learning English", "YouGlish", "Tandem"],
    ids: ["bbc", "youglish", "tandem"],
    description:
      "Listen with intention. Practice the sounds. Have a real conversation.",
    descriptionAr: "استمع بانتباه. تدرب على الأصوات. ابدأ محادثة حقيقية.",
  },
];
