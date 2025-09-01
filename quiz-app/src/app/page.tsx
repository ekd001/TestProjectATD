import Link from "next/link";
import "@/styles/quiz.css";

export default function HomePage() {
  return (
    <main className="container">
      <div className="card" style={{ textAlign: "center" }}>
        <h1>Quiz Informatique</h1>
        <p>Testez vos connaissances de base en informatique</p>
        <Link href="/quiz">
          <button className="secondary">Commencer le Quiz</button>
        </Link>
      </div>
    </main>
  );
}
