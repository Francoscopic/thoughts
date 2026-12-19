import ThoughtEditor from "../../../components/ThoughtEditor/ThoughtEditor";
import styles from "../../settings/settings.module.scss";

export default function NewThoughtPage() {
    return <main className={styles.page}><h1>New thought</h1><ThoughtEditor mode="new" /></main>;
}
