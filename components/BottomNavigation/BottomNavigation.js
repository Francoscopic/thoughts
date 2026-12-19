"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconHome, IconSettings } from "@tabler/icons-react";
import styles from "./BottomNavigation.module.scss";

const links = [
    { href: "/", label: "Home", icon: IconHome },
    { href: "/settings", label: "Settings", icon: IconSettings },
];

export default function BottomNavigation() {
    const pathname = usePathname();
    return (
        <nav className={styles.navigation} aria-label="Main navigation">
            {links.map(({ href, label, icon: Icon }) => (
                <Link
                    key={href}
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                >
                    <Icon size={22} stroke={1.7} aria-hidden="true" />
                    <span>{label}</span>
                </Link>
            ))}
        </nav>
    );
}
