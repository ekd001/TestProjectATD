import "@/styles/quiz.css";

interface Props {
  score: number;
  total: number;
  onRestart: () => void;
}

export default function ScoreCard({ score, total, onRestart }: Props) {
  return (
    <div className="card">
      <h2>Résultats</h2>
      <p className="score">
        Tu as obtenu <strong>{score}</strong> / {total}
      </p>
      <button onClick={onRestart} className="secondary">
        Rejouer
      </button>
    </div>
  );
}
