const storageKey = "thoughts-items";

export function readThoughts() {
    const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(value) ? value : [];
}

export function saveThoughts(items) {
    const existing = readThoughts();
    const added = items.map(({ text, author = "", source = "" }) => ({
        id: crypto.randomUUID(),
        text: text.trim(),
        author: author.trim(),
        source: source.trim(),
    }));
    localStorage.setItem(storageKey, JSON.stringify([...added, ...existing]));
}

function parseCsv(source) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < source.length; i++) {
        const char = source[i];
        if (char === '"') {
            if (quoted && source[i + 1] === '"') {
                field += '"';
                i++;
            } else {
                quoted = !quoted;
            }
        } else if (!quoted && char === ",") {
            row.push(field);
            field = "";
        } else if (!quoted && (char === "\n" || char === "\r")) {
            if (char === "\r" && source[i + 1] === "\n") i++;
            row.push(field);
            if (row.some((cell) => cell.trim())) rows.push(row);
            row = [];
            field = "";
        } else {
            field += char;
        }
    }
    if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
    row.push(field);
    if (row.some((cell) => cell.trim())) rows.push(row);
    return rows;
}

export function parseThoughtFile(name, source) {
    const clean = source.replace(/^\uFEFF/, "");
    let records;
    if (name.toLowerCase().endsWith(".json")) {
        records = JSON.parse(clean);
        if (!Array.isArray(records)) throw new Error("JSON must contain an array.");
    } else if (name.toLowerCase().endsWith(".csv")) {
        const [header, ...rows] = parseCsv(clean);
        if (!header) throw new Error("The file is empty.");
        const keys = header.map((cell) => cell.trim().toLowerCase());
        const textIndex = keys.findIndex((key) => ["text", "thought", "quote"].includes(key));
        const authorIndex = keys.indexOf("author");
        const sourceIndex = keys.indexOf("source");
        if (textIndex < 0) throw new Error("CSV needs a text, thought, or quote column.");
        records = rows.map((row) => ({
            text: row[textIndex],
            author: row[authorIndex] || "",
            source: row[sourceIndex] || "",
        }));
    } else {
        throw new Error("Choose a CSV or JSON file.");
    }
    const items = records.map((record) => {
        if (typeof record === "string") return { text: record.trim(), author: "", source: "" };
        if (!record || typeof record !== "object") return null;
        const text = record.text ?? record.thought ?? record.quote;
        return typeof text === "string" &&
            (record.author == null || typeof record.author === "string") &&
            (record.source == null || typeof record.source === "string")
            ? { text: text.trim(), author: (record.author || "").trim(), source: (record.source || "").trim() }
            : null;
    });
    if (!items.length || items.some((item) => !item?.text)) {
        throw new Error("Each thought needs nonempty text.");
    }
    return items;
}
