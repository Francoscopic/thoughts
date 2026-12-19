"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";
import styles from "./ThemeSettings.module.scss";

const themes = [
    { value: "system", label: "System", icon: IconDeviceDesktop },
    { value: "light", label: "Light", icon: IconSun },
    { value: "dark", label: "Dark", icon: IconMoon },
];

export default function ThemeSettings() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <fieldset className={styles.settings} disabled={!mounted}>
            <legend>Appearance</legend>
            <p>Choose how Thoughts looks on this device.</p>
            <div className={styles.options}>
                {themes.map(({ value, label, icon: Icon }) => (
                    <label key={value} className={styles.option}>
                        <input
                            type="radio"
                            name="theme"
                            value={value}
                            checked={mounted && theme === value}
                            onChange={() => setTheme(value)}
                        />
                        <Icon size={22} stroke={1.7} aria-hidden="true" />
                        <span>{label}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
