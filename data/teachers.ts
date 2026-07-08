export type Teacher = {
  id: string;

  name: string;

  gender: "male" | "female";

  image: string;

  designation: string;

  department: string;

  specialization: string;

  qualification: string;

  experience: string;

  languages: string[];

  city: string;

  country: string;

  email: string;

  whatsapp: string;

  bio: string;

  books: string[];

  achievements: string[];

  social: {
    facebook: string;
    youtube: string;
    website: string;
  };
};

export const teachers: Teacher[] = [
  {
    id: "abdullah",

    name: "حافظ عبد اللہ فاروقی",

    gender: "male",

    image: "/teachers/abdullah.jpg",

    designation: "استاد",

    department: "شعبہ تجوید و حدیث وعربی",

    specialization: "تجوید القرآن، عربی زبان",

    qualification: "شہادۃ العالمیہ",

    experience: "10 سال",

    languages: ["اردو", "عربی"],

    city: "لاہور",

    country: "پاکستان",

    email: "abdullah@example.com",

    whatsapp: "03001234567",

    bio:
      "قاری عبد اللہ گزشتہ دس سال سے قرآن کریم، تجوید اور عربی زبان کی تدریس سے وابستہ ہیں۔",

    books: [
      "نورانی قاعدہ",
      "تجوید القرآن",
      "العربیۃ بین یدیک",
    ],

    achievements: [
      "10 سال تدریسی تجربہ",
      "سینکڑوں طلبہ کو تجوید کی تعلیم",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },

  {
    id: "fatima",

    name: "استاذہ فاطمہ",

    gender: "female",

    image: "/teachers/fatima.jpg",

    designation: "استاذہ",

    department: "شعبہ خواتین",

    specialization: "ناظرہ قرآن اور حفظ القرآن",

    qualification: "حفظ القرآن اور شارٹ کورس",

    experience: "8 سال",

    languages: ["اردو"],

    city: "لاہور",

    country: "پاکستان",

    email: "fatima@example.com",

    whatsapp: "03001234568",

    bio:
      "استاذہ فاطمہ خواتین اور بچیوں کی اسلامی تعلیم میں خصوصی مہارت رکھتی ہیں۔",

    books: [
      "نورانی قاعدہ",
      "ناظرہ قرآن",
      "حفظ القرآن",
    ],

    achievements: [
      "8 سال تدریسی تجربہ",
      "خواتین کی دینی تعلیم میں خصوصی خدمات",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },

  {
    id: "maryam",

    name: "استاذہ مریم",

    gender: "female",

    image: "/teachers/maryam.jpg",

    designation: "استاذہ",

    department: "شعبہ عربی و علوم اسلامیہ",

    specialization: "تجوید و قراءت، تفسیر القرآن، حدیث و علوم الحدیث",

    qualification: "MA Arabic",

    experience: "6 سال",

    languages: ["اردو", "English"],

    city: "لاہور",

    country: "پاکستان",

    email: "maryam@example.com",

    whatsapp: "03001234569",

    bio:
      "استاذہ مریم آن لائن عربی زبان، مکالمہ، تفسیر اور علومِ حدیث پڑھانے کا وسیع تجربہ رکھتی ہیں۔",

    books: [
      "تفسیر ابن کثیر",
      "صحیح بخاری",
      "العربیۃ بین یدیک",
    ],

    achievements: [
      "آن لائن تدریس میں مہارت",
      "عربی زبان کی ماہر مدرسہ",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },

  {
    id: "sanaullah",

    name: "حافظ ثناء اللہ فاروقی",

    gender: "male",

    image: "/teachers/sanaullah.jpg",

    designation: "استاد",

    department: "شعبہ فقہ و علوم اسلامیہ",

    specialization: "فقہ اسلامی، عقیدہ",

    qualification: "شہادۃ العالمیہ",

    experience: "12 سال",

    languages: ["اردو", "عربی"],

    city: "لاہور",

    country: "پاکستان",

    email: "sanaullah@example.com",

    whatsapp: "03001234570",

    bio:
      "حافظ ثناء اللہ فاروقی فقہ اسلامی، عقیدہ اور اسلامی علوم کی تدریس میں وسیع تجربہ رکھتے ہیں۔",

    books: [
      "بلوغ المرام",
      "عمدۃ الاحکام",
      "کتاب التوحید",
    ],

    achievements: [
      "12 سال تدریسی تجربہ",
      "فقہ اسلامی کے متعدد کورسز کی تدریس",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },

  {
    id: "hussain",

    name: "حافظ حسین فاروقی",

    gender: "male",

    image: "/teachers/hussain.jpg",

    designation: "استاد",

    department: "شعبہ قرآن",

    specialization: "ناظرہ قرآن، حفظ القرآن",

    qualification: "حفظ القرآن",

    experience: "9 سال",

    languages: ["اردو"],

    city: "لاہور",

    country: "پاکستان",

    email: "hussain@example.com",

    whatsapp: "+923024655072",

    bio:
      "حافظ حسین فاروقی ناظرہ اور حفظ القرآن کے شعبہ میں کئی سال سے تدریسی خدمات انجام دے رہے ہیں۔",

    books: [
      "نورانی قاعدہ",
      "حفظ القرآن",
    ],

    achievements: [
      "9 سال تدریسی تجربہ",
      "متعدد حفاظ کی تربیت",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },

  {
    id: "usman",

    name: "عثمان وزیر",

    gender: "male",

    image: "/teachers/usman.jpg",

    designation: "استاد",

    department: "شعبہ کمپیوٹر و آن لائن تعلیم",

    specialization: "اسلامیات، کمپیوٹر، ویب ڈویلپمنٹ",

    qualification: "BS Computer Science",

    experience: "5 سال",

    languages: ["اردو", "English"],

    city: "لاہور",

    country: "پاکستان",

    email: "usman@example.com",

    whatsapp: "03001234572",

    bio:
      "عثمان وزیر آن لائن اسلامی تعلیم، ویب ڈویلپمنٹ اور جدید ٹیکنالوجی کے ذریعے تعلیمی نظام کی ترقی پر کام کر رہے ہیں۔",

    books: [
      "ویب ڈویلپمنٹ",
      "اسلامی مطالعات",
      "ڈیجیٹل لرننگ",
    ],

    achievements: [
      "اسلامی LMS کی تیاری",
      "جدید آن لائن تعلیمی نظام کی ترقی",
    ],

    social: {
      facebook: "",
      youtube: "",
      website: "",
    },
  },
];