import { CSharpChapter } from "./types";

// Kapitel 13–18: Algorithmen, LINQ, Dateien/Datenbanken, Tests, Typsystem, UML & Muster.

export const advancedChapters: CSharpChapter[] = [
  {
    id: "cs-algorithmen",
    number: 13,
    title: "Algorithmen: Suchen, Sortieren, Laufzeit",
    examFocus: "AP1+AP2",
    summary: "Lineare und binäre Suche, Bubble Sort, Minimum/Maximum und die O-Notation.",
    examRelevance:
      "Pseudocode in C# umsetzen, Sortieralgorithmen per Hand durchspielen und die Laufzeit vergleichen – diese Aufgaben kommen in nahezu jeder AP2 vor, einfache Varianten auch in AP1.",
    theory: [
      "Lineare Suche: Das Array wird von vorne nach hinten durchlaufen, bis das Element gefunden ist. Funktioniert immer, auch unsortiert. Laufzeit O(n) – im schlechtesten Fall wird jedes Element angeschaut.",
      "Binäre Suche: Funktioniert nur auf sortierten Daten. Man vergleicht mit dem mittleren Element und halbiert den Suchbereich in jedem Schritt (links = mitte + 1 oder rechts = mitte - 1). Laufzeit O(log n): Für 1.000.000 Elemente reichen etwa 20 Vergleiche.",
      "Bubble Sort: Benachbarte Elemente werden verglichen und getauscht, wenn sie in falscher Reihenfolge stehen. Nach jedem Durchlauf steht das größte verbleibende Element am Ende (\"steigt auf wie eine Blase\"). Laufzeit O(n²). Optimierung: abbrechen, wenn in einem Durchlauf nicht getauscht wurde.",
      "Weitere Verfahren: Selection Sort (kleinstes Element suchen und nach vorne tauschen, O(n²)), Insertion Sort (Element in bereits sortierten Teil einfügen, O(n²), gut bei fast sortierten Daten), Quick Sort und Merge Sort (Teile-und-herrsche, O(n log n)). In der Praxis nutzt man Array.Sort/List.Sort.",
      "O-Notation beschreibt, wie die Laufzeit mit der Datenmenge wächst: O(1) konstant (Array-Zugriff per Index), O(log n) logarithmisch (binäre Suche), O(n) linear (eine Schleife), O(n log n) (gute Sortierverfahren), O(n²) quadratisch (zwei verschachtelte Schleifen)."
    ],
    examples: [
      {
        title: "Binäre Suche",
        code: `static int BinaereSuche(int[] sortiert, int gesucht)
{
    int links = 0;
    int rechts = sortiert.Length - 1;

    while (links <= rechts)
    {
        int mitte = (links + rechts) / 2;
        if (sortiert[mitte] == gesucht) return mitte;
        if (sortiert[mitte] < gesucht) links = mitte + 1;
        else rechts = mitte - 1;
    }
    return -1; // nicht gefunden
}

int[] zahlen = { 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 };
Console.WriteLine(BinaereSuche(zahlen, 23)); // 5
Console.WriteLine(BinaereSuche(zahlen, 7));  // -1`,
        explanation: "Wichtig: while (links <= rechts) – mit < würde das letzte verbleibende Element nicht geprüft."
      },
      {
        title: "Bubble Sort mit Abbruch-Optimierung",
        code: `static void BubbleSort(int[] a)
{
    for (int durchlauf = 0; durchlauf < a.Length - 1; durchlauf++)
    {
        bool getauscht = false;
        for (int i = 0; i < a.Length - 1 - durchlauf; i++)
        {
            if (a[i] > a[i + 1])
            {
                (a[i], a[i + 1]) = (a[i + 1], a[i]); // Tausch per Tupel
                getauscht = true;
            }
        }
        if (!getauscht) break; // bereits sortiert
    }
}

int[] z = { 5, 1, 4, 2, 8 };
BubbleSort(z);
Console.WriteLine(string.Join(" ", z)); // 1 2 4 5 8`,
        explanation: "- durchlauf in der inneren Bedingung spart Vergleiche, weil die letzten Elemente schon sortiert sind. Der Tupel-Tausch ersetzt die Hilfsvariable."
      }
    ],
    keyPoints: [
      "Binäre Suche nur auf sortierten Daten, O(log n).",
      "Lineare Suche O(n), funktioniert immer.",
      "Bubble/Selection/Insertion Sort: O(n²). Quick/Merge Sort: O(n log n).",
      "Zwei verschachtelte Schleifen über n Elemente → meist O(n²)."
    ],
    examTraps: [
      "Binäre Suche auf unsortiertem Array liefert falsche Ergebnisse.",
      "Bubble Sort: innere Schleife bis Length - 1, sonst a[i + 1] außerhalb.",
      "Minimum/Maximum mit dem ersten Element initialisieren, nicht mit 0."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs13-o1",
        question: "Ein einzelner Bubble-Sort-Durchlauf. Was wird ausgegeben?",
        code: `int[] z = { 5, 1, 4, 2 };
for (int i = 0; i < z.Length - 1; i++)
{
    if (z[i] > z[i + 1])
    {
        int tmp = z[i];
        z[i] = z[i + 1];
        z[i + 1] = tmp;
    }
}
Console.WriteLine(string.Join(" ", z));`,
        expected: "1 4 2 5",
        explanation: "5↔1 → 1 5 4 2, 5↔4 → 1 4 5 2, 5↔2 → 1 4 2 5. Das größte Element ist ans Ende gewandert."
      },
      {
        kind: "output",
        id: "cs13-o2",
        question: "Wie viele Schleifendurchläufe braucht die binäre Suche? Was wird ausgegeben?",
        code: `int[] a = { 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 };
int links = 0, rechts = a.Length - 1, schritte = 0;
while (links <= rechts)
{
    schritte++;
    int mitte = (links + rechts) / 2;
    if (a[mitte] == 23) break;
    if (a[mitte] < 23) links = mitte + 1;
    else rechts = mitte - 1;
}
Console.WriteLine(schritte);`,
        expected: "3",
        explanation: "1: mitte 4 (16) < 23 → links 5. 2: mitte 7 (56) > 23 → rechts 6. 3: mitte 5 (23) gefunden."
      },
      {
        kind: "choice",
        id: "cs13-q1",
        question: "Welche Laufzeitklasse hat die binäre Suche?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correct: 1,
        explanation: "Der Suchbereich halbiert sich in jedem Schritt → logarithmisches Wachstum."
      },
      {
        kind: "choice",
        id: "cs13-q2",
        question: "Welche Voraussetzung braucht die binäre Suche?",
        options: ["Die Daten müssen sortiert sein", "Das Array muss eine gerade Länge haben", "Es dürfen keine Duplikate vorkommen", "Die Daten müssen Zahlen sein"],
        correct: 0,
        explanation: "Nur bei sortierten Daten kann man aus dem Vergleich mit der Mitte schließen, in welcher Hälfte das Element liegt."
      },
      {
        kind: "choice",
        id: "cs13-q3",
        question: "Ein Algorithmus hat zwei verschachtelte Schleifen, die jeweils über alle n Elemente laufen. Welche Laufzeit hat er?",
        options: ["O(n)", "O(2n)", "O(n²)", "O(n log n)"],
        correct: 2,
        explanation: "n Durchläufe außen mal n Durchläufe innen = n² Schritte."
      },
      {
        kind: "gap",
        id: "cs13-g1",
        question: "Ergänze die Berechnung des mittleren Index bei der binären Suche:",
        code: `int mitte = (links + rechts) ___ 2;`,
        answers: ["/"],
        explanation: "Ganzzahldivision durch 2 liefert den mittleren Index (abgerundet)."
      },
      {
        kind: "coding",
        id: "cs13-c1",
        question: "Implementiere Selection Sort: Suche im unsortierten Teil das kleinste Element und tausche es an die erste unsortierte Position.",
        hints: ["Äußere Schleife i von 0 bis Length - 2.", "Innere Schleife sucht den Index des Minimums ab i + 1."],
        solution: `static void SelectionSort(int[] a)
{
    for (int i = 0; i < a.Length - 1; i++)
    {
        int minIndex = i;
        for (int j = i + 1; j < a.Length; j++)
        {
            if (a[j] < a[minIndex]) minIndex = j;
        }
        if (minIndex != i)
        {
            int tmp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = tmp;
        }
    }
}`,
        explanation: "Selection Sort tauscht höchstens n - 1-mal, vergleicht aber immer O(n²)-mal – auch bei bereits sortierten Daten."
      }
    ]
  },
  {
    id: "cs-linq",
    number: 14,
    title: "LINQ und Lambda-Ausdrücke",
    examFocus: "AP2",
    summary: "Daten filtern, sortieren, gruppieren und auswerten – kompakt und lesbar.",
    examRelevance:
      "LINQ zeigt modernes C# und ähnelt SQL. In AP2 kann es als Alternative zu Schleifen vorkommen; im Fachgespräch punktest du mit dem Vergleich LINQ ↔ SQL.",
    theory: [
      "Ein Lambda-Ausdruck ist eine anonyme Funktion: x => x * 2 bedeutet \"nimm x und gib x * 2 zurück\". Mehrere Parameter: (a, b) => a + b. Lambdas werden an Methoden übergeben, die Delegates wie Func<int, bool> erwarten.",
      "LINQ (Language Integrated Query) bietet Abfrage-Methoden für alle Sammlungen (IEnumerable<T>): Where (filtern), Select (umwandeln/projizieren), OrderBy/OrderByDescending (sortieren), GroupBy (gruppieren), Count, Sum, Average, Min, Max, Any, All, First/FirstOrDefault, Distinct, Take/Skip.",
      "Methodensyntax: kunden.Where(k => k.Ort == \"Heilbronn\").Select(k => k.Name). Abfragesyntax (SQL-ähnlich): from k in kunden where k.Ort == \"Heilbronn\" select k.Name. Beide sind gleichwertig.",
      "Verzögerte Ausführung (deferred execution): Where/Select liefern zunächst nur eine Abfrage. Ausgeführt wird sie erst beim Durchlaufen (foreach) oder bei ToList(), Count(), First() usw. Mit ToList() hält man das Ergebnis fest.",
      "First() wirft eine Exception, wenn nichts gefunden wird. FirstOrDefault() liefert stattdessen den Standardwert (null bzw. 0). Entity Framework übersetzt LINQ-Abfragen sogar in SQL für die Datenbank."
    ],
    examples: [
      {
        title: "Filtern, sortieren, auswerten",
        code: `var bestellungen = new List<Bestellung>
{
    new("Müller", "Heilbronn", 120m),
    new("Schmidt", "Stuttgart", 80m),
    new("Weber", "Heilbronn", 45m),
    new("Fischer", "Heilbronn", 300m)
};

var grosseKundenHN = bestellungen
    .Where(b => b.Ort == "Heilbronn" && b.Betrag >= 100m)
    .OrderByDescending(b => b.Betrag)
    .Select(b => b.Kunde);

Console.WriteLine(string.Join(", ", grosseKundenHN)); // Fischer, Müller
Console.WriteLine(bestellungen.Sum(b => b.Betrag));   // 545
Console.WriteLine(bestellungen.Any(b => b.Betrag > 250m)); // True

record Bestellung(string Kunde, string Ort, decimal Betrag);`,
        explanation: "Die Kette liest sich wie ein Satz: filtere, sortiere, wähle aus. Entspricht SQL: SELECT Kunde FROM … WHERE … ORDER BY Betrag DESC."
      },
      {
        title: "Gruppieren wie GROUP BY",
        code: `string[] woerter = { "Apfel", "Birne", "Ananas", "Banane", "Kiwi" };

var gruppen = woerter.GroupBy(w => w[0]);
foreach (var g in gruppen)
    Console.WriteLine($"{g.Key}: {g.Count()}");
// A: 2
// B: 2
// K: 1`,
        explanation: "GroupBy liefert Gruppen mit einem Key und den zugehörigen Elementen – wie GROUP BY mit COUNT(*) in SQL."
      }
    ],
    keyPoints: [
      "Lambda: Parameter => Ausdruck.",
      "Where = WHERE, Select = SELECT, OrderBy = ORDER BY, GroupBy = GROUP BY.",
      "Ausführung erst beim Durchlaufen oder ToList()/Count().",
      "FirstOrDefault statt First, wenn evtl. nichts gefunden wird."
    ],
    examTraps: [
      "First() auf leerer Menge → InvalidOperationException.",
      "Average() auf leerer Menge → InvalidOperationException.",
      "Ohne ToList() wird eine Abfrage bei jedem Durchlauf neu ausgeführt."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs14-o1",
        question: "Was gibt das Programm aus?",
        code: `var zahlen = new List<int> { 5, 12, 8, 3, 20 };
var ergebnis = zahlen
    .Where(z => z > 6)
    .OrderBy(z => z)
    .Select(z => z * 2);
Console.WriteLine(string.Join(",", ergebnis));`,
        expected: "16,24,40",
        explanation: "Filter > 6: 12, 8, 20 → sortiert: 8, 12, 20 → verdoppelt: 16, 24, 40."
      },
      {
        kind: "output",
        id: "cs14-o2",
        question: "Was gibt das Programm aus?",
        code: `int[] noten = { 2, 1, 3, 2, 5, 2 };
Console.WriteLine(noten.Count(n => n == 2));
Console.WriteLine(noten.Max());
Console.WriteLine(noten.Distinct().Count());
Console.WriteLine(noten.All(n => n <= 5));`,
        expected: "3\n5\n4\nTrue",
        explanation: "Drei Zweien. Maximum 5. Verschiedene Werte: 2, 1, 3, 5 → 4. Alle sind <= 5 → True."
      },
      {
        kind: "choice",
        id: "cs14-q1",
        question: "Welche LINQ-Methode entspricht der SQL-Klausel WHERE?",
        options: ["Select", "Where", "Filter", "Having"],
        correct: 1,
        explanation: "Where filtert Elemente anhand einer Bedingung (Prädikat)."
      },
      {
        kind: "choice",
        id: "cs14-q2",
        question: "Was liefert new List<string>().FirstOrDefault()?",
        options: ["\"\"", "null", "Eine InvalidOperationException", "0"],
        correct: 1,
        explanation: "FirstOrDefault liefert bei leerer Menge den Standardwert des Typs. Für string (Referenztyp) ist das null."
      },
      {
        kind: "gap",
        id: "cs14-g1",
        question: "Ergänze die Methode, die nur die Namen aus der Kundenliste auswählt:",
        code: `var namen = kunden.___(k => k.Name);`,
        answers: ["Select"],
        explanation: "Select projiziert jedes Element auf einen neuen Wert – hier auf den Namen."
      },
      {
        kind: "coding",
        id: "cs14-c1",
        question:
          "Gegeben: List<Artikel> mit Name, Kategorie und Preis. Ermittle mit LINQ für jede Kategorie die Anzahl der Artikel und den Durchschnittspreis, sortiert nach Durchschnittspreis absteigend.",
        hints: ["GroupBy(a => a.Kategorie).", "Select mit anonymem Typ new { … }."],
        solution: `var artikel = new List<Artikel>
{
    new("Maus", "Zubehör", 19.99m),
    new("Tastatur", "Zubehör", 49.90m),
    new("Monitor", "Bildschirme", 189m),
    new("Notebook", "Rechner", 899m)
};

var auswertung = artikel
    .GroupBy(a => a.Kategorie)
    .Select(g => new
    {
        Kategorie = g.Key,
        Anzahl = g.Count(),
        Schnitt = g.Average(a => a.Preis)
    })
    .OrderByDescending(x => x.Schnitt);

foreach (var zeile in auswertung)
    Console.WriteLine($"{zeile.Kategorie}: {zeile.Anzahl} Artikel, Ø {zeile.Schnitt:F2} €");

record Artikel(string Name, string Kategorie, decimal Preis);`,
        explanation: "Entspricht SQL: SELECT Kategorie, COUNT(*), AVG(Preis) FROM Artikel GROUP BY Kategorie ORDER BY AVG(Preis) DESC."
      }
    ]
  },
  {
    id: "cs-dateien-db",
    number: 15,
    title: "Dateien und Datenbankzugriff",
    examFocus: "AP2",
    summary: "Textdateien lesen/schreiben, CSV verarbeiten und sicher per SQL auf Datenbanken zugreifen.",
    examRelevance:
      "AP2-Aufgaben verbinden Programmierung mit Datenhaltung: CSV importieren, Daten speichern, SQL-Befehle aus C# absetzen. SQL-Injection und parametrisierte Abfragen sind Pflichtwissen.",
    theory: [
      "Die Klasse File bietet einfache Methoden: File.ReadAllLines(pfad) liefert ein string-Array mit allen Zeilen, File.WriteAllText/AppendAllText schreiben, File.Exists prüft auf Vorhandensein. Für große Dateien liest man zeilenweise mit StreamReader.",
      "Streams und Verbindungen belegen Betriebssystem-Ressourcen. Sie implementieren IDisposable und gehören in eine using-Anweisung: using var reader = new StreamReader(pfad); Am Ende des Blocks wird automatisch Dispose() aufgerufen – auch bei Exceptions.",
      "Datenbankzugriff mit ADO.NET: Verbindung öffnen (z. B. SqlConnection oder SqliteConnection), Befehl erstellen (Command mit SQL-Text), ausführen: ExecuteReader() für SELECT, ExecuteNonQuery() für INSERT/UPDATE/DELETE (liefert die Anzahl betroffener Zeilen), ExecuteScalar() für einen Einzelwert wie COUNT(*).",
      "SQL-Injection: Wird Benutzereingabe direkt in den SQL-String eingebaut, kann ein Angreifer eigenen SQL-Code einschleusen (z. B. ' OR '1'='1). Schutz: Parametrisierte Abfragen mit Platzhaltern (@name) und command.Parameters.AddWithValue. Die Datenbank behandelt den Wert dann immer als Daten, nie als Code.",
      "ORM (Object-Relational Mapping) wie Entity Framework Core bildet Tabellen auf Klassen ab. Abfragen schreibt man mit LINQ, EF erzeugt das SQL. Das spart Boilerplate-Code und schützt automatisch vor SQL-Injection."
    ],
    examples: [
      {
        title: "CSV-Datei einlesen",
        code: `// artikel.csv:
// Nummer;Bezeichnung;Preis
// 4711;Maus;19.99
// 4712;Tastatur;49.90

var artikel = new List<(int Nr, string Name, decimal Preis)>();

foreach (string zeile in File.ReadAllLines("artikel.csv").Skip(1)) // Kopfzeile überspringen
{
    string[] teile = zeile.Split(';');
    int nr = int.Parse(teile[0]);
    decimal preis = decimal.Parse(teile[2], System.Globalization.CultureInfo.InvariantCulture);
    artikel.Add((nr, teile[1], preis));
}

Console.WriteLine(artikel.Count); // 2`,
        explanation: "InvariantCulture sorgt dafür, dass der Punkt als Dezimaltrennzeichen gelesen wird – auf einem deutschen System würde \"19.99\" sonst falsch interpretiert."
      },
      {
        title: "Parametrisierte SQL-Abfrage (SQLite)",
        code: `using Microsoft.Data.Sqlite;

string eingabeKategorie = "Zubehör"; // z. B. aus einem Formular

using var verbindung = new SqliteConnection("Data Source=shop.db");
verbindung.Open();

using var befehl = verbindung.CreateCommand();
befehl.CommandText = "SELECT Name, Preis FROM Artikel WHERE Kategorie = @kat";
befehl.Parameters.AddWithValue("@kat", eingabeKategorie);

using var reader = befehl.ExecuteReader();
while (reader.Read())
{
    string name = reader.GetString(0);
    decimal preis = reader.GetDecimal(1);
    Console.WriteLine($"{name}: {preis} €");
}`,
        explanation: "@kat ist ein Parameter. Selbst wenn die Eingabe SQL-Code enthält, wird sie nur als Wert verglichen. Alle using-Objekte werden automatisch geschlossen."
      }
    ],
    keyPoints: [
      "using gibt IDisposable-Ressourcen automatisch frei.",
      "ExecuteReader = SELECT, ExecuteNonQuery = INSERT/UPDATE/DELETE, ExecuteScalar = Einzelwert.",
      "Nie Benutzereingaben in SQL-Strings verketten – immer Parameter.",
      "Beim Parsen von Dateien Kultur (Dezimaltrennzeichen) beachten."
    ],
    examTraps: [
      "\"SELECT * FROM User WHERE Name = '\" + eingabe + \"'\" ist anfällig für SQL-Injection.",
      "Vergessenes Schließen einer Datei sperrt sie für andere Prozesse.",
      "ExecuteNonQuery liefert die Anzahl betroffener Zeilen, nicht die Daten."
    ],
    exercises: [
      {
        kind: "choice",
        id: "cs15-q1",
        question: "Wie schützt man sich in C# am besten vor SQL-Injection?",
        options: [
          "Eingaben mit ToUpper() normalisieren",
          "Parametrisierte Abfragen mit Platzhaltern wie @name verwenden",
          "Das SQL in einem try-catch ausführen",
          "Nur SELECT-Befehle verwenden"
        ],
        correct: 1,
        explanation: "Bei Parametern trennt die Datenbank Befehl und Daten strikt – eingeschleuster Code wird nie ausgeführt."
      },
      {
        kind: "choice",
        id: "cs15-q2",
        question: "Welche Methode verwendest du für ein UPDATE-Statement?",
        options: ["ExecuteReader()", "ExecuteScalar()", "ExecuteNonQuery()", "ExecuteUpdate()"],
        correct: 2,
        explanation: "ExecuteNonQuery führt Befehle ohne Ergebnismenge aus und liefert die Anzahl der betroffenen Zeilen."
      },
      {
        kind: "choice",
        id: "cs15-q3",
        question: "Was bewirkt die using-Anweisung bei einer StreamReader-Variable?",
        options: [
          "Sie importiert einen Namespace",
          "Sie ruft am Ende automatisch Dispose() auf und gibt die Datei frei",
          "Sie liest die ganze Datei in den Speicher",
          "Sie verhindert Exceptions"
        ],
        correct: 1,
        explanation: "using (als Anweisung) garantiert das Freigeben der Ressource – auch wenn eine Exception auftritt. using am Dateianfang ist dagegen ein Namespace-Import."
      },
      {
        kind: "gap",
        id: "cs15-g1",
        question: "Ergänze, damit der Parameterwert sicher übergeben wird:",
        code: `cmd.CommandText = "DELETE FROM Kunde WHERE Id = @id";
cmd.Parameters.___("@id", kundenId);`,
        answers: ["AddWithValue"],
        explanation: "Parameters.AddWithValue(name, wert) bindet einen Wert an den Platzhalter."
      },
      {
        kind: "gap",
        id: "cs15-g2",
        question: "Ergänze die Methode, die alle Zeilen einer Textdatei als string-Array liefert:",
        code: `string[] zeilen = File.___("log.txt");`,
        answers: ["ReadAllLines"],
        explanation: "File.ReadAllLines liest die ganze Datei und teilt sie an Zeilenumbrüchen."
      },
      {
        kind: "coding",
        id: "cs15-c1",
        question:
          "Schreibe eine Methode int ZaehleFehler(string pfad), die eine Logdatei zeilenweise mit StreamReader liest und zählt, wie viele Zeilen mit \"ERROR\" beginnen. Existiert die Datei nicht, soll 0 zurückgegeben werden.",
        hints: ["File.Exists vorab prüfen.", "while ((zeile = reader.ReadLine()) != null)."],
        solution: `static int ZaehleFehler(string pfad)
{
    if (!File.Exists(pfad)) return 0;

    int anzahl = 0;
    using var reader = new StreamReader(pfad);
    string? zeile;
    while ((zeile = reader.ReadLine()) != null)
    {
        if (zeile.StartsWith("ERROR")) anzahl++;
    }
    return anzahl;
}`,
        explanation: "Zeilenweises Lesen braucht kaum Speicher, auch bei großen Logdateien. using schließt die Datei automatisch."
      }
    ]
  },
  {
    id: "cs-testen",
    number: 16,
    title: "Unit-Tests, Testfälle und Debugging",
    examFocus: "AP2",
    summary: "Code mit automatisierten Tests absichern und Testfälle systematisch ableiten.",
    examRelevance:
      "Qualitätssicherung ist fester AP2-Bestandteil: Äquivalenzklassen, Grenzwertanalyse, Black-/White-Box-Tests und Unit-Tests mit Arrange-Act-Assert.",
    theory: [
      "Ein Unit-Test prüft eine kleine Einheit (meist eine Methode) isoliert und automatisch. In C# nutzt man Frameworks wie xUnit, NUnit oder MSTest. Ein Test besteht aus Arrange (vorbereiten), Act (ausführen) und Assert (Ergebnis prüfen).",
      "Black-Box-Test: Testfälle werden aus der Spezifikation abgeleitet, ohne den Code zu kennen. White-Box-Test: Testfälle orientieren sich am Code, z. B. sodass jede Anweisung (Anweisungsüberdeckung) oder jeder Zweig (Zweigüberdeckung) mindestens einmal durchlaufen wird.",
      "Äquivalenzklassen: Eingaben, die sich gleich verhalten, werden zu Klassen zusammengefasst (gültig/ungültig). Aus jeder Klasse reicht ein Repräsentant. Grenzwertanalyse: Fehler treten oft an Rändern auf – deshalb testet man genau auf und neben den Grenzen.",
      "Teststufen: Unit-Test (Komponente) → Integrationstest (Zusammenspiel) → Systemtest (Gesamtsystem gegen Anforderungen) → Abnahmetest (durch den Kunden). Regressionstests stellen sicher, dass Änderungen nichts Bestehendes kaputt machen.",
      "Debugging: Mit Haltepunkten (Breakpoints) hält das Programm an. Man inspiziert Variablen, geht Schritt für Schritt (Step Over/Into/Out) und beobachtet Werte im Überwachungsfenster. TDD (Test Driven Development): erst einen fehlschlagenden Test schreiben, dann den Code, dann aufräumen (Red – Green – Refactor)."
    ],
    examples: [
      {
        title: "xUnit-Tests nach Arrange-Act-Assert",
        code: `using Xunit;

public class RabattRechnerTests
{
    [Fact]
    public void Ab100Euro_Gibt10ProzentRabatt()
    {
        // Arrange
        var rechner = new RabattRechner();
        // Act
        decimal ergebnis = rechner.Endpreis(200m);
        // Assert
        Assert.Equal(180m, ergebnis);
    }

    [Theory]
    [InlineData(99, 99)]    // knapp unter der Grenze
    [InlineData(100, 90)]   // genau auf der Grenze
    [InlineData(0, 0)]
    public void Grenzwerte(int netto, int erwartet)
    {
        Assert.Equal((decimal)erwartet, new RabattRechner().Endpreis(netto));
    }
}

public class RabattRechner
{
    public decimal Endpreis(decimal betrag) =>
        betrag >= 100m ? betrag * 0.9m : betrag;
}`,
        explanation: "[Fact] ist ein einzelner Test, [Theory] mit [InlineData] führt denselben Test mit mehreren Datensätzen aus – ideal für Grenzwerte."
      },
      {
        title: "Testfälle per Äquivalenzklassen und Grenzwerten",
        code: `// Anforderung: Eine Ausbildung ist möglich im Alter von 16 bis 25 (einschließlich).
//
// Äquivalenzklassen:
//   ungültig: alter < 16       → Repräsentant 10
//   gültig:   16 <= alter <= 25 → Repräsentant 20
//   ungültig: alter > 25       → Repräsentant 40
//
// Grenzwerte: 15, 16, 25, 26
static bool DarfStarten(int alter) => alter >= 16 && alter <= 25;

foreach (int a in new[] { 10, 15, 16, 20, 25, 26, 40 })
    Console.WriteLine($"{a}: {DarfStarten(a)}");`,
        explanation: "Die Grenzwerte 15/16 und 25/26 decken die typischen Fehler auf (< statt <=)."
      }
    ],
    keyPoints: [
      "AAA: Arrange – Act – Assert.",
      "Black-Box = nach Spezifikation, White-Box = nach Codestruktur.",
      "Äquivalenzklassen: ein Repräsentant pro Klasse; Grenzwerte: auf und neben jeder Grenze.",
      "Teststufen: Unit → Integration → System → Abnahme."
    ],
    examTraps: [
      "Bei Assert.Equal steht der erwartete Wert zuerst.",
      "Grenzwertanalyse vergessen – gerade dort stecken Fehler wie < statt <=.",
      "Ein grüner Test beweist nicht die Fehlerfreiheit, nur das Verhalten für diesen Fall."
    ],
    exercises: [
      {
        kind: "choice",
        id: "cs16-q1",
        question: "Ein Rabatt gilt für Bestellungen von 50 bis 200 € (einschließlich). Welche Werte deckt die Grenzwertanalyse ab?",
        options: ["50 und 200", "49, 50, 200, 201", "0, 100, 1000", "51 und 199"],
        correct: 1,
        explanation: "Man testet genau auf jeder Grenze und knapp daneben: 49/50 und 200/201."
      },
      {
        kind: "choice",
        id: "cs16-q2",
        question: "Was kennzeichnet einen White-Box-Test?",
        options: [
          "Er wird vom Kunden durchgeführt",
          "Die Testfälle werden aus dem Quellcode abgeleitet (z. B. Zweigüberdeckung)",
          "Er testet nur die Benutzeroberfläche",
          "Er wird ohne Kenntnis der Anforderungen erstellt"
        ],
        correct: 1,
        explanation: "White-Box-Tests kennen die innere Struktur und sollen z. B. jeden Zweig mindestens einmal durchlaufen."
      },
      {
        kind: "choice",
        id: "cs16-q3",
        question: "In welcher Reihenfolge laufen die Schritte bei TDD ab?",
        options: [
          "Code schreiben → Test schreiben → Refactoring",
          "Fehlschlagender Test → minimaler Code bis grün → Refactoring",
          "Refactoring → Test → Code",
          "Systemtest → Unit-Test → Code"
        ],
        correct: 1,
        explanation: "Red – Green – Refactor: Zuerst beschreibt ein roter Test das gewünschte Verhalten."
      },
      {
        kind: "output",
        id: "cs16-o1",
        question: "Ein Test für diese fehlerhafte Methode. Was wird ausgegeben?",
        code: `static bool IstVolljaehrig(int alter) => alter > 18;

int[] testwerte = { 17, 18, 19 };
foreach (int t in testwerte)
    Console.WriteLine($"{t}: {IstVolljaehrig(t)}");`,
        expected: "17: False\n18: False\n19: True",
        explanation: "Bei 18 liefert die Methode False – ein Fehler, den nur der Grenzwerttest aufdeckt. Richtig wäre alter >= 18."
      },
      {
        kind: "gap",
        id: "cs16-g1",
        question: "Ergänze die Prüfmethode im xUnit-Test:",
        code: `Assert.___(42, rechner.Berechne());`,
        answers: ["Equal"],
        explanation: "Assert.Equal(erwartet, tatsächlich) vergleicht zwei Werte."
      },
      {
        kind: "coding",
        id: "cs16-c1",
        question:
          "Eine Methode berechnet die Schulnote aus Punkten (0–100, IHK-Schlüssel). Leite Äquivalenzklassen und Grenzwerte ab und schreibe einen xUnit-[Theory]-Test mit mindestens 8 Fällen.",
        hints: ["Ungültig: < 0 und > 100.", "Grenzen: 30, 50, 67, 81, 92 und jeweils ein Punkt darunter."],
        solution: `public class NotenTests
{
    [Theory]
    [InlineData(100, 1)]
    [InlineData(92, 1)]
    [InlineData(91, 2)]
    [InlineData(81, 2)]
    [InlineData(80, 3)]
    [InlineData(67, 3)]
    [InlineData(66, 4)]
    [InlineData(50, 4)]
    [InlineData(49, 5)]
    [InlineData(30, 5)]
    [InlineData(29, 6)]
    [InlineData(0, 6)]
    public void Note_Grenzwerte(int punkte, int erwarteteNote)
    {
        Assert.Equal(erwarteteNote, Notenrechner.Note(punkte));
    }

    [Theory]
    [InlineData(-1)]
    [InlineData(101)]
    public void UngueltigePunkte_WerfenException(int punkte)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => Notenrechner.Note(punkte));
    }
}`,
        explanation: "Jede Notengrenze wird genau getroffen und um eins unterschritten. Ungültige Eingaben werden als eigene Äquivalenzklasse mit Assert.Throws getestet."
      }
    ]
  },
  {
    id: "cs-typsystem",
    number: 17,
    title: "Wert- und Referenztypen, struct, enum und null",
    examFocus: "AP2",
    summary: "Speicherverhalten verstehen: Stack/Heap, Kopien, Enums und sicherer Umgang mit null.",
    examRelevance:
      "Die Frage \"Warum ändert sich hier der Wert (nicht)?\" lässt sich nur mit Wert- vs. Referenzsemantik beantworten. Enums und Nullable-Typen gehören zu sauberem, prüfungsreifem Code.",
    theory: [
      "Werttypen (int, double, bool, char, decimal, struct, enum) enthalten ihre Daten direkt. Bei einer Zuweisung wird der Wert kopiert. Lokale Werttypen liegen typischerweise auf dem Stack.",
      "Referenztypen (class, string, Arrays, List, interface) speichern eine Referenz auf ein Objekt im Heap. Eine Zuweisung kopiert nur die Referenz – beide Variablen zeigen auf dasselbe Objekt. Nicht mehr referenzierte Objekte räumt der Garbage Collector auf.",
      "struct ist ein benutzerdefinierter Werttyp – sinnvoll für kleine, unveränderliche Datenpakete (Punkt, Farbe). record ist ein Referenztyp mit Wertgleichheit: Zwei Records mit gleichen Daten sind mit == gleich.",
      "enum definiert benannte Konstanten: enum Status { Offen, InArbeit, Erledigt }. Intern sind es ganze Zahlen ab 0. Enums machen Code lesbarer und verhindern ungültige Werte (statt \"magischer Zahlen\" oder Strings).",
      "null bedeutet \"kein Objekt\". Zugriff auf Member von null → NullReferenceException. Werttypen können mit ? nullable werden (int? alter = null). Hilfreiche Operatoren: ?. (nur zugreifen, wenn nicht null), ?? (Ersatzwert bei null), ??= (zuweisen, wenn null)."
    ],
    examples: [
      {
        title: "struct vs. class",
        code: `PunktStruct s1 = new PunktStruct { X = 1 };
PunktStruct s2 = s1;   // Kopie des Wertes
s2.X = 99;

PunktKlasse k1 = new PunktKlasse { X = 1 };
PunktKlasse k2 = k1;   // Kopie der Referenz
k2.X = 99;

Console.WriteLine(s1.X); // 1
Console.WriteLine(k1.X); // 99

struct PunktStruct { public int X; }
class PunktKlasse { public int X; }`,
        explanation: "Derselbe Code, unterschiedliches Ergebnis – nur wegen Wert- vs. Referenztyp."
      },
      {
        title: "enum und null-Operatoren",
        code: `Ampel farbe = Ampel.Gelb;
string aktion = farbe switch
{
    Ampel.Rot => "Stehen",
    Ampel.Gelb => "Bremsbereit",
    Ampel.Gruen => "Fahren",
    _ => "Unbekannt"
};
Console.WriteLine(aktion); // Bremsbereit

string? spitzname = null;
Console.WriteLine(spitzname ?? "kein Spitzname"); // kein Spitzname
Console.WriteLine(spitzname?.Length ?? 0);        // 0

enum Ampel { Rot, Gelb, Gruen }`,
        explanation: "spitzname?.Length liefert null statt einer Exception, ?? ersetzt null durch 0."
      }
    ],
    keyPoints: [
      "Werttyp: Wert wird kopiert. Referenztyp: Referenz wird kopiert.",
      "string ist ein Referenztyp, verhält sich wegen Immutability aber wie ein Wert.",
      "enum-Werte sind intern int, beginnend bei 0.",
      "?. und ?? verhindern NullReferenceExceptions."
    ],
    examTraps: [
      "Methoden bekommen bei Klassen eine Kopie der Referenz – Objektänderungen wirken nach außen.",
      "int kann ohne ? nicht null sein.",
      "Ein enum-Wert wird mit Console.WriteLine als Name ausgegeben, nicht als Zahl."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs17-o1",
        question: "Was gibt das Programm aus?",
        code: `Punkt p1 = new Punkt { X = 1 };
Punkt p2 = p1;
p2.X = 5;
Console.WriteLine(p1.X);

struct Punkt { public int X; }`,
        expected: "1",
        explanation: "Punkt ist ein struct (Werttyp). p2 ist eine eigenständige Kopie, p1 bleibt unverändert."
      },
      {
        kind: "output",
        id: "cs17-o2",
        question: "Was gibt das Programm aus?",
        code: `Status s = Status.InArbeit;
Console.WriteLine(s);
Console.WriteLine((int)s);

enum Status { Offen, InArbeit, Erledigt }`,
        expected: "InArbeit\n1",
        explanation: "Ausgegeben wird der Name. Als Zahl ist InArbeit der zweite Wert, also 1 (Zählung ab 0)."
      },
      {
        kind: "output",
        id: "cs17-o3",
        question: "Was gibt das Programm aus?",
        code: `string? name = null;
Console.WriteLine(name ?? "unbekannt");
Console.WriteLine(name?.Length ?? 0);
name ??= "Gast";
Console.WriteLine(name);`,
        expected: "unbekannt\n0\nGast",
        explanation: "?? liefert den Ersatzwert, ?. verhindert die Exception, ??= weist nur zu, wenn name null ist."
      },
      {
        kind: "choice",
        id: "cs17-q1",
        question: "Welcher dieser Typen ist ein Referenztyp?",
        options: ["int", "bool", "string", "decimal"],
        correct: 2,
        explanation: "string ist ein Referenztyp (Klasse System.String). int, bool und decimal sind Werttypen."
      },
      {
        kind: "gap",
        id: "cs17-g1",
        question: "Ergänze, damit die Variable null aufnehmen kann:",
        code: `int___ geburtsjahr = null;`,
        answers: ["?"],
        explanation: "int? (Nullable<int>) erlaubt zusätzlich zum Zahlenbereich den Wert null."
      },
      {
        kind: "coding",
        id: "cs17-c1",
        question:
          "Ersetze die \"magischen\" Status-Strings in diesem Ticket-System durch ein enum TicketStatus und schreibe eine Methode, die prüft, ob ein Statuswechsel erlaubt ist: Offen → InArbeit → Erledigt, sowie InArbeit → Offen.",
        hints: ["Nutze einen switch-Ausdruck mit Tupel-Muster (von, nach).", "Alles andere ist nicht erlaubt."],
        solution: `Console.WriteLine(WechselErlaubt(TicketStatus.Offen, TicketStatus.Erledigt)); // False

static bool WechselErlaubt(TicketStatus von, TicketStatus nach) => (von, nach) switch
{
    (TicketStatus.Offen, TicketStatus.InArbeit) => true,
    (TicketStatus.InArbeit, TicketStatus.Erledigt) => true,
    (TicketStatus.InArbeit, TicketStatus.Offen) => true,
    _ => false
};

enum TicketStatus { Offen, InArbeit, Erledigt }`,
        explanation: "Das enum verhindert Tippfehler wie \"erledgt\". Das Tupel-Muster bildet einen Zustandsautomaten kompakt ab."
      }
    ]
  },
  {
    id: "cs-uml-patterns",
    number: 18,
    title: "UML-Beziehungen, Entwurfsmuster und Clean Code",
    examFocus: "AP2",
    summary: "Assoziation, Aggregation, Komposition, Singleton, Observer und SOLID in C#.",
    examRelevance:
      "AP2 enthält regelmäßig Klassendiagramme mit Beziehungen und Multiplizitäten, die in Code umgesetzt oder erklärt werden müssen. Entwurfsmuster und SOLID sind gute Themen für das Fachgespräch.",
    theory: [
      "Assoziation: Eine Klasse kennt eine andere (Attribut vom Typ der anderen Klasse), durchgezogene Linie. Multiplizitäten an den Enden geben die Anzahl an: 1, 0..1, * oder 1..*. Eine *-Seite wird im Code zu einer List<T>.",
      "Aggregation (hohle Raute): \"hat-ein\"-Beziehung, die Teile können unabhängig existieren (Team – Mitarbeiter). Komposition (gefüllte Raute): Die Teile existieren nur mit dem Ganzen und werden mit ihm erzeugt/gelöscht (Rechnung – Rechnungsposition). Vererbung: durchgezogene Linie mit hohlem Dreieck.",
      "Singleton: Von einer Klasse existiert genau eine Instanz (z. B. Konfiguration, Logger). Umsetzung: privater Konstruktor, statische Instance-Property. Observer: Ein Subjekt benachrichtigt registrierte Beobachter bei Änderungen – in C# eingebaut über event. Factory: Objekterzeugung wird in eine eigene Methode/Klasse ausgelagert.",
      "SOLID: Single Responsibility (eine Klasse – eine Aufgabe), Open/Closed (offen für Erweiterung, geschlossen für Änderung), Liskov (Unterklassen müssen sich wie die Basisklasse verwenden lassen), Interface Segregation (kleine, spezifische Interfaces), Dependency Inversion (von Abstraktionen abhängen, nicht von konkreten Klassen).",
      "Clean Code: aussagekräftige Namen, kurze Methoden, keine magischen Zahlen, keine Code-Duplikate (DRY), Kommentare erklären das Warum, nicht das Was. Konventionen in C#: PascalCase für Klassen, Methoden und Properties, camelCase für lokale Variablen und Parameter."
    ],
    examples: [
      {
        title: "Komposition und Assoziation mit Multiplizität",
        code: `// UML: Rechnung ◆──── 1..* Position      (Komposition)
//      Rechnung ───── 1 Kunde            (Assoziation)

var kunde = new Kunde("Müller GmbH");
var rechnung = new Rechnung(kunde);
rechnung.PositionHinzufuegen("Monitor", 2, 189m);
rechnung.PositionHinzufuegen("Kabel", 3, 9.90m);
Console.WriteLine(rechnung.Summe()); // 407,70

class Kunde
{
    public string Name { get; }
    public Kunde(string name) { Name = name; }
}

class Rechnung
{
    public Kunde Kunde { get; }
    private readonly List<Position> positionen = new();

    public Rechnung(Kunde kunde) { Kunde = kunde; }

    // Positionen werden nur von der Rechnung selbst erzeugt → Komposition
    public void PositionHinzufuegen(string artikel, int menge, decimal preis)
        => positionen.Add(new Position(artikel, menge, preis));

    public decimal Summe() => positionen.Sum(p => p.Menge * p.Einzelpreis);
}

record Position(string Artikel, int Menge, decimal Einzelpreis);`,
        explanation: "Der Kunde existiert unabhängig und wird übergeben (Assoziation). Positionen werden innerhalb der Rechnung erzeugt und leben nur mit ihr (Komposition)."
      },
      {
        title: "Singleton und Observer (event)",
        code: `Konfiguration.Instance.Sprache = "de";
Console.WriteLine(Konfiguration.Instance.Sprache); // de

var sensor = new Temperatursensor();
sensor.Gemessen += wert => Console.WriteLine($"Anzeige: {wert} °C");
sensor.Gemessen += wert => { if (wert > 30) Console.WriteLine("Warnung!"); };
sensor.Messen(32);
// Anzeige: 32 °C
// Warnung!

sealed class Konfiguration
{
    private static readonly Konfiguration instanz = new();
    public static Konfiguration Instance => instanz;
    private Konfiguration() { }          // niemand sonst kann new aufrufen
    public string Sprache { get; set; } = "en";
}

class Temperatursensor
{
    public event Action<int>? Gemessen;  // Observer-Muster
    public void Messen(int wert) => Gemessen?.Invoke(wert);
}`,
        explanation: "Der private Konstruktor macht das Singleton erzwingbar. Beim event registrieren sich beliebig viele Beobachter mit +=, das Subjekt kennt sie nicht im Detail."
      }
    ],
    keyPoints: [
      "Aggregation = hohle Raute (Teile unabhängig), Komposition = gefüllte Raute (Teile abhängig).",
      "Multiplizität * → List<T> im Code.",
      "Singleton: privater Konstruktor + statische Instanz.",
      "SOLID und Clean Code sind starke Argumente im Fachgespräch."
    ],
    examTraps: [
      "Raute steht immer am Ende des \"Ganzen\", nicht am Teil.",
      "Vererbung (hohles Dreieck) nicht mit Aggregation (hohle Raute) verwechseln.",
      "Singleton ohne privaten Konstruktor ist kein Singleton."
    ],
    exercises: [
      {
        kind: "choice",
        id: "cs18-q1",
        question: "Ein Haus besteht aus Räumen. Wird das Haus abgerissen, existieren die Räume nicht mehr. Welche Beziehung ist das?",
        options: ["Assoziation", "Aggregation", "Komposition", "Vererbung"],
        correct: 2,
        explanation: "Die Teile (Räume) sind existenzabhängig vom Ganzen (Haus) → Komposition (gefüllte Raute)."
      },
      {
        kind: "choice",
        id: "cs18-q2",
        question: "Welche Multiplizität bedeutet \"keins oder genau eins\"?",
        options: ["1", "0..1", "*", "1..*"],
        correct: 1,
        explanation: "0..1 = optional, höchstens eins. * = beliebig viele, 1..* = mindestens eins."
      },
      {
        kind: "choice",
        id: "cs18-q3",
        question: "Wofür steht das S in SOLID?",
        options: [
          "Single Responsibility – eine Klasse hat genau eine Verantwortung",
          "Static Methods – möglichst statische Methoden nutzen",
          "Security First – Sicherheit hat Vorrang",
          "Sealed Classes – Klassen versiegeln"
        ],
        correct: 0,
        explanation: "Single Responsibility Principle: Eine Klasse sollte nur einen Grund haben, sich zu ändern."
      },
      {
        kind: "gap",
        id: "cs18-g1",
        question: "Ergänze den Zugriffsmodifizierer, der das Singleton-Muster erzwingt:",
        code: `public class Logger
{
    public static Logger Instance { get; } = new Logger();
    ___ Logger() { }
}`,
        answers: ["private"],
        explanation: "Mit privatem Konstruktor kann außerhalb der Klasse kein weiteres Objekt erzeugt werden."
      },
      {
        kind: "output",
        id: "cs18-o1",
        question: "Was gibt das Programm aus?",
        code: `var knopf = new Knopf();
knopf.Geklickt += () => Console.WriteLine("Speichern");
knopf.Geklickt += () => Console.WriteLine("Log");
knopf.Klick();
knopf.Klick();

class Knopf
{
    public event Action? Geklickt;
    public void Klick() => Geklickt?.Invoke();
}`,
        expected: "Speichern\nLog\nSpeichern\nLog",
        explanation: "Beide Handler sind registriert und werden bei jedem Klick in Registrierungsreihenfolge aufgerufen."
      },
      {
        kind: "coding",
        id: "cs18-c1",
        question:
          "Setze um: Abteilung ◇──── 0..* Mitarbeiter (Aggregation). Eine Abteilung hat einen Namen und kann Mitarbeiter aufnehmen und entfernen. Ein Mitarbeiter hat Name und Personalnummer und kann ohne Abteilung existieren.",
        hints: ["Mitarbeiter werden von außen übergeben, nicht in der Abteilung erzeugt.", "Biete die Liste nur lesend an (IReadOnlyList)."],
        solution: `class Mitarbeiter
{
    public string Name { get; }
    public int Personalnummer { get; }
    public Mitarbeiter(string name, int nr) { Name = name; Personalnummer = nr; }
}

class Abteilung
{
    public string Name { get; }
    private readonly List<Mitarbeiter> mitarbeiter = new();
    public IReadOnlyList<Mitarbeiter> Mitarbeiter => mitarbeiter;

    public Abteilung(string name) { Name = name; }

    public void Aufnehmen(Mitarbeiter m)
    {
        if (!mitarbeiter.Contains(m)) mitarbeiter.Add(m);
    }

    public bool Entfernen(Mitarbeiter m) => mitarbeiter.Remove(m);
}`,
        explanation: "Bei der Aggregation entstehen die Teile außerhalb und werden nur verknüpft. Die schreibgeschützte Liste schützt die Kapselung."
      }
    ]
  }
];
