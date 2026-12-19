import ThoughtLibrary from "../../components/ThoughtLibrary/ThoughtLibrary";
import styles from "../settings/settings.module.scss";

export default function ThoughtsPage() {
    return <main className={styles.page}><h1>Thoughts</h1><ThoughtLibrary /></main>;
}
