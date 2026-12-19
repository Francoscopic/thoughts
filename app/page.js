import { IconBulb } from "@tabler/icons-react";
import ThoughtCanvas from "../components/ThoughtCanvas/ThoughtCanvas";

export default function Home() {
    return (
        <main className="home">
            <IconBulb size={40} stroke={1.5} aria-hidden="true" />
            <h1>Thoughts</h1>
            <p>Your space to capture ideas.</p>
            <ThoughtCanvas author="Jane Austen">
                It is a truth universally acknowledged, that a single man in
                possession of a good fortune, must be in need of a wife.
            </ThoughtCanvas>
            <ThoughtCanvas
                author="John D. Rockefeller"
                source="38 Letters from John D. Rockfeller to his son"
            >
                I do not know anyone in business who is not greedy
            </ThoughtCanvas>
        </main>
    );
}
