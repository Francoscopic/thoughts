"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { parseThoughtFile, saveThoughts } from "../../lib/thoughts";
import styles from "./ThoughtEditor.module.scss";

export default function ThoughtEditor({ mode }) {
    const router = useRouter();
    const [error, setError] = useState("");

    function submitThought(event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const text = String(data.get("text") || "").trim();
        if (!text) return setError("Enter a thought first.");
        try {
            saveThoughts([{
                text,
                author: String(data.get("author") || ""),
                source: String(data.get("source") || ""),
            }]);
            router.push("/thoughts");
        } catch {
            setError("Could not save your thought to browser storage.");
        }
    }

    async function importThoughts(event) {
        event.preventDefault();
        const file = new FormData(event.currentTarget).get("file");
        if (!file?.size) return setError("Choose a nonempty file.");
        try {
            const items = parseThoughtFile(file.name, await file.text());
            saveThoughts(items);
            router.push("/thoughts");
        } catch (err) {
            setError(err.message || "Could not import the file.");
        }
    }

    return (
        <form className={styles.form} onSubmit={mode === "import" ? importThoughts : submitThought}>
            {mode === "import" ? (
                <>
                    <p>Upload a CSV with a quote, text, or thought column and optional author and source columns. Source can be a book, place, activity, or other context. JSON accepts an array of strings or objects with the same fields.</p>
                    <label>CSV or JSON file<input type="file" name="file" accept=".csv,.json,text/csv,application/json" required /></label>
                </>
            ) : (
                <>
                    <label>Thought<textarea name="text" rows={5} required /></label>
                    <label>Author (optional)<input name="author" /></label>
                    <label>Source or context (optional)<input name="source" placeholder="e.g. On a morning walk" /></label>
                </>
            )}
            {error && <p role="alert">{error}</p>}
            <button type="submit">{mode === "import" ? "Import thoughts" : "Save thought"}</button>
        </form>
    );
}
