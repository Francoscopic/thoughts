"use client";

import { useEffect, useState } from "react";
import { readThoughts } from "../../lib/thoughts";
import ThoughtCanvas from "../ThoughtCanvas/ThoughtCanvas";
import styles from "./ThoughtLibrary.module.scss";

function authorKey(author) {
    return (author || "").trim().toLocaleLowerCase();
}

export default function ThoughtLibrary() {
    const [items, setItems] = useState(null);
    const [selectedAuthor, setSelectedAuthor] = useState(null);
    useEffect(() => {
        try {
            setItems(readThoughts());
        } catch {
            setItems([]);
        }
    }, []);
    const authors = new Map();
    (items || []).forEach(({ author }) => {
        const key = authorKey(author);
        if (!authors.has(key)) authors.set(key, author?.trim() || "Unknown author");
    });
    const visibleItems = selectedAuthor === null
        ? (items || [])
        : (items || []).filter(({ author }) => authorKey(author) === selectedAuthor);

    return (
        <>
            {!!items?.length && <div className={styles.filters} role="group" aria-label="Filter by author">
                <button type="button" aria-pressed={selectedAuthor === null} onClick={() => setSelectedAuthor(null)}>
                    All authors
                </button>
                {Array.from(authors, ([key, name]) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={selectedAuthor === key}
                        onClick={() => setSelectedAuthor(key)}
                    >
                        {name}
                    </button>
                ))}
            </div>}
            <h1>Thoughts</h1>
            {items?.length === 0 && <p>No thoughts yet. Use the plus button to add one.</p>}
            <div className={styles.cards}>
                {visibleItems.map(({ id, text, author, source }) => (
                    <ThoughtCanvas key={id} author={author} source={source}>{text}</ThoughtCanvas>
                ))}
            </div>
        </>
    );
}
