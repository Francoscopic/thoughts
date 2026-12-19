import ThemeSettings from "../../components/ThemeSettings/ThemeSettings";
import styles from "./settings.module.scss";

export const metadata = { title: "Settings | Thoughts" };

export default function SettingsPage() {
    return (
        <main className={styles.page}>
            <h1>Settings</h1>
            <ThemeSettings />
        </main>
    );
}
