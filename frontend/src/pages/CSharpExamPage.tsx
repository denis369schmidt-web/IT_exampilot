import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CSharpExerciseCard } from "../components/CSharpExerciseCard";
import { csharpChapters, CSharpExercise } from "../data/csharp";
import { markSolved } from "../lib/csharpProgress";

type Scope = "AP1" | "AP2";
const QUESTION_COUNT = 12;

function ihkNote(percent: number) {
  if (percent >= 92) return "1 – sehr gut";
  if (percent >= 81) return "2 – gut";
  if (percent >= 67) return "3 – befriedigend";
  if (percent >= 50) return "4 – ausreichend";
  if (percent >= 30) return "5 – mangelhaft";
  return "6 – ungenügend";
}

function pickQuestions(scope: Scope): CSharpExercise[] {
  const pool = csharpChapters
    .filter((ch) => ch.examFocus === scope || ch.examFocus === "AP1+AP2")
    .flatMap((ch) => ch.exercises)
    .filter((ex) => ex.kind !== "coding"); // nur automatisch prüfbare Aufgaben

  // Fisher-Yates-Shuffle
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, QUESTION_COUNT);
}

export function CSharpExamPage() {
  const [scope, setScope] = useState<Scope>("AP2");
  const [round, setRound] = useState(0);
  const [correct, setCorrect] = useState<Set<string>>(new Set());
  const [finished, setFinished] = useState(false);

  // round in den Abhängigkeiten: "Neue Simulation" mischt neu.
  const questions = useMemo(() => pickQuestions(scope), [scope, round]);

  function restart(newScope: Scope = scope) {
    setScope(newScope);
    setRound((r) => r + 1);
    setCorrect(new Set());
    setFinished(false);
    window.scrollTo({ top: 0 });
  }

  function handleCorrect(id: string) {
    markSolved(id);
    setCorrect((prev) => new Set(prev).add(id));
  }

  const percent = Math.round((correct.size / questions.length) * 100);

  return (
    <div>
      <Link to="/csharp" className="text-sm text-violet-400 hover:text-violet-300">
        ← Alle C#-Kapitel
      </Link>
      <header className="mt-4">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Prüfungssimulation</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">C#-Test: {QUESTION_COUNT} zufällige Aufgaben</h1>
        <p className="mt-3 max-w-3xl text-slate-400">
          Beantworte jede Aufgabe einmal ehrlich und klicke am Ende auf „Auswerten“. Bewertet wird nach dem
          IHK-Notenschlüssel. Jede Runde wird neu gemischt.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-3">
        {(["AP1", "AP2"] as Scope[]).map((s) => (
          <button
            key={s}
            onClick={() => restart(s)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              scope === s ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            {s}-Stoff
          </button>
        ))}
      </div>

      {finished && (
        <section className="mt-6 rounded-2xl border border-emerald-800 bg-emerald-950/40 p-6">
          <p className="text-sm text-emerald-200">Ergebnis</p>
          <p className="mt-2 text-4xl font-bold text-white">
            {correct.size} / {questions.length} richtig ({percent} %)
          </p>
          <p className="mt-2 text-lg text-emerald-200">Note: {ihkNote(percent)}</p>
          <button
            onClick={() => restart()}
            className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500"
          >
            Neue Simulation
          </button>
        </section>
      )}

      <div className="mt-8 space-y-5">
        {questions.map((exercise, i) => (
          <CSharpExerciseCard
            key={`${round}-${exercise.id}`}
            exercise={exercise}
            index={i}
            solved={correct.has(exercise.id)}
            onSolved={handleCorrect}
            singleAttempt
          />
        ))}
      </div>

      {!finished && (
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => {
              setFinished(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold hover:bg-emerald-500"
          >
            Auswerten
          </button>
        </div>
      )}
    </div>
  );
}
