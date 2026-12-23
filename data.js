/* German Journey | Complete A0 -> B1 Curriculum Data */
(function () {
  "use strict";

  const LEVELS = [
    { id: "A0", label: "A0 · البداية", title: "البداية والصوتيات", desc: "الحروف، النطق، التحيّة، الأرقام، وأدوات التعريف." },
    { id: "A1", label: "A1 · الأساسيات", title: "أساسيات التواصل", desc: "تركيب الجملة، تصريف الأفعال، العائلة، الأكل، والروتين اليومي." },
    { id: "A2", label: "A2 · التطوير", title: "التعامل اليومي", desc: "الماضي القريب، المواصلات، الصحة، السكن، والأفعال المنفصلة." },
    { id: "B1", label: "B1 · الاستقلالية", title: "العمل و Ausbildung", desc: "إبداء الرأي، الجمل المركّبة، الإيميل الرسمي، المقابلة، والتكوين المهني." }
  ];

  const DAILY_TASKS = [
    { id: "t0", title: "مراجعة درس سابق أو بطاقات مستحقة", mins: 20, desc: "ابدأ بتثبيت اللي تعلّمتو قبل" },
    { id: "t1", title: "درس جديد وفهم القاعدة والأمثلة", mins: 30, desc: "اقرأ الشرح واسمع الأمثلة بالصوت" },
    { id: "t2", title: "حفظ الكلمات الجديدة مع أدواتها", mins: 20, desc: "أداة كل اسم (der، die، das)" },
    { id: "t3", title: "تطبيق عملي وكتابة 5 جمل", mins: 25, desc: "اكتب في ملاحظات الدرس بصيغتك" },
    { id: "t4", title: "استماع ونطق بصوت مرتفع", mins: 15, desc: "قلّد النطق مباشرة (Shadowing)" },
    { id: "t5", title: "اختبار الدرس وتصحيح الأخطاء", mins: 10, desc: "حاول توصل 80% فأكثر" }
  ];

  const ALPHABET = [
    { char: "Aa", speak: "A", pron: "آ (مفتوحة)", example: "Apfel", exArt: "der", exAr: "تفاحة", cat: "basic" },
    { char: "Bb", speak: "B", pron: "بي (خفيفة)", example: "Buch", exArt: "das", exAr: "كتاب", cat: "basic" },
    { char: "Cc", speak: "C", pron: "تسي", example: "Café", exArt: "das", exAr: "مقهى", cat: "basic" },
    { char: "Dd", speak: "D", pron: "دي", example: "Danke", exArt: "", exAr: "شكراً", cat: "basic" },
    { char: "Ee", speak: "E", pron: "إيه (مفتوحة مثل é)", example: "Essen", exArt: "das", exAr: "أكل", cat: "basic" },
    { char: "Ff", speak: "F", pron: "إف", example: "Familie", exArt: "die", exAr: "عائلة", cat: "basic" },
    { char: "Gg", speak: "G", pron: "غي (ج مصرية)", example: "Guten Tag", exArt: "", exAr: "نهارك طيب", cat: "basic" },
    { char: "Hh", speak: "H", pron: "ها (تنطق هـ)", example: "Haus", exArt: "das", exAr: "دار", cat: "basic" },
    { char: "Ii", speak: "I", pron: "إي (مكسورة/حادة)", example: "Ich", exArt: "", exAr: "أنا", cat: "basic" },
    { char: "Jj", speak: "J", pron: "يوت (تتنطق ي)", example: "Ja", exArt: "", exAr: "نعم", cat: "basic" },
    { char: "Kk", speak: "K", pron: "كا", example: "Kaffee", exArt: "der", exAr: "قهوة", cat: "basic" },
    { char: "Ll", speak: "L", pron: "إل", example: "Lampe", exArt: "die", exAr: "مصباح", cat: "basic" },
    { char: "Mm", speak: "M", pron: "إم", example: "Morgen", exArt: "der", exAr: "الصباح", cat: "basic" },
    { char: "Nn", speak: "N", pron: "إن", example: "Name", exArt: "der", exAr: "اسم", cat: "basic" },
    { char: "Oo", speak: "O", pron: "أو", example: "Oma", exArt: "die", exAr: "جدّة", cat: "basic" },
    { char: "Pp", speak: "P", pron: "پي (مع هواء)", example: "Pass", exArt: "der", exAr: "جواز سفر", cat: "basic" },
    { char: "Qq", speak: "Q", pron: "كو (مع u = كڤ)", example: "Quelle", exArt: "die", exAr: "مصدر", cat: "basic" },
    { char: "Rr", speak: "R", pron: "إر (حلقية غالباً)", example: "Reise", exArt: "die", exAr: "سفرة", cat: "basic" },
    { char: "Ss", speak: "S", pron: "إس (ز أول الكلمة)", example: "Sonne", exArt: "die", exAr: "شمس", cat: "basic" },
    { char: "Tt", speak: "T", pron: "تي", example: "Tisch", exArt: "der", exAr: "طاولة", cat: "basic" },
    { char: "Uu", speak: "U", pron: "أوو (مضمومة)", example: "Uhr", exArt: "die", exAr: "ساعة", cat: "basic" },
    { char: "Vv", speak: "V", pron: "فاو (غالباً ف)", example: "Vater", exArt: "der", exAr: "أب", cat: "basic" },
    { char: "Ww", speak: "W", pron: "ڤي (تتنطق ڤ)", example: "Wasser", exArt: "das", exAr: "ماء", cat: "basic" },
    { char: "Xx", speak: "X", pron: "إكس", example: "Taxi", exArt: "das", exAr: "تاكسي", cat: "basic" },
    { char: "Yy", speak: "Y", pron: "إپسلون", example: "Yoga", exArt: "das", exAr: "يوغا", cat: "basic" },
    { char: "Zz", speak: "Z", pron: "تسيت (تتس)", example: "Zeit", exArt: "die", exAr: "وقت", cat: "basic" },
    { char: "Ää", speak: "Ä", pron: "إيه ممدودة (ä)", example: "Äpfel", exArt: "die", exAr: "تفاح (جمع)", cat: "special" },
    { char: "Öö", speak: "Ö", pron: "أُو مدوّرة (eu فرنسي)", example: "Öl", exArt: "das", exAr: "زيت", cat: "special" },
    { char: "Üü", speak: "Ü", pron: "إي مضمومة (u فرنسي)", example: "Über", exArt: "", exAr: "فوق / عن", cat: "special" },
    { char: "ß", speak: "Eszett", pron: "إس طويلة مشدّدة", example: "Straße", exArt: "die", exAr: "شارع", cat: "special" }
  ];

  const SOUND_COMBOS = [
    { char: "ei", speak: "mein, eins, Zeit", pron: "تتنطق «آي»", example: "Zeit", exArt: "die", exAr: "وقت", cat: "combos" },
    { char: "ie", speak: "wie, spielen, hier", pron: "تتنطق «إي» طويلة", example: "wie", exArt: "", exAr: "كيف", cat: "combos" },
    { char: "eu / äu", speak: "heute, Euro, Häuser", pron: "تتنطق «أوي»", example: "heute", exArt: "", exAr: "اليوم", cat: "combos" },
    { char: "sch", speak: "Schule, Tisch, Deutsch", pron: "تتنطق «ش»", example: "Schule", exArt: "die", exAr: "مدرسة", cat: "combos" },
    { char: "sp / st", speak: "sprechen, Straße", pron: "أول الكلمة: «شپ / شت»", example: "sprechen", exArt: "", exAr: "يتكلّم", cat: "combos" },
    { char: "ch", speak: "ich, Buch", pron: "خفيفة بعد e/i · «خ» بعد a/o/u", example: "Buch", exArt: "das", exAr: "كتاب", cat: "combos" },
    { char: "tz", speak: "Platz, Katze", pron: "تتنطق «تس» مشدّدة", example: "Platz", exArt: "der", exAr: "مكان", cat: "combos" },
    { char: "ck", speak: "Bäckerei, zurück", pron: "تتنطق «ك» قصيرة حادة", example: "zurück", exArt: "", exAr: "للخلف / رجوع", cat: "combos" }
  ];

  const LESSONS = [
    /* ===================== A0 ===================== */
    {
      id: "A0-0", level: "A0", index: 0, mins: 45,
      ar: "الحروف والنطق", de: "Alphabet und Aussprache",
      summary: "تعلّم الحروف الـ 30 والأصوات الألمانية الأساسية والتركيبات اللي تتكرّر ديما.",
      explanation: "اللغة الألمانية عندها ميزة كبيرة: تقريباً كل كلمة تتقرا كيف ما تتكتب! المهم تحفظ فرق النطق بين بعض الحروف (كيما W تتنطق ڤ، J تتنطق ي، V تتنطق ف، Z تتنطق تس) وتركيبات الحروف كيما ei و ie و sch. وتذكّر: كل اسم ألماني يبدأ بحرف كبير (Großbuchstabe).",
      patterns: [
        ["W = ڤ / V = ف", "Wasser (فاسر) · Vater (فاتر)"],
        ["J = ي / Z = تس", "Ja (يا) · Zeit (تسايت)"],
        ["ei = آي / ie = إي طويلة", "mein (ماين) · wie (في)"],
        ["sch = ش / sp, st = شپ, شت", "Schule · sprechen · Straße"]
      ],
      tip: "فرّق مليح بين E (إيه مفتوحة) و I (إي مكسورة)، وجرّب مختبر الحروف في الموقع باش تسمع كل حرف داخل كلمة.",
      examples: [
        { de: "Wasser, bitte.", ar: "ماء من فضلك." },
        { de: "Ich spreche Deutsch.", ar: "أنا أتكلّم الألمانية." },
        { de: "Wie heißt die Straße?", ar: "شنوّة اسم الشارع؟" },
        { de: "Ja, das ist mein Buch.", ar: "نعم، هذا كتابي." }
      ],
      vocab: [
        { w: "Apfel", art: "der", ar: "تفاحة", ex: "Der Apfel ist rot." },
        { w: "Wasser", art: "das", ar: "ماء", ex: "Ich trinke Wasser." },
        { w: "Straße", art: "die", ar: "شارع", ex: "Die Straße ist lang." },
        { w: "Buch", art: "das", ar: "كتاب", ex: "Das Buch ist gut." },
        { w: "Zeit", art: "die", ar: "وقت", ex: "Ich habe Zeit." },
        { w: "Schule", art: "die", ar: "مدرسة", ex: "Die Schule beginnt um acht." }
      ],
      quiz: [
        { q: "كيفاش يتنطق الحرف W بالألمانية؟", opts: ["ڤ", "ف", "و"], ans: 0, exp: "W يتنطق ڤ مثل كلمة Wasser." },
        { q: "كيفاش يتنطق الحرف J بالألمانية؟", opts: ["ج", "ي", "ش"], ans: 1, exp: "J يتنطق ي مثل Ja." },
        { q: "في كلمة Zeit، كيفاش تتنطق التركيبة ei؟", opts: ["إي طويلة", "آي", "أوي"], ans: 1, exp: "ei ديما تتنطق آي (Zeit = تسايت)." },
        { q: "الحرف ß يتنطق مثل:", opts: ["S طويلة مشدّدة", "Z", "B"], ans: 0, exp: "ß (Eszett) صوتو إس طويلة مثل Straße." },
        { q: "أول كلمة sprechen، كيفاش يتنطق sp؟", opts: ["سپ", "شپ", "ڤ"], ans: 1, exp: "في أول الكلمة sp و st يتنطقو شپ و شت." }
      ]
    },
    {
      id: "A0-1", level: "A0", index: 1, mins: 30,
      ar: "التحيّة والتعارف", de: "Begrüßung und Abschied",
      summary: "أهم عبارات الترحيب، الوداع، والشكر في الحياة اليومية والرسمية.",
      explanation: "في ألمانيا يفرّقو بين التحيّة العادية (مع صحابك وعيلتك: Hallo / Tschüss) والتحيّة الرسمية (في الشارع، الإدارة، أو العمل: Guten Tag / Auf Wiedersehen). استعمل Guten Morgen صباحاً، Guten Tag وسط النهار، و Guten Abend مساءً.",
      patterns: [
        ["Guten Morgen / Tag / Abend", "صباح الخير / نهارك طيب / مساء الخير"],
        ["Hallo / Tschüss", "أهلاً / بالسلامة (ودّي)"],
        ["Auf Wiedersehen", "إلى اللقاء (رسمي)"],
        ["Danke schön / Bitte schön", "شكراً جزيلاً / عفواً أو تفضّل"]
      ],
      tip: "وقت تدخل لإدارة أو حانوت في ألمانيا، ديما قول Guten Tag بصوت واضح، ووقت تخرج قول Auf Wiedersehen أو Tschüss.",
      examples: [
        { de: "Guten Morgen! Wie geht es Ihnen?", ar: "صباح الخير! كيف حالك؟ (رسمي)" },
        { de: "Hallo, wie geht's?", ar: "أهلاً، شنوّة أحوالك؟ (ودّي)" },
        { de: "Danke sehr, mir geht es gut.", ar: "شكراً جزيلاً، أنا لاباس." },
        { de: "Entschuldigung, können Sie das wiederholen?", ar: "عفواً، تنجم تعاود هذا؟" }
      ],
      vocab: [
        { w: "Hallo", art: "", ar: "مرحبا", ex: "Hallo, Chiheb!" },
        { w: "Guten Morgen", art: "", ar: "صباح الخير", ex: "Guten Morgen zusammen." },
        { w: "Danke", art: "", ar: "شكراً", ex: "Danke für deine Hilfe." },
        { w: "Bitte", art: "", ar: "من فضلك / تفضّل", ex: "Einen Kaffee, bitte." },
        { w: "Entschuldigung", art: "die", ar: "عذراً / اعتذار", ex: "Entschuldigung, wo ist der Bahnhof?" },
        { w: "Tschüss", art: "", ar: "بالسلامة (ودّي)", ex: "Tschüss, bis morgen!" },
        { w: "Auf Wiedersehen", art: "", ar: "إلى اللقاء (رسمي)", ex: "Auf Wiedersehen, Herr Müller." },
        { w: "Ja / Nein", art: "", ar: "نعم / لا", ex: "Ja, natürlich." }
      ],
      quiz: [
        { q: "أي تحيّة أنسب وقت تدخل لمقابلة عمل أو إدارة رسمية؟", opts: ["Tschüss", "Guten Tag", "Bis später"], ans: 1, exp: "Guten Tag تحيّة محترمة ورسمية." },
        { q: "شنوّة معنى Danke schön؟", opts: ["صباح الخير", "من فضلك", "شكراً جزيلاً"], ans: 2, exp: "Danke تعني شكراً و schön تزيدها لطف." },
        { q: "كان تحب تودّع صديقك، شنوّة تقول؟", opts: ["Tschüss", "Guten Abend", "Bitte"], ans: 0, exp: "Tschüss تُستعمل بين الأصدقاء." },
        { q: "شنوّة معنى Entschuldigung؟", opts: ["عفواً / اسمحلي", "إلى اللقاء", "الحمد لله"], ans: 0, exp: "Entschuldigung للفت الانتباه أو الاعتذار." }
      ]
    },
    {
      id: "A0-2", level: "A0", index: 2, mins: 35,
      ar: "تقديم النفس", de: "Sich vorstellen",
      summary: "كيفاش تقول اسمك، بلدك، وين تسكن، وشنوّة تحكي أو تخدم.",
      explanation: "باش تعرّف بنفسك بسلاسة، تحفظ 4 أفعال أساسية: heißen (يُدعى)، kommen aus (يأتي من)، wohnen in (يسكن في)، sprechen (يتكلّم). ردّ بالك: في ألمانيا نستعملو du للمخاطبة الودّية و Sie للاحترام والمواقف الرسمية.",
      patterns: [
        ["Ich heiße… / Mein Name ist…", "اسمي…"],
        ["Ich komme aus Tunesien.", "أنا من تونس." ],
        ["Ich wohne in…", "أنا نسكن في…"],
        ["Ich lerne Deutsch.", "أنا نتعلّم الألمانية."]
      ],
      tip: "مع du نحطّو -st في الفعل (du wohnst)، أما مع Sie (رسمي) الفعل يبقى كيما هو في المصدر (Sie wohnen).",
      examples: [
        { de: "Ich heiße Chiheb und komme aus Tunesien.", ar: "اسمي شهاب وأنا من تونس." },
        { de: "Ich wohne in Tunis und lerne Deutsch.", ar: "نسكن في تونس ونتعلّم الألمانية." },
        { de: "Ich spreche Arabisch, Französisch und ein bisschen Deutsch.", ar: "نتكلّم العربية، الفرنسية، وشوية ألمانية." },
        { de: "Woher kommen Sie?", ar: "من وين حضرتك؟ (رسمي)" }
      ],
      vocab: [
        { w: "heißen", art: "", ar: "يُدعى / اسمه", ex: "Wie heißt du?" },
        { w: "kommen", art: "", ar: "يأتي", ex: "Ich komme aus Tunesien." },
        { w: "wohnen", art: "", ar: "يسكن", ex: "Er wohnt in Berlin." },
        { w: "lernen", art: "", ar: "يتعلّم", ex: "Wir lernen Deutsch." },
        { w: "Name", art: "der", ar: "الاسم", ex: "Mein Name ist Chiheb." },
        { w: "Vorname", art: "der", ar: "الاسم الشخصي", ex: "Mein Vorname ist Chiheb." }
      ],
      quiz: [
        { q: "شنوّة معنى Ich komme aus Tunesien؟", opts: ["أسكن في تونس", "أنا من تونس", "أحب تونس"], ans: 1, exp: "kommen aus يعني الأصل/البلد." },
        { q: "أي حرف جر يجي مع الفعل wohnen (يسكن)؟", opts: ["aus", "in", "mit"], ans: 1, exp: "نقول: Ich wohne in…" },
        { q: "شنوّة الفرق بين du و Sie؟", opts: ["نفس المعنى ديما", "du ودّي و Sie رسمي", "Sie للجمع برك"], ans: 1, exp: "Sie بصيغة حرف كبير للاحترام." },
        { q: "كيفاش تسأل شخص غريب بطريقة رسمية على اسمو؟", opts: ["Wie heißen Sie?", "Wo wohnst du?", "Was lernst du?"], ans: 0, exp: "Wie heißen Sie? هو السؤال الرسمي." }
      ]
    },
    {
      id: "A0-3", level: "A0", index: 3, mins: 40,
      ar: "الأرقام والعمر", de: "Zahlen und Alter",
      summary: "الأرقام من 0 إلى 100، السؤال على العمر، الأسعار، وأرقام الهاتف.",
      explanation: "في الألمانية الأرقام من 0 حتى 12 تتحفظ كيما هي. ومن 21 حتى 99 ردّ بالك على الترتيب المقلوب: نقولو «الآحاد + und + العشرات»! مثال: 21 تتنطق einundzwanzig (واحد وعشرون)، نفس منطق العربية!",
      patterns: [
        ["0–10: null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn", "الأساس لكل الأرقام"],
        ["13–19: + zehn", "dreizehn (13), vierzehn (14), sechzehn (16), siebzehn (17)"],
        ["العشرات: + zig", "zwanzig (20), dreißig (30), vierzig (40), fünfzig (50)"],
        ["24 = vierundzwanzig", "الآحاد + und + العشرات (كما في العربية!)"]
      ],
      tip: "انتبه لثلاثة استثناءات بسيطة: 16 هي sechzehn (من غير s)، 17 هي siebzehn (من غير en)، و 30 هي dreißig (بـ ß موش z).",
      examples: [
        { de: "Ich bin zweiundzwanzig Jahre alt.", ar: "عمري اثنين وعشرين سنة." },
        { de: "Wie alt bist du?", ar: "قدّاش عمرك؟" },
        { de: "Das kostet fünfzehn Euro.", ar: "هذا يتكلّف خمسطاش أورو." },
        { de: "Meine Telefonnummer ist null-eins-sieben.", ar: "رقم تلفوني صفر واحد سبعة." }
      ],
      vocab: [
        { w: "Zahl", art: "die", ar: "الرقم / العدد", ex: "Die Zahl ist wichtig." },
        { w: "Alter", art: "das", ar: "العمر", ex: "Mein Alter ist 22." },
        { w: "Jahr", art: "das", ar: "السنة", ex: "Ich bin 20 Jahre alt." },
        { w: "Euro", art: "der", ar: "أورو", ex: "Das Brot kostet zwei Euro." },
        { w: "kosten", art: "", ar: "يكلّف (ثمن)", ex: "Wie viel kostet das?" },
        { w: "Nummer", art: "die", ar: "رقم (هاتف/بيت)", ex: "Wie ist Ihre Nummer?" }
      ],
      quiz: [
        { q: "كيفاش نكتبو 25 بالألمانية؟", opts: ["zwanzigundfünf", "fünfundzwanzig", "fünfzwanzig"], ans: 1, exp: "الآحاد أولاً ثم und ثم العشرات." },
        { q: "أي رقم هو dreißig؟", opts: ["13", "30", "33"], ans: 1, exp: "dreißig = 30." },
        { q: "أينا هي الكتابة الصحيحة لـ 17؟", opts: ["siebenzehn", "siebzehn", "sebzehn"], ans: 1, exp: "نحذف en فتولّي siebzehn." },
        { q: "السؤال الصحيح على العمر هو:", opts: ["Wie alt bist du?", "Wo alt bist du?", "Was alt heißt du?"], ans: 0, exp: "نستعملو Wie alt." }
      ]
    },
    {
      id: "A0-4", level: "A0", index: 4, mins: 30,
      ar: "البلدان واللغات", de: "Länder und Sprachen",
      summary: "أسماء الدول، الجنسيات، اللغات، وحرف الجر مع الدول اللي عندها أداة.",
      explanation: "أغلب البلدان في الألمانية ما تاخذش أداة (aus Tunesien, aus Deutschland, aus Frankreich). أما فمّا دول معيّنة ديما تاخذ أداة كيما: die Schweiz (سويسرا → aus der Schweiz)، die Türkei (تركيا → aus der Türkei)، die USA (جمع → aus den USA). واللغات ديما تتكتب بحرف كبير!",
      patterns: [
        ["aus + بلد بدون أداة", "aus Tunesien · aus Marokko · aus Ägypten"],
        ["aus der + بلد مؤنث", "aus der Schweiz · aus der Türkei"],
        ["Deutsch / Arabisch / Französisch", "أسماء اللغات تبدأ بحرف كبير"],
        ["ich spreche / du sprichst / er spricht", "تغيّر حرف e → i مع du و er"]
      ],
      tip: "الفعل sprechen فعل غير منتظم مع du و er/sie/es: يتبدّل e إلى i. احفظو هكّا: ich spreche, du sprichst, er spricht.",
      examples: [
        { de: "Ich komme aus Tunesien, ich spreche Arabisch.", ar: "أنا من تونس، نتكلّم العربية." },
        { de: "Er kommt aus der Schweiz.", ar: "هو من سويسرا." },
        { de: "Welche Sprachen sprechen Sie?", ar: "شنوّة اللغات اللي تحكيهم؟" },
        { de: "Mein Freund lernt auch Deutsch.", ar: "صاحبي يتعلّم الألمانية زادة." }
      ],
      vocab: [
        { w: "Land", art: "das", ar: "بلد / دولة", ex: "Deutschland ist ein schönes Land." },
        { w: "Sprache", art: "die", ar: "لغة", ex: "Deutsch ist meine dritte Sprache." },
        { w: "Deutschland", art: "", ar: "ألمانيا", ex: "Ich möchte nach Deutschland reisen." },
        { w: "Tunesien", art: "", ar: "تونس", ex: "Ich komme aus Tunesien." },
        { w: "sprechen", art: "", ar: "يتكلّم", ex: "Du sprichst gut Deutsch." },
        { w: "ein bisschen", art: "", ar: "قليلاً / شوية", ex: "Ich spreche ein bisschen Englisch." }
      ],
      quiz: [
        { q: "كيفاش نقولو «هي من تركيا»؟", opts: ["Sie kommt aus Türkei.", "Sie kommt aus der Türkei.", "Sie kommt in Türkei."], ans: 1, exp: "die Türkei تاخذ أداة وتولّي بعد aus: aus der Türkei." },
        { q: "أي تصريف صحيح لـ sprechen مع du؟", opts: ["du sprechst", "du sprichst", "du sprechen"], ans: 1, exp: "sprechen يتبدّل e إلى i مع du/er." },
        { q: "كيفاش نكتبو اسم اللغة «العربية» في وسط الجملة؟", opts: ["arabisch", "Arabisch", "ARABISCH"], ans: 1, exp: "الأسماء واللغات تبدأ بحرف كبير." },
        { q: "«Welche Sprachen sprechen Sie?» معناها:", opts: ["وين تسكن؟", "شنوّة اللغات اللي تحكيها؟", "منين جاي؟"], ans: 1, exp: "Welche Sprachen = أي لغات." }
      ]
    },
    {
      id: "A0-5", level: "A0", index: 5, mins: 35,
      ar: "أيام الأسبوع والوقت", de: "Wochentage und Uhrzeit",
      summary: "الأيام، الفترات، قراءة الساعة بالرسمية والعامية، والمواعيد.",
      explanation: "أيام الأسبوع الكل مذكّر (der Montag...) ووقت نحطّوها مع «في يوم...» نستعملو am: am Montag، am Freitag. أما مع الساعة نستعملو um: um 8 Uhr (مع الثامنة). هذا يسهّل عليك برشا في حجز المواعيد!",
      patterns: [
        ["am + اليوم / الفترة", "am Montag · am Morgen · am Wochenende"],
        ["um + الساعة", "um 9 Uhr · um halb zehn (9:30)"],
        ["Viertel nach / Viertel vor", "و ربع / غير ربع"],
        ["halb + الساعة الجاية!", "halb acht = 7:30 (موش 8:30!)"]
      ],
      tip: "ردّ بالك على أكبر فخ عند المبتدئين: بالألمانية halb acht معناها «نصف قبل الثامنة» يعني 7:30 موش 8:30!",
      examples: [
        { de: "Am Montag habe ich einen Deutschkurs.", ar: "نهار الاثنين عندي درس ألمانية." },
        { de: "Der Kurs beginnt um neun Uhr.", ar: "الدرس يبدأ الساعة 9." },
        { de: "Wie spät ist es? — Es ist halb acht.", ar: "قدّاش الساعة؟ — السبعة ونص." },
        { de: "Am Wochenende mache ich Sport.", ar: "في عطلة نهاية الأسبوع نعمل رياضة." }
      ],
      vocab: [
        { w: "Montag", art: "der", ar: "الإثنين", ex: "Am Montag arbeite ich." },
        { w: "Wochenende", art: "das", ar: "عطلة نهاية الأسبوع", ex: "Schönes Wochenende!" },
        { w: "Uhrzeit", art: "die", ar: "التوقيت / الساعة", ex: "Wie ist die Uhrzeit?" },
        { w: "Termin", art: "der", ar: "موعد", ex: "Ich habe einen Termin um zehn." },
        { w: "heute", art: "", ar: "اليوم", ex: "Heute ist Dienstag." },
        { w: "morgen", art: "", ar: "غدوة", ex: "Bis morgen!" }
      ],
      quiz: [
        { q: "أي حرف جر يجي مع الأيام (مثال: الجمعة)؟", opts: ["um Freitag", "am Freitag", "in Freitag"], ans: 1, exp: "مع الأيام نستعملو am." },
        { q: "قدّاش تكون الساعة كي يقولك واحد «halb neun»؟", opts: ["9:30", "8:30", "9:15"], ans: 1, exp: "halb + الرقم = نصف قبل هذيك الساعة (8:30)." },
        { q: "أي حرف جر يجي مع الساعة؟", opts: ["um", "am", "aus"], ans: 0, exp: "um 8 Uhr." },
        { q: "شنوّة جنس كل أيام الأسبوع في الألمانية؟", opts: ["der (مذكّر)", "die (مؤنّث)", "das (محايد)"], ans: 0, exp: "الأيام الكل تاخذ der." }
      ]
    },
    {
      id: "A0-6", level: "A0", index: 6, mins: 45,
      ar: "أدوات التعريف", de: "der, die, das — Genus",
      summary: "سرّ حفظ جنس الأسماء في الألمانية والأدوات غير المعرفة ein / eine.",
      explanation: "في الألمانية كل اسم عندو جنس نحوي: der (مذكّر)، die (مؤنّث)، das (محايد)، و die (للجمع الكل). ما تحفظش كلمة وحدها أبداً: احفظ ديما الأداة معاها + لوّنها في مخّك (أزرق der، وردي die، أخضر das). وزادة فمّا نهايات تساعدك تتوقّع الأداة بنسبة كبيرة!",
      patterns: [
        ["der (ein) · مذكّر", "نهايات: -er, -ling, -ismus · الأيام والفصول"],
        ["die (eine) · مؤنّث", "نهايات: -ung, -heit, -keit, -schaft, -tion, -ik"],
        ["das (ein) · محايد", "نهايات: -chen, -lein, -ment, -um"],
        ["die (—) · الجمع الكل", "die Äpfel, die Bücher, die Straßen"]
      ],
      tip: "النهايات -ung و -heit و -keit و -tion تعطيك die تقريباً 100% من الوقت! مثال: die Ausbildung, die Freiheit, die Situation.",
      examples: [
        { de: "Das ist der Tisch. — Das ist ein Tisch.", ar: "هذي الطاولة. — هذي طاولة." },
        { de: "Die Ausbildung dauert drei Jahre.", ar: "التكوين المهني يدوم ثلاث سنين." },
        { de: "Das Mädchen lernt schnell.", ar: "البنت تتعلّم بسرعة (لأنها -chen)." },
        { de: "Die Bücher sind auf dem Tisch.", ar: "الكتب فوق الطاولة." }
      ],
      vocab: [
        { w: "Tisch", art: "der", ar: "طاولة", ex: "Der Tisch ist groß." },
        { w: "Ausbildung", art: "die", ar: "التكوين المهني", ex: "Die Ausbildung beginnt im September." },
        { w: "Wohnung", art: "die", ar: "شقة", ex: "Die Wohnung hat zwei Zimmer." },
        { w: "Zimmer", art: "das", ar: "غرفة", ex: "Das Zimmer ist hell." },
        { w: "Auto", art: "das", ar: "سيارة", ex: "Das Auto ist neu." },
        { w: "Frage", art: "die", ar: "سؤال", ex: "Ich habe eine Frage." }
      ],
      quiz: [
        { q: "شنوّة الأداة الصحيحة لكلمة Zeitung (جريدة) بما أنها تنتهي بـ -ung؟", opts: ["der", "die", "das"], ans: 1, exp: "كل اسم ينتهي بـ -ung ديما die." },
        { q: "شنوّة الأداة الصحيحة لكلمة Mädchen بما أنها تنتهي بـ -chen؟", opts: ["der", "die", "das"], ans: 2, exp: "النهاية -chen ديما das." },
        { q: "أداة الجمع للأسماء الكل في الألمانية هي:", opts: ["der", "die", "das"], ans: 1, exp: "الجمع الكل ياخذ die في حالة الرفع (Nominativ)." },
        { q: "شنوّة أداة النكرة (ein/eine) مع die Wohnung؟", opts: ["ein Wohnung", "eine Wohnung", "einen Wohnung"], ans: 1, exp: "المؤنّث die ياخذ eine." }
      ]
    },
    {
      id: "A0-7", level: "A0", index: 7, mins: 40,
      ar: "الأفعال الأساسية: sein و haben", de: "sein und haben",
      summary: "أهم فعلين في اللغة الألمانية بالكامل: فعل الكينونة (sein) وفعل الملكية (haben).",
      explanation: "sein (يكون) و haben (يملك/عندو) هما عمود الألمانية. تستعملهم يومياً باش تعرّف بنفسك، وتحتاجهم برشا في مستوى A2 باش تكوّن الماضي القريب (Perfekt). احفظ تصريفهم عن ظهر قلب!",
      patterns: [
        ["sein: ich bin · du bist · er/sie/es ist", "wir sind · ihr seid · sie/Sie sind"],
        ["haben: ich habe · du hast · er/sie/es hat", "wir haben · ihr habt · sie/Sie haben"],
        ["استعمال sein", "الوصف، العمر، المهنة، المكان (Ich bin müde.)"],
        ["استعمال haben", "الملكية، الوقت، الشعور (Ich habe Zeit.)"]
      ],
      tip: "ردّ بالك: في العمر نقولو Ich bin 22 Jahre alt (بفعل sein)، موش ich habe كيما في الفرنسية!",
      examples: [
        { de: "Ich bin Student und habe viel Motivation.", ar: "أنا طالب وعندي برشا حافز." },
        { de: "Hast du heute Zeit?", ar: "عندك وقت اليوم؟" },
        { de: "Wir sind in Deutschland.", ar: "نحن في ألمانيا." },
        { de: "Sie hat ein neues Handy.", ar: "هي عندها هاتف جديد." }
      ],
      vocab: [
        { w: "sein", art: "", ar: "يكون", ex: "Ich bin glücklich." },
        { w: "haben", art: "", ar: "يملك / عندو", ex: "Ich habe eine Idee." },
        { w: "müde", art: "", ar: "تعبان / متعب", ex: "Heute bin ich müde." },
        { w: "Beruf", art: "der", ar: "المهنة", ex: "Was sind Sie von Beruf?" },
        { w: "Handy", art: "das", ar: "هاتف جوّال", ex: "Mein Handy ist leer." },
        { w: "Idee", art: "die", ar: "فكرة", ex: "Das ist eine gute Idee!" }
      ],
      quiz: [
        { q: "«عمري 21 سنة» بالألمانية الصحيحة هي:", opts: ["Ich habe 21 Jahre alt.", "Ich bin 21 Jahre alt.", "Ich sind 21 Jahre."], ans: 1, exp: "العمر ديما مع فعل sein." },
        { q: "أي تصريف صحيح لـ haben مع er/sie/es؟", opts: ["er habt", "er hat", "er hast"], ans: 1, exp: "er/sie/es hat." },
        { q: "أكمل: Wir ___ aus Tunesien.", opts: ["bin", "seid", "sind"], ans: 2, exp: "wir sind." },
        { q: "أكمل: ___ ihr einen Termin?", opts: ["Habt", "Hast", "Haben"], ans: 0, exp: "ihr habt." }
      ]
    },

    /* ===================== A1 ===================== */
    {
      id: "A1-0", level: "A1", index: 0, mins: 40,
      ar: "الجملة البسيطة", de: "Einfacher Satz — Position 2",
      summary: "القاعدة الذهبية في الألمانية: الفعل المُصرَّف ديما في المركز الثاني!",
      explanation: "أهم قاعدة في ترتيب الجملة الألمانية هي: الفعل المُصرَّف يكون ديما في المركز الثاني (Position 2) في الجملة الخبرية! حتى لو بديت بالزمان أو المكان، الفعل يبقى الثاني والفاعل يرجع الثالث. وفي السؤال بـ هل (Ja/Nein-Frage)، الفعل يطلع للمركز الأول.",
      patterns: [
        ["جملة عادية", "[Ich] [lerne] heute Deutsch."],
        ["نبدأ بالوقت (التأكيد)", "[Heute] [lerne] [ich] Deutsch."],
        ["سؤال نعم/لا", "[Lernst] du heute Deutsch?"],
        ["سؤال بـ W", "[Wann] [lernst] du Deutsch?"]
      ],
      tip: "ما تحسبش عدد الكلمات، احسب «العناصر» (Satzglieder). مثال: «Heute Morgen» عنصر واحد، فالفعل يجي مباشرة بعدها.",
      examples: [
        { de: "Morgen lerne ich zwei Stunden Deutsch.", ar: "غدوة باش نتعلّم ساعتين ألمانية." },
        { de: "Arbeitest du am Samstag?", ar: "تخدم نهار السبت؟" },
        { de: "In Tunis wohnt meine Familie.", ar: "في تونس تسكن عائلتي." },
        { de: "Heute habe ich keinen Stress.", ar: "اليوم ما عنديش ضغط." }
      ],
      vocab: [
        { w: "Satz", art: "der", ar: "جملة", ex: "Der Satz ist klar." },
        { w: "Beispiel", art: "das", ar: "مثال", ex: "Gib mir ein Beispiel." },
        { w: "immer", art: "", ar: "دائماً", ex: "Das Verb steht immer auf Position 2." },
        { w: "oft", art: "", ar: "غالباً", ex: "Ich lerne oft abends." },
        { w: "manchmal", art: "", ar: "أحياناً", ex: "Manchmal lese ich eine Zeitung." },
        { w: "nie", art: "", ar: "أبداً", ex: "Ich komme nie zu spät." }
      ],
      quiz: [
        { q: "أي جملة ترتيبها صحيح حسب قاعدة المركز الثاني؟", opts: ["Heute ich lerne Deutsch.", "Heute lerne ich Deutsch.", "Ich heute lerne Deutsch."], ans: 1, exp: "الفعل lerne لازم يكون في المركز الثاني." },
        { q: "في السؤال بنعم/لا، وين نحطّو الفعل؟", opts: ["في المركز الأول", "في آخر الجملة", "في المركز الثالث"], ans: 0, exp: "Lernst du Deutsch?" },
        { q: "وين يجي الفعل في «Am Montag ___ ich Zeit.»؟", opts: ["Am Montag ich habe Zeit.", "Am Montag habe ich Zeit.", "Am Montag Zeit habe ich."], ans: 1, exp: "Am Montag عنصر واحد في الأول → habe الثاني." },
        { q: "شنوّة معنى manchmal؟", opts: ["أبداً", "دائماً", "أحياناً"], ans: 2, exp: "manchmal = أحياناً." }
      ]
    },
    {
      id: "A1-1", level: "A1", index: 1, mins: 45,
      ar: "الأفعال في الحاضر", de: "Präsens — Konjugation",
      summary: "تصريف الأفعال المنتظمة وأهم الأفعال اللي يتبدّل فيها حرف العلّة.",
      explanation: "أغلب الأفعال الألمانية تنتهي بـ -en. باش تصرّفها في الحاضر نحّي -en وزيد النهاية المناسبة (e, st, t, en, t, en). أما الأفعال القوية كيما fahren و lesen و essen، يتبدّل فيها حرف واحد مع du و er/sie/es فقط.",
      patterns: [
        ["النهايات (e, st, t, en, t, en)", "mach-e, mach-st, mach-t, mach-en, mach-t, mach-en"],
        ["a → ä (مع du / er)", "fahren: du fährst, er fährt"],
        ["e → i / ie (مع du / er)", "essen: du isst · lesen: du liest"],
        ["بعد t/d نزيدو e للتسهيل", "arbeiten: du arbeitest, er arbeitet"]
      ],
      tip: "تذكّر إنو تصريف wir و sie (هم) و Sie (حضرتك) ديما يرجع للمصدر (الأصل بـ -en) من غير أي تغيير!",
      examples: [
        { de: "Ich arbeite jeden Tag.", ar: "أنا نخدم كل يوم." },
        { de: "Er liest gern Bücher.", ar: "هو يحب يقرأ الكتب." },
        { de: "Wohin fährst du am Sonntag?", ar: "لوين ماشي نهار الأحد؟" },
        { de: "Wir machen zusammen eine Pause.", ar: "نعملو استراحة مع بعض." }
      ],
      vocab: [
        { w: "arbeiten", art: "", ar: "يعمل", ex: "Er arbeitet in einer Werkstatt." },
        { w: "fahren", art: "", ar: "يقود / يسافر بوسيلة", ex: "Ich fahre mit dem Bus." },
        { w: "lesen", art: "", ar: "يقرأ", ex: "Sie liest die Aufgabe." },
        { w: "essen", art: "", ar: "يأكل", ex: "Was isst du gern?" },
        { w: "trinken", art: "", ar: "يشرب", ex: "Ich trinke Tee." },
        { w: "schreiben", art: "", ar: "يكتب", ex: "Ich schreibe eine E-Mail." }
      ],
      quiz: [
        { q: "التصريف الصحيح لـ arbeiten مع du هو:", opts: ["du arbeitst", "du arbeitest", "du arbeite"], ans: 1, exp: "لأن الجذر ينتهي بـ t نزيدو e." },
        { q: "أكمل: Er ___ gern Kaffee.", opts: ["trinkst", "trinken", "trinkt"], ans: 2, exp: "er/sie/es ياخذ -t." },
        { q: "أكمل: Du ___ ein gutes Buch.", opts: ["lesst", "liest", "lesen"], ans: 1, exp: "lesen فعل قوي: e → ie مع du/er." },
        { q: "مع الضمير wir، شنوّة نهاية الفعل في الحاضر؟", opts: ["-en", "-t", "-st"], ans: 0, exp: "wir ديما يرجع للمصدر -en." }
      ]
    },
    {
      id: "A1-2", level: "A1", index: 2, mins: 30,
      ar: "الأسئلة W-Fragen", de: "W-Fragen",
      summary: "كيفاش تسأل على الشخص، الشيء، المكان، الوقت، السبب، والكيفية.",
      explanation: "الأسئلة المفتوحة في الألمانية تبدأ أغلبها بحرف W. وبعد كلمة السؤال يجي الفعل المُصرَّف مباشرة في المركز الثاني!",
      patterns: [
        ["Wer? / Was?", "مَن؟ (للشخص) / ماذا؟ (للشيء)"],
        ["Wo? / Wohin? / Woher?", "أين؟ (ثابت) / إلى أين؟ (حركة) / من أين؟"],
        ["Wann? / Wie?", "متى؟ / كيف؟ (أو كم مع alt/viel/spät)"],
        ["Warum?", "لماذا؟ (جوابها غالباً بـ weil)"]
      ],
      tip: "فرّق مليح بين الثلاثة: Wo (وين توّا)، Wohin (لوين ماشي)، و Woher (منين جاي).",
      examples: [
        { de: "Wo wohnen Sie?", ar: "وين تسكن؟" },
        { de: "Wohin gehst du jetzt?", ar: "لوين ماشي توّا؟" },
        { de: "Wann beginnt der Kurs?", ar: "وقتاش يبدأ الدرس؟" },
        { de: "Warum lernst du Deutsch?", ar: "علاش تتعلّم الألمانية؟" }
      ],
      vocab: [
        { w: "Antwort", art: "die", ar: "إجابة", ex: "Die Antwort ist richtig." },
        { w: "Kurs", art: "der", ar: "دورة / كورس", ex: "Der Kurs ist sehr nützlich." },
        { w: "warum", art: "", ar: "لماذا", ex: "Warum fragst du?" },
        { w: "wohin", art: "", ar: "إلى أين", ex: "Wohin fährt der Zug?" },
        { w: "woher", art: "", ar: "من أين", ex: "Woher kommst du?" },
        { w: "wie viel", art: "", ar: "كم (للمقدار/السعر)", ex: "Wie viel kostet das?" }
      ],
      quiz: [
        { q: "أي أداة سؤال نسأل بيها على «إلى أين تذهب؟»", opts: ["Wo", "Woher", "Wohin"], ans: 2, exp: "Wohin للسؤال عن الوجهة (إلى أين)." },
        { q: "«___ beginnt der Unterricht?» معناها متى يبدأ الدرس.", opts: ["Wann", "Wer", "Wie"], ans: 0, exp: "Wann للزمان." },
        { q: "شنوّة معنى Wer ist das؟", opts: ["شنوّة هذا؟", "شكون هذا؟", "وين هذا؟"], ans: 1, exp: "Wer للعاقل (مَن)." },
        { q: "كيفاش تسأل على الثمن؟", opts: ["Wie viel kostet das?", "Woher kostet das?", "Wann kostet das?"], ans: 0, exp: "Wie viel للسعر." }
      ]
    },
    {
      id: "A1-3", level: "A1", index: 3, mins: 35,
      ar: "العائلة والأصدقاء", de: "Familie und Freunde",
      summary: "مفردات العائلة، الوصف بالصفات الأساسية، والحديث عن الأشخاص القراب ليك.",
      explanation: "الحديث على عائلتك وأصحابك من أول المواضيع اللي تُسأل عليها في امتحانات A1. تعلّم أفراد العائلة مع أدواتهم وصفات بسيطة كيما nett (لطيف)، freundlich (ودود)، jung (صغير)، alt (كبير في العمر).",
      patterns: [
        ["der Vater / die Mutter", "die Eltern (الوالدين - جمع)"],
        ["der Bruder / die Schwester", "die Geschwister (الإخوة - جمع)"],
        ["mein / meine", "مذكّر ومحايد: mein · مؤنّث وجمع: meine"],
        ["Ich habe einen Bruder.", "بعد haben المذكّر der/ein يولّي den/einen (Akkusativ)"]
      ],
      tip: "لاحظ التغيير البسيط: مع فعل haben، المذكّر فقط يتبدّل: der → den، ein → einen (Ich habe einen Bruder).",
      examples: [
        { de: "Das ist meine Familie.", ar: "هذي عائلتي." },
        { de: "Ich habe einen Bruder und eine Schwester.", ar: "عندي أخ وأخت." },
        { de: "Meine Mutter ist sehr freundlich.", ar: "أمي لطيفة برشا." },
        { de: "Mein Freund heißt Lukas.", ar: "صاحبي اسمو لوكاس." }
      ],
      vocab: [
        { w: "Familie", art: "die", ar: "عائلة", ex: "Meine Familie ist groß." },
        { w: "Vater", art: "der", ar: "أب", ex: "Mein Vater arbeitet als Techniker." },
        { w: "Mutter", art: "die", ar: "أم", ex: "Meine Mutter kocht gut." },
        { w: "Bruder", art: "der", ar: "أخ", ex: "Ich habe einen Bruder." },
        { w: "Schwester", art: "die", ar: "أخت", ex: "Meine Schwester studiert." },
        { w: "Freund", art: "der", ar: "صديق", ex: "Er ist mein bester Freund." }
      ],
      quiz: [
        { q: "«عندي أخ» بالألمانية الصحيحة هي:", opts: ["Ich habe ein Bruder.", "Ich habe einen Bruder.", "Ich habe eine Bruder."], ans: 1, exp: "المذكّر بعد haben في حالة Akkusativ ياخذ einen." },
        { q: "شنوّة معنى die Geschwister؟", opts: ["الأجداد", "الإخوة (بنات وأولاد)", "الأصحاب"], ans: 1, exp: "die Geschwister تجمع الإخوة والأخوات." },
        { q: "أكمل: Das ist ___ Mutter.", opts: ["mein", "meinen", "meine"], ans: 2, exp: "die Mutter مؤنّث ← meine." },
        { q: "شنوّة معنى freundlich؟", opts: ["لطيف / ودود", "تعبان", "غالي"], ans: 0, exp: "freundlich = ودود/لطيف." }
      ]
    },
    {
      id: "A1-4", level: "A1", index: 4, mins: 40,
      ar: "الأكل والتسوّق", de: "Essen und Einkaufen",
      summary: "الطلب في المخبزة والمقهى، السؤال على السعر، وفعل möchten (أودّ).",
      explanation: "باش تطلب بطريقة محترمة، استعمل ديما Ich möchte… (أودّ/نحب…) بدل Ich will (نريد/أبغي) لأنها ألطف برشا. واستعمل حالة المفعول به Akkusativ مع الكلمات المذكّرة: einen Kaffee, einen Apfel.",
      patterns: [
        ["Ich möchte… / Ich hätte gern…", "أودّ… (أسلوب مؤدّب للطلب)"],
        ["der → einen (Akkusativ)", "Ich kaufe einen Apfel / einen Käse."],
        ["Was kostet…? / Wie viel kostet…?", "قدّاش يسوى…؟"],
        ["Zusammen oder getrennt?", "تخلّصو مع بعض ولا كل واحد وحدو؟"]
      ],
      tip: "مع الأسماء اللي ما تتعدّش كيما Brot و Milch و Wasser نستعملوها من غير أداة: Ich brauche Milch und Brot.",
      examples: [
        { de: "Ich möchte einen Kaffee, bitte.", ar: "نحب قهوة من فضلك." },
        { de: "Was kostet ein Kilo Tomaten?", ar: "قدّاش كيلو طماطم؟" },
        { de: "Zahlen, bitte! — Das macht zwölf Euro.", ar: "الحساب من فضلك! — المجموع 12 أورو." },
        { de: "Haben Sie auch frisches Brot?", ar: "عندكم خبز طازج زادة؟" }
      ],
      vocab: [
        { w: "Brot", art: "das", ar: "خبز", ex: "Ich kaufe Brot beim Bäcker." },
        { w: "Milch", art: "die", ar: "حليب", ex: "Die Milch ist kalt." },
        { w: "Kaffee", art: "der", ar: "قهوة", ex: "Ohne Zucker, bitte." },
        { w: "Supermarkt", art: "der", ar: "سوبرماركت", ex: "Der Supermarkt öffnet um acht." },
        { w: "Preis", art: "der", ar: "السعر", ex: "Der Preis ist gut." },
        { w: "kaufen", art: "", ar: "يشتري", ex: "Wir kaufen Obst und Gemüse." }
      ],
      quiz: [
        { q: "أي عبارة ألطف للطلب في مطعم أو مقهى؟", opts: ["Gib mir Tee!", "Ich möchte einen Tee, bitte.", "Ich mache Tee."], ans: 1, exp: "Ich möchte… هي الصيغة المؤدّبة." },
        { q: "أكمل: Ich trinke ___ Kaffee. (der Kaffee)", opts: ["ein", "eine", "einen"], ans: 2, exp: "المذكّر المفعول به (Akkusativ) ياخذ einen." },
        { q: "شنوّة معنى «Zusammen oder getrennt?»", opts: ["بارد ولا سخون؟", "الحساب مع بعض ولا منفصل؟", "هنا ولا سفري؟"], ans: 1, exp: "سؤال كلاسيكي من النادل عند الدفع." },
        { q: "شنوّة جنس كلمة Milch؟", opts: ["der", "die", "das"], ans: 1, exp: "die Milch." }
      ]
    },
    {
      id: "A1-5", level: "A1", index: 5, mins: 35,
      ar: "الروتين اليومي", de: "Mein Tagesablauf",
      summary: "احكي على نهارك من وقت تفيق حتى ترقد باستعمال أفعال بسيطة ومنفصلة.",
      explanation: "باش توصف نهارك بشكل طبيعي، اربط الجمل بكلمات ترتيب بسيطة: zuerst (أولاً)، dann (بعد ذلك)، danach (ثم)، und am Abend (وفي المساء). ومن أهم أفعال الروتين أفعال تتقسم لقسمين كيما aufstehen (ينهض) و fernsehen (يتفرّج على التلفزة).",
      patterns: [
        ["aufstehen → Ich stehe um 7 Uhr auf.", "البادئة auf تمشي لآخر الجملة!"],
        ["zuerst → dann → danach → später", "أولاً ← بعد ← ثم ← لاحقاً"],
        ["frühstücken / zu Mittag essen", "يفطر الصباح / يتغدّى"],
        ["ins Bett gehen / schlafen", "يمشي يرقد / ينام"]
      ],
      tip: "تعلّم فكرة «القوس» في الألمانية: الفعل المصرّف في المركز الثاني، والجزء المنفصل (auf / ein / an) يسكر الجملة في الآخر.",
      examples: [
        { de: "Ich stehe jeden Tag um sieben Uhr auf.", ar: "نفيق كل يوم الساعة 7." },
        { de: "Zuerst frühstücke ich, dann lerne ich Deutsch.", ar: "أولاً نفطر، وبعد نتعلّم ألمانية." },
        { de: "Am Nachmittag gehe ich spazieren.", ar: "بعد الظهر نمشي نتمشّى." },
        { de: "Abends koche ich und sehe fern.", ar: "في الليل نطيّب ونتفرّج في التلفزة." }
      ],
      vocab: [
        { w: "aufstehen", art: "", ar: "ينهض من النوم", ex: "Wann stehst du auf?" },
        { w: "frühstücken", art: "", ar: "يتناول الفطور", ex: "Ich frühstücke um acht." },
        { w: "schlafen", art: "", ar: "ينام", ex: "Ich schlafe acht Stunden." },
        { w: "kochen", art: "", ar: "يطبخ", ex: "Heute koche ich Pasta." },
        { w: "Pause", art: "die", ar: "استراحة", ex: "Ich brauche eine Pause." },
        { w: "danach", art: "", ar: "بعد ذلك", ex: "Danach mache ich Hausaufgaben." }
      ],
      quiz: [
        { q: "أي جملة صحيحة مع الفعل المنفصل aufstehen؟", opts: ["Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr auf.", "Ich stehe auf um 7 Uhr."], ans: 1, exp: "البادئة auf تمشي في آخر الجملة." },
        { q: "شنوّة ترتيب الكلمات الزمنية المنطقي؟", opts: ["danach → zuerst → dann", "zuerst → dann → danach", "dann → danach → zuerst"], ans: 1, exp: "أولاً ثم بعد ذلك." },
        { q: "شنوّة معنى frühstücken؟", opts: ["يفطر الصباح", "يستحم", "يرجع للدار"], ans: 0, exp: "das Frühstück = فطور الصباح." },
        { q: "في «Ich gehe ___ 23 Uhr ins Bett.» نكتب:", opts: ["am", "um", "aus"], ans: 1, exp: "مع الساعات نستعملو um." }
      ]
    },
    {
      id: "A1-6", level: "A1", index: 6, mins: 40,
      ar: "النفي والملكية", de: "nicht, kein und Possessivartikel",
      summary: "متى تنفي بـ kein ومتى تنفي بـ nicht، وكيفاش تقول حاجتي/حاجتك.",
      explanation: "أكثر غلطة يعملوها المتعلمين هي الخلط بين kein و nicht. القاعدة ساهلة برشا: كان عندك اسم من غير أداة أو بأداة نكرة (ein/eine)، انفيه بـ kein/keine. غير هكّا (أفعال، صفات، أسماء بـ der/die/das، أو أسماء أشخاص)، انفي بـ nicht!",
      patterns: [
        ["ein / eine / بدون أداة → kein / keine", "Ich habe kein Auto. · Ich habe keine Zeit."],
        ["أفعال / صفات / معرفة → nicht", "Ich rauche nicht. · Das ist nicht gut."],
        ["الملكية: mein, dein, sein, ihr, unser", "نفس نهاية ein/eine (meine, deine…)"],
        ["einen → keinen (مع المذكّر Akkusativ)", "Ich habe keinen Termin."]
      ],
      tip: "مع كلمات النفي ردّ بالك: ما تحطّش nicht وزيد kein في نفس الجملة! واحد برك يكفي.",
      examples: [
        { de: "Ich habe heute keine Zeit.", ar: "ما عنديش وقت اليوم." },
        { de: "Das ist nicht mein Schlüssel.", ar: "هذا موش مفتاحي." },
        { de: "Wir verstehen das Wort nicht.", ar: "ما فهمناش الكلمة." },
        { de: "Er sucht keinen Job, er sucht eine Ausbildung.", ar: "هو موش يلوّج على خدمة عادية، يلوّج على تكوين مهني." }
      ],
      vocab: [
        { w: "Schlüssel", art: "der", ar: "مفتاح", ex: "Wo ist mein Schlüssel?" },
        { w: "Geld", art: "das", ar: "فلوس / مال", ex: "Ich habe kein Geld dabei." },
        { w: "Problem", art: "das", ar: "مشكلة", ex: "Kein Problem!" },
        { w: "Job", art: "der", ar: "وظيفة / عمل", ex: "Sie hat einen guten Job." },
        { w: "verstehen", art: "", ar: "يفهم", ex: "Ich verstehe das nicht." },
        { w: "suchen", art: "", ar: "يبحث عن", ex: "Ich suche eine Ausbildung." }
      ],
      quiz: [
        { q: "«ما عنديش وقت» (die Zeit) بالألمانية هي:", opts: ["Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Ich habe kein Zeit."], ans: 1, exp: "Zeit اسم مؤنّث بلا أداة معرفة ← keine." },
        { q: "«هذا موش غالي» بالألمانية:", opts: ["Das ist kein teuer.", "Das ist nicht teuer.", "Das ist keine teuer."], ans: 1, exp: "teuer صفة ← ننفيوها بـ nicht." },
        { q: "أكمل: Ich habe ___ Bruder. (der Bruder)", opts: ["kein", "keine", "keinen"], ans: 2, exp: "مذكّر بعد haben (Akkusativ) ← keinen." },
        { q: "شنوّة معنى Kein Problem؟", opts: ["فمّا مشكلة", "ما فمّاش مشكل", "المشكل صعيب"], ans: 1, exp: "Kein Problem = لا مشكلة." }
      ]
    },
    {
      id: "A1-7", level: "A1", index: 7, mins: 45,
      ar: "مراجعة شاملة A1", de: "A1 Wiederholung",
      summary: "تجميع أهم قواعد A1 مع اختبار تقييمي قبل الانتقال إلى A2.",
      explanation: "مبروك وصلت لآخر مستوى A1! قبل ما تعدّي لـ A2، تأكّد إنك مرتاح في: ترتيب الجملة (الفعل الثاني)، تصريف الأفعال في الحاضر، الأفعال الناقصة (können, müssen, möchten)، النفي (nicht/kein)، و Akkusativ مع المذكّر.",
      patterns: [
        ["können (يستطيع) + فعل في الآخر", "Ich kann gut arbeiten."],
        ["müssen (لازم) + فعل في الآخر", "Ich muss jeden Tag üben."],
        ["W-Fragen + المركز الثاني", "Wo wohnst du? / Wann kommst du?"],
        ["der → den / ein → einen / kein → keinen", "حالة Akkusativ للمذكّر"]
      ],
      tip: "جرّب تعمل تقديم لنفسك بصوت مرتفع مدّة دقيقة ونصف: اسمك، عمرك، عائلتك، روتينك، وعلاش تحب تعمل Ausbildung.",
      examples: [
        { de: "Ich kann schon einfache Texte verstehen.", ar: "ولّيت ننجم نفهم نصوص بسيطة." },
        { de: "Ich muss meinen Termin um 10 Uhr nicht vergessen.", ar: "لازم ما ننساش موعدي الساعة 10." },
        { de: "In meiner Freizeit höre ich gern Podcasts.", ar: "في وقت فراغي نحب نسمع بودكاست." },
        { de: "Jetzt bin ich bereit für A2!", ar: "توّا أنا حاضر لمستوى A2!" }
      ],
      vocab: [
        { w: "können", art: "", ar: "يستطيع", ex: "Kannst du mir helfen?" },
        { w: "müssen", art: "", ar: "يجب / لازم", ex: "Wir müssen pünktlich sein." },
        { w: "Freizeit", art: "die", ar: "وقت الفراغ", ex: "Was machst du in der Freizeit?" },
        { w: "helfen", art: "", ar: "يساعد", ex: "Er hilft mir immer." },
        { w: "pünktlich", art: "", ar: "في الوقت المحدّد", ex: "Pünktlichkeit ist wichtig." },
        { w: "bereit", art: "", ar: "جاهز / مستعد", ex: "Ich bin bereit." }
      ],
      quiz: [
        { q: "أي جملة مع können ترتيبها صحيح؟", opts: ["Ich kann sprechen Deutsch.", "Ich kann Deutsch sprechen.", "Ich Deutsch kann sprechen."], ans: 1, exp: "الفعل الثاني في المصدر يمشي في آخر الجملة." },
        { q: "أكمل: Ich kaufe ___ Tisch. (der Tisch)", opts: ["ein", "eine", "einen"], ans: 2, exp: "Akkusativ للمذكّر ← einen." },
        { q: "أكمل: Heute ___ ich keinen Kaffee.", opts: ["trinke", "trinkst", "trinken"], ans: 0, exp: "ich trinke." },
        { q: "شنوّة معنى pünktlich؟", opts: ["متأخر", "دقيق / في الوقت", "سريع"], ans: 1, exp: "الالتزام بالوقت قيمة كبيرة في ألمانيا!" }
      ]
    },

    /* ===================== A2 ===================== */
    {
      id: "A2-0", level: "A2", index: 0, mins: 45,
      ar: "الماضي القريب", de: "Perfekt — Vergangenheit",
      summary: "كيفاش تحكي على حاجات صارت البارح ولا الجمعة اللي فاتت.",
      explanation: "في الكلام اليومي في ألمانيا، نستعملو زمن Perfekt باش نحكيو على الماضي. يتكوّن من فعل مساعد (haben أو sein في المركز الثاني) + التصريف الثالث (Partizip II) في آخر الجملة! نستعملو sein مع أفعال الحركة وتغيّر الحالة (gehen, fahren, kommen, bleiben)، والباقي تقريباً الكل مع haben.",
      patterns: [
        ["الأفعال العادية: ge + الجذر + t", "lernen → gelernt · machen → gemacht"],
        ["الأفعال القوية: ge + … + en", "essen → gegessen · schreiben → geschrieben"],
        ["مع -ieren / be- / ver-: بلا ge!", "studieren → studiert · verstehen → verstanden"],
        ["حركة/انتقال → sein", "Ich bin nach Berlin gefahren."]
      ],
      tip: "قاعدة سهلة للـ Partizip II: الأفعال اللي فيها حركة من بلاصة لبلاصة (fahren, fliegen, gehen) تاخذ sein، ومعظم الباقي ياخذ haben.",
      examples: [
        { de: "Gestern habe ich zwei Stunden gelernt.", ar: "البارح قريت ساعتين." },
        { de: "Am Wochenende bin ich nach Sousse gefahren.", ar: "في الويكاند مشيت لسوسة." },
        { de: "Ich habe eine E-Mail geschrieben.", ar: "كتبت إيميل." },
        { de: "Hast du alles verstanden?", ar: "فهمت كل شيء؟" }
      ],
      vocab: [
        { w: "gestern", art: "", ar: "البارح / أمس", ex: "Gestern war ich zu Hause." },
        { w: "letzte Woche", art: "", ar: "الأسبوع الفائت", ex: "Letzte Woche hatte ich einen Test." },
        { w: "passieren", art: "", ar: "يحدث / يصير", ex: "Was ist passiert?" },
        { w: "besuchen", art: "", ar: "يزور", ex: "Ich habe meinen Onkel besucht." },
        { w: "bleiben", art: "", ar: "يبقى", ex: "Wir sind zu Hause geblieben." },
        { w: "erzählen", art: "", ar: "يحكي / يروي", ex: "Er hat mir alles erzählt." }
      ],
      quiz: [
        { q: "أي فعل مساعد يجي مع gehen في الماضي (Perfekt)؟", opts: ["haben", "sein", "werden"], ans: 1, exp: "gehen فعل حركة ← Ich bin gegangen." },
        { q: "شنوّة الـ Partizip II متاع الفعل studieren؟", opts: ["gestudiert", "studiert", "studieren"], ans: 1, exp: "الأفعال المنتهية بـ -ieren ما تاخذش ge." },
        { q: "أكمل: Gestern ___ ich Pizza gegessen.", opts: ["bin", "habe", "hat"], ans: 1, exp: "essen ياخذ haben." },
        { q: "وين يتحطّ الـ Partizip II في الجملة؟", opts: ["المركز الأول", "المركز الثاني", "آخر الجملة"], ans: 2, exp: "الفعل المساعد الثاني و Partizip II يسكر الجملة." }
      ]
    },
    {
      id: "A2-1", level: "A2", index: 1, mins: 40,
      ar: "المواصلات والاتجاهات", de: "Verkehr und Wegbeschreibung",
      summary: "السؤال على الطريق، القطار والمترو، وحرف الجر mit مع Dativ.",
      explanation: "باش تتنقّل بسهولة في ألمانيا، احفظ حروف الجر الأساسية متاع الطريق: mit dem Bus / mit der U-Bahn / mit dem Zug (الكل Dativ بعد mit!). وللاتجاهات: geradeaus (قُدّام/مباشرة)، links (يسار)، rechts (يمين)، an der Ampel (عند الضوء).",
      patterns: [
        ["mit + Dativ", "der/das → mit dem (Bus/Zug) · die → mit der (U-Bahn)"],
        ["zu Fuß", "على الرجلين (ماشي)"],
        ["geradeaus / links / rechts", "طول / يسار / يمين"],
        ["umsteigen / einsteigen / aussteigen", "يبدّل القطار / يركب / ينزل"]
      ],
      tip: "معلومة يومية: في ألمانيا كان تنزل وتبدّل خط، تقول: Ich muss am Hauptbahnhof umsteigen.",
      examples: [
        { de: "Entschuldigung, wie komme ich zum Bahnhof?", ar: "عفواً، كيفاش نوصل للمحطة؟" },
        { de: "Gehen Sie geradeaus und dann die erste Straße links.", ar: "امشي طول وبعد أول شارع على اليسار." },
        { de: "Ich fahre jeden Tag mit der Straßenbahn.", ar: "نمشي كل يوم بالترامواي." },
        { de: "Der Zug hat zehn Minuten Verspätung.", ar: "القطار عندو 10 دقايق تأخير." }
      ],
      vocab: [
        { w: "Bahnhof", art: "der", ar: "محطة القطار", ex: "Der Bahnhof ist in der Nähe." },
        { w: "Bus", art: "der", ar: "حافلة", ex: "Ich fahre mit dem Bus." },
        { w: "Zug", art: "der", ar: "قطار", ex: "Der Zug fährt um 8:15 ab." },
        { w: "Fahrkarte", art: "die", ar: "تذكرة سفر", ex: "Wo kaufe ich eine Fahrkarte?" },
        { w: "Verspätung", art: "die", ar: "تأخير", ex: "Sorry, mein Zug hat Verspätung." },
        { w: "umsteigen", art: "", ar: "يبدّل وسيلة النقل", ex: "Hier müssen wir umsteigen." }
      ],
      quiz: [
        { q: "«بالحافلة» (der Bus) بعد mit تولّي:", opts: ["mit den Bus", "mit dem Bus", "mit der Bus"], ans: 1, exp: "mit ديما ياخذ Dativ: der → dem." },
        { q: "شنوّة معنى «Gehen Sie geradeaus»؟", opts: ["دور يمين", "امشي طول / مباشرة", "ارجع لتالي"], ans: 1, exp: "geradeaus = مباشرة إلى الأمام." },
        { q: "«بالمترو» (die U-Bahn) تولّي:", opts: ["mit dem U-Bahn", "mit der U-Bahn", "mit die U-Bahn"], ans: 1, exp: "die في Dativ تولّي der." },
        { q: "شنوّة معنى Verspätung؟", opts: ["تأخير", "رحلة", "سعر"], ans: 0, exp: "die Verspätung = التأخير." }
      ]
    },
    {
      id: "A2-2", level: "A2", index: 2, mins: 35,
      ar: "الصحة والمواعيد", de: "Gesundheit und Arzttermin",
      summary: "كيفاش تحجز موعد عند الطبيب، توصف ألمك، وتعطي نصيحة بـ sollten.",
      explanation: "باش توصف شنوّة يوجّعك نستعملو تعبيرين: Mein Kopf tut weh (رأسي يوجّعني) أو Ich habe Kopfschmerzen (عندي وجع في الرأس). ولإعطاء نصيحة طبية أو مهنية نستعملو الفعل sollen (ينبغي/لازم باللطف).",
      patterns: [
        ["Ich habe …schmerzen", "Kopfschmerzen · Bauchschmerzen · Zahnschmerzen"],
        ["Mein(e) … tut/tun weh.", "مفرد: tut weh · جمع: tun weh"],
        ["sollen (للنصيحة)", "Du solltest viel Tee trinken und schlafen."],
        ["einen Termin vereinbaren / absagen", "يحجز موعد / يلغي موعد"]
      ],
      tip: "في الشغل أو الـ Ausbildung، لو تمرض وتغيب، لازم تتصل الصباح بكري وتجيب شهادة مرضية (Krankschreibung / Attest).",
      examples: [
        { de: "Ich möchte bitte einen Termin beim Arzt vereinbaren.", ar: "نحب نحجز موعد عند الطبيب من فضلك." },
        { de: "Ich habe Fieber und starke Halsschmerzen.", ar: "عندي سخانة ووجع قوي في الحلق." },
        { de: "Sie sollten zwei Tage im Bett bleiben.", ar: "الأحسن ترتاح يومين في الفراش." },
        { de: "Gute Besserung!", ar: "بالشفاء العاجل!" }
      ],
      vocab: [
        { w: "Arzt", art: "der", ar: "طبيب", ex: "Ich gehe zum Arzt." },
        { w: "Fieber", art: "das", ar: "حمى / سخانة", ex: "Das Kind hat Fieber." },
        { w: "Rezept", art: "das", ar: "وصفة طبية", ex: "Hier ist Ihr Rezept." },
        { w: "Apotheke", art: "die", ar: "صيدلية", ex: "Ich kaufe Medikamente in der Apotheke." },
        { w: "vereinbaren", art: "", ar: "يتفق على / يحجز موعد", ex: "Wir vereinbaren einen Termin." },
        { w: "krank", art: "", ar: "مريض", ex: "Heute bin ich leider krank." }
      ],
      quiz: [
        { q: "كيفاش تقول «عندي وجع في الرأس»؟", opts: ["Ich bin Kopf.", "Ich habe Kopfschmerzen.", "Ich mache Kopfschmerzen."], ans: 1, exp: "الوجع يتحط مع haben." },
        { q: "شنوّة معنى «Gute Besserung!»؟", opts: ["رحلة سعيدة", "بالشفاء العاجل", "نهارك طيب"], ans: 1, exp: "نقولوها للمريض." },
        { q: "أي فعل نستعملو لإعطاء نصيحة (ينبغي أن)؟", opts: ["sollen", "kaufen", "heißen"], ans: 0, exp: "Du solltest… = من الأفضل لك." },
        { q: "وين تشري الدواء بوصفة (Rezept)؟", opts: ["in der Apotheke", "im Supermarkt", "am Bahnhof"], ans: 0, exp: "die Apotheke = الصيدلية." }
      ]
    },
    {
      id: "A2-3", level: "A2", index: 3, mins: 40,
      ar: "السكن والحياة اليومية", de: "Wohnen und Alltag",
      summary: "البحث على دار أو سكن مشترك (WG)، الأثاث، وحروف المكان الثابتة.",
      explanation: "في ألمانيا برشا طلاب ومتكوّنين يسكنو في WG (Wohngemeinschaft = سكن مشترك). وانتبه للمصطلحين: Kaltmiete (الكراء بلا مصاريف الماء والتدفئة) و Warmmiete (الكراء شامل المصاريف).",
      patterns: [
        ["in / auf / unter / neben + Dativ (Wo?)", "المكان الثابت: auf dem Tisch · in der Küche"],
        ["Kaltmiete vs. Warmmiete", "أساسي تعرفهم وقت تقرأ إعلانات الكراء"],
        ["Die Wohnung liegt im ersten Stock.", "تقع في الطابق الأول"],
        ["Es gibt + Akkusativ", "Es gibt einen Balkon und eine Küche."]
      ],
      tip: "مع Es gibt (يوجد) الاسم اللي بعدو ديما يمشي في Akkusativ: Es gibt einen Garten.",
      examples: [
        { de: "Ich suche ein Zimmer in einer WG.", ar: "نلوّج على بيت في سكن مشترك." },
        { de: "Die Warmmiete beträgt 480 Euro.", ar: "الكراء شامل المصاريف 480 أورو." },
        { de: "Die Lampe steht neben dem Bett.", ar: "اللامپ موجودة جنب السرير." },
        { de: "Die Küche ist klein, aber modern.", ar: "المطبخ صغير أما عصري." }
      ],
      vocab: [
        { w: "Küche", art: "die", ar: "مطبخ", ex: "Wir kochen in der Küche." },
        { w: "Bett", art: "das", ar: "سرير", ex: "Das Bett ist bequem." },
        { w: "Miete", art: "die", ar: "الكراء / الإيجار", ex: "Die Miete ist zu hoch." },
        { w: "Balkon", art: "der", ar: "شرفة / بالكون", ex: "Die Wohnung hat einen Balkon." },
        { w: "Nachbar", art: "der", ar: "جار", ex: "Mein Nachbar ist sehr nett." },
        { w: "Stock", art: "der", ar: "طابق", ex: "Ich wohne im dritten Stock." }
      ],
      quiz: [
        { q: "شنوّة معنى Warmmiete؟", opts: ["كراء فارغ بلا مصاريف", "كراء شامل التدفئة والماء", "تأمين الدار"], ans: 1, exp: "Warmmiete = الإيجار شامل المصاريف الجانبية." },
        { q: "بعد «Es gibt» المذكّر der Balkon يولّي:", opts: ["ein Balkon", "einen Balkon", "einem Balkon"], ans: 1, exp: "Es gibt ديما ياخذ Akkusativ." },
        { q: "للمكان الثابت (Wo?) بعد in، die Küche تولّي:", opts: ["in der Küche", "in die Küche", "in dem Küche"], ans: 0, exp: "مع Wo? نحطّو Dativ (die → der)." },
        { q: "شنوّة معنى WG في ألمانيا؟", opts: ["محطة قطار", "سكن مشترك", "عقد عمل"], ans: 1, exp: "Wohngemeinschaft = سكن مشترك." }
      ]
    },
    {
      id: "A2-4", level: "A2", index: 4, mins: 35,
      ar: "المقارنة والصفات", de: "Komparativ und Superlativ",
      summary: "كيفاش تقارن بين حاجتين وتعبّر على الأفضل والأغلى والأسرع.",
      explanation: "باش تقارن: تزيد -er للصفة + als (من): schneller als (أسرع من). وللتساوي تستعمل so … wie (كيما). وفي التفضيل (الأكثر) تستعمل am …sten! ردّ بالك من الصفات غير المنتظمة المهمة: gut / viel / gern.",
      patterns: [
        ["المقارنة: الصفة + -er + als", "Berlin ist größer als Tunis."],
        ["التساوي: so + الصفة + wie", "Deutsch ist so interessant wie Englisch."],
        ["التفضيل: am + الصفة + -sten", "am schnellsten · am schönsten"],
        ["استثناءات: gut → besser → am besten", "viel → mehr → am meisten · gern → lieber → am liebsten"]
      ],
      tip: "لا تغلطش بين als و wie: مع المقارنة (فمّا -er) ديما als، ومع التساوي (نفس الدرجة) ديما wie.",
      examples: [
        { de: "Der Zug ist schneller als der Bus.", ar: "القطار أسرع من الحافلة." },
        { de: "Heute ist es kälter als gestern.", ar: "اليوم أبرد من البارح." },
        { de: "Ich trinke Kaffee lieber als Tee.", ar: "نفضّل القهوة على التاي." },
        { de: "Diese Option ist am besten für mich.", ar: "هذا الخيار هو الأحسن ليا." }
      ],
      vocab: [
        { w: "besser", art: "", ar: "أفضل", ex: "Mein Deutsch wird jeden Tag besser." },
        { w: "lieber", art: "", ar: "مفضّل أكثر", ex: "Ich lerne lieber morgens." },
        { w: "teuer", art: "", ar: "غالي", ex: "München ist sehr teuer." },
        { w: "billig / günstig", art: "", ar: "رخيص / مناسب السعر", ex: "Das Angebot ist günstig." },
        { w: "schnell", art: "", ar: "سريع", ex: "Die U-Bahn ist schnell." },
        { w: "wichtig", art: "", ar: "مهم", ex: "Das ist am wichtigsten." }
      ],
      quiz: [
        { q: "أكمل: Das Auto ist schneller ___ das Fahrrad.", opts: ["wie", "als", "und"], ans: 1, exp: "مع صيغة المقارنة (-er) نستعملو als." },
        { q: "شنوّة صيغة المقارنة من الصفة gut؟", opts: ["guter", "besser", "mehr"], ans: 1, exp: "gut → besser → am besten." },
        { q: "أكمل: Ich arbeite morgens ___ als abends. (gern)", opts: ["gerner", "lieber", "am besten"], ans: 1, exp: "gern → lieber → am liebsten." },
        { q: "كيفاش نقولو «نفس الطول / بنفس الجودة»؟", opts: ["so gut wie", "besser wie", "so gut als"], ans: 0, exp: "so … wie للتساوي." }
      ]
    },
    {
      id: "A2-5", level: "A2", index: 5, mins: 40,
      ar: "الأفعال المنفصلة", de: "Trennbare Verben",
      summary: "توسيع فهم الأفعال المنفصلة في الحاضر والماضي ومع الأفعال الناقصة.",
      explanation: "في الألمانية فمّا بادئات كيما an-, auf-, aus-, ein-, mit-, vor-, zu-. كي يكون الفعل وحده في الحاضر تنفصل وتمشي للآخر. مع فعل ناقص (können/müssen) ترجع تلصق في المصدر في الآخر! وفي الماضي الـ ge تدخل في النص بين البادئة والفعل: eingekauft.",
      patterns: [
        ["الحاضر", "Ich kaufe im Supermarkt ein."],
        ["مع فعل ناقص (Modalverb)", "Ich muss heute einkaufen."],
        ["الماضي (Perfekt)", "Ich habe schon eingekauft. (ge في الوسط!)"],
        ["أفعال مهمة", "anrufen · anfangen · mitkommen · vorstellen · aufräumen"]
      ],
      tip: "مع الفعل المنفصل، النبر الصوتي (الشدّة) يكون ديما على البادئة الأولى: ANrufen, EINkaufen, AUFstehen.",
      examples: [
        { de: "Ich rufe dich heute Abend an.", ar: "باش نعيّطلك الليلة." },
        { de: "Der Kurs fängt um neun Uhr an.", ar: "الكورس يبدأ الساعة 9." },
        { de: "Darf ich mich kurz vorstellen?", ar: "ممكن نقدّم نفسي بسرعة؟" },
        { de: "Hast du dein Zimmer schon aufgeräumt?", ar: "نظّمت بيتك؟" }
      ],
      vocab: [
        { w: "anrufen", art: "", ar: "يتصل هاتفياً", ex: "Bitte rufen Sie mich morgen an." },
        { w: "einkaufen", art: "", ar: "يتسوّق", ex: "Wir kaufen am Samstag ein." },
        { w: "anfangen", art: "", ar: "يبدأ", ex: "Wann fängt die Ausbildung an?" },
        { w: "aufhören", art: "", ar: "يتوقّف", ex: "Der Regen hört auf." },
        { w: "mitkommen", art: "", ar: "يأتي مع", ex: "Kommst du mit?" },
        { w: "aufräumen", art: "", ar: "يرتّب / ينظّف", ex: "Ich räume meinen Schreibtisch auf." }
      ],
      quiz: [
        { q: "كيفاش نقولو «اتصلت بيك البارح»؟", opts: ["Ich habe dich geanruft.", "Ich habe dich angerufen.", "Ich habe dich anrufen."], ans: 1, exp: "الـ ge تدخل بين an و rufen: angerufen." },
        { q: "أكمل: Ich muss heute noch ___.", opts: ["kaufe ein", "einkaufen", "eingekauft"], ans: 1, exp: "مع müssen الفعل يبقى ملتصق في المصدر بالآخر." },
        { q: "أي بادئة صحيحة: Der Unterricht fängt um 8 Uhr ___.", opts: ["auf", "an", "ein"], ans: 1, exp: "anfangen = يبدأ." },
        { q: "مع فعل منفصل، على شنوّة نركّزو في النطق؟", opts: ["البادئة الأولى", "آخر حرفين", "نطق مستوي"], ans: 0, exp: "الشدّة تكون على البادئة (ANfangen)." }
      ]
    },
    {
      id: "A2-6", level: "A2", index: 6, mins: 35,
      ar: "الرسائل القصيرة", de: "Kurze Nachrichten und SMS",
      summary: "كيفاش تكتب رسالة واتساب أو إيميل غير رسمي لصاحبك أو زميلك.",
      explanation: "الرسالة القصيرة غير الرسمية فيها 4 أجزاء: تحيّة (Lieber / Liebe)، السبب، طلب أو اقتراح (Hättest du Zeit…?)، وخاتمة لطيفة (Viele Grüße / Bis bald). هذا النوع يجيك ديما في جزء الكتابة (Schreiben) في امتحان A2!",
      patterns: [
        ["الافتتاح: Lieber Karim, / Liebe Sara,", "للمذكّر Lieber وللمؤنّث Liebe"],
        ["الاقتراح: Hast du am Samstag Zeit?", "أو Wollen wir uns treffen?"],
        ["الاعتذار: Es tut mir leid, aber…", "سامحني أما…"],
        ["الخاتمة: Viele Grüße / Liebe Grüße", "تحياتي"]
      ],
      tip: "بعد الفاصلة اللي في آخر التحيّة (Hallo Sara,)، أول حرف في السطر الجديد يكون صغير (ich, wir, danke) مش كبير!",
      examples: [
        { de: "Hallo Lukas, hast du morgen nach dem Kurs Zeit?", ar: "أهلاً لوكاس، عندك وقت غدوة بعد الدرس؟" },
        { de: "Es tut mir leid, ich komme zehn Minuten später.", ar: "سامحني، باش نجي بعد 10 دقايق." },
        { de: "Wir können uns um 17 Uhr am Bahnhof treffen.", ar: "ننجمو نتقابلو الساعة 5 في المحطة." },
        { de: "Sag mir bitte kurz Bescheid. Bis bald!", ar: "أعطيني خبر من فضلك. إلى اللقاء قريباً!" }
      ],
      vocab: [
        { w: "Nachricht", art: "die", ar: "رسالة", ex: "Danke für deine Nachricht." },
        { w: "treffen", art: "", ar: "يلتقي / يقابل", ex: "Wir treffen uns im Café." },
        { w: "einladen", art: "", ar: "يدعو", ex: "Ich lade dich zum Essen ein." },
        { w: "Bescheid sagen", art: "", ar: "يعطي خبر / يبلغ", ex: "Sag mir bitte Bescheid." },
        { w: "leider", art: "", ar: "للأسف", ex: "Ich habe leider keine Zeit." },
        { w: "später", art: "", ar: "لاحقاً", ex: "Bis später!" }
      ],
      quiz: [
        { q: "أي تحيّة صحيحة لصديقك (مذكّر)؟", opts: ["Liebe Karim,", "Lieber Karim,", "Liebes Karim,"], ans: 1, exp: "للمذكّر نستعملو Lieber." },
        { q: "بعد الفاصلة في التحيّة «Hallo Anna,» السطر الجاي يبدأ بـ:", opts: ["حرف صغير (عادي)", "حرف كبير ديما", "علامة تعجب"], ans: 0, exp: "بعد الفاصلة الجملة تتواصل فالكلمة تبدأ بحرف صغير إلا لو كانت اسم أو Sie." },
        { q: "شنوّة معنى «Sag mir Bescheid»؟", opts: ["اعطيني خبر", "انتظرني", "كلمني البارح"], ans: 0, exp: "تعبير عملي ومستعمل يومياً." },
        { q: "كيفاش تعتذر بلطف عن عدم الحضور؟", opts: ["Es tut mir leid, ich kann leider nicht kommen.", "Nein, ich komme nicht.", "Ich gehe."], ans: 0, exp: "Es tut mir leid + leider أسلوب مهذّب." }
      ]
    },
    {
      id: "A2-7", level: "A2", index: 7, mins: 45,
      ar: "مراجعة شاملة A2", de: "A2 Wiederholung",
      summary: "تثبيت الماضي القريب، المقارنة، الأفعال المنفصلة، و Dativ قبل B1.",
      explanation: "ممتاز! مع نهاية A2 ولّيت تنجم تحكي على ماضيك، تتنقل في مدينة ألمانية، تقرأ إعلان سكن، تحجز عند طبيب، وتكتب رسائل قصيرة. خذ وقتك في الاختبار هذا وتأكّد إنك جاهز لمرحلة B1 والـ Ausbildung!",
      patterns: [
        ["Perfekt = haben/sein + Partizip II", "Ich habe gelernt. · Ich bin gefahren."],
        ["Dativ بعد mit / bei / zu / aus / von / nach", "mit dem Bus · bei der Arbeit"],
        ["المقارنة", "besser als · lieber als · am besten"],
        ["الرسائل غير الرسمية", "Lieber/Liebe … , Viele Grüße"]
      ],
      tip: "لو جبت أقل من 80%، ارجع راجع الدروس اللي غلطت فيها خاصة Perfekt و Dativ لأن B1 مبني عليهم.",
      examples: [
        { de: "Letzten Monat habe ich viel über Deutschland gelernt.", ar: "الشهر اللي فات تعلّمت برشا على ألمانيا." },
        { de: "Mein Deutsch ist jetzt besser als vor zwei Monaten.", ar: "ألمانيتي توّا خير من قبل شهرين." },
        { de: "Ich habe gestern meinen Lehrer angerufen.", ar: "البارح اتصلت بأستاذي." },
        { de: "Nächste Woche fange ich mit B1 an!", ar: "الجمعة الجاية نبدا B1!" }
      ],
      vocab: [
        { w: "Erfahrung", art: "die", ar: "تجربة / خبرة", ex: "Ich habe erste Erfahrung gesammelt." },
        { w: "Fortschritt", art: "der", ar: "تقدّم", ex: "Du machst große Fortschritte." },
        { w: "vorbereiten", art: "", ar: "يحضّر", ex: "Ich bereite mich auf B1 vor." },
        { w: "Erfolg", art: "der", ar: "نجاح", ex: "Viel Erfolg!" },
        { w: "bestehen", art: "", ar: "ينجح في امتحان", ex: "Ich will die Prüfung bestehen." },
        { w: "Prüfung", art: "die", ar: "امتحان", ex: "Die Prüfung ist im Juni." }
      ],
      quiz: [
        { q: "أي جملة صحيحة في Perfekt؟", opts: ["Ich bin eine E-Mail geschrieben.", "Ich habe eine E-Mail geschrieben.", "Ich habe eine E-Mail geschreiben."], ans: 1, exp: "schreiben ياخذ haben وتصريفه geschrieben." },
        { q: "أكمل: Ich fahre ___ Zug nach Hamburg. (der Zug)", opts: ["mit den", "mit dem", "mit der"], ans: 1, exp: "mit + Dativ: der → dem." },
        { q: "أكمل: Diese Wohnung ist ___ als die andere.", opts: ["billiger", "am billigsten", "billig"], ans: 0, exp: "المقارنة مع als تاخذ -er." },
        { q: "شنوّة معنى «eine Prüfung bestehen»؟", opts: ["يعيد الامتحان", "ينجح في الامتحان", "يؤجّل الامتحان"], ans: 1, exp: "bestehen = يجتاز/ينجح." }
      ]
    },

    /* ===================== B1 ===================== */
    {
      id: "B1-0", level: "B1", index: 0, mins: 45,
      ar: "إبداء الرأي", de: "Meinung ausdrücken",
      summary: "كيفاش تعطي رأيك، توافق أو تعارض بلباقة في امتحان B1 والمقابلات.",
      explanation: "في مستوى B1 ما يكفيش تقول «يعجبني / ما يعجبنيش». لازم تعطي رأيك وتبرّر السبب وتعطي مثال! حفظ 5 أو 6 تعبيرات ثابتة يعطي كلامك طابع طبيعي وقوي برشا في الجزء الشفوي.",
      patterns: [
        ["Meiner Meinung nach + الفعل!", "Meiner Meinung nach ist Deutsch wichtig."],
        ["Ich bin der Meinung, dass…", "نرى أن… (الفعل يمشي للآخر)"],
        ["Einerseits… andererseits…", "من جهة… ومن جهة أخرى…"],
        ["Ich stimme dir zu. / Ich sehe das anders.", "نوافقك الرأي. / نشوفها بطريقة أخرى."]
      ],
      tip: "ملاحظة نحوية ذهبية: بعد Meiner Meinung nach يجي الفعل مباشرة (موش فاصلة ولا فاعل!). مثال: Meiner Meinung nach ist das sinnvoll.",
      examples: [
        { de: "Meiner Meinung nach ist eine Ausbildung sehr praxisnah.", ar: "في رأيي، التكوين المهني عملي برشا." },
        { de: "Ich bin davon überzeugt, dass ich viel lernen kann.", ar: "أنا مقتنع إني نجم نتعلّم برشا." },
        { de: "Einerseits ist es schwer, andererseits lohnt es sich.", ar: "من جهة صعيب، أما من جهة أخرى يستاهل." },
        { de: "Da stimme ich Ihnen vollkommen zu.", ar: "نوافق حضرتك تماماً في هذا." }
      ],
      vocab: [
        { w: "Meinung", art: "die", ar: "رأي", ex: "Was ist deine Meinung dazu?" },
        { w: "Vorteil", art: "der", ar: "ميزة / إيجابية", ex: "Ein großer Vorteil ist die Praxis." },
        { w: "Nachteil", art: "der", ar: "سلبية / عيب", ex: "Jede Sache hat Vor- und Nachteile." },
        { w: "sinnvoll", art: "", ar: "منطقي / مفيد", ex: "Dieser Plan ist sehr sinnvoll." },
        { w: "überzeugt", art: "", ar: "مقتنع", ex: "Ich bin davon überzeugt." },
        { w: "zustimmen", art: "", ar: "يوافق على رأي", ex: "Ich stimme dir zu." }
      ],
      quiz: [
        { q: "أي ترتيب صحيح مع «Meiner Meinung nach»؟", opts: ["Meiner Meinung nach, das ist gut.", "Meiner Meinung nach ist das gut.", "Meiner Meinung nach das gut ist."], ans: 1, exp: "الفعل يجي في المركز الثاني مباشرة." },
        { q: "شنوّة عكس كلمة der Vorteil (إيجابية)؟", opts: ["der Nachteil", "der Erfolg", "der Vertrag"], ans: 0, exp: "Vor- und Nachteile = الإيجابيات والسلبيات." },
        { q: "كيفاش تعارض رأي بأسلوب محترم؟", opts: ["Du hast keine Ahnung!", "Ich sehe das ein bisschen anders.", "Nein, falsch!"], ans: 1, exp: "أسلوب لبق واحترافي في B1." },
        { q: "بعد «Einerseits» (من جهة) نكمّلو بـ:", opts: ["andererseits", "deshalb", "obwohl"], ans: 0, exp: "einerseits … andererseits." }
      ]
    },
    {
      id: "B1-1", level: "B1", index: 1, mins: 45,
      ar: "الربط بين الجمل", de: "Nebensätze: weil, dass, wenn, obwohl",
      summary: "بناء جمل مترابطة واحترافية — سرّ القفزة من A2 إلى B1.",
      explanation: "في الجمل الفرعية (Nebensätze) اللي تبدأ بـ weil (لأن)، dass (أنّ)، wenn (إذا/عندما)، obwohl (رغم أن)، ديما نحطّو فاصلة قبلها والفعل المُصرَّف يسكر الجملة في الآخر (Verb am Ende)!",
      patterns: [
        ["weil (السبب)", "Ich lerne Deutsch, weil ich eine Ausbildung machen möchte."],
        ["dass (الربط بـ أنّ)", "Ich hoffe, dass ich die Prüfung bestehe."],
        ["wenn (الشرط / التكرار)", "Wenn ich Zeit habe, übe ich jeden Tag."],
        ["obwohl (التناقض)", "Er lernt weiter, obwohl er müde ist."]
      ],
      tip: "لو بدأت الجملة بالـ Nebensatz (مثال: Weil ich motiviert bin,)، الجملة الرئيسية اللي بعدها تبدأ مباشرة بالفعل: , lerne ich täglich!",
      examples: [
        { de: "Ich lerne intensiv, weil ich in Deutschland arbeiten will.", ar: "نتعلّم بتركيز لأني نحب نخدم في ألمانيا." },
        { de: "Es ist wichtig, dass Sie pünktlich zum Gespräch kommen.", ar: "مهم برشا إنك توصل في الوقت للمقابلة." },
        { de: "Obwohl die Grammatik schwer ist, macht sie mir Spaß.", ar: "رغم أن القواعد صعيبة، تعجبني." },
        { de: "Wenn ich Fragen habe, schreibe ich sie auf.", ar: "وقت عندي أسئلة، نقيّدهم." }
      ],
      vocab: [
        { w: "weil", art: "", ar: "لأن (سبب)", ex: "…, weil ich Deutsch brauche." },
        { w: "dass", art: "", ar: "أنّ (مصدري)", ex: "Ich denke, dass es klappt." },
        { w: "wenn", art: "", ar: "إذا / عندما", ex: "Wenn es regnet, bleibe ich hier." },
        { w: "obwohl", art: "", ar: "بالرغم من أن", ex: "…, obwohl es spät ist." },
        { w: "deshalb", art: "", ar: "لذلك (الفعل بعدها مباشرة!)", ex: "Ich übe viel, deshalb spreche ich besser." },
        { w: "trotzdem", art: "", ar: "مع ذلك", ex: "Es ist schwer, trotzdem versuche ich es." }
      ],
      quiz: [
        { q: "وين يجي الفعل المُصرَّف في جملة تبدأ بـ weil؟", opts: ["في المركز الثاني", "في آخر الجملة", "في الأول"], ans: 1, exp: "weil تُرجع الفعل للآخر." },
        { q: "أي جملة صحيحة مع obwohl؟", opts: ["…, obwohl ich bin müde.", "…, obwohl ich müde bin.", "…, obwohl bin ich müde."], ans: 1, exp: "obwohl جملة فرعية: الفعل في الآخر." },
        { q: "الفرق بين weil و deshalb إنو:", opts: ["weil تبني جملة فعلها آخرها، deshalb الفعل بعدها مباشرة", "نفس الترتيب", "deshalb للأسئلة"], ans: 0, exp: "…, deshalb lerne ich viel." },
        { q: "«أظن أنّ الفكرة ممتازة»:", opts: ["Ich denke, dass die Idee super ist.", "Ich denke, dass ist die Idee super.", "Ich denke, weil die Idee super ist."], ans: 0, exp: "نربط بـ dass والفعل ist في الآخر." }
      ]
    },
    {
      id: "B1-2", level: "B1", index: 2, mins: 35,
      ar: "المستقبل والخطط", de: "Zukunft und Pläne",
      summary: "كيفاش تحكي على أهدافك، خطتك للأشهر الجاية، والمستقبل (werden).",
      explanation: "في الألمانية عندك طريقتين للحديث عن المستقبل: (1) الحاضر مع كلمة زمنية كيما nächstes Jahr (مثال: Nächstes Jahr mache ich…)، وهي الأكثر شيوعاً! (2) زمن Futur I بـ werden + المصدر في الآخر للوعود، التوقّعات، والخطط الجدية.",
      patterns: [
        ["Futur I = werden + المصدر في الآخر", "ich werde · du wirst · er wird · wir werden · ihr werdet · sie/Sie werden"],
        ["vorhaben + zu + المصدر", "Ich habe vor, in Deutschland zu leben."],
        ["planen / möchten / hoffen", "Ich plane, im Oktober zu starten."],
        ["in zwei Jahren / bald / demnächst", "كلمات دالة على المستقبل"]
      ],
      tip: "باش تكون واضح ومقنع في مقابلة Ausbildung، احفظ خطتك بالزمن: Heute (توّا) → In 6 Monaten (B1/B2) → Nächstes Jahr (Ausbildung).",
      examples: [
        { de: "In sechs Monaten werde ich meine B1-Prüfung ablegen.", ar: "بعد ستة أشهر باش نجتاز امتحان B1." },
        { de: "Ich habe vor, eine Ausbildung in Deutschland zu beginnen.", ar: "ناوي نبدأ تكوين مهني في ألمانيا." },
        { de: "Nächstes Jahr werde ich viel neue Praxis lernen.", ar: "العام الجاي باش نتعلّم برشا تطبيق عملي جديد." },
        { de: "Mein Ziel ist es, selbstständig zu arbeiten.", ar: "هدفي هو نخدم باستقلالية." }
      ],
      vocab: [
        { w: "Zukunft", art: "die", ar: "المستقبل", ex: "Ich blicke positiv in die Zukunft." },
        { w: "Plan", art: "der", ar: "خطة", ex: "Ich habe einen klaren Plan." },
        { w: "Ziel", art: "das", ar: "هدف", ex: "Mein Ziel ist B1 bis zum Herbst." },
        { w: "vorhaben", art: "", ar: "ينوي / يخطّط لـ", ex: "Was hast du nächstes Jahr vor?" },
        { w: "erreichen", art: "", ar: "يحقّق / يصل إلى", ex: "Ich werde mein Ziel erreichen." },
        { w: "demnächst", art: "", ar: "قريباً / في الفترة القادمة", ex: "Ich bewerbe mich demnächst." }
      ],
      quiz: [
        { q: "أي تصريف صحيح لـ werden مع du؟", opts: ["du werdest", "du wirst", "du wird"], ans: 1, exp: "ich werde, du wirst, er wird." },
        { q: "أكمل: Ich werde jeden Tag ___.", opts: ["üben", "geübt", "übe"], ans: 0, exp: "Futur I = werden + المصدر (Infinitiv)." },
        { q: "شنوّة معنى «Ich habe vor, … zu lernen»؟", opts: ["نسيت نتعلّم", "ناوي / أخطّط نتعلّم", "كمّلت تعلّمت"], ans: 1, exp: "vorhaben = ينوي." },
        { q: "شنوّة معنى das Ziel؟", opts: ["الموعد", "الهدف", "الخوف"], ans: 1, exp: "das Ziel = الهدف." }
      ]
    },
    {
      id: "B1-3", level: "B1", index: 3, mins: 45,
      ar: "كتابة إيميل رسمي", de: "Formelle E-Mail",
      summary: "هيكل الإيميل الرسمي للشركات، المدارس، والإدارات الألمانية.",
      explanation: "الإيميل الرسمي في ألمانيا يتبع قواعد دقيقة: عنوان واضح (Betreff)، تحيّة رسمية (Sehr geehrte Damen und Herren, أو Sehr geehrter Herr… / Sehr geehrte Frau…)، تقديم سبب الرسالة مباشرة بلا حشو، استعمال Sie، وخاتمة رسمية (Mit freundlichen Grüßen) من غير نقطة!",
      patterns: [
        ["عام (بلا اسم)", "Sehr geehrte Damen und Herren,"],
        ["مذكّر / مؤنّث", "Sehr geehrter Herr Weber, · Sehr geehrte Frau Klein,"],
        ["الافتتاحية", "ich schreibe Ihnen, weil ich… / mit großem Interesse habe ich…"],
        ["الخاتمة", "Mit freundlichen Grüßen (بلا نقطة في الآخر!) + الاسم الكامل"]
      ],
      tip: "بعد تحيّة الإيميل الرسمي والفاصلة، السطر الجديد يبدأ بحرف صغير (مثلاً: ich schreibe Ihnen…)، وضمائر المخاطبة Sie و Ihnen و Ihr ديما بحرف كبير!",
      examples: [
        { de: "Sehr geehrte Damen und Herren, hiermit bewerbe ich mich um einen Ausbildungsplatz.", ar: "سيداتي سادتي، أتقدّم بهذه الرسالة لمقعد تكوين مهني." },
        { de: "Im Anhang finden Sie meinen Lebenslauf und meine Zeugnisse.", ar: "في المرفقات تلقاو السيرة الذاتية وشهاداتي." },
        { de: "Über eine Rückmeldung würde ich mich sehr freuen.", ar: "نكون سعيد برشا بتلقّي رد منكم." },
        { de: "Mit freundlichen Grüßen", ar: "مع أطيب التحيات" }
      ],
      vocab: [
        { w: "Betreff", art: "der", ar: "موضوع الرسالة", ex: "Betreff: Bewerbung um eine Ausbildung" },
        { w: "Anhang", art: "der", ar: "مرفق الإيميل", ex: "Die PDF ist im Anhang." },
        { w: "Rückmeldung", art: "die", ar: "رد / تعقيب", ex: "Vielen Dank für Ihre Rückmeldung." },
        { w: "Nachfrage", art: "die", ar: "استفسار", ex: "Bei Nachfragen stehe ich zur Verfügung." },
        { w: "Zeugnis", art: "das", ar: "شهادة / كشف أعداد", ex: "Ich sende Ihnen mein Zeugnis." },
        { w: "hiermit", art: "", ar: "بموجب هذا / بهذه الرسالة", ex: "Hiermit sage ich den Termin ab." }
      ],
      quiz: [
        { q: "أي تحيّة رسمية صحيحة لشخص لا تعرف اسمو؟", opts: ["Hallo Chef,", "Sehr geehrte Damen und Herren,", "Liebe Herren,"], ans: 1, exp: "هذي الصيغة القياسية الرسمية." },
        { q: "الخاتمة الرسمية الصحيحة هي:", opts: ["Tschüss und Danke.", "Mit freundlichen Grüßen", "Viele liebe Grüße"], ans: 1, exp: "ومن غير نقطة في الآخر!" },
        { q: "كيفاش نكتبو الضمير الرسمي «حضرتكم» في وسط الجملة؟", opts: ["sie", "Sie / Ihnen", "ihr"], ans: 1, exp: "Sie / Ihnen / Ihr بحرف كبير ديما." },
        { q: "شنوّة معنى «im Anhang»؟", opts: ["في البداية", "في المرفقات", "في العنوان"], ans: 1, exp: "der Anhang = المرفق." }
      ]
    },
    {
      id: "B1-4", level: "B1", index: 4, mins: 45,
      ar: "المقابلة والتقديم", de: "Bewerbung und Vorstellungsgespräch",
      summary: "أكثر الأسئلة اللي تتطرح في مقابلات الـ Ausbildung وكيفاش تجاوب بثقة.",
      explanation: "أكثر 4 أسئلة مضمونة في كل مقابلة تكوين مهني: (1) احكيلنا على روحك (Erzählen Sie etwas über sich)، (2) علاش تحب المهنة هذي؟، (3) علاش اخترت شركتنا؟، (4) شنوّة نقاط قوتك؟. جاوب ديما بهيكل واضح: شكون أنت ← شنوّة تعلّمت/تتقن ← علاش متحمّس.",
      patterns: [
        ["نقاط القوة", "zuverlässig (موثوق) · teamfähig (يعمل ضمن فريق) · lernbereit (مستعد للتعلّم)"],
        ["Ich interessiere mich für…", "أنا مهتم بـ… (فعل منعكس + für)"],
        ["Zu meinen Stärken gehört, dass…", "من نقاط قوّتي أن…"],
        ["Ich freue mich darauf, …", "أتطلّع إلى…"]
      ],
      tip: "ملاحظة: في ألمانيا يُقدّرو الصدق والواقعية أكثر من المبالغة. مثال على نقطة ضعف إيجابية: «أنا أحياناً نكون دقيق زيادة، أما نتعلّم ننظّم وقتي أحسن».",
      examples: [
        { de: "Ich bin zuverlässig, pünktlich und arbeite gern im Team.", ar: "أنا شخص موثوق، ملتزم بالوقت، ونحب نخدم في فريق." },
        { de: "Ich interessiere mich sehr für diese Branche.", ar: "أنا مهتم برشا بهذا المجال." },
        { de: "Können Sie mir sagen, wie das erste Ausbildungsjahr abläuft?", ar: "تنجم تقولي كيفاش تمشي السنة الأولى من التكوين؟" },
        { de: "Vielen Dank für das angenehme Gespräch.", ar: "شكراً جزيلاً على المقابلة اللطيفة." }
      ],
      vocab: [
        { w: "Bewerbung", art: "die", ar: "ملف التقديم / الترشّح", ex: "Meine Bewerbung ist fertig." },
        { w: "Lebenslauf", art: "der", ar: "السيرة الذاتية (CV)", ex: "Der Lebenslauf ist tabellarisch." },
        { w: "Vorstellungsgespräch", art: "das", ar: "مقابلة العمل", ex: "Am Dienstag habe ich ein Gespräch." },
        { w: "zuverlässig", art: "", ar: "موثوق / يُعتمد عليه", ex: "Sie ist sehr zuverlässig." },
        { w: "teamfähig", art: "", ar: "يُجيد العمل الجماعي", ex: "Im Betrieb muss man teamfähig sein." },
        { w: "Stärke", art: "die", ar: "نقطة قوة", ex: "Geduld ist eine meiner Stärken." }
      ],
      quiz: [
        { q: "أي حرف جر يمشي مع «sich interessieren»؟", opts: ["mit", "für", "bei"], ans: 1, exp: "sich interessieren für + Akkusativ." },
        { q: "شنوّة معنى «zuverlässig»؟", opts: ["متسرّع", "موثوق ويُعتمد عليه", "غاضب"], ans: 1, exp: "أهم صفة في سوق الشغل الألماني." },
        { q: "شنوّة معنى der Lebenslauf؟", opts: ["خطاب التحفيز", "السيرة الذاتية (CV)", "عقد الكراء"], ans: 1, exp: "في ألمانيا يُطلب tabellarischer Lebenslauf." },
        { q: "أحسن سؤال تطرحو في آخر المقابلة:", opts: ["كيفاش نمشي؟", "كيفاش يمشي التكوين في السنة الأولى؟", "قدّاش الساعة؟"], ans: 1, exp: "يبيّن اهتمامك الحقيقي بالمؤسسة والتكوين." }
      ]
    },
    {
      id: "B1-5", level: "B1", index: 5, mins: 40,
      ar: "مفردات Ausbildung", de: "Ausbildung und Berufsleben",
      summary: "المصطلحات الأساسية للتكوين المهني المزدوج (Duales System) داخل الشركة والمدرسة.",
      explanation: "نظام الـ Ausbildung المزدوج في ألمانيا يجمع بين الشغل التطبيقي داخل المؤسسة (Betrieb) والدراسة النظرية في المدرسة المهنية (Berufsschule). كي تفهم المصطلحات هذي تولّي تقرأ عروض الـ Ausbildung والعقود بثقة كاملة!",
      patterns: [
        ["Duale Ausbildung", "تطبيق في Betrieb + دراسة في Berufsschule"],
        ["Ausbildungsplatz / Auszubildende(r) (Azubi)", "مقعد تكوين / متكوّن"],
        ["Ausbildungsvertrag / Probezeit", "عقد التكوين / فترة التجربة (غالباً 1–4 أشهر)"],
        ["Ausbildungsvergütung", "الأجر الشهري أثناء التكوين"]
      ],
      tip: "معلومة مهمّة عند التقديم: ابعث ملف الترشّح بكري (قبل بـ 6 إلى 12 شهر من موعد البداية في أغسطس/سبتمبر).",
      examples: [
        { de: "Im Betrieb lerne ich die Praxis und in der Berufsschule die Theorie.", ar: "في الشركة نتعلّم التطبيق وفي المدرسة المهنية النظري." },
        { de: "Die Probezeit dauert meistens drei bis vier Monate.", ar: "فترة التجربة تدوم غالباً من 3 لـ 4 أشهر." },
        { de: "Der Ausbildungsvertrag wird von beiden Seiten unterschrieben.", ar: "عقد التكوين يتوقّع من الطرفين." },
        { de: "Als Azubi bekomme ich eine monatliche Vergütung.", ar: "كمتكوّن ناخذ منحة/راتب شهري." }
      ],
      vocab: [
        { w: "Betrieb", art: "der", ar: "المؤسسة / الشركة المدرّبة", ex: "Unser Betrieb bildet fünf Azubis aus." },
        { w: "Berufsschule", art: "die", ar: "المدرسة المهنية", ex: "Zweimal pro Woche habe ich Berufsschule." },
        { w: "Vertrag", art: "der", ar: "عقد", ex: "Ich habe den Vertrag gelesen." },
        { w: "Probezeit", art: "die", ar: "فترة التجربة", ex: "In der Probezeit ist vieles neu." },
        { w: "Vergütung", art: "die", ar: "أجر / منحة التكوين", ex: "Die Vergütung steigt jedes Jahr." },
        { w: "Praktikum", art: "das", ar: "تربّص / تدريب قصير", ex: "Ein Praktikum zeigt deine Motivation." }
      ],
      quiz: [
        { q: "شنوّة المقصود بالـ Duale Ausbildung؟", opts: ["تكوين عن بعد فقط", "جمع بين تطبيق في شركة ودراسة في مدرسة مهنية", "عمل مؤقت في الصيف"], ans: 1, exp: "Betrieb + Berufsschule." },
        { q: "شكون هو الـ Azubi؟", opts: ["صاحب الشركة", "المتكوّن (Auszubildender)", "الأستاذ"], ans: 1, exp: "Azubi اختصار لـ Auszubildende(r)." },
        { q: "شنوّة معنى die Probezeit؟", opts: ["عطلة سنوية", "فترة التجربة في بداية العقد", "وقت الامتحان"], ans: 1, exp: "تكون غالباً بين شهر و 4 أشهر." },
        { q: "المقابل المالي اللي ياخذو المتكوّن يتسمّى:", opts: ["Ausbildungsvergütung", "Kaltmiete", "Zeugnis"], ans: 0, exp: "die Vergütung = الأجر الشهري." }
      ]
    },
    {
      id: "B1-6", level: "B1", index: 6, mins: 40,
      ar: "التعبير الشفوي B1", de: "Sprechen B1 — Präsentation",
      summary: "بنية عرض موضوع من 3 دقائق: مقدّمة، تجربة شخصية، مميزات وسلبيات، وخاتمة.",
      explanation: "في امتحان B1 الشفوي يطلبو منك تقدّم موضوع صغير في 3 دقائق (مثال: العمل عن بُعد، تعلّم اللغات، الحياة في المدينة). سرّ العلامة الكاملة هو استعمال جمل ربط واضحة ومرتّبة من المقدّمة للخاتمة.",
      patterns: [
        ["المقدّمة", "Ich möchte heute über das Thema «…» sprechen."],
        ["الوضع في بلدي", "In meinem Heimatland Tunesien ist das so, dass…"],
        ["المميزات والسلبيات", "Einerseits gibt es Vorteile wie…, andererseits…"],
        ["الخاتمة", "Zusammenfassend kann man sagen, dass… Vielen Dank fürs Zuhören!"]
      ],
      tip: "تدرّب بالكرونو (مؤقّت الموقع) مدّة 3 دقايق على موضوع واحد كل يوم — حتى لو تغلط، كمّل وما توقفش!",
      examples: [
        { de: "Zuerst berichte ich über meine persönlichen Erfahrungen.", ar: "أولاً باش نحكي على تجربتي الشخصية." },
        { de: "In meinem Heimatland lernen viele junge Leute Deutsch.", ar: "في بلدي برشا شباب يتعلّمو الألمانية." },
        { de: "Auf der einen Seite braucht man Geduld, auf der anderen Seite bringt es Chancen.", ar: "من ناحية يلزم صبر، ومن ناحية أخرى يجيب فرص." },
        { de: "Haben Sie noch Fragen dazu?", ar: "عندكم أسئلة أخرى بخصوص هذا؟" }
      ],
      vocab: [
        { w: "Thema", art: "das", ar: "موضوع", ex: "Mein Thema heißt «Ausbildung»." },
        { w: "Heimatland", art: "das", ar: "البلد الأم", ex: "Mein Heimatland ist Tunesien." },
        { w: "Chance", art: "die", ar: "فرصة", ex: "Das ist eine tolle Chance." },
        { w: "Geduld", art: "die", ar: "صبر", ex: "Sprachen lernen braucht Geduld." },
        { w: "zusammenfassen", art: "", ar: "يلخّص", ex: "Zusammenfassend finde ich das gut." },
        { w: "zuhören", art: "", ar: "يستمع باهتمام", ex: "Danke fürs Zuhören." }
      ],
      quiz: [
        { q: "أي عبارة مناسبة لبداية عرض شفوي (Präsentation)؟", opts: ["Tschüss zusammen!", "Ich möchte heute über das Thema … sprechen.", "Ich habe vergessen."], ans: 1, exp: "مقدّمة واضحة ومنظّمة." },
        { q: "شنوّة معنى «Vielen Dank fürs Zuhören»؟", opts: ["شكراً على الإصغاء", "شكراً على الأكل", "شكراً على المساعدة"], ans: 0, exp: "أحسن جملة لختم العرض." },
        { q: "كلمة «Zusammenfassend» تُستعمل في:", opts: ["أول العرض", "الختام والتلخيص", "التحيّة فقط"], ans: 1, exp: "باش تلخّص رأيك." },
        { q: "شنوّة معنى die Geduld؟", opts: ["الخوف", "الصبر", "الغضب"], ans: 1, exp: "تعلّم الألمانية يحتاج صبر واستمرارية!" }
      ]
    },
    {
      id: "B1-7", level: "B1", index: 7, mins: 50,
      ar: "اختبار تجريبي B1", de: "B1 Modelltest — Gesamtüberblick",
      summary: "اختبار شامل يجمع القواعد، الجمل الفرعية، الإيميل الرسمي، ومفردات الشغل.",
      explanation: "وصلت لآخر محطة في الخطة! هذا الاختبار يقيس استعدادك العام قبل ما تمتحن امتحان Goethe أو telc أو ÖSD مستوى B1. بعد ما تنجح فيه، الخطوة الجاية هي حلّ نماذج الامتحانات الرسمية (Modelltests) من موقع Goethe-Institut والاستماع اليومي لـ DW.",
      patterns: [
        ["Lesen (65 دق)", "اقرأ الأسئلة قبل النص واستخرج الكلمات المفتاحية"],
        ["Hören (40 دق)", "اسمع المعنى العام في المرة الأولى والتفاصيل في الثانية"],
        ["Schreiben (60 دق)", "تحقّق ديما من موقع الفعل، الحروف الكبيرة، وعلامات الترقيم"],
        ["Sprechen (15 دق)", "تفاعل مع شريكك: Was denkst du? / Das sehe ich ähnlich."]
      ],
      tip: "يوم الامتحان الرسمي: نظّم وقتك، وما تضيعش وقتك في سؤال واحد صعيب. كمّل الساهل وبعد ارجع للصعيب!",
      examples: [
        { de: "Ich bin stolz darauf, dass ich bis B1 gekommen bin.", ar: "أنا فخور إني وصلت لمستوى B1." },
        { de: "Obwohl der Weg lang war, habe ich nicht aufgegeben.", ar: "رغم إن الطريق طويل، ما استسلمتش." },
        { de: "Ab morgen übe ich regelmäßig mit echten Modelltests.", ar: "من غدوة باش ندرّب بانتظام على امتحانات نموذجية حقيقية." },
        { de: "Herzlichen Glückwunsch zu deinem Fortschritt!", ar: "ألف مبروك على تقدّمك!" }
      ],
      vocab: [
        { w: "aufgeben", art: "", ar: "يستسلم", ex: "Gib niemals auf!" },
        { w: "stolz", art: "", ar: "فخور", ex: "Ich bin stolz auf meine Arbeit." },
        { w: "regelmäßig", art: "", ar: "بانتظام", ex: "Regelmäßiges Üben bringt Erfolg." },
        { w: "ähnlich", art: "", ar: "مشابه", ex: "Das sehe ich ähnlich." },
        { w: "Glückwunsch", art: "der", ar: "تهنئة / مبروك", ex: "Herzlichen Glückwunsch!" },
        { w: "Zertifikat", art: "das", ar: "شهادة رسمية", ex: "Bald habe ich mein B1-Zertifikat." }
      ],
      quiz: [
        { q: "أي جملة كاملة صحيحة نحوياً لمستوى B1؟", opts: ["Ich bin sicher, dass ich die Prüfung bestehen werde.", "Ich bin sicher, dass werde ich die Prüfung bestehen.", "Ich bin sicher, dass ich bestehen die Prüfung werde."], ans: 0, exp: "بعد dass، الفعل المُصرَّف (werde) يمشي آخر الجملة." },
        { q: "لإيميل رسمي لشركة ما تعرفش اسم المسؤول:", opts: ["Hallo Firma,", "Sehr geehrte Damen und Herren,", "Lieber Betrieb,"], ans: 1, exp: "الصيغة القياسية الرسمية." },
        { q: "أكمل: Ich bewerbe mich ___ eine Ausbildung.", opts: ["um", "aus", "mit"], ans: 0, exp: "sich bewerben um + Akkusativ." },
        { q: "شنوّة معنى «Gib niemals auf!»؟", opts: ["استسلم الآن", "لا تستسلم أبداً!", "ارجع غدوة"], ans: 1, exp: "بالتوفيق في رحلتك نحو ألمانيا!" }
      ]
    }
  ];

  window.GJ_DATA = {
    LEVELS,
    DAILY_TASKS,
    ALPHABET,
    SOUND_COMBOS,
    LESSONS
  };
})();
