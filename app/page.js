import { IconBulb } from "@tabler/icons-react";
import ThoughtCanvas from "../components/ThoughtCanvas/ThoughtCanvas";

export default function Home() {
    return (
        <main className="home">
            <IconBulb size={40} stroke={1.5} aria-hidden="true" />
            <h1>Thoughts</h1>
            <p>Your space to capture ideas.</p>
            <ThoughtCanvas>Every thought starts somewhere.</ThoughtCanvas>
        </main>
    );
}

