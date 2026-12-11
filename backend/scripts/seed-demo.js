// Legt einen Demo-Account mit Beispielthemen an – über die echte REST-API,
// damit Validierung (Zod), Passwort-Hashing (bcrypt) und JWT mitlaufen.
// Aufruf (Backend muss laufen): node scripts/seed-demo.js
const API = process.env.API_URL || "http://127.0.0.1:5000/api";
const DEMO = { email: "demo@exampilot.dev", password: "password123", name: "Denis Schmidt" };

const TOPICS = [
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

async function call(path, options = {}) {
  const res = await fetch(API + path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}

function findToken(body) {
  return body.token || body.data?.token;
}

async function main() {
  let res = await call("/auth/register", { method: "POST", body: JSON.stringify(DEMO) });
  if (res.status === 409) {
    console.log("Demo-Account existiert schon – nichts zu tun.");
    return;
  }
  if (res.status >= 300) throw new Error("Registrierung fehlgeschlagen: " + JSON.stringify(res.body));

  const token = findToken(res.body);
  if (!token) throw new Error("Kein Token in der Antwort: " + JSON.stringify(res.body));

  for (const topic of TOPICS) {
    res = await call("/topics", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(topic)
    });
    if (res.status >= 300) throw new Error(`Thema "${topic.title}" fehlgeschlagen: ` + JSON.stringify(res.body));
  }
  console.log(`Demo-Account angelegt: ${DEMO.email} / ${DEMO.password} mit ${TOPICS.length} Themen.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
