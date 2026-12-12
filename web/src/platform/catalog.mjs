function lessons(rows) {
  return rows.map(([ar, en]) => ({ ar, en }));
}

export const DEFAULT_COURSES = [
  {
    id: "CRS-SCRATCH",
    category: "prog",
    titleAr: "البرمجة للصغار مع Scratch",
    titleEn: "Coding for kids with Scratch",
    summaryAr: "يبني الطفل ألعاباً وقصصاً متحركة بالسحب والإفلات، ويتعلم التسلسل والتكرار والشروط بلا كتابة أوامر.",
    summaryEn: "Children build games and animated stories with drag and drop, and learn sequence, loops, and conditions without typing code.",
    ageMin: 7,
    ageMax: 11,
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    weeks: 5,
    listCurrency: "SYP",
    listAmount: 120000,
    syllabus: lessons([
      ["تعرّف على Scratch والشخصيات", "Meet Scratch and sprites"],
      ["الحركة والتسلسل", "Motion and sequence"],
      ["التكرار", "Loops"],
      ["الأحداث والمفاتيح", "Events and keys"],
      ["الشروط", "Conditions"],
      ["المتغيرات والنقاط", "Variables and score"],
      ["الأصوات والخلفيات", "Sounds and backdrops"],
      ["قصة متحركة", "An animated story"],
      ["لعبة التقاط", "A catch game"],
      ["مشروع التخرج", "Final project"],
    ]),
  },
  {
    id: "CRS-PROG",
    category: "prog",
    titleAr: "أساسيات البرمجة بلغة Python",
    titleEn: "Programming basics with Python",
    summaryAr: "أول لغة برمجة حقيقية: من المتغيرات حتى برنامج صغير يحل مشكلة من الحياة اليومية.",
    summaryEn: "A first real programming language: from variables to a small program that solves an everyday problem.",
    ageMin: 12,
    ageMax: 40,
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    weeks: 6,
    listCurrency: "SYP",
    listAmount: 150000,
    syllabus: lessons([
      ["تجهيز البيئة وأول برنامج", "Setup and a first program"],
      ["المتغيرات والأنواع", "Variables and types"],
      ["الإدخال والإخراج", "Input and output"],
      ["الشروط", "Conditions"],
      ["الحلقات", "Loops"],
      ["القوائم", "Lists"],
      ["الدوال", "Functions"],
      ["القواميس", "Dictionaries"],
      ["التعامل مع الأخطاء", "Handling errors"],
      ["الملفات", "Files"],
      ["مشروع: آلة حاسبة للمصروف", "Project: an expense calculator"],
      ["مراجعة ومشروع التخرج", "Review and final project"],
    ]),
  },
  {
    id: "CRS-WEB",
    category: "prog",
    titleAr: "تصميم المواقع بـ HTML وCSS",
    titleEn: "Building websites with HTML and CSS",
    summaryAr: "يصمم المتعلم صفحة شخصية متجاوبة تعمل على الهاتف والحاسوب، ويرفعها على الإنترنت.",
    summaryEn: "Learners design a responsive personal page that works on phone and desktop, then publish it.",
    ageMin: 13,
    ageMax: 40,
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    weeks: 5,
    listCurrency: "SYP",
    listAmount: 175000,
    syllabus: lessons([
      ["كيف يعمل الويب", "How the web works"],
      ["بنية صفحة HTML", "HTML page structure"],
      ["النصوص والصور والروابط", "Text, images, and links"],
      ["النماذج", "Forms"],
      ["أساسيات CSS", "CSS basics"],
      ["الألوان والخطوط", "Colors and fonts"],
      ["Flexbox", "Flexbox"],
      ["التصميم المتجاوب", "Responsive design"],
      ["صفحة شخصية كاملة", "A complete personal page"],
      ["النشر على الإنترنت", "Publishing online"],
    ]),
  },
  {
    id: "CRS-AI",
    category: "prog",
    titleAr: "مدخل إلى الذكاء الاصطناعي",
    titleEn: "Introduction to artificial intelligence",
    summaryAr: "ما هو الذكاء الاصطناعي، كيف تتعلم الآلة من البيانات، وكيف نستخدم أدواته بوعي ومسؤولية.",
    summaryEn: "What AI is, how machines learn from data, and how to use AI tools thoughtfully and responsibly.",
    ageMin: 15,
    ageMax: 40,
    levelAr: "متوسط",
    levelEn: "Intermediate",
    weeks: 5,
    listCurrency: "SYP",
    listAmount: 200000,
    syllabus: lessons([
      ["ما هو الذكاء الاصطناعي", "What AI is"],
      ["البيانات وأنواعها", "Data and its types"],
      ["كيف تتعلم الآلة", "How machines learn"],
      ["التصنيف والتنبؤ", "Classification and prediction"],
      ["الشبكات العصبية ببساطة", "Neural networks, simply"],
      ["النماذج اللغوية", "Language models"],
      ["كتابة تعليمات جيدة", "Writing good prompts"],
      ["الأخطاء والانحياز", "Errors and bias"],
      ["الخصوصية والاستخدام المسؤول", "Privacy and responsible use"],
      ["مشروع: مصنف صور بسيط", "Project: a simple image classifier"],
    ]),
  },
  {
    id: "CRS-MATH-KIDS",
    category: "math",
    titleAr: "الحساب الذهني والتفكير الرياضي",
    titleEn: "Mental math and mathematical thinking",
    summaryAr: "ألعاب وتمارين قصيرة تبني سرعة الحساب وفهم الأعداد، وتجعل الرياضيات ممتعة للطفل.",
    summaryEn: "Short games and exercises that build number sense and calculation speed, and make math fun.",
    ageMin: 6,
    ageMax: 10,
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    weeks: 4,
    listCurrency: "SYP",
    listAmount: 90000,
    syllabus: lessons([
      ["الأعداد ومنازلها", "Numbers and place value"],
      ["الجمع الذهني", "Mental addition"],
      ["الطرح الذهني", "Mental subtraction"],
      ["جدول الضرب بالألعاب", "Times tables through games"],
      ["القسمة ببساطة", "Division, simply"],
      ["الأنماط والتسلسل", "Patterns and sequences"],
      ["الكسور بالصور", "Fractions with pictures"],
      ["مسائل من الحياة", "Everyday problems"],
    ]),
  },
  {
    id: "CRS-MATH",
    category: "math",
    titleAr: "أساسيات الجبر",
    titleEn: "Algebra foundations",
    summaryAr: "من المتغير حتى المعادلة والدالة الخطية، بشرح خطوة بخطوة وتمارين محلولة.",
    summaryEn: "From variables to equations and linear functions, explained step by step with worked exercises.",
    ageMin: 12,
    ageMax: 18,
    levelAr: "متوسط",
    levelEn: "Intermediate",
    weeks: 6,
    listCurrency: "SYP",
    listAmount: 120000,
    syllabus: lessons([
      ["الأعداد الصحيحة والعمليات", "Integers and operations"],
      ["المتغيرات والعبارات", "Variables and expressions"],
      ["تبسيط العبارات", "Simplifying expressions"],
      ["المعادلات من الدرجة الأولى", "Linear equations"],
      ["المتراجحات", "Inequalities"],
      ["المستوى الإحداثي", "The coordinate plane"],
      ["الدالة الخطية", "Linear functions"],
      ["جمل المعادلات", "Systems of equations"],
      ["القوى والجذور", "Powers and roots"],
      ["مراجعة واختبار", "Review and test"],
    ]),
  },
  {
    id: "CRS-PHYS-LAB",
    category: "phys",
    titleAr: "تجارب علمية ممتعة",
    titleEn: "Fun science experiments",
    summaryAr: "تجارب آمنة بأدوات من البيت تشرح الضوء والصوت والمغناطيس والماء.",
    summaryEn: "Safe experiments with things from home that explain light, sound, magnets, and water.",
    ageMin: 8,
    ageMax: 12,
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    weeks: 4,
    listCurrency: "SYP",
    listAmount: 100000,
    syllabus: lessons([
      ["كيف يفكر العالِم", "How scientists think"],
      ["الماء وحالاته", "Water and its states"],
      ["الطفو والغرق", "Floating and sinking"],
      ["الضوء والظل", "Light and shadow"],
      ["الصوت والاهتزاز", "Sound and vibration"],
      ["المغناطيس", "Magnets"],
      ["الكهرباء البسيطة", "Simple electricity"],
      ["معرض التجارب", "Experiment showcase"],
    ]),
  },
  {
    id: "CRS-PHYS",
    category: "phys",
    titleAr: "الفيزياء: الحركة والقوة",
    titleEn: "Physics: motion and force",
    summaryAr: "القياس والسرعة والتسارع وقوانين نيوتن، مع أمثلة من الحياة ومسائل محلولة.",
    summaryEn: "Measurement, speed, acceleration, and Newton's laws, with everyday examples and worked problems.",
    ageMin: 13,
    ageMax: 18,
    levelAr: "متوسط",
    levelEn: "Intermediate",
    weeks: 5,
    listCurrency: "SYP",
    listAmount: 120000,
    syllabus: lessons([
      ["القياس والوحدات", "Measurement and units"],
      ["المسافة والإزاحة", "Distance and displacement"],
      ["السرعة", "Speed and velocity"],
      ["التسارع", "Acceleration"],
      ["القوة والكتلة", "Force and mass"],
      ["قوانين نيوتن", "Newton's laws"],
      ["الاحتكاك", "Friction"],
      ["الشغل والطاقة", "Work and energy"],
      ["مراجعة واختبار", "Review and test"],
    ]),
  },
];

const DESCRIPTIVE = ["category", "titleAr", "titleEn", "summaryAr", "summaryEn", "ageMin", "ageMax", "levelAr", "levelEn", "weeks", "syllabus"];

export function defaultCourses() {
  return DEFAULT_COURSES.map((course) => ({ ...course, priceSyp: course.listAmount, sample: true, published: true }));
}

export function mergeCatalog(db) {
  let changed = false;
  for (const course of defaultCourses()) {
    const current = db.courses.find((item) => item.id === course.id);
    if (!current) {
      db.courses.push(course);
      changed = true;
      continue;
    }
    if (!current.sample) continue;
    for (const key of DESCRIPTIVE) {
      if (JSON.stringify(current[key]) !== JSON.stringify(course[key])) {
        current[key] = course[key];
        changed = true;
      }
    }
  }
  const order = DEFAULT_COURSES.map((item) => item.id);
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
  const sorted = [...db.courses].sort((a, b) => rank(a.id) - rank(b.id));
  if (sorted.some((item, index) => item !== db.courses[index])) {
    db.courses = sorted;
    changed = true;
  }
  return changed;
}
