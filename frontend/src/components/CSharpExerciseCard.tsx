import { useState } from "react";
import { CSharpExercise } from "../data/csharp";
import { CodeBlock } from "./CodeBlock";

const KIND_LABEL: Record<CSharpExercise["kind"], string> = {
  choice: "Multiple Choice",
  output: "Ausgabe vorhersagen",
  gap: "Lückencode",
  coding: "Programmieraufgabe"
};

/** Vergleicht Konsolenausgaben zeilenweise, ignoriert Leerzeichen am Zeilenende. */
function normalizeOutput(text: string) {
  return text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function normalizeGap(text: string) {
  return text.replace(/\s+/g, "");
}

interface Props {
  exercise: CSharpExercise;
  index: number;
  solved: boolean;
  onSolved: (id: string) => void;
  /** Prüfungsmodus: nur ein Versuch, danach gesperrt. */
  singleAttempt?: boolean;
}

export function CSharpExerciseCard({ exercise, index, solved, onSolved, singleAttempt = false }: Props) {
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);

  function check() {
    let correct = false;
    if (exercise.kind === "choice") correct = choice === exercise.correct;
    if (exercise.kind === "output") correct = normalizeOutput(text) === normalizeOutput(exercise.expected);
    if (exercise.kind === "gap") {
      correct = exercise.answers.some((answer) => normalizeGap(answer) === normalizeGap(text));
    }
    setResult(correct ? "correct" : "wrong");
    if (correct) onSolved(exercise.id);
  }

  const locked = singleAttempt && result !== null;

  const canCheck =
    !locked &&
    ((exercise.kind === "choice" && choice !== null) ||
      ((exercise.kind === "output" || exercise.kind === "gap") && text.trim() !== ""));

  return (
    <article
      className={`rounded-2xl border p-6 shadow-xl ${
        solved ? "border-emerald-800 bg-emerald-950/30" : "border-slate-800 bg-slate-900"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
          Aufgabe {index + 1} · {KIND_LABEL[exercise.kind]}
        </p>
        {solved && <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950">Gelöst</span>}
      </div>

      <p className="mt-3 font-medium text-white">{exercise.question}</p>

      {"code" in exercise && exercise.code && exercise.kind !== "gap" && <CodeBlock code={exercise.code} className="mt-4" />}

      {exercise.kind === "choice" && (
        <div className="mt-4 grid gap-2">
          {exercise.options.map((option, i) => {
            const picked = choice === i;
            const reveal = result !== null && (i === exercise.correct || picked);
            const color = !reveal
              ? picked
                ? "border-violet-500 bg-violet-950"
                : "border-slate-700 bg-slate-950 hover:border-slate-500"
              : i === exercise.correct
                ? "border-emerald-500 bg-emerald-950"
                : "border-red-500 bg-red-950";
            return (
              <button
                key={i}
                type="button"
                disabled={locked}
                onClick={() => {
                  setChoice(i);
                  setResult(null);
                }}
                className={`rounded-lg border px-4 py-3 text-left text-sm text-slate-200 ${color}`}
              >
                <span className="mr-2 font-mono text-slate-400">{String.fromCharCode(65 + i)})</span>
                {option}
              </button>
            );
          })}
        </div>
      )}

      {exercise.kind === "output" && (
        <textarea
          disabled={locked}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setResult(null);
          }}
          rows={Math.max(2, exercise.expected.split("\n").length + 1)}
          placeholder="Konsolenausgabe hier eintippen – jede Zeile in eine eigene Zeile"
          spellCheck={false}
          className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm outline-none focus:border-violet-500"
        />
      )}

      {exercise.kind === "gap" && (
        <>
          <CodeBlock code={exercise.code.replace("___", "▢▢▢")} className="mt-4" />
          <input
            disabled={locked}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setResult(null);
            }}
            onKeyDown={(event) => event.key === "Enter" && canCheck && check()}
            placeholder="Was gehört in die Lücke ▢▢▢?"
            spellCheck={false}
            className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm outline-none focus:border-violet-500"
          />
        </>
      )}

      {exercise.kind === "coding" && (
        <div className="mt-4">
          <p className="text-sm text-slate-400">
            Schreibe die Lösung in deiner IDE (z. B. Visual Studio oder <span className="font-mono">dotnet new console</span>)
            oder auf Papier – wie in der Prüfung. Vergleiche danach mit der Musterlösung.
          </p>
          {exercise.hints.slice(0, hintsShown).map((hint, i) => (
            <p key={i} className="mt-2 rounded-lg bg-slate-950 px-4 py-2 text-sm text-amber-200">
              Tipp {i + 1}: {hint}
            </p>
          ))}
          <div className="mt-4 flex flex-wrap gap-3">
            {hintsShown < exercise.hints.length && (
              <button
                type="button"
                onClick={() => setHintsShown((n) => n + 1)}
                className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700"
              >
                Tipp anzeigen
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700"
            >
              {showSolution ? "Musterlösung ausblenden" : "Musterlösung anzeigen"}
            </button>
            {!solved && (
              <button
                type="button"
                onClick={() => onSolved(exercise.id)}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500"
              >
                Selbst gelöst – abhaken
              </button>
            )}
          </div>
          {showSolution && (
            <>
              <CodeBlock code={exercise.solution} className="mt-4" />
              <p className="mt-3 text-sm text-slate-300">{exercise.explanation}</p>
            </>
          )}
        </div>
      )}

      {exercise.kind !== "coding" && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!canCheck}
            onClick={check}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prüfen
          </button>
          {result === "wrong" && !singleAttempt && (
            <button
              type="button"
              onClick={() => setShowSolution(true)}
              className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700"
            >
              Lösung zeigen
            </button>
          )}
          {result === "correct" && <span className="text-sm font-semibold text-emerald-400">Richtig!</span>}
          {result === "wrong" && <span className="text-sm font-semibold text-red-400">
              {singleAttempt ? "Leider falsch." : "Noch nicht – versuch es nochmal."}
            </span>}
        </div>
      )}

      {exercise.kind !== "coding" && (result === "correct" || showSolution || locked) && (
        <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
          {(showSolution || locked) && exercise.kind === "output" && (
            <pre className="mb-3 font-mono text-emerald-300">{exercise.expected}</pre>
          )}
          {(showSolution || locked) && exercise.kind === "gap" && (
            <p className="mb-3 font-mono text-emerald-300">{exercise.answers[0]}</p>
          )}
          {exercise.explanation}
        </div>
      )}
    </article>
  );
}
