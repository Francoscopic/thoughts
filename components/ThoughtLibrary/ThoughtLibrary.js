"use client";

import { useEffect, useState } from "react";
import { readThoughts } from "../../lib/thoughts";
import ThoughtCanvas from "../ThoughtCanvas/ThoughtCanvas";

export default function ThoughtLibrary() {
    const [items, setItems] = useState(null);
    useEffect(() => {
        try {
            setItems(readThoughts());
        } catch {
            setItems([]);
        }
    }, []);
    if (items === null) return null;
    if (!items.length) return <p>No thoughts yet. Use the plus button to add one.</p>;
    return <div style={{ display: "grid", gap: "1rem" }}>
        {items.map(({ id, text, author, source }) => (
            <ThoughtCanvas key={id} author={author} source={source}>{text}</ThoughtCanvas>
        ))}
    </div>;
}
