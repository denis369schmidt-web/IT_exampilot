// Speichert gelöste C#-Übungen im localStorage (pro Browser).
const KEY = "exampilot_csharp_solved";

export function readSolved(): Set<string> {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export function markSolved(exerciseId: string) {
  const solved = readSolved();
  solved.add(exerciseId);
  localStorage.setItem(KEY, JSON.stringify([...solved]));
}

export function resetSolved(exerciseIds: string[]) {
  const solved = readSolved();
  exerciseIds.forEach((id) => solved.delete(id));
  localStorage.setItem(KEY, JSON.stringify([...solved]));
}
