"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    IconHome,
    IconLayoutGrid,
    IconSettings,
    IconPlus,
    IconEdit,
    IconFileUpload,
} from "@tabler/icons-react";
import styles from "./BottomNavigation.module.scss";

const links = [
    { href: "/", label: "Home", icon: IconHome },
    { href: "/thoughts", label: "Thoughts", icon: IconLayoutGrid },
    { href: "/settings", label: "Settings", icon: IconSettings },
];

const actions = [
    { href: "/thoughts/new", label: "New thought", icon: IconEdit },
    { href: "/thoughts/import", label: "Import file", icon: IconFileUpload },
];

export default function BottomNavigation() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const dockRef = useRef(null);
    const toggleRef = useRef(null);
    const firstActionRef = useRef(null);
    const reducedMotion = useReducedMotion();
    const spring = reducedMotion
        ? { duration: 0 }
        : { type: "spring", stiffness: 430, damping: 34 };

    useEffect(() => {
        if (!open) return;
        firstActionRef.current?.focus();
        function handlePointer(event) {
            if (!dockRef.current?.contains(event.target)) setOpen(false);
        }
        function handleKey(event) {
            if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        }
        document.addEventListener("pointerdown", handlePointer);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("pointerdown", handlePointer);
            document.removeEventListener("keydown", handleKey);
        };
    }, [open]);

    function isActive(href) {
        return href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(href + "/");
    }

    return (
        <div className={styles.dock} ref={dockRef}>
            <motion.div
                className={styles.capsule}
                initial={false}
                animate={{ height: open ? 112 : 56 }}
                transition={spring}
            >
                <AnimatePresence initial={false}>
                    {open ? (
                        <motion.div
                            key="actions"
                            id="thought-actions"
                            className={styles.actions}
                            initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                y: reducedMotion ? 0 : 8,
                                pointerEvents: "none",
                            }}
                            transition={{ duration: reducedMotion ? 0 : 0.16 }}
                        >
                            {actions.map(
                                ({ href, label, icon: Icon }, index) => (
                                    <Link
                                        key={href}
                                        ref={
                                            index === 0
                                                ? firstActionRef
                                                : undefined
                                        }
                                        href={href}
                                        onClick={() => setOpen(false)}
                                    >
                                        <Icon
                                            size={23}
                                            stroke={1.7}
                                            aria-hidden="true"
                                        />
                                        <span>{label}</span>
                                    </Link>
                                ),
                            )}
                        </motion.div>
                    ) : (
                        <motion.nav
                            key="navigation"
                            className={styles.navigation}
                            aria-label="Main navigation"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, pointerEvents: "none" }}
                            transition={{ duration: reducedMotion ? 0 : 0.14 }}
                        >
                            {links.map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    aria-label={label}
                                    aria-current={
                                        isActive(href) ? "page" : undefined
                                    }
                                    onClick={() => setOpen(false)}
                                    className={styles.navLink}
                                >
                                    {isActive(href) && (
                                        <motion.span
                                            className={styles.indicator}
                                            layoutId="thoughts-nav-indicator"
                                            transition={spring}
                                        />
                                    )}
                                    <Icon
                                        size={23}
                                        stroke={1.8}
                                        aria-hidden="true"
                                    />
                                </Link>
                            ))}
                        </motion.nav>
                    )}
                </AnimatePresence>
            </motion.div>
            <button
                ref={toggleRef}
                className={styles.toggle}
                type="button"
                aria-label={open ? "Close add options" : "Add a thought"}
                aria-expanded={open}
                aria-controls={open ? "thought-actions" : undefined}
                onClick={() => setOpen(!open)}
            >
                <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={spring}
                    className={styles.plus}
                >
                    <IconPlus size={27} stroke={2.2} aria-hidden="true" />
                </motion.span>
            </button>
        </div>
    );
}
