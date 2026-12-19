import ThoughtEditor from "../../../components/ThoughtEditor/ThoughtEditor";
import styles from "../../settings/settings.module.scss";

export default function ImportThoughtsPage() {
    return <main className={styles.page}><h1>Import thoughts</h1><ThoughtEditor mode="import" /></main>;
}
