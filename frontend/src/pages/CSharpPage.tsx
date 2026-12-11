import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { csharpChapters, CSharpExamFocus } from "../data/csharp";
import { readSolved } from "../lib/csharpProgress";

type Filter = "ALL" | "AP1" | "AP2";

function matchesFilter(focus: CSharpExamFocus, filter: Filter) {
  if (filter === "ALL") return true;
  return focus === filter || focus === "AP1+AP2";
}

export function CSharpPage() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [solved] = useState(() => readSolved());

  const totalExercises = csharpChapters.reduce((sum, ch) => sum + ch.exercises.length, 0);
  const solvedCount = csharpChapters.reduce(
    (sum, ch) => sum + ch.exercises.filter((ex) => solved.has(ex.id)).length,
    0
  );
  const percent = Math.round((solvedCount / totalExercises) * 100);

  const visible = useMemo(() => csharpChapters.filter((ch) => matchesFilter(ch.examFocus, filter)), [filter]);

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-400">Interaktiver C#-Kurs</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">C# für AP1 und AP2</h1>
        <p className="mt-3 max-w-3xl text-slate-400">
          Von Variablen bis Entwurfsmuster: Jedes Kapitel hat Theorie, kommentierte Codebeispiele, Prüfungsfallen
          und interaktive Aufgaben – Multiple Choice, Ausgabe vorhersagen, Lückencode und Programmieraufgaben mit
          Musterlösung. Alle Codebeispiele wurden mit dem echten C#-Compiler geprüft.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <Stat label="Kapitel" value={csharpChapters.length} hint="Grundlagen, OOP, Praxis" />
        <Stat label="Aufgaben" value={totalExercises} hint="4 Aufgabentypen" />
        <Stat label="Gelöst" value={solvedCount} hint="Im Browser gespeichert" />
        <Stat label="Fortschritt" value={`${percent}%`} hint="Ziel: 100 % vor der Prüfung" />
      </section>

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full bg-violet-500 transition-all" style={{ width: `${percent}%` }} />
      </div>

      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-slate-800 py-4">
        <div className="flex flex-wrap gap-3">
          {(["ALL", "AP1", "AP2"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                filter === f ? "bg-violet-500 text-slate-950" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {f === "ALL" ? "Alle Kapitel" : `${f}-relevant`}
            </button>
          ))}
        </div>
        <Link
          to="/csharp/pruefung"
          className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          Prüfungssimulation starten →
        </Link>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((chapter) => {
          const done = chapter.exercises.filter((ex) => solved.has(ex.id)).length;
          const complete = done === chapter.exercises.length;
          return (
            <Link
              key={chapter.id}
              to={`/csharp/${chapter.id}`}
              className={`group rounded-2xl border p-6 shadow-xl transition ${
                complete
                  ? "border-emerald-800 bg-emerald-950/30 hover:border-emerald-600"
                  : "border-slate-800 bg-slate-900 hover:border-violet-600"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm text-slate-500">Kapitel {chapter.number}</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                  {chapter.examFocus}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-white group-hover:text-violet-200">{chapter.title}</h2>
              <p className="mt-2 text-sm text-slate-400">{chapter.summary}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full ${complete ? "bg-emerald-500" : "bg-violet-500"}`}
                    style={{ width: `${(done / chapter.exercises.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-slate-400">
                  {done}/{chapter.exercises.length}
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string | number; hint: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </div>
  );
}
