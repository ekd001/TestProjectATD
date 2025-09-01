// data/questions.ts
export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number; // index de la bonne réponse
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Quel composant est considéré comme le 'cerveau' de l'ordinateur ?",
    options: ["RAM", "CPU", "Disque dur", "GPU"],
    answer: 1,
  },
  {
    id: 2,
    question: "Quel périphérique est utilisé pour saisir du texte ?",
    options: ["Écran", "Clavier", "Souris", "Imprimante"],
    answer: 1,
  },
  {
    id: 3,
    question: "La mémoire vive (RAM) est...",
    options: [
      "Une mémoire permanente",
      "Une mémoire volatile",
      "Un disque externe",
      "Une carte graphique"
    ],
    answer: 1,
  },
];
