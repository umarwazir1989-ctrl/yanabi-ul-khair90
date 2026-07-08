export type Course = {
  slug: string;
  icon: string;
  image: string;

  title: string;
  category: string;

  shortDescription: string;
  description: string;

  teacherId: string;

  duration: string;

  fee: string;
  feeType: "ماہانہ" | "ایک مرتبہ";

  classesPerWeek: string;

  level: "ابتدائی" | "متوسط" | "اعلیٰ";

  language: string;

  classType: "فکس" | "لچکدار";

  classSchedule: string;

  batch: string;

  maxStudents: number;

  admissionOpen: boolean;

  certificate: boolean;

  liveClasses: boolean;

  recordings: boolean;

  objectives: string[];

  curriculum: string[];

  requirements: string[];

  outcomes: string[];
};

export const courses: Course[] = [
  {
    slug: "tajweed",

    icon: "📖",

    image: "/courses/tajweed.jpg",

    title: "تجوید القرآن",

    category: "قرآن",

    shortDescription: "قرآن کریم کی درست تجوید کے ساتھ تعلیم۔",

    description:
      "اس کورس میں مخارج، صفات، احکامِ تجوید، مدود اور وقف و ابتدا کی عملی مشق کرائی جاتی ہے۔",

    teacherId: "abdullah",

    duration: "3 ماہ",

    fee: "5000 روپے / ماہ",

    feeType: "ماہانہ",

    classesPerWeek: "ہفتے میں 5 دن",

    level: "ابتدائی",

    language: "اردو",

    classType: "لچکدار",

    classSchedule: "طالب علم اور استاد کی باہمی رضامندی سے",

    batch: "One-to-One",

    maxStudents: 1,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "صحیح مخارج سیکھنا",
      "تجوید کے قواعد سمجھنا",
      "درست تلاوت کرنا",
    ],

    curriculum: [
      "مخارج الحروف",
      "صفات الحروف",
      "احکام نون ساکن",
      "احکام میم ساکن",
      "مدود",
      "وقف و ابتدا",
    ],

    requirements: [
      "موبائل یا کمپیوٹر",
      "انٹرنیٹ کنکشن",
      "روزانہ کم از کم 30 منٹ",
    ],

    outcomes: [
      "درست تجوید",
      "صحیح تلاوت",
      "اعتماد کے ساتھ قرآن پڑھنے کی صلاحیت",
    ],
  },
  {
    slug: "nazra",

    icon: "🕌",

    image: "/courses/nazra.jpg",

    title: "ناظرہ قرآن",

    category: "قرآن",

    shortDescription: "قرآن مجید کو درست انداز سے پڑھنا سیکھیں۔",

    description:
      "یہ کورس ابتدائی طلبہ کے لیے تیار کیا گیا ہے جس میں قاعدہ، درست تلفظ اور روانی پر خصوصی توجہ دی جاتی ہے۔",

    teacherId: "hussain",

    duration: "طالب علم کی رفتار کے مطابق",

    fee: "5000 روپے / ماہ",

    feeType: "ماہانہ",

    classesPerWeek: "ہفتے میں 5 دن",

    level: "ابتدائی",

    language: "اردو",

    classType: "لچکدار",

    classSchedule: "طالب علم اور استاد کی باہمی رضامندی سے",

    batch: "One-to-One",

    maxStudents: 1,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "صحیح تلفظ",
      "روانی سے تلاوت",
      "قرآن سے تعلق مضبوط کرنا",
    ],

    curriculum: [
      "نورانی قاعدہ",
      "درست تلفظ",
      "روزانہ سبق",
      "روانی",
      "تلاوت",
    ],

    requirements: [
      "نورانی قاعدہ",
      "انٹرنیٹ کنکشن",
    ],

    outcomes: [
      "روانی سے ناظرہ",
      "صحیح تلفظ",
      "اعتماد کے ساتھ قرآن کریم پڑھنے کی صلاحیت",
    ],
  },
  {
    slug: "hifz",

    icon: "🕌",

    image: "/courses/hifz.jpg",

    title: "حفظ القرآن",

    category: "قرآن",

    shortDescription: "مکمل حفظ قرآن کا آن لائن پروگرام۔",

    description:
      "یہ کورس طلبہ کو منظم انداز میں حفظ قرآن کروانے کے لیے ترتیب دیا گیا ہے، جس میں سبق، سبق سنانا، منزل اور دور کا باقاعدہ نظام شامل ہے۔",

    teacherId: "hussain",

    duration: "طالب علم کی رفتار کے مطابق",

    fee: "5000 روپے / ماہ",

    feeType: "ماہانہ",

    classesPerWeek: "ہفتے میں 6 دن",

    level: "متوسط",

    language: "اردو",

    classType: "لچکدار",

    classSchedule: "طالب علم اور استاد کی باہمی رضامندی سے",

    batch: "One-to-One",

    maxStudents: 1,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "مکمل حفظ قرآن",
      "روزانہ سبق یاد کرنا",
      "منزل مضبوط کرنا",
    ],

    curriculum: [
      "روزانہ سبق",
      "سبق سنانا",
      "منزل",
      "دور",
      "امتحان",
    ],

    requirements: [
      "روزانہ کم از کم 2 گھنٹے",
      "انٹرنیٹ کنکشن",
      "والدین کا تعاون",
    ],

    outcomes: [
      "حافظ قرآن بننا",
      "قرآن کریم مضبوطی سے یاد ہونا",
      "تجوید کے ساتھ حفظ مکمل کرنا",
    ],
  },
  {
    slug: "hadith",

    icon: "📚",

    image: "/courses/hadith.jpg",

    title: "علوم الحدیث",

    category: "حدیث",

    shortDescription: "حدیث نبوی ﷺ اور علوم حدیث کی تعلیم۔",

    description:
      "اس کورس میں اصولِ حدیث، صحاح ستہ، راویوں کا تعارف، جرح و تعدیل اور منتخب احادیث کا تفصیلی مطالعہ کرایا جاتا ہے۔",

    teacherId: "abdullah",

    duration: "6 ماہ",

    fee: "5000 روپے / ماہ",

    feeType: "ماہانہ",

    classesPerWeek: "ہفتے میں 3 دن",

    level: "اعلیٰ",

    language: "اردو",

    classType: "فکس",

    classSchedule: "پیر، بدھ، جمعہ | شام 7:00 تا 8:00",

    batch: "Evening Batch",

    maxStudents: 30,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "اصول حدیث سیکھنا",
      "صحاح ستہ کا تعارف",
      "احادیث کو صحیح انداز میں سمجھنا",
    ],

    curriculum: [
      "اصول حدیث",
      "صحاح ستہ",
      "راوی",
      "جرح و تعدیل",
    ],

    requirements: [
      "عربی زبان کی بنیادی سمجھ",
      "اسلامیات کا بنیادی علم",
      "انٹرنیٹ کنکشن",
    ],

    outcomes: [
      "علوم حدیث کی بنیادی مہارت",
      "احادیث کا فہم",
      "اصول حدیث سے واقفیت",
    ],
  },
  {
    slug: "arabic",

    icon: "🗣️",

    image: "/courses/arabic.jpg",

    title: "عربی زبان",

    category: "عربی",

    shortDescription: "عربی بولنا، لکھنا اور سمجھنا سیکھیں۔",

    description:
      "روزمرہ گفتگو، گرامر، مطالعہ اور فہمِ قرآن کے لیے عربی زبان کا جامع آن لائن کورس۔",

    teacherId: "maryam",

    duration: "3 ماہ",

    fee: "3000 روپے / ماہ",

    feeType: "ماہانہ",

    classesPerWeek: "ہفتے میں 3 دن",

    level: "ابتدائی",

    language: "عربی",

    classType: "فکس",

    classSchedule: "منگل، جمعرات، ہفتہ | شام 6:00 تا 7:00",

    batch: "Ladies Batch",

    maxStudents: 25,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "عربی گفتگو",
      "گرامر",
      "قرآن فہمی",
    ],

    curriculum: [
      "حروف",
      "الفاظ",
      "جملے",
      "مکالمہ",
      "گرامر",
    ],

    requirements: [
      "ابتدائی تعلیم",
      "انٹرنیٹ کنکشن",
    ],

    outcomes: [
      "بنیادی عربی بولنے کی صلاحیت",
      "سادہ عربی عبارت سمجھنے کی صلاحیت",
      "قرآن فہمی میں بہتری",
    ],
  },
  {
    slug: "fiqh",

    icon: "⚖️",

    image: "/courses/fiqh.jpg",

    title: "فقہ اسلامی",

    category: "فقہ",

    shortDescription: "روزمرہ مسائل اور اسلامی احکام۔",

    description:
      "اس کورس میں نماز، روزہ، زکوٰۃ، حج، طہارت، معاملات اور روزمرہ زندگی کے فقہی مسائل قرآن و سنت کی روشنی میں پڑھائے جاتے ہیں۔",

    teacherId: "sanaullah",

    duration: "2 ماہ",

    fee: "2500 روپے",

    feeType: "ایک مرتبہ",

    classesPerWeek: "ہفتے میں 2 دن",

    level: "ابتدائی",

    language: "اردو",

    classType: "فکس",

    classSchedule: "ہفتہ اور اتوار | صبح 10:00 تا 11:30",

    batch: "Weekend Batch",

    maxStudents: 100,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "عبادات کی درست ادائیگی",
      "روزمرہ فقہی مسائل کو سمجھنا",
      "اسلامی احکام پر عمل کرنا",
    ],

    curriculum: [
      "نماز",
      "روزہ",
      "زکوٰۃ",
      "حج",
      "طہارت",
      "معاملات",
    ],

    requirements: [
      "ابتدائی اسلامی معلومات",
      "انٹرنیٹ کنکشن",
    ],

    outcomes: [
      "روزمرہ فقہی مسائل کی سمجھ",
      "عبادات صحیح طریقے سے ادا کرنا",
      "اسلامی احکام پر اعتماد کے ساتھ عمل کرنا",
    ],
  },
  {
    slug: "aqeedah",

    icon: "⭐",

    image: "/courses/aqeedah.jpg",

    title: "عقیدہ",

    category: "عقیدہ",

    shortDescription: "اہل السنۃ والجماعۃ کے عقائد کی تعلیم۔",

    description:
      "اس کورس میں توحید، ایمان، اسماء و صفات، ختم نبوت، آخرت اور اہل السنۃ والجماعۃ کے بنیادی عقائد کو قرآن و سنت کی روشنی میں پڑھایا جاتا ہے۔",

    teacherId: "sanaullah",

    duration: "2 ماہ",

    fee: "2500 روپے",

    feeType: "ایک مرتبہ",

    classesPerWeek: "ہفتے میں 2 دن",

    level: "ابتدائی",

    language: "اردو",

    classType: "فکس",

    classSchedule: "ہفتہ اور اتوار | شام 5:00 تا 6:30",

    batch: "Weekend Batch",

    maxStudents: 50,

    admissionOpen: true,

    certificate: true,

    liveClasses: true,

    recordings: true,

    objectives: [
      "صحیح اسلامی عقیدہ سیکھنا",
      "توحید اور ایمان کو سمجھنا",
      "باطل عقائد سے حفاظت",
    ],

    curriculum: [
      "توحید",
      "ایمان",
      "اسماء و صفات",
      "ختم نبوت",
      "آخرت",
      "بدعات کا تعارف",
    ],

    requirements: [
      "ابتدائی اسلامی معلومات",
      "انٹرنیٹ کنکشن",
    ],

    outcomes: [
      "درست اسلامی عقیدہ",
      "اہل السنۃ والجماعۃ کے عقائد کی سمجھ",
      "قرآن و سنت کی روشنی میں عقیدہ مضبوط ہونا",
    ],
  },

];