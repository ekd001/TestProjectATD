"use client";
import { useState } from "react";
import { Question} from "@/data/questions";
import "@/styles/quiz.css";

interface Props {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuestionCard({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSubmit = () => {
    if (selected !== null) {
      onAnswer(selected === question.answer);
      setSelected(null);
    }
  };

  return (
    <div className="card">
      <h2>{question.question}</h2>
      <ul className="options">
        {question.options.map((opt, index) => (
          <li
            key={index}
            onClick={() => setSelected(index)}
            className={selected === index ? "selected" : ""}
          >
            {opt}
          </li>
        ))}
      </ul>
      <button
        onClick={handleSubmit}
        disabled={selected === null}
        className="primary"
      >
        Valider
      </button>
    </div>
  );
}
