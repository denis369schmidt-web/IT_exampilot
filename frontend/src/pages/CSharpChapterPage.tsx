import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CodeBlock } from "../components/CodeBlock";
import { CSharpExerciseCard } from "../components/CSharpExerciseCard";
import { csharpChapters, findChapter } from "../data/csharp";
import { markSolved, readSolved, resetSolved } from "../lib/csharpProgress";

export function CSharpChapterPage() {
  const { chapterId } = useParams();
  const chapter = findChapter(chapterId);
  const [solved, setSolved] = useState(() => readSolved());
  // Neuer Key beim Zurücksetzen → Aufgabenkarten starten leer.
  const [resetRound, setResetRound] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [chapterId]);

  if (!chapter) {
    return (
      <div>
        <p className="text-slate-400">Kapitel nicht gefunden.</p>
        <Link to="/csharp" className="mt-4 inline-block text-violet-400">
          Zurück zur Übersicht
        </Link>
      </div>
    );
  }

  const index = csharpChapters.indexOf(chapter);
  const previous = csharpChapters[index - 1];
  const next = csharpChapters[index + 1];
  const done = chapter.exercises.filter((ex) => solved.has(ex.id)).length;

  function handleSolved(id: string) {
    markSolved(id);
    setSolved(readSolved());
  }

  function handleReset() {
    resetSolved(chapter!.exercises.map((ex) => ex.id));
    setSolved(readSolved());
    setResetRound((n) => n + 1);
  }

  return (
    <div>
      <Link to="/csharp" className="text-sm text-violet-400 hover:text-violet-300">
        ← Alle C#-Kapitel
      </Link>

      <header className="mt-4">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
          Kapitel {chapter.number} · {chapter.examFocus}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">{chapter.title}</h1>
        <p className="mt-3 max-w-3xl text-slate-400">{chapter.summary}</p>
      </header>

      <section className="mt-6 rounded-2xl border border-violet-900 bg-violet-950/40 p-5">
        <p className="text-sm font-semibold text-violet-200">Warum das in der Prüfung wichtig ist</p>
        <p className="mt-2 text-sm text-slate-300">{chapter.examRelevance}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">1. Theorie</h2>
        <div className="mt-4 space-y-4 text-slate-300">
          {chapter.theory.map((paragraph, i) => (
            <p key={i} className="leading-7">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">2. Codebeispiele</h2>
        <div className="mt-4 space-y-6">
          {chapter.examples.map((example) => (
            <div key={example.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold text-white">{example.title}</h3>
              <CodeBlock code={example.code} className="mt-3" />
              <p className="mt-3 text-sm text-slate-300">{example.explanation}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900 bg-emerald-950/30 p-5">
          <h2 className="text-lg font-bold text-emerald-200">Das musst du können</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {chapter.keyPoints.map((point) => (
              <li key={point}>✓ {point}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-red-900 bg-red-950/30 p-5">
          <h2 className="text-lg font-bold text-red-200">Prüfungsfallen</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {chapter.examTraps.map((trap) => (
              <li key={trap}>⚠ {trap}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">
            3. Üben{" "}
            <span className="text-base font-normal text-slate-400">
              ({done}/{chapter.exercises.length} gelöst)
            </span>
          </h2>
          {done > 0 && (
            <button onClick={handleReset} className="rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700">
              Kapitel zurücksetzen
            </button>
          )}
        </div>
        <div className="mt-4 space-y-5">
          {chapter.exercises.map((exercise, i) => (
            <CSharpExerciseCard
              key={`${exercise.id}-${resetRound}`}
              exercise={exercise}
              index={i}
              solved={solved.has(exercise.id)}
              onSolved={handleSolved}
            />
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-wrap justify-between gap-4 border-t border-slate-800 pt-6">
        {previous ? (
          <Link to={`/csharp/${previous.id}`} className="text-sm text-violet-400 hover:text-violet-300">
            ← {previous.number}. {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/csharp/${next.id}`} className="text-sm text-violet-400 hover:text-violet-300">
            {next.number}. {next.title} →
          </Link>
        ) : (
          <Link to="/csharp/pruefung" className="text-sm text-emerald-400 hover:text-emerald-300">
            Zur Prüfungssimulation →
          </Link>
        )}
      </nav>
    </div>
  );
}
