// AI Bot Knowledge Base - Official German Language Resources
const BOT_KNOWLEDGE = {
    source: "Goethe-Institut & Official German Learning Guidelines",
    version: "1.0.0",
    modules: {
        grammar: {
            "Nominativ": "Subjekt des Satzes (Wer oder was?).",
            "Akkusativ": "Direktes Objekt (Wen oder was?). Bestimmter Artikel: den, die, das, die.",
            "Dativ": "Indirektes Objekt (Wem?). Bestimmter Artikel: dem, der, dem, den + n.",
            "Genitiv": "Besitzverhältnis (Wessen?). Artikel: des, der, des, der."
        },
        ausbildung: {
            "tip": "Für die Ausbildung in Deutschland ist das B1-Zertifikat oft Voraussetzung. Üben Sie Sprechen und Hören täglich."
        }
    }
};

// Simple Chat Engine
function askBot(query) {
    const q = query.toLowerCase();
    if (q.includes("akkusativ")) return BOT_KNOWLEDGE.modules.grammar["Akkusativ"] + " (المصدر: Goethe-Institut)";
    if (q.includes("ausbildung")) return BOT_KNOWLEDGE.modules.ausbildung["tip"];
    return "نعتذر، هذا السؤال ليس في قاعدة بياناتي الرسمية حالياً. يمكنك مراجعة دروس المستوى A1-B1 في الموقع.";
}
