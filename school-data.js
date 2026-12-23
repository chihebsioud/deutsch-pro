/* German Journey Academy | Rich School Modules (Dialogues, Verbs, Grammar, Reading, Writing, Games, Exams) */
(function () {
  "use strict";

  const DAILY_PHRASES = [
    { de: "Übung macht den Meister.", ar: "الممارسة تصنع الإتقان.", note: "مثل ألماني شهير — 15 دقيقة يومياً تصنع الفرق!" },
    { de: "Aller Anfang ist schwer.", ar: "كل بداية صعبة.", note: "أول أسبوعين أصعب مرحلة، وبعدها تتسهّل برشا." },
    { de: "Ich habe eine Frage.", ar: "عندي سؤال.", note: "عبارة ذهبية في القسم، العمل، والإدارة." },
    { de: "Könnten Sie das bitte wiederholen?", ar: "هل يمكنك إعادة ذلك من فضلك؟", note: "أسلوب مؤدّب جداً وقت ما تفهمش كلمة." },
    { de: "Könnten Sie bitte etwas langsamer sprechen?", ar: "هل يمكنك التكلّم أبطأ قليلاً من فضلك؟", note: "تُستعمل دايماً في الهاتف والمواعيد." },
    { de: "Was bedeutet dieses Wort?", ar: "شنوّة معنى هذي الكلمة؟", note: "استعملها باش تتعلّم كلمات جديدة بالألمانية نفسها." },
    { de: "Ich mache eine Ausbildung in Deutschland.", ar: "أقوم بتكوين مهني في ألمانيا.", note: "جملة هدفك الأساسي!" },
    { de: "Vielen Dank für Ihre Hilfe.", ar: "شكراً جزيلاً على مساعدتك.", note: "صيغة رسمية محترمة في العمل والمدرسة." },
    { de: "Es kommt darauf an.", ar: "يعتمد الأمر على ذلك / على حسب.", note: "من أكثر العبارات استخداماً في مستوى B1." },
    { de: "Ich bin damit einverstanden.", ar: "أنا موافق على ذلك.", note: "مفيدة جداً في النقاشات والاجتماعات." },
    { de: "Das lohnt sich auf jeden Fall.", ar: "هذا يستاهل بالتأكيد.", note: "تعبير طبيعي يرفع مستوى كلامك." },
    { de: "Aufgeschoben ist nicht aufgehoben.", ar: "التأجيل ليس إلغاءً.", note: "مثل ألماني يحفّز على الاستمرارية." },
    { de: "Wie bitte? Ich habe Sie akustisch nicht verstanden.", ar: "عفواً؟ لم أسمعك جيداً.", note: "احترافية جداً في مكالمات العمل." },
    { de: "Schritt für Schritt zum Ziel.", ar: "خطوة بخطوة نحو الهدف.", note: "شعار رحلتك من A0 إلى B1." }
  ];

  const DIALOGUES = [
    /* ===== A0 ===== */
    {
      id: "dlg-a0-1", level: "A0", titleAr: "التعارف في أول حصة", titleDe: "Kennenlernen im Kurs",
      context: "حوار بسيط بين متعلّمين في أول يوم في كورس الألمانية.",
      speakers: ["Sara", "Amir"],
      lines: [
        { sp: 0, de: "Hallo! Ich bin Sara. Wie heißt du?", ar: "أهلاً! أنا سارة. شنوّة اسمك؟" },
        { sp: 1, de: "Hallo Sara! Ich heiße Amir. Freut mich!", ar: "أهلاً سارة! اسمي أمير. متشرّف بيك!" },
        { sp: 0, de: "Freut mich auch! Woher kommst du?", ar: "متشرّف بيك زادة! من وين أنت؟" },
        { sp: 1, de: "Ich komme aus Tunesien. Und du?", ar: "أنا من تونس. وأنت؟" },
        { sp: 0, de: "Ich komme aus Syrien. Ich wohne jetzt in Berlin.", ar: "أنا من سوريا. نسكن توّا في برلين." },
        { sp: 1, de: "Super! Ich lerne Deutsch für meine Ausbildung.", ar: "ممتاز! نتعلّم الألمانية من أجل التكوين المهني." }
      ],
      phrases: [
        { de: "Freut mich!", ar: "تشرّفت بمعرفتك!" },
        { de: "Woher kommst du?", ar: "من أين أنت؟ (ودّي)" },
        { de: "für meine Ausbildung", ar: "من أجل تكويني المهني" }
      ]
    },
    {
      id: "dlg-a0-2", level: "A0", titleAr: "في المخبزة والمقهى", titleDe: "In der Bäckerei",
      context: "طلب القهوة والخبز بطريقة مهذّبة ودفع الحساب.",
      speakers: ["Verkäuferin", "Gast"],
      lines: [
        { sp: 0, de: "Guten Morgen! Was darf es sein?", ar: "صباح الخير! شنوّة نحب نعطيك؟" },
        { sp: 1, de: "Guten Morgen! Ich möchte zwei Brötchen und einen Kaffee, bitte.", ar: "صباح الخير! نحب زوج خبيزات صغار وقهوة من فضلك." },
        { sp: 0, de: "Gern. Möchten Sie den Kaffee mit Milch und Zucker?", ar: "بكل سرور. تحب القهوة بالحليب والسكر؟" },
        { sp: 1, de: "Mit Milch, aber ohne Zucker, bitte.", ar: "بالحليب، أما بلا سكر من فضلك." },
        { sp: 0, de: "Sonst noch etwas?", ar: "حاجة أخرى زادة؟" },
        { sp: 1, de: "Nein, danke. Was kostet das zusammen?", ar: "لا، شكراً. قدّاش المجموع الكل؟" },
        { sp: 0, de: "Das macht vier Euro fünfzig.", ar: "الحساب أربعة أورو وخمسين سنت." }
      ],
      phrases: [
        { de: "Was darf es sein?", ar: "شنوّة تشتهي / طلبك؟" },
        { de: "Sonst noch etwas?", ar: "حاجة أخرى؟" },
        { de: "Das macht … Euro.", ar: "المجموع … أورو." }
      ]
    },
    {
      id: "dlg-a0-3", level: "A0", titleAr: "السؤال عن الوقت والرقم", titleDe: "Uhrzeit und Nummer",
      context: "سؤال عابر في الشارع عن الساعة وموعد الحافلة.",
      speakers: ["Passant", "Lina"],
      lines: [
        { sp: 0, de: "Entschuldigung, wie spät ist es bitte?", ar: "عفواً، قدّاش الساعة من فضلك؟" },
        { sp: 1, de: "Es ist Viertel nach acht.", ar: "إنها الثامنة والربع." },
        { sp: 0, de: "Oh, danke! Wann fährt der Bus Nummer zwölf?", ar: "أوه، شكراً! وقتاش تمشي الحافلة رقم 12؟" },
        { sp: 1, de: "Der Bus fährt um halb neun.", ar: "الحافلة تمشي الساعة الثامنة والنصف." },
        { sp: 0, de: "Super, dann habe ich noch fünfzehn Minuten. Vielen Dank!", ar: "ممتاز، إذن مازال عندي 15 دقيقة. شكراً جزيلاً!" },
        { sp: 1, de: "Bitte schön! Schönen Tag noch!", ar: "عفواً! نهارك طيب!" }
      ],
      phrases: [
        { de: "wie spät ist es?", ar: "كم الساعة؟" },
        { de: "Viertel nach acht", ar: "الثامنة والربع (8:15)" },
        { de: "um halb neun", ar: "الثامنة والنصف (8:30)" }
      ]
    },
    /* ===== A1 ===== */
    {
      id: "dlg-a1-1", level: "A1", titleAr: "في السوبرماركت", titleDe: "Im Supermarkt",
      context: "السؤال عن مكان المنتجات والثمن عند الصندوق.",
      speakers: ["Kunde", "Mitarbeiter"],
      lines: [
        { sp: 0, de: "Entschuldigung, wo finde ich die Milch und den Käse?", ar: "عفواً، وين نلقى الحليب والجبن؟" },
        { sp: 1, de: "Die Milch ist dort hinten links, direkt neben dem Brot.", ar: "الحليب موجود غادي للتالي عاليسار، مباشرة جنب الخبز." },
        { sp: 0, de: "Und was kostet ein Kilo Äpfel heute?", ar: "وقدّاش كيلو التفاح اليوم؟" },
        { sp: 1, de: "Heute sind die Äpfel im Angebot: nur zwei Euro pro Kilo.", ar: "اليوم التفاح في عرض خاص: زوز أورو برك للكيلو." },
        { sp: 0, de: "Toll, ich nehme zwei Kilo. Kann ich mit Karte zahlen?", ar: "رائع، ناخذ زوز كيلو. ننجم نخلّص بالبطاقة؟" },
        { sp: 1, de: "Ja, natürlich! An Kasse drei, bitte.", ar: "نعم بالطبع! في الصندوق رقم 3 من فضلك." }
      ],
      phrases: [
        { de: "Wo finde ich…?", ar: "وين نلقى…؟" },
        { de: "im Angebot", ar: "في عرض / تخفيض" },
        { de: "mit Karte zahlen", ar: "الدفع بالبطاقة" }
      ]
    },
    {
      id: "dlg-a1-2", level: "A1", titleAr: "حجز موعد بالهاتف", titleDe: "Einen Termin vereinbaren",
      context: "الاتصال بمدرسة لغات لحجز موعد للتسجيل.",
      speakers: ["Sekretariat", "Bewerber"],
      lines: [
        { sp: 0, de: "Sprachschule Nord, guten Tag. Was kann ich für Sie tun?", ar: "مدرسة اللغات نورد، نهارك طيب. كيفاش نجم نعاونك؟" },
        { sp: 1, de: "Guten Tag! Ich möchte gern einen Deutschkurs besuchen. Kann ich einen Termin haben?", ar: "نهارك طيب! نحب نشارك في كورس ألمانية. نجم ناخذ موعد؟" },
        { sp: 0, de: "Gern. Haben Sie am Mittwoch um zehn Uhr Zeit?", ar: "بكل سرور. عندك وقت نهار الأربعاء الساعة 10؟" },
        { sp: 1, de: "Am Mittwoch arbeite ich leider. Geht es auch am Donnerstag?", ar: "للأسف الأربعاء نخدم. يمشي نهار الخميس؟" },
        { sp: 0, de: "Ja, Donnerstag um vierzehn Uhr ist noch frei.", ar: "إي، الخميس الساعة 2 بعد الظهر مازال فارغ." },
        { sp: 1, de: "Perfekt! Wie ist Ihr Name bitte? — Ich heiße Karim.", ar: "ممتاز! — اسمي كريم." },
        { sp: 0, de: "Danke, Herr Karim. Bis Donnerstag!", ar: "شكراً سيد كريم. إلى يوم الخميس!" }
      ],
      phrases: [
        { de: "Was kann ich für Sie tun?", ar: "كيفاش نجم نساعدك؟" },
        { de: "Geht es auch am…?", ar: "يمشي زادة نهار…؟" },
        { de: "ist noch frei", ar: "مازال شاغر/فارغ" }
      ]
    },
    {
      id: "dlg-a1-3", level: "A1", titleAr: "السؤال عن الطريق للمحطة", titleDe: "Den Weg fragen",
      context: "طلب وصف الطريق في مدينة ألمانية جديدة.",
      speakers: ["Reisender", "Frau Weber"],
      lines: [
        { sp: 0, de: "Entschuldigung, können Sie mir helfen? Wo ist der Hauptbahnhof?", ar: "عفواً، تنجم تعاونّي؟ وين المحطة الرئيسية؟" },
        { sp: 1, de: "Ja, gern. Es ist nicht weit. Gehen Sie hier immer geradeaus.", ar: "نعم بكل سرور. موش بعيدة. امشي من هنا طول طول." },
        { sp: 0, de: "Muss ich an der Ampel abbiegen?", ar: "لازم ندور عند الضو؟" },
        { sp: 1, de: "Ja, an der zweiten Ampel gehen Sie rechts.", ar: "إي، عند ثاني ضو دور على اليمين." },
        { sp: 0, de: "Wie lange dauert das zu Fuß?", ar: "قدّاش تاخذ وقت ماشي على الرجلين؟" },
        { sp: 1, de: "Ungefähr zehn Minuten. Oder Sie nehmen die U-Bahn.", ar: "حوالي 10 دقايق. ولا تاخذ المترو." }
      ],
      phrases: [
        { de: "immer geradeaus", ar: "طول مباشرة" },
        { de: "an der zweiten Ampel rechts", ar: "عند ثاني إشارة مرور يمين" },
        { de: "zu Fuß", ar: "على الأقدام" }
      ]
    },
    /* ===== A2 ===== */
    {
      id: "dlg-a2-1", level: "A2", titleAr: "عند الطبيب", titleDe: "Beim Arzt",
      context: "وصف الأعراض والحصول على وصفة طبية وشهادة مرضية.",
      speakers: ["Ärztin", "Patient"],
      lines: [
        { sp: 0, de: "Guten Tag! Was fehlt Ihnen denn?", ar: "نهارك طيب! شنوّة يوجّع فيك؟" },
        { sp: 1, de: "Seit gestern habe ich starke Halsschmerzen und leichtes Fieber.", ar: "من البارح عندي وجع قوي في الحلق وسخانة خفيفة." },
        { sp: 0, de: "Haben Sie auch Husten oder Kopfschmerzen?", ar: "عندك زادة كحّة ولا وجع رأس؟" },
        { sp: 1, de: "Ja, mein Kopf tut ziemlich weh und ich bin sehr müde.", ar: "إي، راسي يوجّع برشا وأنا تعبان ياسر." },
        { sp: 0, de: "Das ist eine Erkältung. Ich schreibe Ihnen ein Rezept und eine Krankschreibung für drei Tage.", ar: "هذا برد/نزلة. باش نكتبلك وصفة وشهادة مرضية لثلاث أيام." },
        { sp: 1, de: "Vielen Dank, Frau Doktor. Was muss ich noch beachten?", ar: "شكراً جزيلاً دكتورة. فمّا حاجة أخرى لازم نرد بالي منها؟" },
        { sp: 0, de: "Trinken Sie viel warmen Tee und bleiben Sie im Bett. Gute Besserung!", ar: "اشرب برشا تاي سخون وارتاح في الفراش. بالشفاء العاجل!" }
      ],
      phrases: [
        { de: "Was fehlt Ihnen?", ar: "بشنوّة تشكي / شنوّة يوجّعك؟" },
        { de: "eine Krankschreibung", ar: "شهادة مرضية للعمل" },
        { de: "Gute Besserung!", ar: "بالشفاء العاجل!" }
      ]
    },
    {
      id: "dlg-a2-2", level: "A2", titleAr: "معاينة شقة / غرفة WG", titleDe: "Wohnungsbesichtigung",
      context: "أسئلة ذكية تطرحها وقت تزور شقة للكراء في ألمانيا.",
      speakers: ["Vermieter", "Mieter"],
      lines: [
        { sp: 0, de: "Willkommen! Hier ist das Zimmer, es hat achtzehn Quadratmeter.", ar: "مرحباً! هذي الغرفة، مساحتها 18 متر مربع." },
        { sp: 1, de: "Das Zimmer ist sehr hell und ruhig! Was kostet die Warmmiete?", ar: "الغرفة مضيئة برشا وهادئة! قدّاش الكراء شامل المصاريف؟" },
        { sp: 0, de: "Die Warmmiete beträgt 450 Euro inklusive Strom und Internet.", ar: "الكراء 450 أورو شامل الضو والأنترنت." },
        { sp: 1, de: "Wie hoch ist die Kaution und ab wann ist das Zimmer frei?", ar: "قدّاش الضمان (الكوصيون) ومن وقتاش البيت فارغة؟" },
        { sp: 0, de: "Die Kaution ist zwei Monatsmieten, und ab dem ersten Mai können Sie einziehen.", ar: "الضمان شهرين كراء، ومن أول ماي تنجم تدخل تسكن." },
        { sp: 1, de: "Perfekt! Ist eine Anmeldung beim Bürgeramt möglich?", ar: "ممتاز! هل التسجيل في البلدية (Anmeldung) ممكن؟" },
        { sp: 0, de: "Ja, selbstverständlich bekommen Sie eine Wohnungsgeberbestätigung.", ar: "إي بالطبع، تاخذ شهادة السكنى للتسجيل." }
      ],
      phrases: [
        { de: "die Warmmiete", ar: "الإيجار شامل المصاريف" },
        { de: "die Kaution", ar: "مبلغ الضمان" },
        { de: "Anmeldung beim Bürgeramt", ar: "تسجيل عنوان السكن بالبلدية" }
      ]
    },
    {
      id: "dlg-a2-3", level: "A2", titleAr: "الإبلاغ عن تأخير للعمل", titleDe: "Verspätung melden",
      context: "الاتصال بمديرك/المسؤول كي يفوتك القطار أو يتعطّل.",
      speakers: ["Azubi", "Chef"],
      lines: [
        { sp: 0, de: "Guten Morgen, Herr Becker. Hier spricht Youssef.", ar: "صباح الخير سيد بيكر. معاك يوسف." },
        { sp: 1, de: "Guten Morgen, Youssef. Wo sind Sie? Wir fangen gleich an.", ar: "صباح الخير يوسف. وينك؟ باش نبداو توّا." },
        { sp: 0, de: "Es tut mir sehr leid, aber mein Zug hat zwanzig Minuten Verspätung.", ar: "سامحني برشا، أما قطاري عندو 20 دقيقة تأخير." },
        { sp: 1, de: "Okay, danke fürs Anrufen. Wann sind Sie ungefähr da?", ar: "باهي، شكراً لأنك عيّطت. وقتاش توصل تقريباً؟" },
        { sp: 0, de: "Ich bin spätestens um halb neun im Betrieb.", ar: "نكون في الشركة أقصى تقدير الثامنة والنصف." },
        { sp: 1, de: "In Ordnung, fahren Sie vorsichtig. Bis gleich!", ar: "موافق، اسوق/امشي بحذر. إلى اللقاء قريباً!" }
      ],
      phrases: [
        { de: "danke fürs Anrufen", ar: "شكراً لأنك اتصلت" },
        { de: "spätestens um…", ar: "في أقصى تقدير على الساعة…" },
        { de: "im Betrieb", ar: "في الشركة / مكان التكوين" }
      ]
    },
    /* ===== B1 ===== */
    {
      id: "dlg-b1-1", level: "B1", titleAr: "مقابلة عمل لتكوين مهني", titleDe: "Vorstellungsgespräch Ausbildung",
      context: "مقطع حقيقي من مقابلة Ausbildung مع مسؤولة الموارد البشرية.",
      speakers: ["Personalchefin", "Bewerber"],
      lines: [
        { sp: 0, de: "Herzlich willkommen! Bitte erzählen Sie uns kurz etwas über sich.", ar: "أهلاً وسهلاً! من فضلك احكيلنا شوية على روحك." },
        { sp: 1, de: "Vielen Dank für die Einladung. Ich komme aus Tunesien und interessiere mich seit langem für Technik.", ar: "شكراً على الدعوة. أنا من تونس ومهتم منذ فترة طويلة بالتقنية." },
        { sp: 0, de: "Warum haben Sie sich gerade für eine Ausbildung bei uns beworben?", ar: "علاش قدّمت بالذات لتكوين مهني عندنا؟" },
        { sp: 1, de: "Weil Ihr Betrieb einen sehr guten Ruf hat und moderne Werkstätten bietet.", ar: "لأن شركتكم عندها سمعة ممتازة وتوفّر ورشات عصرية." },
        { sp: 0, de: "Was sind Ihre größten Stärken?", ar: "شنوّة أكبر نقاط قوتك؟" },
        { sp: 1, de: "Ich bin zuverlässig, lernbereit und arbeite sehr gern im Team.", ar: "أنا موثوق، مستعد للتعلّم، ونحب نخدم في فريق." },
        { sp: 0, de: "Das klingt überzeugend! Haben Sie noch Fragen an uns?", ar: "هذا مقنع برشا! عندك أسئلة أخرى لينا؟" },
        { sp: 1, de: "Ja, mich interessiert, wie die ersten Monate der Einarbeitung ablaufen.", ar: "نعم، يهمّني نعرف كيفاش تمشي الأشهر الأولى متاع الإدماج والتدريب." }
      ],
      phrases: [
        { de: "Vielen Dank für die Einladung", ar: "شكراً جزيلاً على الدعوة" },
        { de: "einen guten Ruf haben", ar: "يملك سمعة جيدة" },
        { de: "wie die Einarbeitung abläuft", ar: "كيفاش تمشي فترة الإدماج" }
      ]
    },
    {
      id: "dlg-b1-2", level: "B1", titleAr: "حل مشكلة في مكان العمل", titleDe: "Ein Problem im Betrieb lösen",
      context: "التواصل الاحترافي مع زميلك وقت يصير خطأ أو ضغط شغل.",
      speakers: ["Azubi", "Kollegin"],
      lines: [
        { sp: 0, de: "Hallo Petra, hast du kurz Zeit? Ich habe eine Frage zu dem Auftrag.", ar: "أهلاً بيترا، عندك شوية وقت؟ عندي سؤال على الطلبية." },
        { sp: 1, de: "Klar, was gibt es? Gibt es ein Problem?", ar: "أكيد، شنوّة فمّا؟ فمّا مشكل؟" },
        { sp: 0, de: "Ja, mir ist aufgefallen, dass ein Teil in der Lieferung fehlt.", ar: "إي، لاحظت إنو فمّا قطعة ناقصة في التوصيل." },
        { sp: 1, de: "Gut, dass du sofort Bescheid sagst. Was schlägst du vor?", ar: "باهي إنك بلغت في الحين. شنوّة تقترح؟" },
        { sp: 0, de: "Meiner Meinung nach sollten wir den Lieferanten anrufen und es dokumentieren.", ar: "في رأيي لازم نعيّطو للمورّد ونسجّلو الحادثة كتابياً." },
        { sp: 1, de: "Einverstanden! Ich kümmere mich um den Anruf, und du schreibst eine kurze Notiz.", ar: "موافقة! أنا نكلّمهم بالهاتف، وأنت اكتب ملاحظة صغيرة." }
      ],
      phrases: [
        { de: "mir ist aufgefallen, dass…", ar: "لاحظتُ أنّ…" },
        { de: "Was schlägst du vor?", ar: "شنوّة تقترح؟" },
        { de: "Ich kümmere mich um…", ar: "أنا نتكفّل بـ…" }
      ]
    },
    {
      id: "dlg-b1-3", level: "B1", titleAr: "نقاش موضوع B1: الدراسة أم التكوين المهني", titleDe: "Diskussion: Studium oder Ausbildung?",
      context: "حوار نموذجي لجزء Sprechen في امتحان B1 الرسمي.",
      speakers: ["Lukas", "Nadia"],
      lines: [
        { sp: 0, de: "Was denkst du: Ist eine Ausbildung besser als ein Studium?", ar: "شنوّة رايك: التكوين المهني خير من الجامعة؟" },
        { sp: 1, de: "Das kommt darauf an. Einerseits lernt man in einer Ausbildung sofort die Praxis.", ar: "على حسب. من جهة، في التكوين المهني تتعلّم التطبيق فوراً." },
        { sp: 0, de: "Da stimme ich dir zu. Außerdem verdient man schon eigenes Geld.", ar: "نوافقك الرأي. وزيادة تاخذ راتبك من البداية." },
        { sp: 1, de: "Andererseits bietet ein Studium manchmal mehr Theorie und andere Berufe.", ar: "ومن جهة أخرى، الجامعة تعطي أكثر نظري وتفتح مهن أخرى." },
        { sp: 0, de: "Zusammenfassend finde ich beide Wege gut — wichtig ist, was zu einem passt.", ar: "خلاصة، نشوف الطريقين باهيين — المهم شنوّة يناسبك أنت." }
      ],
      phrases: [
        { de: "Das kommt darauf an.", ar: "هذا يعتمد على الحالة." },
        { de: "Einerseits … andererseits …", ar: "من جهة … ومن جهة أخرى …" },
        { de: "was zu einem passt", ar: "ما يناسب الشخص" }
      ]
    }
  ];

  const VERBS = [
    { inf: "sein", ar: "يكون", type: "irregular", aux: "sein", pp: "gewesen", prat: "war", conj: ["bin", "bist", "ist", "sind", "seid", "sind"], ex: "Ich bin motiviert.", lvl: "A0" },
    { inf: "haben", ar: "يملك / عندو", type: "irregular", aux: "haben", pp: "gehabt", prat: "hatte", conj: ["habe", "hast", "hat", "haben", "habt", "haben"], ex: "Hast du heute Zeit?", lvl: "A0" },
    { inf: "werden", ar: "يصبح / سوف", type: "irregular", aux: "sein", pp: "geworden", prat: "wurde", conj: ["werde", "wirst", "wird", "werden", "werdet", "werden"], ex: "Es wird alles gut.", lvl: "B1" },
    { inf: "machen", ar: "يفعل / يعمل", type: "regular", aux: "haben", pp: "gemacht", prat: "machte", conj: ["mache", "machst", "macht", "machen", "macht", "machen"], ex: "Was machst du heute?", lvl: "A0" },
    { inf: "lernen", ar: "يتعلّم", type: "regular", aux: "haben", pp: "gelernt", prat: "lernte", conj: ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], ex: "Wir lernen Deutsch.", lvl: "A0" },
    { inf: "arbeiten", ar: "يعمل", type: "regular", aux: "haben", pp: "gearbeitet", prat: "arbeitete", conj: ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"], ex: "Er arbeitet in München.", lvl: "A1" },
    { inf: "heißen", ar: "يُدعى", type: "regular", aux: "haben", pp: "geheißen", prat: "hieß", conj: ["heiße", "heißt", "heißt", "heißen", "heißt", "heißen"], ex: "Wie heißen Sie?", lvl: "A0" },
    { inf: "wohnen", ar: "يسكن", type: "regular", aux: "haben", pp: "gewohnt", prat: "wohnte", conj: ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"], ex: "Ich wohne in Tunis.", lvl: "A0" },
    { inf: "kommen", ar: "يأتي", type: "irregular", aux: "sein", pp: "gekommen", prat: "kam", conj: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], ex: "Sie kommt aus Marokko.", lvl: "A0" },
    { inf: "gehen", ar: "يذهب (مشياً)", type: "irregular", aux: "sein", pp: "gegangen", prat: "ging", conj: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], ex: "Ich gehe zur Schule.", lvl: "A1" },
    { inf: "fahren", ar: "يسافر / يقود", type: "stem", aux: "sein", pp: "gefahren", prat: "fuhr", conj: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], ex: "Der Zug fährt um acht.", lvl: "A1" },
    { inf: "sprechen", ar: "يتكلّم", type: "stem", aux: "haben", pp: "gesprochen", prat: "sprach", conj: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], ex: "Du sprichst gut Deutsch.", lvl: "A0" },
    { inf: "lesen", ar: "يقرأ", type: "stem", aux: "haben", pp: "gelesen", prat: "las", conj: ["lese", "liest", "liest", "lesen", "lest", "lesen"], ex: "Er liest eine Nachricht.", lvl: "A1" },
    { inf: "essen", ar: "يأكل", type: "stem", aux: "haben", pp: "gegessen", prat: "aß", conj: ["esse", "isst", "isst", "essen", "esst", "essen"], ex: "Was isst du gern?", lvl: "A1" },
    { inf: "sehen", ar: "يرى", type: "stem", aux: "haben", pp: "gesehen", prat: "sah", conj: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], ex: "Ich sehe das Problem.", lvl: "A1" },
    { inf: "schlafen", ar: "ينام", type: "stem", aux: "haben", pp: "geschlafen", prat: "schlief", conj: ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"], ex: "Schläfst du genug?", lvl: "A1" },
    { inf: "nehmen", ar: "يأخذ", type: "stem", aux: "haben", pp: "genommen", prat: "nahm", conj: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], ex: "Ich nehme den Bus.", lvl: "A1" },
    { inf: "geben", ar: "يعطي", type: "stem", aux: "haben", pp: "gegeben", prat: "gab", conj: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"], ex: "Es gibt viele Chancen.", lvl: "A1" },
    { inf: "helfen", ar: "يساعد (+Dativ)", type: "stem", aux: "haben", pp: "geholfen", prat: "half", conj: ["helfe", "hilfst", "hilft", "helfen", "helft", "helfen"], ex: "Kannst du mir helfen?", lvl: "A1" },
    { inf: "treffen", ar: "يلتقي", type: "stem", aux: "haben", pp: "getroffen", prat: "traf", conj: ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"], ex: "Wir treffen uns um fünf.", lvl: "A2" },
    { inf: "schreiben", ar: "يكتب", type: "irregular", aux: "haben", pp: "geschrieben", prat: "schrieb", conj: ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"], ex: "Ich schreibe eine E-Mail.", lvl: "A1" },
    { inf: "trinken", ar: "يشرب", type: "irregular", aux: "haben", pp: "getrunken", prat: "trank", conj: ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"], ex: "Ich trinke Wasser.", lvl: "A1" },
    { inf: "verstehen", ar: "يفهم", type: "irregular", aux: "haben", pp: "verstanden", prat: "verstand", conj: ["verstehe", "verstehst", "versteht", "verstehen", "versteht", "verstehen"], ex: "Ich verstehe die Regel.", lvl: "A1" },
    { inf: "können", ar: "يستطيع", type: "modal", aux: "haben", pp: "gekonnt", prat: "konnte", conj: ["kann", "kannst", "kann", "können", "könnt", "können"], ex: "Ich kann gut im Team arbeiten.", lvl: "A1" },
    { inf: "müssen", ar: "يجب / لازم", type: "modal", aux: "haben", pp: "gemusst", prat: "musste", conj: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], ex: "Du musst pünktlich sein.", lvl: "A1" },
    { inf: "wollen", ar: "يريد", type: "modal", aux: "haben", pp: "gewollt", prat: "wollte", conj: ["will", "willst", "will", "wollen", "wollt", "wollen"], ex: "Ich will B1 bestehen.", lvl: "A1" },
    { inf: "sollen", ar: "ينبغي (نصيحة)", type: "modal", aux: "haben", pp: "gesollt", prat: "sollte", conj: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], ex: "Sie sollten viel üben.", lvl: "A2" },
    { inf: "dürfen", ar: "يُسمح له", type: "modal", aux: "haben", pp: "gedurft", prat: "durfte", conj: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], ex: "Darf ich hier sitzen?", lvl: "A2" },
    { inf: "aufstehen", ar: "ينهض (منفصل)", type: "separable", aux: "sein", pp: "aufgestanden", prat: "stand auf", conj: ["stehe auf", "stehst auf", "steht auf", "stehen auf", "steht auf", "stehen auf"], ex: "Ich stehe um sieben auf.", lvl: "A1" },
    { inf: "einkaufen", ar: "يتسوّق (منفصل)", type: "separable", aux: "haben", pp: "eingekauft", prat: "kaufte ein", conj: ["kaufe ein", "kaufst ein", "kauft ein", "kaufen ein", "kauft ein", "kaufen ein"], ex: "Wir kaufen am Samstag ein.", lvl: "A2" },
    { inf: "anrufen", ar: "يتصل هاتفياً (منفصل)", type: "separable", aux: "haben", pp: "angerufen", prat: "rief an", conj: ["rufe an", "rufst an", "ruft an", "rufen an", "ruft an", "rufen an"], ex: "Ich rufe Sie morgen an.", lvl: "A2" },
    { inf: "anfangen", ar: "يبدأ (منفصل)", type: "separable", aux: "haben", pp: "angefangen", prat: "fing an", conj: ["fange an", "fängst an", "fängt an", "fangen an", "fangt an", "fangen an"], ex: "Die Schule fängt um acht an.", lvl: "A2" },
    { inf: "bleiben", ar: "يبقى", type: "irregular", aux: "sein", pp: "geblieben", prat: "blieb", conj: ["bleibe", "bleibst", "bleibt", "bleiben", "bleibt", "bleiben"], ex: "Er ist zu Hause geblieben.", lvl: "A2" },
    { inf: "wissen", ar: "يعرف (معلومة)", type: "irregular", aux: "haben", pp: "gewusst", prat: "wusste", conj: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"], ex: "Ich weiß die Antwort.", lvl: "A2" },
    { inf: "finden", ar: "يجد / يرى", type: "irregular", aux: "haben", pp: "gefunden", prat: "fand", conj: ["finde", "findest", "findet", "finden", "findet", "finden"], ex: "Ich finde Deutsch interessant.", lvl: "A1" },
    { inf: "bewerben (sich)", ar: "يتقدّم لوظيفة/تكوين", type: "stem", aux: "haben", pp: "beworben", prat: "bewarb", conj: ["bewerbe mich", "bewirbst dich", "bewirbt sich", "bewerben uns", "bewerbt euch", "bewerben sich"], ex: "Ich bewerbe mich um eine Ausbildung.", lvl: "B1" }
  ];

  const GRAMMAR_TABLES = {
    cases: {
      definite: [
        { kase: "Nominativ (الفاعل)", m: "der", f: "die", n: "das", p: "die", q: "Wer? / Was?" },
        { kase: "Akkusativ (مفعول به)", m: "den", f: "die", n: "das", p: "die", q: "Wen? / Was?" },
        { kase: "Dativ (مجرور / غير مباشر)", m: "dem", f: "der", n: "dem", p: "den (+n)", q: "Wem? / Wo?" },
        { kase: "Genitiv (مضاف إليه)", m: "des (+s)", f: "der", n: "des (+s)", p: "der", q: "Wessen?" }
      ],
      indefinite: [
        { kase: "Nominativ", m: "ein", f: "eine", n: "ein", p: "— (keine)" },
        { kase: "Akkusativ", m: "einen", f: "eine", n: "ein", p: "— (keine)" },
        { kase: "Dativ", m: "einem", f: "einer", n: "einem", p: "— (keinen +n)" },
        { kase: "Genitiv", m: "eines (+s)", f: "einer", n: "eines (+s)", p: "— (keiner)" }
      ],
      pronouns: [
        { nom: "ich", akk: "mich", dat: "mir", ar: "أنا" },
        { nom: "du", akk: "dich", dat: "dir", ar: "أنت" },
        { nom: "er", akk: "ihn", dat: "ihm", ar: "هو" },
        { nom: "sie", akk: "sie", dat: "ihr", ar: "هي" },
        { nom: "es", akk: "es", dat: "ihm", ar: "محايد" },
        { nom: "wir", akk: "uns", dat: "uns", ar: "نحن" },
        { nom: "ihr", akk: "euch", dat: "euch", ar: "أنتم" },
        { nom: "sie / Sie", akk: "sie / Sie", dat: "ihnen / Ihnen", ar: "هم / حضرتكم" }
      ]
    },
    prepositions: [
      { group: "دائماً Akkusativ", tag: "für · ohne · durch · um · gegen · bis", color: "blue", ex: "Das Geschenk ist für meinen Bruder. · Ich lerne ohne Stress." },
      { group: "دائماً Dativ", tag: "aus · bei · mit · nach · seit · von · zu · gegenüber", color: "rose", ex: "Ich fahre mit dem Bus zur Arbeit. · Seit einem Monat lerne ich jeden Tag." },
      { group: "متغيّرة (Wechselpräpositionen)", tag: "in · an · auf · unter · über · vor · hinter · neben · zwischen", color: "green", ex: "Wo? (ثابت → Dativ): Das Buch liegt auf dem Tisch. · Wohin? (حركة → Akkusativ): Ich lege das Buch auf den Tisch." }
    ],
    wordOrder: [
      { label: "جملة خبرية عادية", blocks: [["P1 (الفاعل)", "Ich"], ["P2 (الفعل)", "lerne"], ["الوسط (Mittelfeld)", "heute Abend"], ["الباقي", "Deutsch."]] },
      { label: "البداية بالزمن (Inversion)", blocks: [["P1 (الزمن)", "Heute Abend"], ["P2 (الفعل!)", "lerne"], ["الفاعل", "ich"], ["الباقي", "Deutsch."]] },
      { label: "مع فعل ناقص (Modalverb)", blocks: [["P1", "Ich"], ["P2 (الناقص)", "muss"], ["الوسط", "jeden Tag"], ["آخر (المصدر)", "üben."]] },
      { label: "فعل منفصل (Trennbar)", blocks: [["P1", "Der Kurs"], ["P2 (الفعل)", "fängt"], ["الوسط", "um neun Uhr"], ["آخر (البادئة)", "an."]] },
      { label: "الماضي القريب (Perfekt)", blocks: [["P1", "Gestern"], ["P2 (haben/sein)", "habe"], ["الوسط", "ich viel"], ["آخر (Partizip II)", "gelernt."]] },
      { label: "جملة فرعية (weil / dass / obwohl)", blocks: [["الجملة الرئيسية", "Ich übe täglich,"], ["الرابط", "weil"], ["الفاعل والوسط", "ich B1 bestehen"], ["آخر (الفعل!)", "möchte."]] }
    ],
    genusRules: [
      { art: "der", label: "مذكّر (Maskulin)", endings: ["-er", "-ling", "-ismus", "-or", "-ig"], groups: "أيام الأسبوع، الأشهر، الفصول، المشروبات الكحولية (ما عدا das Bier)، أغلب المهن المذكّرة.", ex: "der Lehrer, der Montag, der Sommer, der Motor" },
      { art: "die", label: "مؤنّث (Feminin)", endings: ["-ung", "-heit", "-keit", "-schaft", "-tion", "-tät", "-ik", "-ei"], groups: "أغلب الأسماء المنتهية بـ -e، الأرقام كأسماء، وكل الجمع في Nominativ.", ex: "die Ausbildung, die Freiheit, die Universität, die Bäckerei" },
      { art: "das", label: "محايد (Neutrum)", endings: ["-chen", "-lein", "-ment", "-um", "-ma", "-o"], groups: "المصادر المستعملة كأسماء (das Essen, das Lernen)، الألوان، واللغات.", ex: "das Mädchen, das Zentrum, das Dokument, das Auto" }
    ]
  };

  const READING_TEXTS = [
    {
      id: "read-a0-1", level: "A0", titleAr: "يومي الأول في ألمانيا", titleDe: "Mein erster Tag",
      sentences: [
        { de: "Hallo! Ich heiße Omar und bin zwanzig Jahre alt.", ar: "مرحباً! اسمي عمر وعمري عشرون سنة." },
        { de: "Ich komme aus Tunesien, aber jetzt bin ich in Hamburg.", ar: "أنا من تونس، لكن الآن أنا في هامبورغ." },
        { de: "Heute ist Montag und die Sonne scheint.", ar: "اليوم الإثنين والشمس مشرقة." },
        { de: "Um neun Uhr beginnt mein Deutschkurs.", ar: "الساعة التاسعة يبدأ درس الألمانية." },
        { de: "Die Lehrerin ist sehr nett und hilft mir.", ar: "المعلّمة لطيفة جداً وتساعدني." },
        { de: "Nach dem Kurs trinke ich einen Kaffee im Café.", ar: "بعد الدرس أشرب قهوة في المقهى." }
      ],
      glossary: [["scheint", "تشرق"], ["Lehrerin", "معلّمة"], ["nach dem Kurs", "بعد الدرس"]],
      questions: [
        { q: "من أي بلد يأتي عمر؟", opts: ["ألمانيا", "تونس", "فرنسا"], ans: 1 },
        { q: "في أي ساعة يبدأ درس الألمانية؟", opts: ["الساعة 8", "الساعة 9", "الساعة 10"], ans: 1 },
        { q: "ماذا يفعل عمر بعد الدرس؟", opts: ["يشرب قهوة في المقهى", "ينام في البيت", "يذهب للطبيب"], ans: 0 }
      ]
    },
    {
      id: "read-a0-2", level: "A0", titleAr: "عائلة سلمى الصغيرة", titleDe: "Salmas Familie",
      sentences: [
        { de: "Das ist Salma. Sie wohnt in Sfax mit ihrer Familie.", ar: "هذه سلمى. تسكن في صفاقس مع عائلتها." },
        { de: "Ihr Vater ist Techniker und ihre Mutter ist Lehrerin.", ar: "والدها تقني ووالدتها معلّمة." },
        { de: "Salma hat einen Bruder und eine kleine Schwester.", ar: "سلمى عندها أخ وأخت صغيرة." },
        { de: "Am Wochenende kocht die Familie zusammen.", ar: "في عطلة نهاية الأسبوع تطبخ العائلة معاً." },
        { de: "Abends lernen Salma und ihr Bruder eine Stunde Deutsch.", ar: "مساءً تتعلّم سلمى وأخوها الألمانية لمدة ساعة." }
      ],
      glossary: [["Techniker", "تقني"], ["zusammen", "معاً"], ["Stunde", "ساعة زمنية"]],
      questions: [
        { q: "ما هي مهنة والد سلمى؟", opts: ["طبيب", "تقني", "سائق"], ans: 1 },
        { q: "كم أخ/أخت لدى سلمى؟", opts: ["أخ واحد وأخت واحدة", "أخوان", "لا إخوة"], ans: 0 },
        { q: "متى تدرس سلمى الألمانية؟", opts: ["صباحاً", "مساءً", "في المدرسة فقط"], ans: 1 }
      ]
    },
    {
      id: "read-a1-1", level: "A1", titleAr: "غرفتي الجديدة في برلين", titleDe: "Mein neues Zimmer",
      sentences: [
        { de: "Seit zwei Wochen wohne ich in einer WG in Berlin.", ar: "منذ أسبوعين أسكن في سكن مشترك في برلين." },
        { de: "Die Wohnung hat drei Zimmer, eine Küche und ein kleines Bad.", ar: "الشقة فيها ثلاث غرف، مطبخ وحمام صغير." },
        { de: "Mein Zimmer ist nicht groß, aber sehr hell und modern.", ar: "غرفتي ليست كبيرة، لكنها مضيئة جداً وعصرية." },
        { de: "Am Fenster steht mein Schreibtisch mit einem Laptop.", ar: "بجانب النافذة يوجد مكتبي مع حاسوب محمول." },
        { de: "Jeden Tag lerne ich hier zwei Stunden Deutsch und schreibe neue Wörter auf.", ar: "كل يوم أدرس هنا ساعتين ألمانية وأدوّن كلمات جديدة." },
        { de: "Die U-Bahn ist nur fünf Minuten zu Fuß entfernt.", ar: "المترو يبعد خمس دقائق فقط مشياً." }
      ],
      glossary: [["WG", "سكن مشترك"], ["hell", "مضيء"], ["entfernt", "بعيد / يبعد"]],
      questions: [
        { q: "منذ متى يسكن الكاتب في الـ WG؟", opts: ["يومين", "أسبوعين", "شهرين"], ans: 1 },
        { q: "أين يوجد المكتب؟", opts: ["في المطبخ", "بجانب النافذة", "في الشرفة"], ans: 1 },
        { q: "كم يبعد المترو مشياً؟", opts: ["5 دقائق", "15 دقيقة", "نصف ساعة"], ans: 0 }
      ]
    },
    {
      id: "read-a1-2", level: "A1", titleAr: "التسوّق يوم السبت", titleDe: "Einkaufen am Samstag",
      sentences: [
        { de: "Jeden Samstagmorgen gehe ich zuerst zum Bäcker.", ar: "كل صباح سبت أذهب أولاً إلى المخبز." },
        { de: "Dort kaufe ich ein frisches Brot und vier Brötchen.", ar: "هناك أشتري خبزاً طازجاً وأربع خبيزات." },
        { de: "Danach fahre ich mit dem Fahrrad zum Supermarkt.", ar: "بعد ذلك أذهب بالدراجة إلى السوبرماركت." },
        { de: "Ich brauche Obst, Gemüse, Milch, Käse und Eier.", ar: "أحتاج فواكه، خضار، حليب، جبن وبيض." },
        { de: "An der Kasse zahle ich meistens mit meiner Karte.", ar: "عند الصندوق أدفع غالباً ببطاقتي." },
        { de: "Zu Hause koche ich ein leckeres Mittagessen.", ar: "في المنزل أطبخ غداءً لذيذاً." }
      ],
      glossary: [["zuerst", "أولاً"], ["Fahrrad", "دراجة هوائية"], ["lecker", "لذيذ"]],
      questions: [
        { q: "إلى أين يذهب أولاً يوم السبت؟", opts: ["السوبرماركت", "المخبز", "الصيدلية"], ans: 1 },
        { q: "بأي وسيلة يذهب إلى السوبرماركت؟", opts: ["بالحافلة", "بالدراجة", "بالقطار"], ans: 1 },
        { q: "كيف يدفع غالباً عند الصندوق؟", opts: ["نقداً دائماً", "بالبطاقة", "لا يشتري"], ans: 1 }
      ]
    },
    {
      id: "read-a2-1", level: "A2", titleAr: "رحلة قصيرة إلى ميونخ", titleDe: "Ein Ausflug nach München",
      sentences: [
        { de: "Letztes Wochenende bin ich mit einem Freund nach München gefahren.", ar: "نهاية الأسبوع الماضية سافرت مع صديق إلى ميونخ." },
        { de: "Unser Zug hatte leider fünfzehn Minuten Verspätung, aber die Fahrt war sehr bequem.", ar: "قطارنا تأخّر للأسف 15 دقيقة، لكن الرحلة كانت مريحة جداً." },
        { de: "In München haben wir zuerst den Marienplatz besucht und viele Fotos gemacht.", ar: "في ميونخ زرنا أولاً ساحة مارينبلاتز والتقطنا صوراً كثيرة." },
        { de: "Mittags haben wir in einem traditionellen Restaurant gegessen.", ar: "ظهراً أكلنا في مطعم تقليدي." },
        { de: "Das Wetter war sonnig und wärmer als in unserer Stadt.", ar: "الطقس كان مشمساً وأدفأ من مدينتنا." },
        { de: "Abends sind wir müde, aber glücklich nach Hause zurückgefahren.", ar: "مساءً عدنا إلى البيت متعبين لكن سعداء." }
      ],
      glossary: [["Ausflug", "نزهة / رحلة قصيرة"], ["bequem", "مريح"], ["zurückgefahren", "رجعنا بوسيلة نقل"]],
      questions: [
        { q: "كيف سافرا إلى ميونخ؟", opts: ["بالطائرة", "بالقطار", "بالسيارة"], ans: 1 },
        { q: "كم دقيقة تأخر القطار؟", opts: ["10 دقائق", "15 دقيقة", "30 دقيقة"], ans: 1 },
        { q: "كيف كان الطقس في ميونخ؟", opts: ["ماطراً وبارداً", "مشمساً وأدفأ", "ثلجياً"], ans: 1 }
      ]
    },
    {
      id: "read-a2-2", level: "A2", titleAr: "أسبوع مزدحم ودرس مهم", titleDe: "Eine volle Woche",
      sentences: [
        { de: "Am Dienstag musste ich früh aufstehen, weil ich um acht Uhr einen Termin beim Arzt hatte.", ar: "يوم الثلاثاء اضطررت للنهوض باكراً لأنه كان عندي موعد عند الطبيب الساعة الثامنة." },
        { de: "Der Arzt hat mich untersucht und mir geraten, mehr Wasser zu trinken.", ar: "فحصني الطبيب ونصحني أن أشرب ماءً أكثر." },
        { de: "Am Mittwoch habe ich den ganzen Tag für meine A2-Prüfung geübt.", ar: "يوم الأربعاء تدرّبت طوال اليوم لامتحان A2." },
        { de: "Besonders die trennbaren Verben und der Dativ waren am Anfang nicht leicht.", ar: "خصوصاً الأفعال المنفصلة وحالة Dativ لم تكن سهلة في البداية." },
        { de: "Aber nachdem ich zwanzig Sätze selbst geschrieben habe, habe ich alles viel besser verstanden.", ar: "لكن بعدما كتبت عشرين جملة بنفسي، فهمت كل شيء بشكل أفضل بكثير." }
      ],
      glossary: [["untersucht", "فحص"], ["geraten", "نصح"], ["nachdem", "بعد أن"]],
      questions: [
        { q: "لماذا نهض باكراً يوم الثلاثاء؟", opts: ["للسفر", "لموعد عند الطبيب", "للتسوّق"], ans: 1 },
        { q: "ما الذي ساعده على فهم القواعد جيداً؟", opts: ["النوم", "كتابة 20 جملة بنفسه", "شراء قاموس فقط"], ans: 1 },
        { q: "بماذا نصحه الطبيب؟", opts: ["شرب ماء أكثر", "شرب قهوة أكثر", "الجري يومياً"], ans: 0 }
      ]
    },
    {
      id: "read-b1-1", level: "B1", titleAr: "إعلان تكوين مهني حقيقي", titleDe: "Ausbildungsanzeige lesen",
      sentences: [
        { de: "Wir suchen ab dem 1. September motivierte Auszubildende für unseren modernen Betrieb.", ar: "نبحث ابتداءً من 1 سبتمبر عن متكوّنين متحمّسين لمؤسستنا العصرية." },
        { de: "Während der dreijährigen Ausbildung lernen Sie alle praktischen Schritte direkt im Team.", ar: "خلال التكوين الممتد لثلاث سنوات ستتعلّم كل الخطوات العملية مباشرة ضمن الفريق." },
        { de: "Zweimal pro Woche besuchen Sie die Berufsschule, um die theoretischen Grundlagen zu vertiefen.", ar: "مرتين في الأسبوع تحضر المدرسة المهنية لتعميق الأسس النظرية." },
        { de: "Wir erwarten Zuverlässigkeit, Teamfähigkeit und Deutschkenntnisse mindestens auf dem Niveau B1.", ar: "نتوقّع الموثوقية، القدرة على العمل الجماعي، ومستوى ألمانية على الأقل B1." },
        { de: "Bitte senden Sie Ihre vollständige Bewerbung mit Lebenslauf und Zeugnissen per E-Mail an uns.", ar: "يرجى إرسال ملف ترشّحك الكامل مع السيرة الذاتية والشهادات عبر الإيميل." }
      ],
      glossary: [["vertiefen", "يعمّق"], ["vollständig", "كامل"], ["mindestens", "على الأقل"]],
      questions: [
        { q: "متى يبدأ التكوين المهني المذكور؟", opts: ["1 يناير", "1 سبتمبر", "1 مايو"], ans: 1 },
        { q: "كم مرة في الأسبوع يذهب المتكوّن للمدرسة المهنية؟", opts: ["مرة واحدة", "مرتان", "خمس مرات"], ans: 1 },
        { q: "ما هو الحد الأدنى المطلوب للغة الألمانية؟", opts: ["A1", "A2", "B1"], ans: 2 }
      ]
    },
    {
      id: "read-b1-2", level: "B1", titleAr: "كيف تنجح في تعلّم لغة جديدة؟", titleDe: "Erfolgreich Deutsch lernen",
      sentences: [
        { de: "Viele Lernende glauben, dass man für eine neue Sprache besonderes Talent braucht.", ar: "كثير من المتعلّمين يظنّون أن اللغة الجديدة تحتاج موهبة خاصة." },
        { de: "Erfahrungen zeigen jedoch, dass Regelmäßigkeit viel wichtiger ist als Talent.", ar: "لكن التجارب تُظهر أن الانتظام أهم بكثير من الموهبة." },
        { de: "Wer jeden Tag dreißig bis sechzig Minuten konzentriert übt, macht nach wenigen Monaten deutliche Fortschritte.", ar: "من يتدرّب كل يوم 30 إلى 60 دقيقة بتركيز يحقّق تقدّماً واضحاً بعد أشهر قليلة." },
        { de: "Außerdem sollte man keine Angst vor Fehlern haben, denn durch Fehler lernt das Gehirn am schnellsten.", ar: "بالإضافة إلى ذلك، لا ينبغي الخوف من الأخطاء، لأن الدماغ يتعلّم بها بشكل أسرع." },
        { de: "Wer laut spricht, kurze Texte schreibt und Vokabeln wiederholt, ist bald bereit für das Zertifikat B1.", ar: "من يتكلّم بصوت مرتفع ويكتب نصوصاً قصيرة ويراجع المفردات يكون قريباً جاهزاً لشهادة B1." }
      ],
      glossary: [["Regelmäßigkeit", "الانتظام"], ["jedoch", "إلّا أنّ / لكن"], ["Gehirn", "الدماغ"]],
      questions: [
        { q: "ما الذي يؤكّده النص كأهم عامل للنجاح؟", opts: ["الموهبة الفطرية", "الانتظام اليومي", "شراء كتب كثيرة"], ans: 1 },
        { q: "لماذا لا ينبغي الخوف من الأخطاء؟", opts: ["لأن الدماغ يتعلّم منها بسرعة", "لأنها غير مهمة في الامتحان", "لأن لا أحد يلاحظ"], ans: 0 },
        { q: "أي مزيج يجهّزك لشهادة B1 حسب النص؟", opts: ["الحفظ الصامت فقط", "النطق بصوت، الكتابة القصيرة، ومراجعة المفردات", "الترجمة الحرفية"], ans: 1 }
      ]
    }
  ];

  const WRITING_TASKS = [
    {
      id: "wr-a1", level: "A1", type: "رسالة تعارف قصيرة", minWords: 25,
      title: "قدّم نفسك في مجموعة الكورس",
      prompt: "اكتب فقرة قصيرة تعرّف فيها بنفسك لزملائك الجدد: اسمك، عمرك، بلدك، وين تسكن، واللغات اللي تتكلّمها.",
      points: ["التحيّة (Hallo zusammen!)", "الاسم والعمر (Ich heiße … / Ich bin … Jahre alt)", "البلد والسكن (aus / in)", "الهدف من تعلّم الألمانية"],
      starters: ["Hallo zusammen!", "Ich heiße … und bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche …", "Ich lerne Deutsch, weil …"],
      sample: "Hallo zusammen! Ich heiße Chiheb und bin 22 Jahre alt. Ich komme aus Tunesien und wohne in Tunis. Ich spreche Arabisch, Französisch und ein bisschen Deutsch. Ich lerne Deutsch für meine Ausbildung in Deutschland. Ich freue mich auf den Kurs!"
    },
    {
      id: "wr-a2", level: "A2", type: "رسالة غير رسمية (SMS/E-Mail)", minWords: 40,
      title: "اعزم صاحبك أو اعتذر على موعد",
      prompt: "اكتب رسالة لصاحبك لوكاس: اشكرو على رسالتو، قوله إنك ما تنجمش تجي نهار الجمعة، واقترح موعد جديد نهار السبت.",
      points: ["تحيّة غير رسمية (Lieber Lukas,)", "شكر أو اعتذار (Es tut mir leid, aber…)", "اقتراح وقت ومكان جديد", "خاتمة لطيفة (Viele Grüße / Bis bald)"],
      starters: ["Lieber Lukas,", "vielen Dank für deine Nachricht.", "Es tut mir leid, aber am Freitag kann ich leider nicht.", "Hast du am Samstag um … Uhr Zeit?", "Wir können uns … treffen.", "Sag mir bitte kurz Bescheid.", "Viele Grüße"],
      sample: "Lieber Lukas, vielen Dank für deine Nachricht! Es tut mir leid, aber am Freitag habe ich leider keine Zeit, weil ich einen Arzttermin habe. Hast du am Samstag um 16 Uhr Zeit? Wir können uns am Bahnhof treffen und einen Kaffee trinken. Sag mir bitte kurz Bescheid. Viele Grüße!"
    },
    {
      id: "wr-b1-email", level: "B1", type: "إيميل رسمي (Bewerbung)", minWords: 60,
      title: "إيميل ترشّح لـ Ausbildung",
      prompt: "اكتب إيميل رسمي لشركة ألمانية تطلب فيه معلومات أو تتقدّم لمقعد تكوين مهني (Ausbildungsplatz).",
      points: ["تحيّة رسمية (Sehr geehrte Damen und Herren,)", "استعمال Sie / Ihnen / Ihr", "رابط نحوي واحد على الأقل (weil / dass / obwohl)", "إشارة للمرفقات أو طلب موعد", "خاتمة رسمية (Mit freundlichen Grüßen)"],
      starters: ["Betreff: Bewerbung um einen Ausbildungsplatz", "Sehr geehrte Damen und Herren,", "hiermit bewerbe ich mich um einen Ausbildungsplatz,", "weil ich mich sehr für diesen Beruf interessiere.", "Im Anhang finden Sie meinen Lebenslauf und meine Zeugnisse.", "Über eine positive Rückmeldung würde ich mich sehr freuen.", "Mit freundlichen Grüßen"],
      sample: "Betreff: Bewerbung um einen Ausbildungsplatz\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige gelesen. Hiermit bewerbe ich mich um einen Ausbildungsplatz in Ihrem Betrieb, weil ich mich sehr für die praktische Arbeit im Team interessiere. Ich bin zuverlässig, pünktlich und lerne täglich Deutsch, damit ich bald mein B1-Zertifikat bestehe. Im Anhang finden Sie meinen Lebenslauf und meine Zeugnisse. Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nVorname Nachname"
    },
    {
      id: "wr-b1-opinion", level: "B1", type: "مقال رأي B1", minWords: 55,
      title: "هل تعلّم اللغات عبر الإنترنت مفيد؟",
      prompt: "اكتب رأيك في تعلّم الألمانية عبر الإنترنت: اذكر ميزة، سلبية، ورأيك الشخصي في الخاتمة.",
      points: ["بداية الرأي (Meiner Meinung nach…)", "إيجابية وسلبية (Einerseits… andererseits…)", "روابط جمل (weil / dass / obwohl)", "تلخيص/خاتمة (Zusammenfassend…)"],
      starters: ["Meiner Meinung nach ist…", "Einerseits gibt es den Vorteil, dass…", "Andererseits darf man nicht vergessen, dass…", "Obwohl man allein lernt,…", "Zusammenfassend finde ich, dass…"],
      sample: "Meiner Meinung nach ist das Lernen im Internet eine sehr gute Möglichkeit. Einerseits hat man den Vorteil, dass man flexibel lernen kann, wann und wo man möchte. Andererseits braucht man viel Disziplin, weil es keinen festen Lehrer gibt. Obwohl man manchmal allein lernt, kann man mit guten Übungen und regelmäßiger Wiederholung schnelle Fortschritte machen. Zusammenfassend finde ich, dass Online-Lernen und Sprechpraxis zusammen am besten funktionieren."
    }
  ];

  const SENTENCE_BUILDERS = [
    { id: "sb1", level: "A0", ar: "أنا أتكلّم الألمانية.", words: ["Ich", "spreche", "Deutsch."], hint: "الفاعل أولاً ثم الفعل ثم المفعول." },
    { id: "sb2", level: "A0", ar: "أنا من تونس.", words: ["Ich", "komme", "aus", "Tunesien."], hint: "kommen + aus." },
    { id: "sb3", level: "A1", ar: "اليوم أدرس الألمانية.", words: ["Heute", "lerne", "ich", "Deutsch."], hint: "قاعدة المركز الثاني: الفعل (lerne) قبل الفاعل (ich)!" },
    { id: "sb4", level: "A1", ar: "أنهض كل يوم الساعة السابعة.", words: ["Ich", "stehe", "jeden", "Tag", "um", "sieben", "Uhr", "auf."], hint: "فعل منفصل: auf يسكر الجملة في الآخر." },
    { id: "sb5", level: "A1", ar: "أستطيع أن أتكلم الألمانية جيداً.", words: ["Ich", "kann", "gut", "Deutsch", "sprechen."], hint: "الفعل الناقص الثاني والمصدر (sprechen) في الآخر." },
    { id: "sb6", level: "A1", ar: "ليس لدي وقت اليوم.", words: ["Ich", "habe", "heute", "keine", "Zeit."], hint: "die Zeit تُنفى بـ keine." },
    { id: "sb7", level: "A2", ar: "البارح سافرت بالقطار إلى برلين.", words: ["Gestern", "bin", "ich", "mit", "dem", "Zug", "nach", "Berlin", "gefahren."], hint: "Perfekt: bin في المركز الثاني و gefahren في الآخر." },
    { id: "sb8", level: "A2", ar: "يجب أن أتسوق اليوم.", words: ["Ich", "muss", "heute", "noch", "einkaufen."], hint: "مع müssen يرجع الفعل المنفصل ملتصقاً في الآخر." },
    { id: "sb9", level: "A2", ar: "القطار أسرع من الحافلة.", words: ["Der", "Zug", "ist", "schneller", "als", "der", "Bus."], hint: "مقارنة: schneller als." },
    { id: "sb10", level: "B1", ar: "أتعلّم الألمانية لأنني أريد عمل تكوين مهني.", words: ["Ich", "lerne", "Deutsch,", "weil", "ich", "eine", "Ausbildung", "machen", "möchte."], hint: "بعد weil الفعل المُصرّف (möchte) يمشي آخر الجملة!" },
    { id: "sb11", level: "B1", ar: "رغم أن الطريق طويل، لا أستسلم.", words: ["Obwohl", "der", "Weg", "lang", "ist,", "gebe", "ich", "nicht", "auf."], hint: "في الجملة الثانية بعد الفاصلة يبدأ الفعل (gebe) مباشرة." },
    { id: "sb12", level: "B1", ar: "في رأيي، هذا الحل منطقي جداً.", words: ["Meiner", "Meinung", "nach", "ist", "diese", "Lösung", "sehr", "sinnvoll."], hint: "الفعل ist يأتي مباشرة بعد Meiner Meinung nach." }
  ];

  const DICTATION_ITEMS = [
    { level: "A0", text: "Guten Tag", ar: "نهارك طيب" },
    { level: "A0", text: "die Straße", ar: "الشارع" },
    { level: "A0", text: "das Wasser", ar: "الماء" },
    { level: "A0", text: "Ich heiße Sara.", ar: "اسمي سارة." },
    { level: "A0", text: "Wie spät ist es?", ar: "كم الساعة؟" },
    { level: "A1", text: "Ich trinke einen Kaffee.", ar: "أشرب قهوة." },
    { level: "A1", text: "Am Montag habe ich einen Termin.", ar: "يوم الإثنين عندي موعد." },
    { level: "A1", text: "Ich stehe um sieben Uhr auf.", ar: "أنهض الساعة السابعة." },
    { level: "A1", text: "Können Sie mir helfen?", ar: "هل يمكنك مساعدتي؟" },
    { level: "A2", text: "Der Zug hat Verspätung.", ar: "القطار متأخّر." },
    { level: "A2", text: "Ich fahre mit der U-Bahn.", ar: "أذهب بالمترو." },
    { level: "A2", text: "Gestern habe ich viel gelernt.", ar: "البارح تعلّمت كثيراً." },
    { level: "B1", text: "Meiner Meinung nach ist das sinnvoll.", ar: "في رأيي هذا منطقي." },
    { level: "B1", text: "Ich bewerbe mich um eine Ausbildung.", ar: "أتقدّم لتكوين مهني." },
    { level: "B1", text: "Über eine Rückmeldung würde ich mich freuen.", ar: "سأكون سعيداً بتلقّي رد." }
  ];

  const PLACEMENT_TEST = [
    { lvl: "A0", q: "كيفاش يتنطق الحرف W في كلمة Wasser؟", opts: ["ڤ", "ف", "و"], ans: 0, exp: "W = ڤ." },
    { lvl: "A0", q: "أي تحيّة أنسب لمقابلة رسمية؟", opts: ["Tschüss", "Guten Tag", "Ciao"], ans: 1, exp: "Guten Tag رسمية." },
    { lvl: "A0", q: "الأداة الصحيحة لكلمة Zeitung (نهايتها -ung):", opts: ["der", "die", "das"], ans: 1, exp: "النهاية -ung ديما die." },
    { lvl: "A0", q: "«halb acht» معناها الساعة:", opts: ["8:30", "7:30", "8:15"], ans: 1, exp: "halb + الساعة القادمة." },
    { lvl: "A1", q: "أي جملة ترتيبها صحيح؟", opts: ["Heute ich lerne Deutsch.", "Heute lerne ich Deutsch.", "Heute Deutsch lerne ich."], ans: 1, exp: "الفعل ديما في المركز الثاني." },
    { lvl: "A1", q: "أكمل: Ich habe ___ Bruder. (der Bruder)", opts: ["ein", "eine", "einen"], ans: 2, exp: "Akkusativ للمذكّر." },
    { lvl: "A1", q: "«ما عنديش وقت» (die Zeit):", opts: ["Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Ich habe kein Zeit."], ans: 1, exp: "الأسماء بلا معرفة تُنفى بـ kein/keine." },
    { lvl: "A2", q: "أكمل: Gestern ___ ich nach Berlin gefahren.", opts: ["habe", "bin", "war"], ans: 1, exp: "fahren (حركة) ← sein." },
    { lvl: "A2", q: "أكمل: Ich fahre ___ Bus. (der Bus)", opts: ["mit den", "mit dem", "mit der"], ans: 1, exp: "mit + Dativ." },
    { lvl: "A2", q: "أكمل: Ich muss heute ___.", opts: ["kaufe ein", "einkaufen", "eingekauft"], ans: 1, exp: "مع Modalverb يبقى المصدر ملتصقاً." },
    { lvl: "B1", q: "أي جملة صحيحة مع weil؟", opts: ["…, weil ich habe Zeit.", "…, weil ich Zeit habe.", "…, weil habe ich Zeit."], ans: 1, exp: "weil يُرجع الفعل إلى آخر الجملة." },
    { lvl: "B1", q: "الخاتمة القياسية لإيميل رسمي:", opts: ["Viele liebe Grüße", "Mit freundlichen Grüßen", "Bis bald!"], ans: 1, exp: "وبلا نقطة في الآخر!" }
  ];

  const MOCK_EXAMS = {
    A0: {
      title: "امتحان مستوى A0 — الأساسيات والصوتيات",
      minutes: 10,
      questions: [
        { sec: "Aussprache", q: "كيفاش تتنطق التركيبة «ei» في كلمة Zeit؟", opts: ["إي طويلة", "آي", "أوي"], ans: 1, exp: "ei = آي." },
        { sec: "Aussprache", q: "اسمع الكلمة، شنوّة الحرف الموجود في أولها؟", audio: "Schule", opts: ["sp", "sch", "st"], ans: 1, exp: "Schule تبدأ بـ sch." },
        { sec: "Wortschatz", q: "شنوّة معنى «Entschuldigung»؟", opts: ["شكراً", "عفواً / عذراً", "بالسلامة"], ans: 1, exp: "للاعتذار أو لفت الانتباه." },
        { sec: "Wortschatz", q: "الرقم 27 بالألمانية هو:", opts: ["zwanzigundsieben", "siebenundzwanzig", "siebzigzwanzig"], ans: 1, exp: "الآحاد + und + العشرات." },
        { sec: "Grammatik", q: "أداة التعريف لكلمة «Mädchen» هي:", opts: ["der", "die", "das"], ans: 2, exp: "-chen ديما das." },
        { sec: "Grammatik", q: "أكمل: Wir ___ aus Tunesien.", opts: ["bin", "seid", "sind"], ans: 2, exp: "wir sind." },
        { sec: "Hören", q: "اسمع الجملة: قدّاش عمر المتكلّم؟", audio: "Ich bin zweiundzwanzig Jahre alt.", opts: ["12 سنة", "22 سنة", "32 سنة"], ans: 1, exp: "zweiundzwanzig = 22." },
        { sec: "Hören", q: "اسمع الجملة: وقتاش يبدأ الكورس؟", audio: "Der Kurs beginnt um halb neun.", opts: ["8:30", "9:30", "9:00"], ans: 0, exp: "halb neun = 8:30." },
        { sec: "Alltag", q: "أي حرف جر يجي مع أيام الأسبوع (Montag)؟", opts: ["um", "am", "aus"], ans: 1, exp: "am Montag." },
        { sec: "Alltag", q: "«عمري 20 سنة» بالألمانية:", opts: ["Ich habe 20 Jahre alt.", "Ich bin 20 Jahre alt.", "Ich mache 20 Jahre."], ans: 1, exp: "العمر ديما مع sein." }
      ]
    },
    A1: {
      title: "امتحان تجريبي A1 (Goethe-Style)",
      minutes: 15,
      questions: [
        { sec: "Hören", q: "اسمع الطلب: شنوّة يحب الزبون؟", audio: "Ich möchte einen Kaffee mit Milch, aber ohne Zucker.", opts: ["قهوة بلا حليب وبسكر", "قهوة بالحليب بلا سكر", "تاي بالنعناع"], ans: 1, exp: "mit Milch, ohne Zucker." },
        { sec: "Hören", q: "اسمع وصف الطريق: وين يدور عند الضو؟", audio: "Gehen Sie geradeaus und an der zweiten Ampel rechts.", opts: ["أول ضو يسار", "ثاني ضو يمين", "يرجع للخلف"], ans: 1, exp: "an der zweiten Ampel rechts." },
        { sec: "Lesen", q: "النص: «Am Mittwoch arbeite ich. Donnerstag um 14 Uhr ist frei.» وقتاش يمشي الموعد؟", opts: ["الأربعاء صباحاً", "الخميس الساعة 2 بعد الظهر", "الجمعة"], ans: 1, exp: "Donnerstag 14 Uhr." },
        { sec: "Grammatik", q: "أي جملة ترتيبها صحيح؟", opts: ["Morgen ich fahre nach Hamburg.", "Morgen fahre ich nach Hamburg.", "Nach Hamburg morgen ich fahre."], ans: 1, exp: "الفعل الثاني في Position 2." },
        { sec: "Grammatik", q: "أكمل: Er ___ gern Bücher.", opts: ["lesst", "liest", "lesen"], ans: 1, exp: "lesen فعل قوي مع er/du." },
        { sec: "Grammatik", q: "أكمل: Ich kaufe ___ Tisch. (der Tisch)", opts: ["ein", "eine", "einen"], ans: 2, exp: "Akkusativ للمذكّر." },
        { sec: "Grammatik", q: "أكمل: Das ist ___ teuer.", opts: ["kein", "nicht", "keine"], ans: 1, exp: "الصفات تُنفى بـ nicht." },
        { sec: "Grammatik", q: "أي جملة مع können صحيحة؟", opts: ["Ich kann arbeiten gut.", "Ich kann gut arbeiten.", "Ich gut kann arbeiten."], ans: 1, exp: "المصدر في آخر الجملة." },
        { sec: "Wortschatz", q: "«Zusammen oder getrennt?» معناها:", opts: ["بارد ولا سخون؟", "تخلّصو مع بعض ولا منفصل؟", "داخل ولا برّا؟"], ans: 1, exp: "عبارة المطعم." },
        { sec: "Wortschatz", q: "شنوّة معنى «Wohin gehst du?»", opts: ["من أين جئت؟", "أين أنت الآن؟", "إلى أين تذهب؟"], ans: 2, exp: "Wohin = للوجهة." },
        { sec: "Alltag", q: "أي جملة مع aufstehen صحيحة؟", opts: ["Ich aufstehe um sieben.", "Ich stehe um sieben auf.", "Ich stehe auf um sieben."], ans: 1, exp: "auf تمشي لآخر الجملة." },
        { sec: "Alltag", q: "أحسن طريقة لطلب الماء بلطف:", opts: ["Gib Wasser!", "Ein Wasser, bitte!", "Ich trinke nicht."], ans: 1, exp: "استعمال bitte / Ich möchte." }
      ]
    },
    A2: {
      title: "امتحان تجريبي A2 (Fit in Deutsch)",
      minutes: 18,
      questions: [
        { sec: "Hören", q: "اسمع المكالمة: قدّاش تأخير القطار؟", audio: "Es tut mir leid, mein Zug hat zwanzig Minuten Verspätung.", opts: ["10 دقايق", "20 دقيقة", "30 دقيقة"], ans: 1, exp: "zwanzig Minuten." },
        { sec: "Hören", q: "اسمع النصيحة الطبية: شنوّة يعمل المريض؟", audio: "Sie sollten viel warmen Tee trinken und drei Tage im Bett bleiben.", opts: ["يرجع يخدم اليوم", "يشرب تاي سخون ويرتاح 3 أيام", "يشرب ماء بارد"], ans: 1, exp: "sollten للتوصية." },
        { sec: "Lesen", q: "إعلان: «Warmmiete 480 €, Kaution 2 Monatsmieten». قدّاش مبلغ الضمان؟", opts: ["480 €", "960 €", "240 €"], ans: 1, exp: "شهرين × 480 = 960 €." },
        { sec: "Grammatik", q: "أكمل: Letzte Woche ___ ich nach Sousse gefahren.", opts: ["habe", "bin", "werde"], ans: 1, exp: "fahren ← sein." },
        { sec: "Grammatik", q: "Partizip II للفعل «anrufen» هو:", opts: ["geanruft", "angerufen", "anruft"], ans: 1, exp: "ge بين البادئة والفعل." },
        { sec: "Grammatik", q: "Partizip II للفعل «studieren» هو:", opts: ["gestudiert", "studiert", "studierten"], ans: 1, exp: "الأفعال بـ -ieren بلا ge." },
        { sec: "Grammatik", q: "أكمل: Ich fahre ___ U-Bahn. (die U-Bahn)", opts: ["mit dem", "mit der", "mit die"], ans: 1, exp: "mit + Dativ: die → der." },
        { sec: "Grammatik", q: "أكمل: Die Lampe steht neben ___ Bett. (das Bett)", opts: ["das", "den", "dem"], ans: 2, exp: "مكان ثابت (Wo?) ← Dativ: das → dem." },
        { sec: "Grammatik", q: "أكمل: Berlin ist größer ___ Tunis.", opts: ["wie", "als", "so"], ans: 1, exp: "المقارنة (-er) تاخذ als." },
        { sec: "Grammatik", q: "مقارنة الصفة «gern»:", opts: ["gerner", "lieber", "besser"], ans: 1, exp: "gern → lieber → am liebsten." },
        { sec: "Schreiben", q: "تحيّة صحيحة لصديقة اسمها Sara:", opts: ["Lieber Sara,", "Liebe Sara,", "Sehr geehrter Sara,"], ans: 1, exp: "للمؤنّث غير رسمي: Liebe." },
        { sec: "Wortschatz", q: "وين تشري الدواء بوصفة (Rezept)؟", opts: ["in der Apotheke", "in der Bäckerei", "im Bahnhof"], ans: 0, exp: "die Apotheke = الصيدلية." }
      ]
    },
    B1: {
      title: "امتحان تجريبي B1 (Zertifikat-Simulation)",
      minutes: 22,
      questions: [
        { sec: "Hören", q: "اسمع المقطع: شنوّة نقاط قوة المترشّح؟", audio: "Ich bin zuverlässig, pünktlich und arbeite sehr gern im Team.", opts: ["السرعة والسفر", "الموثوقية، الالتزام بالوقت، والعمل الجماعي", "التصميم والبرمجة"], ans: 1, exp: "zuverlässig, pünktlich, im Team." },
        { sec: "Hören", q: "اسمع النص: شنوّة أهم شيء لتعلّم لغة حسب المتحدّث؟", audio: "Erfahrungen zeigen, dass Regelmäßigkeit viel wichtiger ist als Talent.", opts: ["الموهبة", "الانتظام", "الحظ"], ans: 1, exp: "die Regelmäßigkeit." },
        { sec: "Lesen", q: "«Zweimal pro Woche Berufsschule, drei Tage im Betrieb». هذا يصف:", opts: ["الجامعة", "التكوين المهني المزدوج (Duale Ausbildung)", "دورة صيفية"], ans: 1, exp: "الدمج بين النظرية والتطبيق." },
        { sec: "Grammatik", q: "أي جملة صحيحة مع «obwohl»؟", opts: ["…, obwohl es ist schwer.", "…, obwohl es schwer ist.", "…, obwohl ist es schwer."], ans: 1, exp: "Verb am Ende." },
        { sec: "Grammatik", q: "أكمل: Ich lerne viel, ___ bestehe ich die Prüfung.", opts: ["weil", "deshalb", "obwohl"], ans: 1, exp: "بعد deshalb يجي الفعل مباشرة." },
        { sec: "Grammatik", q: "أكمل: Meiner Meinung nach ___ Deutsch wichtig.", opts: [", es ist", "ist", "das ist"], ans: 1, exp: "الفعل في المركز الثاني مباشرة." },
        { sec: "Grammatik", q: "أكمل: Ich bewerbe mich ___ einen Ausbildungsplatz.", opts: ["für", "um", "mit"], ans: 1, exp: "sich bewerben um + Akk." },
        { sec: "Grammatik", q: "أكمل: Ich interessiere mich ___ Technik.", opts: ["um", "für", "bei"], ans: 1, exp: "sich interessieren für + Akk." },
        { sec: "Grammatik", q: "Futur I: Nächstes Jahr ___ ich meine Ausbildung beginnen.", opts: ["bin", "habe", "werde"], ans: 2, exp: "werden + المصدر في الآخر." },
        { sec: "Schreiben", q: "تحيّة إيميل رسمي بلا اسم محدّد:", opts: ["Hallo Firma,", "Sehr geehrte Damen und Herren,", "Liebe Kollegen,"], ans: 1, exp: "الصيغة الرسمية القياسية." },
        { sec: "Schreiben", q: "خاتمة إيميل رسمي صحيحة:", opts: ["Mit freundlichen Grüßen.", "Mit freundlichen Grüßen", "Tschüss und danke"], ans: 1, exp: "بدون نقطة في الآخر!" },
        { sec: "Wortschatz", q: "شنوّة معنى «die Probezeit»؟", opts: ["أجر التكوين", "فترة التجربة في بداية العقد", "السيرة الذاتية"], ans: 1, exp: "عادة 1 إلى 4 أشهر." }
      ]
    }
  };

  window.GJ_SCHOOL = {
    DAILY_PHRASES,
    DIALOGUES,
    VERBS,
    GRAMMAR_TABLES,
    READING_TEXTS,
    WRITING_TASKS,
    SENTENCE_BUILDERS,
    DICTATION_ITEMS,
    PLACEMENT_TEST,
    MOCK_EXAMS
  };
})();
