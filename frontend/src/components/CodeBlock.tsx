import { ReactNode } from "react";

// Leichtgewichtiges C#-Syntax-Highlighting ohne externe Bibliothek.
const KEYWORDS = new Set(
  (
    "abstract as base bool break case catch char class const continue decimal default delegate do double else enum event " +
    "false finally float for foreach if in int interface internal is long namespace new null object out override params " +
    "private protected public readonly record ref return sealed static string struct switch this throw true try typeof " +
    "using var virtual void while get set init async await when nameof"
  ).split(" ")
);

const TOKEN = /(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)')|(\b\d+(?:\.\d+)?[mMdDfFlL]?\b)|(\b[A-Za-z_]\w*\b)/g;

function highlight(code: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = TOKEN.exec(code)) !== null) {
    if (match.index > last) parts.push(code.slice(last, match.index));
    const [text, comment, str, chr, num, word] = match;
    let className = "";
    if (comment) className = "text-slate-500 italic";
    else if (str || chr) className = "text-amber-300";
    else if (num) className = "text-fuchsia-300";
    else if (word && KEYWORDS.has(word)) className = "text-sky-400";
    else if (word && /^[A-Z]/.test(word)) className = "text-emerald-300";

    parts.push(className ? <span key={key++} className={className}>{text}</span> : text);
    last = match.index + text.length;
  }
  if (last < code.length) parts.push(code.slice(last));
  return parts;
}

export function CodeBlock({ code, className = "" }: { code: string; className?: string }) {
  return (
    <pre
      className={`overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-200 ${className}`}
    >
      <code>{highlight(code)}</code>
    </pre>
  );
}
