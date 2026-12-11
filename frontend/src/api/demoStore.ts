// Demo-Modus für die statische Version auf GitHub Pages (ohne Backend).
// Aktiv, wenn beim Build VITE_DEMO_MODE=true gesetzt ist. Daten liegen im
// localStorage des Browsers; die Dashboard-Kennzahlen werden wie im Backend
// (dashboard.service.ts) berechnet.
import { DashboardSummary, Topic, User } from "../types";

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";

const STORAGE_KEY = "exampilot_demo_topics";
const DEMO_USER: User = { id: "demo-user", email: "demo@exampilot.dev", name: "Demo" };

type SeedTopic = Pick<Topic, "title" | "category" | "examPart" | "difficulty" | "status" | "progress"> & {
  notes?: string;
};

const SEED: SeedTopic[] = [
  { title: "OOP: Klassen, Vererbung, Polymorphie", category: "Programmierung", examPart: "AP2", difficulty: "MEDIUM", status: "DONE", progress: 100, notes: "UML-Klassendiagramm sicher zeichnen können." },
  { title: "SQL: JOINs und GROUP BY", category: "Datenbanken", examPart: "AP2", difficulty: "MEDIUM", status: "IN_PROGRESS", progress: 70, notes: "LEFT JOIN vs. INNER JOIN wiederholen." },
  { title: "Normalisierung bis 3. NF", category: "Datenbanken", examPart: "AP2", difficulty: "HARD", status: "IN_PROGRESS", progress: 45 },
  { title: "Netzwerke: Subnetting IPv4", category: "Netzwerktechnik", examPart: "AP1", difficulty: "HARD", status: "IN_PROGRESS", progress: 55, notes: "CIDR-Rechnungen täglich üben." },
  { title: "Datenschutz & IT-Sicherheit (DSGVO, CIA)", category: "IT-Sicherheit", examPart: "AP1", difficulty: "EASY", status: "DONE", progress: 100 },
  { title: "Wirtschaftlichkeit: Amortisation & Nutzwertanalyse", category: "Wirtschaft", examPart: "AP1", difficulty: "MEDIUM", status: "DONE", progress: 90 },
  { title: "Sortieralgorithmen & Pseudocode", category: "Programmierung", examPart: "AP2", difficulty: "HARD", status: "NOT_STARTED", progress: 0 },
  { title: "Testverfahren: Black-/White-Box, Unit-Tests", category: "Qualitätssicherung", examPart: "AP2", difficulty: "MEDIUM", status: "IN_PROGRESS", progress: 40 },
  { title: "Projektdokumentation & Zeitplanung", category: "Projektarbeit", examPart: "PROJECT", difficulty: "MEDIUM", status: "IN_PROGRESS", progress: 60 }
];

function makeTopic(input: SeedTopic): Topic {
  const now = new Date().toISOString();
  return { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
}

function load(): Topic[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw) as Topic[];
  const seeded = SEED.map(makeTopic);
  save(seeded);
  return seeded;
}

function save(topics: Topic[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export const demoStore = {
  login(): { user: User; token: string } {
    return { user: DEMO_USER, token: "demo-token" };
  },

  listTopics(): Topic[] {
    return [...load()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  createTopic(input: Omit<SeedTopic, "examPart" | "difficulty" | "status"> & {
    examPart: string;
    difficulty: string;
    status: string;
  }): Topic {
    const topic = makeTopic(input as SeedTopic);
    save([topic, ...load()]);
    return topic;
  },

  deleteTopic(id: string) {
    save(load().filter((topic) => topic.id !== id));
  },

  summary(): DashboardSummary {
    const topics = load();
    const ap1 = topics.filter((t) => t.examPart === "AP1");
    const ap2 = topics.filter((t) => t.examPart === "AP2");
    return {
      totalTopics: topics.length,
      averageProgress: average(topics.map((t) => t.progress)),
      ap1Progress: average(ap1.map((t) => t.progress)),
      ap2Progress: average(ap2.map((t) => t.progress)),
      hardOpenTopics: topics.filter((t) => t.difficulty === "HARD" && t.status !== "DONE").length,
      completedTopics: topics.filter((t) => t.status === "DONE").length,
      inProgressTopics: topics.filter((t) => t.status === "IN_PROGRESS").length,
      notStartedTopics: topics.filter((t) => t.status === "NOT_STARTED").length
    };
  }
};
