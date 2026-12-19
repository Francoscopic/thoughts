import styles from "./ThoughtCanvas.module.scss";

export default function ThoughtCanvas({ children, author, source }) {
    return (
        <figure className={styles.canvas}>
            <blockquote>{children}</blockquote>
            {(author || source) && (
                <figcaption>
                    {author && <span>{author}</span>}
                    {source && <cite>{source}</cite>}
                </figcaption>
            )}
        </figure>
    );
}
