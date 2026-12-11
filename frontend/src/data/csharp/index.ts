import { advancedChapters } from "./advanced";
import { basicsChapters } from "./basics";
import { oopChapters } from "./oop";
import { CSharpChapter } from "./types";

export * from "./types";

export const csharpChapters: CSharpChapter[] = [...basicsChapters, ...oopChapters, ...advancedChapters];

export function findChapter(id: string | undefined) {
  return csharpChapters.find((chapter) => chapter.id === id);
}
