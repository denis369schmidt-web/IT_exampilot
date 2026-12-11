// Datenmodell für den interaktiven C#-Kurs (AP1/AP2 Anwendungsentwicklung).

export type CSharpExamFocus = "AP1" | "AP2" | "AP1+AP2";

export interface CodeExample {
  title: string;
  code: string;
  explanation: string;
}

/** Multiple Choice: genau eine richtige Antwort. */
export interface ChoiceExercise {
  kind: "choice";
  id: string;
  question: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
}

/** Ausgabe vorhersagen: Nutzer tippt, was das Programm ausgibt. */
export interface OutputExercise {
  kind: "output";
  id: string;
  question: string;
  code: string;
  /** Erwartete Konsolenausgabe, Zeilen mit \n getrennt. */
  expected: string;
  explanation: string;
}

/** Lückencode: ___ im Code durch die richtige Angabe ersetzen. */
export interface GapExercise {
  kind: "gap";
  id: string;
  question: string;
  /** Code mit genau einer Lücke ___ */
  code: string;
  /** Akzeptierte Antworten (Leerzeichen werden beim Vergleich ignoriert). */
  answers: string[];
  explanation: string;
}

/** Programmieraufgabe mit Musterlösung und Selbstkontrolle. */
export interface CodingExercise {
  kind: "coding";
  id: string;
  question: string;
  hints: string[];
  solution: string;
  explanation: string;
}

export type CSharpExercise = ChoiceExercise | OutputExercise | GapExercise | CodingExercise;

export interface CSharpChapter {
  id: string;
  number: number;
  title: string;
  examFocus: CSharpExamFocus;
  summary: string;
  /** Warum das in der Prüfung wichtig ist. */
  examRelevance: string;
  theory: string[];
  examples: CodeExample[];
  keyPoints: string[];
  examTraps: string[];
  exercises: CSharpExercise[];
}
