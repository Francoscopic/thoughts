import styles from "./ThoughtCanvas.module.scss";

export default function ThoughtCanvas({ children, author }) {
    return (
        <figure className={styles.canvas}>
            <blockquote>{children}</blockquote>
            {author && <figcaption>{author}</figcaption>}
        </figure>
    );
}
