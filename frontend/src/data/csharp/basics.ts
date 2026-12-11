import { CSharpChapter } from "./types";

// Kapitel 1–7: Sprachgrundlagen. Codebeispiele nutzen Top-Level-Statements (.NET 6+),
// d. h. ohne class Program / Main – Typen (class, enum, struct) stehen am Ende.

export const basicsChapters: CSharpChapter[] = [
  {
    id: "cs-grundlagen",
    number: 1,
    title: "Programmaufbau, Variablen und Datentypen",
    examFocus: "AP1+AP2",
    summary: "Wie ein C#-Programm aufgebaut ist, welche Datentypen es gibt und wie man zwischen ihnen umwandelt.",
    examRelevance:
      "In AP1 und AP2 musst du Code lesen, Datentypen begründet auswählen und Typumwandlungen erkennen. Fehler bei int-Division und Konvertierung sind klassische Prüfungsfallen.",
    theory: [
      "C# ist eine stark und statisch typisierte, objektorientierte Sprache von Microsoft. Der Quellcode wird vom Compiler in Zwischencode (IL) übersetzt und zur Laufzeit von der .NET-Laufzeitumgebung (CLR) per JIT-Compiler in Maschinencode umgewandelt.",
      "Früher brauchte jedes Programm eine Klasse mit einer Methode static void Main() als Einstiegspunkt. Seit .NET 6 gibt es Top-Level-Statements: Du schreibst die Anweisungen direkt in Program.cs, der Compiler erzeugt Main automatisch. In Prüfungen siehst du beide Varianten.",
      "Eine Variable hat immer einen Typ, einen Namen und einen Wert. Wichtige Werttypen: int (Ganzzahl, 32 Bit), long (64 Bit), double (Gleitkommazahl, ca. 15 Stellen), decimal (exakte Dezimalzahl für Geld, Suffix m), bool (true/false), char (ein Zeichen in einfachen Anführungszeichen). string ist ein Referenztyp für Text in doppelten Anführungszeichen.",
      "Mit var lässt du den Compiler den Typ aus dem zugewiesenen Wert ableiten. Die Variable bleibt trotzdem fest typisiert: var x = 5; ist ein int und kann später keinen Text aufnehmen. Konstanten deklarierst du mit const, sie sind nicht mehr änderbar.",
      "Umwandlungen: Implizit geht es nur ohne Datenverlust (int → long, int → double). Explizit castest du mit (int)3.9 – das schneidet ab, Ergebnis 3. Text wandelst du mit int.Parse(\"42\") um (wirft bei ungültiger Eingabe eine FormatException) oder sicher mit int.TryParse(eingabe, out int zahl), das true/false zurückgibt."
    ],
    examples: [
      {
        title: "Ein vollständiges kleines Programm",
        code: `using System;

int alter = 19;
double groesse = 1.82;
decimal kontostand = 1250.50m;
bool istAzubi = true;
char anfangsbuchstabe = 'D';
string name = "Denis";
const int MaxPunkte = 100;

Console.WriteLine($"{name} ist {alter} Jahre alt.");
Console.WriteLine("Azubi: " + istAzubi);`,
        explanation:
          "Das $ vor dem String aktiviert String-Interpolation: Ausdrücke in {} werden eingesetzt. decimal-Literale brauchen das Suffix m, sonst sind sie double."
      },
      {
        title: "Benutzereingabe sicher einlesen",
        code: `Console.Write("Wie alt bist du? ");
string? eingabe = Console.ReadLine();

if (int.TryParse(eingabe, out int alter))
{
    Console.WriteLine($"In 10 Jahren bist du {alter + 10}.");
}
else
{
    Console.WriteLine("Das war keine gültige Zahl.");
}`,
        explanation:
          "Console.ReadLine() liefert immer einen string (oder null). TryParse stürzt bei falscher Eingabe nicht ab, sondern gibt false zurück – das ist in der Praxis und Prüfung die bessere Lösung als int.Parse."
      }
    ],
    keyPoints: [
      "Geldbeträge immer mit decimal, nie mit double (Rundungsfehler bei Binärbrüchen).",
      "int / int ergibt immer int – der Nachkommaanteil wird abgeschnitten (7 / 2 = 3).",
      "char: 'A' (einfache Anführungszeichen), string: \"A\" (doppelte).",
      "var ist trotzdem statisch typisiert – der Typ steht nach der Zuweisung fest.",
      "Casting (int)3.9 schneidet ab (3), es rundet nicht."
    ],
    examTraps: [
      "\"5\" + 3 ergibt \"53\" (String-Verkettung), nicht 8.",
      "0.1 + 0.2 ist bei double nicht exakt 0.3.",
      "int.Parse(\"abc\") wirft eine FormatException – Eingaben immer prüfen."
    ],
    exercises: [
      {
        kind: "choice",
        id: "cs1-q1",
        question: "Welcher Datentyp ist für einen Rechnungsbetrag in Euro am besten geeignet?",
        options: ["double", "float", "decimal", "int"],
        correct: 2,
        explanation:
          "decimal rechnet im Dezimalsystem exakt und ist für Geld gedacht. double/float speichern binär und erzeugen Rundungsfehler, int kann keine Cent-Beträge darstellen."
      },
      {
        kind: "output",
        id: "cs1-o1",
        question: "Was gibt das Programm aus?",
        code: `int a = 7;
int b = 2;
Console.WriteLine(a / b);
Console.WriteLine(a % b);`,
        expected: "3\n1",
        explanation: "7 / 2 ist eine Ganzzahldivision → 3. Der Modulo-Operator % liefert den Rest: 7 = 3 · 2 + 1 → 1."
      },
      {
        kind: "output",
        id: "cs1-o2",
        question: "Was gibt das Programm aus?",
        code: `string s = "5";
int x = 3;
Console.WriteLine(s + x);
Console.WriteLine(int.Parse(s) + x);`,
        expected: "53\n8",
        explanation:
          "Ist ein Operand ein string, bedeutet + Verkettung → \"53\". Nach int.Parse ist s eine Zahl, also 5 + 3 = 8."
      },
      {
        kind: "choice",
        id: "cs1-q2",
        question: "Welchen Wert hat x nach: int x = (int)9.99;",
        options: ["10", "9", "9.99", "Kompilierfehler"],
        correct: 1,
        explanation: "Ein expliziter Cast von double nach int schneidet die Nachkommastellen ab. Es wird nicht gerundet."
      },
      {
        kind: "choice",
        id: "cs1-q3",
        question: "Was passiert bei int.TryParse(\"zwölf\", out int zahl)?",
        options: [
          "Es wird eine FormatException geworfen",
          "Die Methode gibt false zurück und zahl ist 0",
          "zahl bekommt den Wert 12",
          "Das Programm kompiliert nicht"
        ],
        correct: 1,
        explanation: "TryParse wirft keine Exception. Bei ungültiger Eingabe liefert es false und setzt den out-Parameter auf den Standardwert 0."
      },
      {
        kind: "gap",
        id: "cs1-g1",
        question: "Ergänze den Datentyp, damit die Zeile kompiliert:",
        code: `___ preis = 19.99m;`,
        answers: ["decimal", "var"],
        explanation: "Das Suffix m kennzeichnet ein decimal-Literal. Auch var funktioniert, weil der Typ dann aus dem Literal abgeleitet wird."
      },
      {
        kind: "gap",
        id: "cs1-g2",
        question: "Ergänze die Methode, die einen Text sicher in eine Zahl umwandelt:",
        code: `if (int.___(eingabe, out int menge))
{
    Console.WriteLine(menge * 2);
}`,
        answers: ["TryParse"],
        explanation: "int.TryParse(string, out int) liefert true bei Erfolg und schreibt das Ergebnis in den out-Parameter."
      },
      {
        kind: "coding",
        id: "cs1-c1",
        question:
          "Schreibe ein Programm, das zwei Zahlen von der Konsole einliest und Summe, Differenz, Produkt und den ganzzahligen Quotienten ausgibt. Ungültige Eingaben sollen abgefangen werden.",
        hints: ["Nutze int.TryParse für beide Eingaben.", "Prüfe vor der Division, ob die zweite Zahl 0 ist."],
        solution: `Console.Write("Zahl 1: ");
bool ok1 = int.TryParse(Console.ReadLine(), out int a);
Console.Write("Zahl 2: ");
bool ok2 = int.TryParse(Console.ReadLine(), out int b);

if (!ok1 || !ok2)
{
    Console.WriteLine("Bitte nur ganze Zahlen eingeben.");
    return;
}

Console.WriteLine($"Summe: {a + b}");
Console.WriteLine($"Differenz: {a - b}");
Console.WriteLine($"Produkt: {a * b}");

if (b != 0)
    Console.WriteLine($"Quotient: {a / b} Rest {a % b}");
else
    Console.WriteLine("Division durch 0 ist nicht erlaubt.");`,
        explanation: "Eingabeprüfung, Ganzzahldivision mit Rest und Schutz vor Division durch 0 sind genau die Punkte, auf die Prüfer achten."
      }
    ]
  },
  {
    id: "cs-operatoren",
    number: 2,
    title: "Operatoren und Ausdrücke",
    examFocus: "AP1+AP2",
    summary: "Arithmetik, Vergleich, Logik, Inkrement und Operator-Rangfolge.",
    examRelevance:
      "Code-Trace-Aufgaben (\"Welchen Wert hat x am Ende?\") bauen fast immer auf Inkrement-Operatoren, Modulo und logischen Ausdrücken auf.",
    theory: [
      "Arithmetische Operatoren: + - * / und % (Modulo, Rest der Division). Modulo brauchst du ständig: gerade Zahl prüfen (x % 2 == 0), jede n-te Wiederholung, Ziffern zerlegen (x % 10 liefert die letzte Ziffer).",
      "Vergleichsoperatoren liefern bool: == (gleich), != (ungleich), <, >, <=, >=. Achtung: = ist die Zuweisung, == der Vergleich.",
      "Logische Operatoren: && (UND), || (ODER), ! (NICHT). && und || werten kurzschließend aus: Ist bei && die linke Seite false, wird die rechte gar nicht mehr ausgewertet. So schützt man z. B. vor null: if (name != null && name.Length > 3).",
      "Inkrement/Dekrement: i++ (Postfix) liefert erst den alten Wert und erhöht dann. ++i (Präfix) erhöht zuerst und liefert dann den neuen Wert. Als alleinstehende Anweisung (i++;) gibt es keinen Unterschied.",
      "Zusammengesetzte Zuweisung: x += 5 entspricht x = x + 5 (analog -=, *=, /=, %=). Rangfolge: Klammern vor * / % vor + - vor Vergleichen vor && vor ||. Im Zweifel Klammern setzen – das ist auch lesbarer."
    ],
    examples: [
      {
        title: "Modulo in der Praxis",
        code: `int zahl = 4711;

bool gerade = zahl % 2 == 0;
int letzteZiffer = zahl % 10;
int ohneLetzteZiffer = zahl / 10;

Console.WriteLine(gerade);           // False
Console.WriteLine(letzteZiffer);     // 1
Console.WriteLine(ohneLetzteZiffer); // 471`,
        explanation: "Mit % 10 und / 10 lassen sich Zahlen Ziffer für Ziffer zerlegen – typisch für Quersummen-Aufgaben."
      },
      {
        title: "Kurzschlussauswertung",
        code: `string? benutzer = null;

// Sicher: rechte Seite wird nicht ausgewertet, wenn benutzer null ist
if (benutzer != null && benutzer.Length > 0)
{
    Console.WriteLine("Angemeldet");
}

bool istAdmin = false;
bool istModerator = true;
Console.WriteLine(istAdmin || istModerator); // True`,
        explanation: "Ohne Kurzschlussauswertung würde benutzer.Length eine NullReferenceException auslösen."
      }
    ],
    keyPoints: [
      "x % 2 == 0 prüft auf gerade Zahl.",
      "i++ liefert den alten Wert, ++i den neuen.",
      "&& und || werten von links nach rechts und brechen früh ab.",
      "Punkt- vor Strichrechnung: 2 + 3 * 4 = 14."
    ],
    examTraps: [
      "if (x = 5) ist in C# ein Kompilierfehler, weil eine Zuweisung kein bool ist.",
      "Bei a++ + ++a ändern sich Werte mitten im Ausdruck – Schritt für Schritt mitschreiben.",
      "Bool-Werte werden mit Console.WriteLine als True/False (großgeschrieben) ausgegeben."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs2-o1",
        question: "Was gibt das Programm aus?",
        code: `int i = 5;
int a = i++;
int b = ++i;
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(i);`,
        expected: "5\n7\n7",
        explanation: "a = i++ → a bekommt 5, danach ist i = 6. b = ++i → i wird 7, b bekommt 7. i ist am Ende 7."
      },
      {
        kind: "output",
        id: "cs2-o2",
        question: "Was gibt das Programm aus?",
        code: `int x = 10;
x += 5;
x *= 2;
x %= 7;
Console.WriteLine(x);`,
        expected: "2",
        explanation: "10 + 5 = 15, 15 · 2 = 30, 30 % 7 = 2 (denn 4 · 7 = 28, Rest 2)."
      },
      {
        kind: "choice",
        id: "cs2-q1",
        question: "Welchen Wert hat: 2 + 3 * 4 - 6 / 2",
        options: ["7", "11", "17", "14"],
        correct: 1,
        explanation: "Punkt vor Strich: 3 * 4 = 12, 6 / 2 = 3, also 2 + 12 - 3 = 11."
      },
      {
        kind: "choice",
        id: "cs2-q2",
        question: "Welcher Ausdruck ist true, wenn x zwischen 1 und 10 liegt (beide eingeschlossen)?",
        options: ["x >= 1 || x <= 10", "x > 1 && x < 10", "x >= 1 && x <= 10", "!(x < 1) || x > 10"],
        correct: 2,
        explanation: "Beide Bedingungen müssen gleichzeitig gelten, also &&. Mit || wäre jede Zahl gültig."
      },
      {
        kind: "choice",
        id: "cs2-q3",
        question: "Was ist der Vorteil der Kurzschlussauswertung bei &&?",
        options: [
          "Der Code wird kompiliert schneller",
          "Die rechte Seite wird nur ausgewertet, wenn die linke true ist",
          "Beide Seiten werden parallel ausgewertet",
          "Es werden automatisch Exceptions abgefangen"
        ],
        correct: 1,
        explanation: "Ist die linke Seite von && false, steht das Ergebnis fest. Die rechte Seite wird übersprungen – nützlich für null-Prüfungen."
      },
      {
        kind: "gap",
        id: "cs2-g1",
        question: "Ergänze den Operator, damit geprüft wird, ob zahl durch 3 teilbar ist:",
        code: `bool teilbar = zahl ___ 3 == 0;`,
        answers: ["%"],
        explanation: "Der Modulo-Operator liefert den Rest. Ist der Rest 0, ist die Zahl teilbar."
      },
      {
        kind: "coding",
        id: "cs2-c1",
        question: "Berechne die Quersumme einer positiven Ganzzahl (z. B. 4711 → 13) nur mit Modulo und Division.",
        hints: ["zahl % 10 liefert die letzte Ziffer.", "zahl /= 10 entfernt die letzte Ziffer.", "Wiederhole, bis zahl 0 ist."],
        solution: `int zahl = 4711;
int quersumme = 0;

while (zahl > 0)
{
    quersumme += zahl % 10;
    zahl /= 10;
}

Console.WriteLine(quersumme); // 13`,
        explanation: "Klassische Prüfungsaufgabe: Ziffern mit % 10 abtrennen und mit / 10 kürzen."
      }
    ]
  },
  {
    id: "cs-verzweigungen",
    number: 3,
    title: "Verzweigungen: if, switch und Bedingungsoperator",
    examFocus: "AP1+AP2",
    summary: "Programmfluss mit Bedingungen steuern – inkl. switch-Ausdrücken und Struktogramm-Bezug.",
    examRelevance:
      "In AP1 setzt du Struktogramme/Pseudocode in Verzweigungen um, in AP2 prüfst du Geschäftsregeln (Rabatte, Notenschlüssel, Versandkosten) mit if/else-Ketten.",
    theory: [
      "if (Bedingung) { ... } else { ... } führt je nach bool-Wert einen von zwei Blöcken aus. Mit else if verkettest du mehrere Bedingungen – die erste wahre gewinnt, die restlichen werden übersprungen. Deshalb ist die Reihenfolge bei Bereichsprüfungen entscheidend.",
      "switch vergleicht einen Wert mit mehreren konstanten Fällen (case). In C# muss jeder case mit break, return oder throw enden – ein unbeabsichtigtes Durchfallen wie in C/Java ist verboten. Mehrere case-Labels dürfen aber direkt untereinander stehen und sich einen Block teilen. default greift, wenn kein Fall passt.",
      "Moderne switch-Ausdrücke (C# 8+) liefern direkt einen Wert: string text = note switch { 1 => \"sehr gut\", 2 => \"gut\", _ => \"sonstiges\" }; Der Unterstrich _ ist der Standardfall. Mit Mustern wie >= 90 lassen sich auch Bereiche abbilden.",
      "Der Bedingungsoperator (ternärer Operator) ist eine Kurzform für einfache if/else-Zuweisungen: string status = alter >= 18 ? \"volljährig\" : \"minderjährig\";",
      "Struktogramm (Nassi-Shneiderman): Eine Verzweigung ist ein Dreieck mit Bedingung, links \"ja\", rechts \"nein\". Eine Mehrfachauswahl entspricht switch. Im Programmablaufplan (PAP) ist die Verzweigung eine Raute."
    ],
    examples: [
      {
        title: "IHK-Notenschlüssel mit else-if-Kette",
        code: `int punkte = 85;
string note;

if (punkte >= 92) note = "sehr gut";
else if (punkte >= 81) note = "gut";
else if (punkte >= 67) note = "befriedigend";
else if (punkte >= 50) note = "ausreichend";
else if (punkte >= 30) note = "mangelhaft";
else note = "ungenügend";

Console.WriteLine(note); // gut`,
        explanation: "Weil von oben nach unten geprüft wird, reicht jeweils die Untergrenze. Würde man mit >= 50 anfangen, wären alle Noten ab 50 \"ausreichend\"."
      },
      {
        title: "switch-Anweisung und switch-Ausdruck",
        code: `int tag = 6;

switch (tag)
{
    case 6:
    case 7:
        Console.WriteLine("Wochenende");
        break;
    default:
        Console.WriteLine("Werktag");
        break;
}

decimal versand = 3500m switch
{
    >= 5000m => 0m,
    >= 1000m => 4.90m,
    _ => 9.90m
};
Console.WriteLine(versand); // 4,90 (deutsche Kultur) bzw. 4.90`,
        explanation: "case 6 und case 7 teilen sich einen Block. Der switch-Ausdruck mit relationalen Mustern ersetzt eine else-if-Kette elegant."
      }
    ],
    keyPoints: [
      "Bei else-if-Ketten gewinnt die erste wahre Bedingung.",
      "In C# kein implizites Durchfallen im switch – jeder case endet mit break/return.",
      "_ ist der Standardfall im switch-Ausdruck, default in der switch-Anweisung.",
      "Ternär: Bedingung ? WertWennTrue : WertWennFalse"
    ],
    examTraps: [
      "Falsche Reihenfolge bei Bereichsprüfungen führt zu falschen Ergebnissen.",
      "Ein Semikolon direkt nach if (x > 5); beendet die Anweisung – der Block danach läuft immer.",
      "Strings vergleichst du in C# mit == inhaltlich (anders als in Java)."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs3-o1",
        question: "Was gibt das Programm aus?",
        code: `int punkte = 67;
string note;
if (punkte >= 92) note = "sehr gut";
else if (punkte >= 81) note = "gut";
else if (punkte >= 67) note = "befriedigend";
else if (punkte >= 50) note = "ausreichend";
else note = "mangelhaft";
Console.WriteLine(note);`,
        expected: "befriedigend",
        explanation: "67 ist nicht >= 92 und nicht >= 81, aber >= 67 → \"befriedigend\"."
      },
      {
        kind: "output",
        id: "cs3-o2",
        question: "Was gibt das Programm aus?",
        code: `int menge = 12;
decimal rabatt = menge >= 10 ? 0.1m : 0m;
string text = rabatt > 0 ? "Rabatt" : "Kein Rabatt";
Console.WriteLine(text);`,
        expected: "Rabatt",
        explanation: "12 >= 10 → rabatt = 0.1, das ist > 0 → \"Rabatt\"."
      },
      {
        kind: "choice",
        id: "cs3-q1",
        question: "Was passiert in C#, wenn ein case-Block im switch kein break hat und Code enthält?",
        options: [
          "Der nächste case wird zusätzlich ausgeführt",
          "Es gibt einen Kompilierfehler",
          "Das Programm stürzt zur Laufzeit ab",
          "Der default-Fall wird ausgeführt"
        ],
        correct: 1,
        explanation: "C# verbietet implizites Durchfallen (Fehler CS0163). Jeder nicht-leere case muss mit break, return, throw oder goto enden."
      },
      {
        kind: "choice",
        id: "cs3-q2",
        question: "Welches Symbol steht im Programmablaufplan (PAP) für eine Verzweigung?",
        options: ["Rechteck", "Raute", "Oval", "Parallelogramm"],
        correct: 1,
        explanation: "Raute = Verzweigung, Rechteck = Anweisung, Oval = Start/Ende, Parallelogramm = Ein-/Ausgabe."
      },
      {
        kind: "gap",
        id: "cs3-g1",
        question: "Ergänze das Zeichen für den Standardfall im switch-Ausdruck:",
        code: `string tag = nummer switch
{
    1 => "Montag",
    2 => "Dienstag",
    ___ => "unbekannt"
};`,
        answers: ["_"],
        explanation: "Das Verwerfungsmuster _ passt auf jeden Wert und ist damit der Standardfall."
      },
      {
        kind: "coding",
        id: "cs3-c1",
        question:
          "Ein Onlineshop berechnet Versandkosten: unter 50 € kosten 5,90 €, ab 50 € 2,90 €, ab 100 € ist der Versand kostenlos. Mitglieder zahlen nie Versand. Schreibe eine Methode decimal Versandkosten(decimal warenwert, bool istMitglied).",
        hints: ["Prüfe istMitglied zuerst.", "Bereiche von oben (>= 100) nach unten prüfen."],
        solution: `static decimal Versandkosten(decimal warenwert, bool istMitglied)
{
    if (istMitglied) return 0m;
    if (warenwert >= 100m) return 0m;
    if (warenwert >= 50m) return 2.90m;
    return 5.90m;
}

Console.WriteLine(Versandkosten(120m, false)); // 0
Console.WriteLine(Versandkosten(75m, false));  // 2,90
Console.WriteLine(Versandkosten(20m, true));   // 0`,
        explanation: "Frühe returns (Guard Clauses) machen die Regel gut lesbar. Grenzwerte 50 und 100 solltest du später gezielt testen."
      }
    ]
  },
  {
    id: "cs-schleifen",
    number: 4,
    title: "Schleifen: for, while, do-while, foreach",
    examFocus: "AP1+AP2",
    summary: "Wiederholungen mit Zähl-, kopf- und fußgesteuerten Schleifen sowie break und continue.",
    examRelevance:
      "Schleifen sind Kern jeder Algorithmusaufgabe. Du musst Schleifendurchläufe per Schreibtischtest (Trace-Tabelle) nachvollziehen und die passende Schleifenart begründen.",
    theory: [
      "for-Schleife (Zählschleife): for (Initialisierung; Bedingung; Schritt). Ideal, wenn die Anzahl der Durchläufe bekannt ist, z. B. über alle Indizes eines Arrays.",
      "while-Schleife (kopfgesteuert): Die Bedingung wird vor jedem Durchlauf geprüft. Ist sie anfangs false, läuft die Schleife nie. Geeignet, wenn die Anzahl unbekannt ist (z. B. bis der Nutzer \"exit\" eingibt).",
      "do-while-Schleife (fußgesteuert): Der Rumpf läuft mindestens einmal, die Bedingung wird danach geprüft. Typisch für Menüs und Eingabeprüfung (\"so lange fragen, bis gültig\").",
      "foreach durchläuft jedes Element einer Sammlung (Array, List). Du brauchst keinen Index, kannst die Sammlung in der Schleife aber nicht verändern (keine Elemente hinzufügen/entfernen).",
      "break beendet die Schleife sofort, continue springt zum nächsten Durchlauf. Eine Endlosschleife entsteht, wenn sich die Bedingung nie ändert – z. B. wenn man vergisst, den Zähler zu erhöhen. Im Struktogramm gibt es eigene Symbole für kopf- und fußgesteuerte Schleifen."
    ],
    examples: [
      {
        title: "Die vier Schleifenarten",
        code: `// for: bekannte Anzahl
for (int i = 1; i <= 3; i++)
    Console.WriteLine($"Runde {i}");

// while: unbekannte Anzahl
int kapital = 1000;
int jahre = 0;
while (kapital < 2000)
{
    kapital += kapital * 10 / 100;
    jahre++;
}
Console.WriteLine($"Verdoppelt nach {jahre} Jahren");

// do-while: mindestens einmal
string? eingabe;
do
{
    Console.Write("Weiter? (j/n) ");
    eingabe = Console.ReadLine();
} while (eingabe != "j" && eingabe != "n");

// foreach: jedes Element
string[] namen = { "Ada", "Linus", "Grace" };
foreach (string name in namen)
    Console.WriteLine(name);`,
        explanation: "Die Wahl der Schleife ist eine typische Begründungsfrage: Anzahl bekannt → for, mindestens einmal → do-while, Sammlung durchlaufen → foreach."
      },
      {
        title: "Verschachtelte Schleifen: Einmaleins",
        code: `for (int zeile = 1; zeile <= 3; zeile++)
{
    for (int spalte = 1; spalte <= 3; spalte++)
    {
        Console.Write($"{zeile * spalte,4}");
    }
    Console.WriteLine();
}
//    1   2   3
//    2   4   6
//    3   6   9`,
        explanation: "Die innere Schleife läuft bei jedem Durchlauf der äußeren komplett durch: 3 · 3 = 9 Ausgaben. ,4 richtet rechtsbündig auf 4 Zeichen aus."
      }
    ],
    keyPoints: [
      "for: Anzahl bekannt. while: kopfgesteuert, evtl. 0 Durchläufe. do-while: mindestens 1 Durchlauf.",
      "foreach: lesend über alle Elemente, ohne Index.",
      "break verlässt die Schleife, continue überspringt den Rest des Durchlaufs.",
      "Schreibtischtest: Variablen in einer Tabelle pro Durchlauf mitschreiben."
    ],
    examTraps: [
      "Off-by-one: i <= array.Length greift auf einen Index zu viel zu.",
      "Vergessene Zählererhöhung in while → Endlosschleife.",
      "Innerhalb von foreach darf die Liste nicht verändert werden (InvalidOperationException)."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs4-o1",
        question: "Was gibt das Programm aus?",
        code: `int summe = 0;
for (int i = 1; i <= 5; i++)
{
    summe += i;
}
Console.WriteLine(summe);`,
        expected: "15",
        explanation: "1 + 2 + 3 + 4 + 5 = 15."
      },
      {
        kind: "output",
        id: "cs4-o2",
        question: "Was gibt das Programm aus? (eine Zeile)",
        code: `for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 0) continue;
    if (i > 7) break;
    Console.Write(i);
}`,
        expected: "1357",
        explanation: "Gerade Zahlen werden mit continue übersprungen. Bei i = 9 greift break. Ausgegeben werden 1, 3, 5, 7 ohne Leerzeichen."
      },
      {
        kind: "output",
        id: "cs4-o3",
        question: "Was gibt das Programm aus? (eine Zeile, Leerzeichen zwischen den Zahlen)",
        code: `int n = 10;
while (n > 1)
{
    n = n / 2;
    Console.Write(n + " ");
}`,
        expected: "5 2 1",
        explanation: "10/2 = 5, 5/2 = 2 (Ganzzahl), 2/2 = 1. Danach ist n > 1 false."
      },
      {
        kind: "choice",
        id: "cs4-q1",
        question: "Welche Schleife eignet sich am besten, um eine Eingabe so lange abzufragen, bis sie gültig ist?",
        options: ["for", "foreach", "do-while", "Keine – dafür nimmt man if"],
        correct: 2,
        explanation: "Die Eingabe muss mindestens einmal abgefragt werden – genau das garantiert die fußgesteuerte do-while-Schleife."
      },
      {
        kind: "choice",
        id: "cs4-q2",
        question: "Wie oft wird \"X\" ausgegeben?",
        code: `for (int i = 0; i < 4; i++)
    for (int j = i; j < 4; j++)
        Console.Write("X");`,
        options: ["4", "8", "10", "16"],
        correct: 2,
        explanation: "i=0: 4-mal, i=1: 3-mal, i=2: 2-mal, i=3: 1-mal → 4 + 3 + 2 + 1 = 10."
      },
      {
        kind: "gap",
        id: "cs4-g1",
        question: "Ergänze das Schlüsselwort, um jedes Element der Liste zu durchlaufen:",
        code: `___ (var produkt in warenkorb)
{
    Console.WriteLine(produkt);
}`,
        answers: ["foreach"],
        explanation: "foreach (Typ name in Sammlung) durchläuft alle Elemente."
      },
      {
        kind: "coding",
        id: "cs4-c1",
        question: "Gib alle Zahlen von 1 bis 30 aus. Bei Vielfachen von 3 gib \"Fizz\", bei Vielfachen von 5 \"Buzz\" und bei Vielfachen von 3 und 5 \"FizzBuzz\" aus.",
        hints: ["Prüfe den Fall \"durch 15 teilbar\" zuerst.", "Nutze %."],
        solution: `for (int i = 1; i <= 30; i++)
{
    if (i % 15 == 0) Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0) Console.WriteLine("Fizz");
    else if (i % 5 == 0) Console.WriteLine("Buzz");
    else Console.WriteLine(i);
}`,
        explanation: "Klassiker aus Bewerbungsgesprächen: Wer % 3 zuerst prüft, gibt bei 15 nur \"Fizz\" aus."
      }
    ]
  },
  {
    id: "cs-arrays",
    number: 5,
    title: "Arrays: ein- und mehrdimensional",
    examFocus: "AP1+AP2",
    summary: "Feste Datenreihen speichern, durchlaufen und auswerten.",
    examRelevance:
      "Fast jede Algorithmusaufgabe arbeitet auf Arrays: Summe, Durchschnitt, Maximum, Suchen, Sortieren. Indexfehler sind die häufigste Fehlerquelle.",
    theory: [
      "Ein Array speichert eine feste Anzahl von Elementen desselben Typs. Die Größe wird beim Anlegen festgelegt und kann danach nicht mehr geändert werden: int[] zahlen = new int[5]; oder direkt mit Werten: int[] zahlen = { 3, 7, 1 };",
      "Der Index beginnt bei 0. Das letzte Element hat den Index Length - 1. Ein Zugriff außerhalb wirft eine IndexOutOfRangeException.",
      "Neu angelegte Arrays sind mit Standardwerten gefüllt: 0 bei Zahlen, false bei bool, null bei Referenztypen wie string.",
      "Mehrdimensionale Arrays: int[,] matrix = new int[3, 4]; hat 3 Zeilen und 4 Spalten. Zugriff mit matrix[zeile, spalte], Größen mit GetLength(0) und GetLength(1). Daneben gibt es Jagged Arrays (int[][]), also Arrays von Arrays mit unterschiedlich langen Zeilen.",
      "Arrays sind Referenztypen: int[] b = a; kopiert nur die Referenz, beide Variablen zeigen auf dasselbe Array. Eine echte Kopie erzeugst du mit (int[])a.Clone() oder Array.Copy. Hilfreich: Array.Sort(arr), Array.Reverse(arr), Array.IndexOf(arr, wert)."
    ],
    examples: [
      {
        title: "Auswertung eines Arrays",
        code: `int[] temperaturen = { 12, 17, 9, 21, 15 };

int summe = 0;
int max = temperaturen[0];

for (int i = 0; i < temperaturen.Length; i++)
{
    summe += temperaturen[i];
    if (temperaturen[i] > max) max = temperaturen[i];
}

double schnitt = (double)summe / temperaturen.Length;
Console.WriteLine($"Summe {summe}, Max {max}, Schnitt {schnitt}");
// Summe 74, Max 21, Schnitt 14,8`,
        explanation: "Der Cast (double)summe verhindert die Ganzzahldivision. Das Maximum startet mit dem ersten Element, nicht mit 0 – sonst scheitert es bei lauter negativen Werten."
      },
      {
        title: "Zweidimensionales Array: Sitzplan",
        code: `bool[,] belegt = new bool[3, 4]; // 3 Reihen, 4 Plätze
belegt[0, 1] = true;
belegt[2, 3] = true;

int frei = 0;
for (int reihe = 0; reihe < belegt.GetLength(0); reihe++)
    for (int platz = 0; platz < belegt.GetLength(1); platz++)
        if (!belegt[reihe, platz]) frei++;

Console.WriteLine($"Freie Plätze: {frei}"); // 10`,
        explanation: "GetLength(0) liefert die Zeilen, GetLength(1) die Spalten. Length wäre hier 12 (alle Elemente)."
      }
    ],
    keyPoints: [
      "Index von 0 bis Length - 1.",
      "Größe ist fest – für dynamische Listen List<T> verwenden.",
      "Standardwerte: 0, false, null.",
      "Zuweisung kopiert nur die Referenz, nicht den Inhalt."
    ],
    examTraps: [
      "for (int i = 0; i <= arr.Length; i++) → IndexOutOfRangeException im letzten Durchlauf.",
      "Maximum mit 0 initialisieren ist falsch bei negativen Werten.",
      "Bei int[,] ist Length die Gesamtzahl der Elemente, nicht die Zeilenanzahl."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs5-o1",
        question: "Was gibt das Programm aus?",
        code: `int[] zahlen = { 4, 8, 15, 16, 23, 42 };
Console.WriteLine(zahlen.Length);
Console.WriteLine(zahlen[2]);
Console.WriteLine(zahlen[zahlen.Length - 1]);`,
        expected: "6\n15\n42",
        explanation: "6 Elemente. Index 2 ist das dritte Element (15). Index Length - 1 = 5 ist das letzte (42)."
      },
      {
        kind: "output",
        id: "cs5-o2",
        question: "Was gibt das Programm aus?",
        code: `int[] a = { 1, 2, 3 };
int[] b = a;
b[0] = 99;
Console.WriteLine(a[0]);`,
        expected: "99",
        explanation: "b = a kopiert nur die Referenz. a und b zeigen auf dasselbe Array, deshalb ändert b[0] auch a[0]."
      },
      {
        kind: "choice",
        id: "cs5-q1",
        question: "Welchen Wert hat namen[1] nach: string[] namen = new string[3];",
        options: ["\"\" (leerer String)", "null", "0", "Kompilierfehler"],
        correct: 1,
        explanation: "string ist ein Referenztyp. Neue Arrays von Referenztypen sind mit null gefüllt."
      },
      {
        kind: "choice",
        id: "cs5-q2",
        question: "int[,] m = new int[4, 6]; Was liefert m.GetLength(1)?",
        options: ["4", "6", "24", "2"],
        correct: 1,
        explanation: "GetLength(1) ist die Größe der zweiten Dimension (Spalten) = 6. m.Length wäre 24."
      },
      {
        kind: "gap",
        id: "cs5-g1",
        question: "Ergänze die Schleifenbedingung, damit alle Elemente ohne Fehler durchlaufen werden:",
        code: `for (int i = 0; i ___ werte.Length; i++)
    Console.WriteLine(werte[i]);`,
        answers: ["<"],
        explanation: "Der letzte gültige Index ist Length - 1, deshalb i < Length (nicht <=)."
      },
      {
        kind: "coding",
        id: "cs5-c1",
        question: "Schreibe eine Methode, die ein int-Array umdreht (erstes Element mit letztem tauschen usw.), ohne Array.Reverse zu verwenden.",
        hints: ["Zwei Indizes: links = 0, rechts = Length - 1.", "Tausche mit einer Hilfsvariablen und laufe, solange links < rechts."],
        solution: `static void Umdrehen(int[] arr)
{
    int links = 0;
    int rechts = arr.Length - 1;
    while (links < rechts)
    {
        int tmp = arr[links];
        arr[links] = arr[rechts];
        arr[rechts] = tmp;
        links++;
        rechts--;
    }
}

int[] zahlen = { 1, 2, 3, 4, 5 };
Umdrehen(zahlen);
Console.WriteLine(string.Join(", ", zahlen)); // 5, 4, 3, 2, 1`,
        explanation: "Das Tauschen mit Hilfsvariable (Dreieckstausch) ist Grundlage vieler Sortieralgorithmen. Da Arrays Referenztypen sind, wirkt die Änderung außerhalb der Methode."
      }
    ]
  },
  {
    id: "cs-methoden",
    number: 6,
    title: "Methoden, Parameter und Rekursion",
    examFocus: "AP1+AP2",
    summary: "Code strukturieren mit Methoden, Rückgabewerten, Überladung, ref/out und Rekursion.",
    examRelevance:
      "In AP2 sollst du Methoden mit sinnvoller Signatur entwerfen und Wert- vs. Referenzübergabe erklären. Rekursion (Fakultät, Fibonacci) kommt regelmäßig vor.",
    theory: [
      "Eine Methode hat eine Signatur aus Zugriffsmodifizierer, ggf. static, Rückgabetyp, Name und Parameterliste: public static int Addiere(int a, int b). void bedeutet: keine Rückgabe. Mit return wird ein Wert zurückgegeben und die Methode beendet.",
      "Parameter werden standardmäßig als Wert übergeben (Call by Value): Die Methode bekommt eine Kopie. Bei Werttypen (int, double, struct) wirkt eine Änderung also nicht nach außen. Bei Referenztypen (Arrays, Objekte) wird die Referenz kopiert – Änderungen am Objekt sind außen sichtbar, eine neue Zuweisung des Parameters nicht.",
      "ref übergibt die Variable selbst (Call by Reference) – sie muss vorher initialisiert sein. out ist ähnlich, aber die Methode muss den Wert setzen; so lassen sich mehrere Ergebnisse zurückgeben (wie bei TryParse).",
      "Überladung: Mehrere Methoden dürfen gleich heißen, wenn sich ihre Parameterlisten unterscheiden (Anzahl oder Typen). Der Rückgabetyp allein reicht nicht. Optionale Parameter haben Standardwerte: void Gruss(string name = \"Gast\").",
      "Rekursion: Eine Methode ruft sich selbst auf. Sie braucht immer eine Abbruchbedingung (Basisfall), sonst gibt es eine StackOverflowException. Jeder Aufruf belegt Platz auf dem Stack."
    ],
    examples: [
      {
        title: "Methoden mit Rückgabe, Überladung und optionalem Parameter",
        code: `Console.WriteLine(Preise.Brutto(100m));        // 119,00
Console.WriteLine(Preise.Brutto(100m, 0.07m)); // 107,00
Console.WriteLine(Preise.Max(3, 9, 4));        // 9

static class Preise
{
    public static decimal Brutto(decimal netto, decimal steuersatz = 0.19m)
    {
        return netto * (1 + steuersatz);
    }

    public static int Max(int a, int b) => a > b ? a : b;
    public static int Max(int a, int b, int c) => Max(Max(a, b), c);
}`,
        explanation: "=> ist die Kurzschreibweise (Expression Body) für Methoden mit nur einem Ausdruck. Max ist überladen: einmal mit zwei, einmal mit drei Parametern. Überladen geht nur bei Methoden einer Klasse – lokale Funktionen in Top-Level-Statements dürfen nicht gleich heißen."
      },
      {
        title: "Rekursion: Fakultät",
        code: `static long Fakultaet(int n)
{
    if (n <= 1) return 1;            // Basisfall
    return n * Fakultaet(n - 1);     // rekursiver Aufruf
}

Console.WriteLine(Fakultaet(5)); // 120
// 5 * 4 * 3 * 2 * 1`,
        explanation: "Fakultaet(5) → 5 * Fakultaet(4) → … → 2 * Fakultaet(1) = 2 * 1. Danach werden die Ergebnisse auf dem Rückweg multipliziert."
      }
    ],
    keyPoints: [
      "void = kein Rückgabewert.",
      "Standard ist Call by Value; ref/out für Call by Reference.",
      "Überladung: gleicher Name, unterschiedliche Parameterliste.",
      "Rekursion braucht einen Basisfall."
    ],
    examTraps: [
      "Nur der Rückgabetyp unterscheidet sich → keine gültige Überladung.",
      "Eine Methode mit Rückgabetyp int muss auf jedem Pfad return liefern.",
      "Rekursion ohne Basisfall → StackOverflowException."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs6-o1",
        question: "Was gibt das Programm aus?",
        code: `static void Verdoppeln(int x) { x = x * 2; }
static void VerdoppelnRef(ref int x) { x = x * 2; }

int zahl = 5;
Verdoppeln(zahl);
Console.WriteLine(zahl);
VerdoppelnRef(ref zahl);
Console.WriteLine(zahl);`,
        expected: "5\n10",
        explanation: "Verdoppeln bekommt eine Kopie, zahl bleibt 5. Mit ref wird die Variable selbst verändert → 10."
      },
      {
        kind: "output",
        id: "cs6-o2",
        question: "Was gibt das Programm aus?",
        code: `static int F(int n)
{
    if (n == 0) return 0;
    return n + F(n - 1);
}
Console.WriteLine(F(4));`,
        expected: "10",
        explanation: "F(4) = 4 + F(3) = 4 + 3 + F(2) = 4 + 3 + 2 + 1 + F(0) = 10."
      },
      {
        kind: "choice",
        id: "cs6-q1",
        question: "Welche Methoden-Paare sind eine gültige Überladung?",
        options: [
          "int Rechne(int a) und double Rechne(int a)",
          "void Drucke(string s) und void Drucke(string text)",
          "int Summe(int a, int b) und int Summe(int a, int b, int c)",
          "void Log() und static void Log()"
        ],
        correct: 2,
        explanation: "Überladungen müssen sich in der Parameterliste unterscheiden (Anzahl oder Typen). Rückgabetyp, Parameternamen oder static reichen nicht."
      },
      {
        kind: "choice",
        id: "cs6-q2",
        question: "Was ist der Unterschied zwischen ref und out?",
        options: [
          "Es gibt keinen Unterschied",
          "ref-Variablen müssen vorher initialisiert sein, out-Parameter muss die Methode setzen",
          "out funktioniert nur mit Strings",
          "ref ist nur für Referenztypen erlaubt"
        ],
        correct: 1,
        explanation: "Bei ref liest die Methode den vorhandenen Wert. Bei out muss sie einen Wert zuweisen, bevor sie endet – ideal für zusätzliche Rückgabewerte."
      },
      {
        kind: "gap",
        id: "cs6-g1",
        question: "Ergänze den Rückgabetyp einer Methode, die nichts zurückgibt:",
        code: `static ___ Begruessen(string name)
{
    Console.WriteLine($"Hallo {name}!");
}`,
        answers: ["void"],
        explanation: "void kennzeichnet Methoden ohne Rückgabewert."
      },
      {
        kind: "coding",
        id: "cs6-c1",
        question: "Schreibe eine rekursive Methode int Fibonacci(int n) (0, 1, 1, 2, 3, 5, 8, …) und anschließend eine iterative Variante. Erkläre, welche schneller ist.",
        hints: ["Basisfälle: n = 0 → 0, n = 1 → 1.", "Iterativ: zwei Variablen für die letzten beiden Werte."],
        solution: `static int FibRekursiv(int n)
{
    if (n <= 1) return n;
    return FibRekursiv(n - 1) + FibRekursiv(n - 2);
}

static int FibIterativ(int n)
{
    int a = 0, b = 1;
    for (int i = 0; i < n; i++)
    {
        int neu = a + b;
        a = b;
        b = neu;
    }
    return a;
}

Console.WriteLine(FibRekursiv(10)); // 55
Console.WriteLine(FibIterativ(10)); // 55`,
        explanation: "Die naive Rekursion berechnet Werte mehrfach (exponentielle Laufzeit O(2^n)). Die iterative Variante ist O(n) und braucht keinen zusätzlichen Stack."
      }
    ]
  },
  {
    id: "cs-strings",
    number: 7,
    title: "Strings und Textverarbeitung",
    examFocus: "AP1+AP2",
    summary: "Mit Texten arbeiten: Methoden, Interpolation, Unveränderlichkeit und StringBuilder.",
    examRelevance:
      "Eingaben prüfen, CSV-Zeilen zerlegen, Palindrome erkennen oder Zeichen zählen – Stringverarbeitung kommt in AP2-Programmieraufgaben sehr häufig vor.",
    theory: [
      "Ein string ist eine unveränderliche (immutable) Zeichenfolge. Methoden wie ToUpper() oder Replace() verändern den String nicht, sondern liefern einen neuen. Das Ergebnis muss man zuweisen: text = text.ToUpper();",
      "Wichtige Member: Length, ToUpper/ToLower, Trim, Substring(start, länge), IndexOf, Contains, StartsWith/EndsWith, Replace, Split(';') und string.Join(\",\", liste). Einzelne Zeichen erreichst du per Index: text[0] ist ein char.",
      "Vergleich: In C# vergleicht == bei Strings den Inhalt. Für Vergleiche ohne Groß-/Kleinschreibung: string.Equals(a, b, StringComparison.OrdinalIgnoreCase). Mit string.IsNullOrWhiteSpace prüfst du Eingaben auf leer/null.",
      "Formatierung: Interpolation $\"{name}: {preis:F2} €\" mit Formatangaben (F2 = 2 Nachkommastellen, C = Währung, D3 = mindestens 3 Ziffern). Verbatim-Strings mit @ sparen Escape-Zeichen in Pfaden.",
      "Weil jede Veränderung einen neuen String erzeugt, ist wiederholtes += in großen Schleifen langsam. Für viele Anhänge nutzt man System.Text.StringBuilder mit Append und am Ende ToString()."
    ],
    examples: [
      {
        title: "Typische String-Methoden",
        code: `string text = "  ExamPilot lernt C#  ";
string sauber = text.Trim();

Console.WriteLine(sauber.Length);              // 18
Console.WriteLine(sauber.ToUpper());           // EXAMPILOT LERNT C#
Console.WriteLine(sauber.Substring(0, 4));     // Exam
Console.WriteLine(sauber.Contains("lernt"));   // True
Console.WriteLine(sauber.Replace("C#", "SQL"));// ExamPilot lernt SQL

string csv = "4711;Tastatur;29,99";
string[] teile = csv.Split(';');
Console.WriteLine(teile[1]);                   // Tastatur`,
        explanation: "Split zerlegt eine CSV-Zeile in ein string-Array – Grundlage für das Einlesen von Dateien."
      },
      {
        title: "StringBuilder für viele Anhänge",
        code: `using System.Text;

var sb = new StringBuilder();
for (int i = 1; i <= 5; i++)
{
    sb.Append(i);
    if (i < 5) sb.Append('-');
}
Console.WriteLine(sb.ToString()); // 1-2-3-4-5`,
        explanation: "StringBuilder ist veränderbar und vermeidet, dass bei jedem Schritt ein neues String-Objekt entsteht."
      }
    ],
    keyPoints: [
      "Strings sind immutable – Rückgabewert zuweisen!",
      "Substring(start, länge) – der zweite Parameter ist die Länge, nicht der Endindex.",
      "Split zerlegt, Join verbindet.",
      "Viele Anhänge in Schleifen → StringBuilder."
    ],
    examTraps: [
      "text.ToUpper(); ohne Zuweisung ändert nichts.",
      "text[0] ist ein char ('E'), kein string.",
      "IndexOf liefert -1, wenn nichts gefunden wird."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs7-o1",
        question: "Was gibt das Programm aus?",
        code: `string text = "ExamPilot";
Console.WriteLine(text.Length);
Console.WriteLine(text.Substring(4, 5));
Console.WriteLine(text.IndexOf('P'));`,
        expected: "9\nPilot\n4",
        explanation: "9 Zeichen. Ab Index 4 (\"P\") 5 Zeichen → \"Pilot\". 'P' steht an Index 4."
      },
      {
        kind: "output",
        id: "cs7-o2",
        question: "Was gibt das Programm aus?",
        code: `string s = "Hallo";
s.ToUpper();
Console.WriteLine(s);`,
        expected: "Hallo",
        explanation: "Strings sind unveränderlich. ToUpper liefert einen neuen String, der hier nicht gespeichert wird."
      },
      {
        kind: "choice",
        id: "cs7-q1",
        question: "Was liefert \"a,b,,c\".Split(',').Length?",
        options: ["3", "4", "5", "Exception"],
        correct: 1,
        explanation: "Zwischen den beiden Kommas entsteht ein leerer Eintrag: \"a\", \"b\", \"\", \"c\" → 4 Elemente."
      },
      {
        kind: "choice",
        id: "cs7-q2",
        question: "Warum ist StringBuilder in großen Schleifen schneller als +=?",
        options: [
          "StringBuilder komprimiert den Text",
          "+= erzeugt bei jedem Durchlauf ein neues String-Objekt",
          "StringBuilder läuft parallel",
          "+= ist in Schleifen verboten"
        ],
        correct: 1,
        explanation: "Weil strings immutable sind, kopiert jedes += den gesamten bisherigen Text in ein neues Objekt. StringBuilder arbeitet in einem veränderbaren Puffer."
      },
      {
        kind: "gap",
        id: "cs7-g1",
        question: "Ergänze die Methode, die eine CSV-Zeile an Semikolons zerlegt:",
        code: `string[] felder = zeile.___(';');`,
        answers: ["Split"],
        explanation: "Split(';') liefert ein Array mit den einzelnen Feldern."
      },
      {
        kind: "coding",
        id: "cs7-c1",
        question: "Schreibe eine Methode bool IstPalindrom(string text), die Groß-/Kleinschreibung und Leerzeichen ignoriert (\"Anna\", \"Ein Esel lese nie\").",
        hints: ["Text vorher bereinigen: ToLower() und Replace(\" \", \"\").", "Vergleiche Zeichen von außen nach innen."],
        solution: `static bool IstPalindrom(string text)
{
    string s = text.ToLower().Replace(" ", "");
    int links = 0, rechts = s.Length - 1;
    while (links < rechts)
    {
        if (s[links] != s[rechts]) return false;
        links++;
        rechts--;
    }
    return true;
}

Console.WriteLine(IstPalindrom("Anna"));              // True
Console.WriteLine(IstPalindrom("Ein Esel lese nie")); // True
Console.WriteLine(IstPalindrom("ExamPilot"));         // False`,
        explanation: "Zwei-Zeiger-Technik: Sobald ein Paar nicht passt, ist das Ergebnis false. Laufzeit O(n)."
      }
    ]
  }
];
