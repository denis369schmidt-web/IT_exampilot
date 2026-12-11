import { CSharpChapter } from "./types";

// Kapitel 8–12: Objektorientierung, Collections und Fehlerbehandlung.

export const oopChapters: CSharpChapter[] = [
  {
    id: "cs-klassen",
    number: 8,
    title: "Klassen, Objekte, Eigenschaften und Konstruktoren",
    examFocus: "AP2",
    summary: "Eigene Typen modellieren: Felder, Properties, Konstruktoren, Kapselung und static.",
    examRelevance:
      "AP2 verlangt, aus einem UML-Klassendiagramm C#-Code zu schreiben und Begriffe wie Kapselung, Objekt, Instanz und Konstruktor sicher zu erklären.",
    theory: [
      "Eine Klasse ist der Bauplan, ein Objekt (Instanz) ist ein konkretes Exemplar, das mit new erzeugt wird. Eine Klasse bündelt Daten (Felder/Eigenschaften) und Verhalten (Methoden).",
      "Kapselung (Geheimnisprinzip): Felder sind private, der Zugriff erfolgt kontrolliert über Methoden oder Properties. So kann die Klasse ungültige Zustände verhindern, z. B. einen negativen Kontostand.",
      "Properties sind Get/Set-Zugriffe mit Feldsyntax: public string Name { get; set; } (Auto-Property). Mit public decimal Saldo { get; private set; } ist der Wert von außen nur lesbar. Mit einem eigenen set-Block kannst du Werte validieren.",
      "Der Konstruktor hat den Namen der Klasse und keinen Rückgabetyp. Er wird bei new aufgerufen und initialisiert das Objekt. Gibt es keinen eigenen Konstruktor, erzeugt der Compiler einen parameterlosen Standardkonstruktor. this verweist auf das aktuelle Objekt.",
      "Zugriffsmodifizierer: public (überall), private (nur in der Klasse, Standard bei Membern), protected (Klasse und abgeleitete Klassen), internal (innerhalb des Projekts/Assembly). Im UML: + public, - private, # protected, ~ package/internal. static-Member gehören zur Klasse selbst, nicht zu einem Objekt (im UML unterstrichen)."
    ],
    examples: [
      {
        title: "Klasse Konto mit Kapselung",
        code: `var konto = new Konto("DE12 3456", 100m);
konto.Einzahlen(50m);
bool ok = konto.Abheben(500m);

Console.WriteLine(ok);           // False
Console.WriteLine(konto.Saldo);  // 150

public class Konto
{
    public string Iban { get; }
    public decimal Saldo { get; private set; }

    public Konto(string iban, decimal startguthaben)
    {
        Iban = iban;
        Saldo = startguthaben;
    }

    public void Einzahlen(decimal betrag)
    {
        if (betrag <= 0) throw new ArgumentException("Betrag muss positiv sein.");
        Saldo += betrag;
    }

    public bool Abheben(decimal betrag)
    {
        if (betrag <= 0 || betrag > Saldo) return false;
        Saldo -= betrag;
        return true;
    }
}`,
        explanation: "Saldo kann von außen nur gelesen werden. Änderungen sind nur über Einzahlen/Abheben möglich, die die Regeln prüfen – das ist Kapselung."
      },
      {
        title: "UML-Klasse → C#",
        code: `// UML:
// ┌──────────────────────────┐
// │ Artikel                  │
// ├──────────────────────────┤
// │ - nummer : int           │
// │ - preis : decimal        │
// │ + Bezeichnung : string   │
// ├──────────────────────────┤
// │ + Artikel(nr, preis)     │
// │ + GetPreis() : decimal   │
// │ + Rabattieren(p : int)   │
// └──────────────────────────┘

public class Artikel
{
    private int nummer;
    private decimal preis;
    public string Bezeichnung { get; set; } = "";

    public Artikel(int nummer, decimal preis)
    {
        this.nummer = nummer;
        this.preis = preis;
    }

    public decimal GetPreis() => preis;

    public void Rabattieren(int prozent)
    {
        preis -= preis * prozent / 100;
    }
}`,
        explanation: "- wird private, + wird public. this.nummer unterscheidet das Feld vom gleichnamigen Parameter."
      }
    ],
    keyPoints: [
      "Klasse = Bauplan, Objekt = Instanz (new).",
      "Kapselung: Felder private, Zugriff über Properties/Methoden.",
      "Konstruktor: Name der Klasse, kein Rückgabetyp.",
      "UML: + public, - private, # protected, ~ internal, unterstrichen = static."
    ],
    examTraps: [
      "Klassen sind Referenztypen: var b = a; → beide zeigen auf dasselbe Objekt.",
      "Sobald du einen eigenen Konstruktor mit Parametern schreibst, gibt es keinen automatischen parameterlosen mehr.",
      "Auf static-Member greift man über den Klassennamen zu, nicht über ein Objekt."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs8-o1",
        question: "Was gibt das Programm aus?",
        code: `var p1 = new Person { Name = "Anna" };
var p2 = p1;
p2.Name = "Ben";
Console.WriteLine(p1.Name);

class Person
{
    public string Name { get; set; } = "";
}`,
        expected: "Ben",
        explanation: "p2 = p1 kopiert die Referenz. Beide Variablen zeigen auf dasselbe Objekt, deshalb ist p1.Name ebenfalls \"Ben\"."
      },
      {
        kind: "output",
        id: "cs8-o2",
        question: "Was gibt das Programm aus?",
        code: `new Zaehler();
new Zaehler();
new Zaehler();
Console.WriteLine(Zaehler.Anzahl);

class Zaehler
{
    public static int Anzahl = 0;
    public Zaehler() { Anzahl++; }
}`,
        expected: "3",
        explanation: "Anzahl ist static und gehört zur Klasse. Alle drei Konstruktoraufrufe erhöhen denselben Zähler."
      },
      {
        kind: "choice",
        id: "cs8-q1",
        question: "Was beschreibt das Prinzip der Kapselung am besten?",
        options: [
          "Eine Klasse erbt Eigenschaften von einer anderen",
          "Interne Daten werden verborgen und nur über definierte Schnittstellen verändert",
          "Mehrere Methoden haben den gleichen Namen",
          "Objekte werden in Listen gespeichert"
        ],
        correct: 1,
        explanation: "Kapselung = Daten private halten und kontrollierten Zugriff anbieten. Vererbung und Überladung sind andere Konzepte."
      },
      {
        kind: "choice",
        id: "cs8-q2",
        question: "Welches UML-Zeichen steht für protected?",
        options: ["+", "-", "#", "~"],
        correct: 2,
        explanation: "+ public, - private, # protected, ~ package (in C# entspricht das internal)."
      },
      {
        kind: "gap",
        id: "cs8-g1",
        question: "Ergänze, damit Saldo von außen nur gelesen, aber nicht gesetzt werden kann:",
        code: `public decimal Saldo { get; ___ set; }`,
        answers: ["private"],
        explanation: "Mit private set darf nur die Klasse selbst den Wert ändern."
      },
      {
        kind: "gap",
        id: "cs8-g2",
        question: "Ergänze das Schlüsselwort, das ein neues Objekt erzeugt:",
        code: `Artikel maus = ___ Artikel(4711, 19.99m);`,
        answers: ["new"],
        explanation: "new reserviert Speicher auf dem Heap und ruft den Konstruktor auf."
      },
      {
        kind: "coding",
        id: "cs8-c1",
        question:
          "Setze dieses UML um: Klasse Mitarbeiter mit - name : string, - stundenlohn : decimal, + Mitarbeiter(name, stundenlohn), + BerechneGehalt(stunden : int) : decimal. Der Stundenlohn darf nicht unter 12,82 € (Mindestlohn) liegen.",
        hints: ["Prüfe den Stundenlohn im Konstruktor.", "Wirf bei ungültigen Werten eine ArgumentException."],
        solution: `public class Mitarbeiter
{
    private const decimal Mindestlohn = 12.82m;
    private string name;
    private decimal stundenlohn;

    public Mitarbeiter(string name, decimal stundenlohn)
    {
        if (stundenlohn < Mindestlohn)
            throw new ArgumentException("Stundenlohn unter Mindestlohn.");
        this.name = name;
        this.stundenlohn = stundenlohn;
    }

    public decimal BerechneGehalt(int stunden)
    {
        return stunden * stundenlohn;
    }
}`,
        explanation: "Validierung im Konstruktor sorgt dafür, dass nie ein ungültiges Objekt existiert. Konstanten statt \"magischer Zahlen\" machen den Code verständlich."
      }
    ]
  },
  {
    id: "cs-vererbung",
    number: 9,
    title: "Vererbung und Polymorphie",
    examFocus: "AP2",
    summary: "Gemeinsames Verhalten in Basisklassen bündeln und mit virtual/override spezialisieren.",
    examRelevance:
      "Vererbungshierarchien aus Klassendiagrammen umsetzen, abstrakte Klassen begründen und Polymorphie an einem Beispiel erklären – Standardstoff in AP2.",
    theory: [
      "Vererbung bildet eine \"ist-ein\"-Beziehung ab: Ein Hund ist ein Tier. Die abgeleitete Klasse (Unterklasse) übernimmt alle nicht-privaten Member der Basisklasse (Oberklasse): class Hund : Tier. C# erlaubt nur Einfachvererbung bei Klassen.",
      "Mit base(...) ruft der Konstruktor der Unterklasse den Konstruktor der Basisklasse auf. Beim Erzeugen eines Objekts läuft immer zuerst der Basisklassen-Konstruktor.",
      "Polymorphie (Vielgestaltigkeit): Eine Variable vom Typ der Basisklasse kann Objekte jeder Unterklasse enthalten. Ist eine Methode in der Basisklasse virtual und in der Unterklasse override, wird zur Laufzeit die Methode des tatsächlichen Objekts aufgerufen (späte Bindung).",
      "abstract class: Von ihr kann man keine Objekte erzeugen. Sie darf abstrakte Methoden ohne Rumpf enthalten, die jede Unterklasse überschreiben muss. sealed verhindert weiteres Ableiten.",
      "Achtung: Mit new statt override wird eine Methode nur verdeckt. Dann entscheidet der Typ der Variablen (nicht des Objekts), welche Methode läuft. Alle Klassen erben letztlich von object (z. B. ToString(), Equals())."
    ],
    examples: [
      {
        title: "Abstrakte Basisklasse und Polymorphie",
        code: `List<Form> formen = new()
{
    new Kreis(2),
    new Rechteck(3, 4)
};

foreach (Form f in formen)
    Console.WriteLine($"{f.Name}: {f.Flaeche():F2}");
// Kreis: 12,57
// Rechteck: 12,00

abstract class Form
{
    public string Name { get; }
    protected Form(string name) { Name = name; }
    public abstract double Flaeche();
}

class Kreis : Form
{
    private double radius;
    public Kreis(double radius) : base("Kreis") { this.radius = radius; }
    public override double Flaeche() => Math.PI * radius * radius;
}

class Rechteck : Form
{
    private double breite, hoehe;
    public Rechteck(double b, double h) : base("Rechteck") { breite = b; hoehe = h; }
    public override double Flaeche() => breite * hoehe;
}`,
        explanation: "Die Schleife kennt nur den Typ Form. Welche Flaeche() läuft, entscheidet das echte Objekt zur Laufzeit – das ist Polymorphie."
      },
      {
        title: "ToString überschreiben",
        code: `var a = new Auto("HN-DS 2027");
Console.WriteLine(a); // Auto HN-DS 2027

class Auto
{
    public string Kennzeichen { get; }
    public Auto(string k) { Kennzeichen = k; }
    public override string ToString() => $"Auto {Kennzeichen}";
}`,
        explanation: "Jede Klasse erbt ToString() von object. Console.WriteLine ruft es automatisch auf."
      }
    ],
    keyPoints: [
      "Vererbung = \"ist-ein\"-Beziehung, Syntax class B : A.",
      "virtual in der Basis + override in der Unterklasse = Polymorphie.",
      "abstract: keine Instanzen, abstrakte Methoden müssen überschrieben werden.",
      "Konstruktoren laufen von der Basisklasse zur Unterklasse."
    ],
    examTraps: [
      "new statt override → keine Polymorphie (Methode wird nur verdeckt).",
      "Von einer abstrakten Klasse kann kein Objekt erzeugt werden.",
      "private Member der Basisklasse sind in der Unterklasse nicht zugreifbar – dafür protected nutzen."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs9-o1",
        question: "Was gibt das Programm aus?",
        code: `Tier[] tiere = { new Hund(), new Katze(), new Tier() };
foreach (Tier t in tiere)
    Console.WriteLine(t.Laut());

class Tier { public virtual string Laut() => "..."; }
class Hund : Tier { public override string Laut() => "Wuff"; }
class Katze : Tier { public override string Laut() => "Miau"; }`,
        expected: "Wuff\nMiau\n...",
        explanation: "Durch virtual/override wird die Methode des tatsächlichen Objekts aufgerufen, obwohl die Variable vom Typ Tier ist."
      },
      {
        kind: "output",
        id: "cs9-o2",
        question: "Was gibt das Programm aus?",
        code: `new B();

class A { public A() { Console.WriteLine("A"); } }
class B : A { public B() { Console.WriteLine("B"); } }`,
        expected: "A\nB",
        explanation: "Vor dem Konstruktor von B läuft immer automatisch der Konstruktor der Basisklasse A."
      },
      {
        kind: "output",
        id: "cs9-o3",
        question: "Was gibt das Programm aus?",
        code: `Basis b = new Abgeleitet();
b.Zeige();

class Basis
{
    public void Zeige() => Console.WriteLine("Basis");
}
class Abgeleitet : Basis
{
    public new void Zeige() => Console.WriteLine("Abgeleitet");
}`,
        expected: "Basis",
        explanation: "Mit new wird die Methode nur verdeckt, nicht überschrieben. Der Variablentyp Basis entscheidet → \"Basis\". Mit virtual/override käme \"Abgeleitet\"."
      },
      {
        kind: "choice",
        id: "cs9-q1",
        question: "Welche Aussage zu abstrakten Klassen ist richtig?",
        options: [
          "Man kann Objekte direkt mit new erzeugen",
          "Sie dürfen keine implementierten Methoden enthalten",
          "Sie können abstrakte Methoden enthalten, die Unterklassen implementieren müssen",
          "Eine Klasse kann von mehreren abstrakten Klassen erben"
        ],
        correct: 2,
        explanation: "Abstrakte Klassen dürfen fertige und abstrakte Methoden mischen, sind aber nicht instanziierbar. C# kennt keine Mehrfachvererbung bei Klassen."
      },
      {
        kind: "gap",
        id: "cs9-g1",
        question: "Ergänze das Schlüsselwort, mit dem eine virtuelle Methode überschrieben wird:",
        code: `public ___ string Laut() => "Wuff";`,
        answers: ["override"],
        explanation: "override ersetzt die Implementierung einer virtual- oder abstract-Methode der Basisklasse."
      },
      {
        kind: "gap",
        id: "cs9-g2",
        question: "Ergänze den Aufruf des Basisklassen-Konstruktors:",
        code: `public Kreis(double r) : ___("Kreis") { radius = r; }`,
        answers: ["base"],
        explanation: ": base(...) leitet die Parameter an den Konstruktor der Basisklasse weiter."
      },
      {
        kind: "coding",
        id: "cs9-c1",
        question:
          "Modelliere: Fahrzeug (abstrakt) mit Kennzeichen und abstrakter Methode decimal Maut(int km). Pkw zahlt 0,10 €/km, Lkw 0,35 €/km plus 0,05 €/km pro Achse über 2. Berechne die Maut für eine Liste gemischter Fahrzeuge.",
        hints: ["Lkw braucht ein zusätzliches Feld achsen.", "Summiere in einer foreach-Schleife über List<Fahrzeug>."],
        solution: `abstract class Fahrzeug
{
    public string Kennzeichen { get; }
    protected Fahrzeug(string kennzeichen) { Kennzeichen = kennzeichen; }
    public abstract decimal Maut(int km);
}

class Pkw : Fahrzeug
{
    public Pkw(string k) : base(k) { }
    public override decimal Maut(int km) => km * 0.10m;
}

class Lkw : Fahrzeug
{
    private int achsen;
    public Lkw(string k, int achsen) : base(k) { this.achsen = achsen; }
    public override decimal Maut(int km)
    {
        int extraAchsen = Math.Max(0, achsen - 2);
        return km * (0.35m + extraAchsen * 0.05m);
    }
}

// Nutzung:
// var flotte = new List<Fahrzeug> { new Pkw("HN-A 1"), new Lkw("HN-B 2", 4) };
// decimal gesamt = 0;
// foreach (var f in flotte) gesamt += f.Maut(100);
// gesamt = 10 + 45 = 55`,
        explanation: "Die Berechnungsregel steckt jeweils in der passenden Klasse. Neue Fahrzeugtypen lassen sich ergänzen, ohne die Summenschleife zu ändern (Open-Closed-Prinzip)."
      }
    ]
  },
  {
    id: "cs-interfaces",
    number: 10,
    title: "Interfaces und abstrakte Klassen im Vergleich",
    examFocus: "AP2",
    summary: "Verträge definieren, mehrere Fähigkeiten kombinieren und lose Kopplung erreichen.",
    examRelevance:
      "\"Wann Interface, wann abstrakte Klasse?\" ist eine typische Erklärungsfrage. Außerdem erscheinen Interfaces in UML-Diagrammen als <<interface>> mit gestrichelter Realisierungs-Linie.",
    theory: [
      "Ein Interface beschreibt einen Vertrag: welche Methoden und Properties eine Klasse anbieten muss – ohne Felder und (klassisch) ohne Implementierung. Namenskonvention: beginnt mit I, z. B. IZahlungsart.",
      "Eine Klasse kann mehrere Interfaces implementieren (class Drucker : IGeraet, IDruckbar), aber nur von einer Klasse erben. Damit ersetzen Interfaces in C# die Mehrfachvererbung.",
      "Interfaces ermöglichen lose Kopplung: Code arbeitet gegen die Schnittstelle, nicht gegen eine konkrete Klasse. So lassen sich Implementierungen austauschen – z. B. eine echte Datenbank gegen eine Testattrappe (Mock) im Unit-Test.",
      "Abstrakte Klasse vs. Interface: Die abstrakte Klasse ist eine gemeinsame Basis mit Zustand (Feldern) und gemeinsamem Code für eng verwandte Klassen (\"ist-ein\"). Das Interface beschreibt eine Fähigkeit (\"kann\"), die auch unverwandte Klassen haben können.",
      "Wichtige Interfaces aus .NET: IComparable<T> (Sortierbarkeit, CompareTo), IEnumerable<T> (mit foreach durchlaufbar), IDisposable (Ressourcen freigeben, using-Anweisung)."
    ],
    examples: [
      {
        title: "Austauschbare Zahlungsarten",
        code: `IZahlungsart[] zahlungen = { new Kreditkarte(), new PayPal() };
foreach (var z in zahlungen)
    Console.WriteLine(z.Bezahlen(49.90m));

interface IZahlungsart
{
    string Bezahlen(decimal betrag);
}

class Kreditkarte : IZahlungsart
{
    public string Bezahlen(decimal betrag) => $"{betrag} € per Kreditkarte bezahlt";
}

class PayPal : IZahlungsart
{
    public string Bezahlen(decimal betrag) => $"{betrag} € per PayPal bezahlt";
}`,
        explanation: "Der Shop kennt nur IZahlungsart. Eine neue Zahlungsart (z. B. Rechnung) ist eine neue Klasse – der restliche Code bleibt unverändert."
      },
      {
        title: "IComparable für eigene Sortierung",
        code: `var liste = new List<Bewerber>
{
    new("Kim", 82), new("Alex", 95), new("Sam", 70)
};
liste.Sort();
foreach (var b in liste) Console.WriteLine(b.Name);
// Alex, Kim, Sam (absteigend nach Punkten)

record Bewerber(string Name, int Punkte) : IComparable<Bewerber>
{
    public int CompareTo(Bewerber? other) => other!.Punkte.CompareTo(Punkte);
}`,
        explanation: "List.Sort() nutzt CompareTo. Negativ = vorher, 0 = gleich, positiv = nachher. Durch das Vertauschen wird absteigend sortiert."
      }
    ],
    keyPoints: [
      "Interface = Vertrag/Fähigkeit, Name beginnt mit I.",
      "Mehrere Interfaces möglich, aber nur eine Basisklasse.",
      "Abstrakte Klasse: gemeinsamer Zustand und Code; Interface: gemeinsame Schnittstelle.",
      "UML: <<interface>>, Realisierung = gestrichelte Linie mit hohlem Dreieck."
    ],
    examTraps: [
      "Von einem Interface kann man kein Objekt erzeugen.",
      "Eine Klasse muss alle Member des Interfaces implementieren, sonst Kompilierfehler.",
      "Interface-Member sind implizit public."
    ],
    exercises: [
      {
        kind: "choice",
        id: "cs10-q1",
        question: "Eine Klasse soll sowohl speicherbar als auch druckbar sein. Wie modellierst du das in C#?",
        options: [
          "Von zwei Basisklassen erben",
          "Zwei Interfaces ISpeicherbar und IDruckbar implementieren",
          "Eine abstrakte Klasse mit zwei Konstruktoren",
          "Das ist in C# nicht möglich"
        ],
        correct: 1,
        explanation: "Mehrfachvererbung von Klassen ist in C# nicht erlaubt, mehrere Interfaces zu implementieren schon."
      },
      {
        kind: "choice",
        id: "cs10-q2",
        question: "Wann ist eine abstrakte Klasse einem Interface vorzuziehen?",
        options: [
          "Wenn unverwandte Klassen dieselbe Fähigkeit brauchen",
          "Wenn eng verwandte Klassen gemeinsamen Zustand und Code teilen",
          "Wenn eine Klasse mehrere Typen erfüllen muss",
          "Nie – Interfaces sind immer besser"
        ],
        correct: 1,
        explanation: "Abstrakte Klassen lohnen sich bei einer echten \"ist-ein\"-Hierarchie mit gemeinsamen Feldern und Methoden."
      },
      {
        kind: "choice",
        id: "cs10-q3",
        question: "Wie wird die Realisierung eines Interfaces im UML-Klassendiagramm dargestellt?",
        options: [
          "Durchgezogene Linie mit gefüllter Raute",
          "Gestrichelte Linie mit hohlem Dreieck",
          "Durchgezogene Linie mit offenem Pfeil",
          "Gestrichelte Linie mit gefüllter Raute"
        ],
        correct: 1,
        explanation: "Vererbung: durchgezogene Linie + hohles Dreieck. Realisierung (Interface): gestrichelte Linie + hohles Dreieck."
      },
      {
        kind: "output",
        id: "cs10-o1",
        question: "Was gibt das Programm aus?",
        code: `IFormatierer f = new Gross();
Console.WriteLine(f.Format("test"));
f = new Klammern();
Console.WriteLine(f.Format("test"));

interface IFormatierer { string Format(string s); }
class Gross : IFormatierer { public string Format(string s) => s.ToUpper(); }
class Klammern : IFormatierer { public string Format(string s) => "[" + s + "]"; }`,
        expected: "TEST\n[test]",
        explanation: "Dieselbe Variable vom Interface-Typ zeigt nacheinander auf zwei verschiedene Implementierungen."
      },
      {
        kind: "gap",
        id: "cs10-g1",
        question: "Ergänze das Schlüsselwort, um eine Schnittstelle zu deklarieren:",
        code: `public ___ ILogger
{
    void Schreibe(string nachricht);
}`,
        answers: ["interface"],
        explanation: "interface deklariert einen Vertrag ohne Felder."
      },
      {
        kind: "coding",
        id: "cs10-c1",
        question:
          "Definiere ein Interface ILogger mit void Log(string text). Implementiere ConsoleLogger (schreibt auf die Konsole) und ListLogger (sammelt Texte in einer List<string>). Schreibe eine Klasse Bestellservice, die einen ILogger im Konstruktor bekommt.",
        hints: ["Bestellservice speichert den Logger in einem private readonly Feld.", "Das nennt man Dependency Injection."],
        solution: `interface ILogger { void Log(string text); }

class ConsoleLogger : ILogger
{
    public void Log(string text) => Console.WriteLine(text);
}

class ListLogger : ILogger
{
    public List<string> Eintraege { get; } = new();
    public void Log(string text) => Eintraege.Add(text);
}

class Bestellservice
{
    private readonly ILogger logger;
    public Bestellservice(ILogger logger) { this.logger = logger; }

    public void Bestellen(string artikel)
    {
        // ... Bestellung verarbeiten
        logger.Log($"Bestellt: {artikel}");
    }
}

// Produktion: new Bestellservice(new ConsoleLogger())
// Unit-Test:  new Bestellservice(new ListLogger())`,
        explanation: "Bestellservice hängt nur vom Interface ab. Im Test prüft man über ListLogger, was geloggt wurde – ohne Konsolenausgabe."
      }
    ]
  },
  {
    id: "cs-collections",
    number: 11,
    title: "Collections und Generics: List, Dictionary, Stack, Queue",
    examFocus: "AP2",
    summary: "Dynamische Datenstrukturen typsicher verwenden und die passende Struktur auswählen.",
    examRelevance:
      "Du musst begründen können, wann List, Dictionary, Stack oder Queue sinnvoll ist (FIFO/LIFO) und typische Operationen sicher anwenden.",
    theory: [
      "Generics (List<T>) machen Collections typsicher: List<int> nimmt nur ints auf. Fehler fallen schon beim Kompilieren auf, und es ist kein Casting nötig. Auch eigene Klassen und Methoden können generisch sein (class Box<T>).",
      "List<T> ist eine dynamische Liste mit Index: Add, Insert, Remove, RemoveAt, Contains, IndexOf, Count, Sort. Sie wächst automatisch – anders als ein Array.",
      "Dictionary<TKey, TValue> speichert Schlüssel-Wert-Paare mit sehr schnellem Zugriff über den Schlüssel (Hashtabelle, im Mittel O(1)). Schlüssel sind eindeutig. dict[key] = wert setzt oder überschreibt, Add wirft bei doppeltem Schlüssel eine Exception. Sicher lesen mit TryGetValue oder ContainsKey.",
      "Stack<T> arbeitet nach LIFO (Last In, First Out): Push legt oben drauf, Pop nimmt oben weg, Peek schaut nur. Beispiele: Rückgängig-Funktion, Aufrufstapel, Klammerprüfung.",
      "Queue<T> arbeitet nach FIFO (First In, First Out): Enqueue hinten anstellen, Dequeue vorne entnehmen. Beispiele: Druckerwarteschlange, Ticketsystem. HashSet<T> speichert jedes Element nur einmal und eignet sich zum schnellen Prüfen auf Vorhandensein."
    ],
    examples: [
      {
        title: "Wörter zählen mit Dictionary",
        code: `string text = "der hund und der ball und der baum";
var haeufigkeit = new Dictionary<string, int>();

foreach (string wort in text.Split(' '))
{
    if (haeufigkeit.ContainsKey(wort))
        haeufigkeit[wort]++;
    else
        haeufigkeit[wort] = 1;
}

foreach (var paar in haeufigkeit)
    Console.WriteLine($"{paar.Key}: {paar.Value}");
// der: 3, hund: 1, und: 2, ball: 1, baum: 1`,
        explanation: "Typische Prüfungsaufgabe. Mit TryGetValue oder GetValueOrDefault lässt sich das if noch kürzer schreiben."
      },
      {
        title: "Klammern prüfen mit Stack",
        code: `static bool KlammernOk(string s)
{
    var stack = new Stack<char>();
    foreach (char c in s)
    {
        if (c == '(') stack.Push(c);
        else if (c == ')')
        {
            if (stack.Count == 0) return false;
            stack.Pop();
        }
    }
    return stack.Count == 0;
}

Console.WriteLine(KlammernOk("(a+b)*(c)")); // True
Console.WriteLine(KlammernOk("(a+b))("));   // False`,
        explanation: "Jede öffnende Klammer wird gemerkt, jede schließende nimmt die letzte weg – das LIFO-Prinzip passt perfekt."
      }
    ],
    keyPoints: [
      "List<T>: dynamisch, Index, Reihenfolge bleibt.",
      "Dictionary<K,V>: Zugriff per eindeutigem Schlüssel.",
      "Stack = LIFO (Push/Pop), Queue = FIFO (Enqueue/Dequeue).",
      "Generics = Typsicherheit ohne Casting."
    ],
    examTraps: [
      "dict.Add mit vorhandenem Schlüssel → ArgumentException; dict[key] = … überschreibt.",
      "dict[key] lesen mit fehlendem Schlüssel → KeyNotFoundException.",
      "Liste nicht in foreach verändern – rückwärts mit for oder RemoveAll nutzen."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs11-o1",
        question: "Was gibt das Programm aus?",
        code: `var stapel = new Stack<int>();
stapel.Push(1);
stapel.Push(2);
stapel.Push(3);
Console.WriteLine(stapel.Pop());

var schlange = new Queue<int>();
schlange.Enqueue(1);
schlange.Enqueue(2);
schlange.Enqueue(3);
Console.WriteLine(schlange.Dequeue());`,
        expected: "3\n1",
        explanation: "Stack: das zuletzt eingefügte Element (3) kommt zuerst. Queue: das zuerst eingefügte (1) kommt zuerst."
      },
      {
        kind: "output",
        id: "cs11-o2",
        question: "Was gibt das Programm aus?",
        code: `var liste = new List<string> { "A", "B", "C" };
liste.Add("D");
liste.Remove("B");
liste.Insert(0, "Z");
Console.WriteLine(liste.Count);
Console.WriteLine(string.Join(",", liste));`,
        expected: "4\nZ,A,C,D",
        explanation: "A B C D → B entfernen → A C D → Z an Index 0 → Z A C D (4 Elemente)."
      },
      {
        kind: "output",
        id: "cs11-o3",
        question: "Was gibt das Programm aus?",
        code: `var preise = new Dictionary<string, decimal>();
preise["Maus"] = 19m;
preise["Tastatur"] = 49m;
preise["Maus"] = 15m;
Console.WriteLine(preise.Count);
Console.WriteLine(preise["Maus"]);`,
        expected: "2\n15",
        explanation: "Der Indexer überschreibt den vorhandenen Schlüssel \"Maus\". Es bleiben 2 Einträge, Maus kostet 15."
      },
      {
        kind: "choice",
        id: "cs11-q1",
        question: "Ein Callcenter bearbeitet Anrufe in der Reihenfolge ihres Eingangs. Welche Datenstruktur passt?",
        options: ["Stack<T>", "Queue<T>", "Dictionary<K,V>", "HashSet<T>"],
        correct: 1,
        explanation: "Wer zuerst anruft, wird zuerst bedient → FIFO → Queue."
      },
      {
        kind: "choice",
        id: "cs11-q2",
        question: "Was ist der Hauptvorteil von List<int> gegenüber int[]?",
        options: [
          "List<int> ist immer schneller",
          "List<int> kann wachsen und schrumpfen",
          "List<int> braucht keinen Speicher",
          "List<int> kann beliebige Typen speichern"
        ],
        correct: 1,
        explanation: "Arrays haben eine feste Größe, Listen passen ihre Größe dynamisch an."
      },
      {
        kind: "gap",
        id: "cs11-g1",
        question: "Ergänze die Methode, die sicher einen Wert aus dem Dictionary liest:",
        code: `if (lager.___("Maus", out int bestand))
    Console.WriteLine(bestand);`,
        answers: ["TryGetValue"],
        explanation: "TryGetValue liefert false statt einer KeyNotFoundException, wenn der Schlüssel fehlt."
      },
      {
        kind: "coding",
        id: "cs11-c1",
        question:
          "Ein Lager wird als Dictionary<string, int> (Artikel → Bestand) geführt. Schreibe eine Methode bool Entnehmen(Dictionary<string,int> lager, string artikel, int menge), die nur entnimmt, wenn genug Bestand da ist, und Artikel mit Bestand 0 entfernt.",
        hints: ["Erst mit TryGetValue prüfen.", "Bei 0 → lager.Remove(artikel)."],
        solution: `static bool Entnehmen(Dictionary<string, int> lager, string artikel, int menge)
{
    if (menge <= 0) return false;
    if (!lager.TryGetValue(artikel, out int bestand)) return false;
    if (bestand < menge) return false;

    bestand -= menge;
    if (bestand == 0) lager.Remove(artikel);
    else lager[artikel] = bestand;
    return true;
}`,
        explanation: "Alle Sonderfälle (unbekannter Artikel, zu wenig Bestand, ungültige Menge) werden vorher abgefangen."
      }
    ]
  },
  {
    id: "cs-exceptions",
    number: 12,
    title: "Fehlerbehandlung mit Exceptions",
    examFocus: "AP1+AP2",
    summary: "Laufzeitfehler mit try/catch/finally abfangen, eigene Exceptions werfen und sauber aufräumen.",
    examRelevance:
      "Robuste Programme gehören zur Qualitätssicherung. In AP2 wirst du gefragt, wo Fehler auftreten können, wie man sie behandelt und in welcher Reihenfolge Blöcke ausgeführt werden.",
    theory: [
      "Eine Exception ist ein Objekt, das einen Laufzeitfehler beschreibt (z. B. FormatException, DivideByZeroException, NullReferenceException, IndexOutOfRangeException, FileNotFoundException). Wird sie nicht abgefangen, bricht das Programm ab.",
      "try { … } enthält den riskanten Code. catch (Typ ex) { … } behandelt einen bestimmten Fehlertyp. Es können mehrere catch-Blöcke folgen – vom speziellsten zum allgemeinsten (Exception zuletzt), sonst Kompilierfehler.",
      "finally { … } läuft immer – egal ob ein Fehler auftrat, abgefangen wurde oder return ausgeführt wird. Typisch zum Freigeben von Ressourcen (Datei schließen, Verbindung trennen). Für IDisposable-Objekte erledigt das die using-Anweisung automatisch.",
      "Mit throw new ArgumentException(\"…\") wirft man selbst Fehler, z. B. bei ungültigen Parametern. Eigene Exceptions erben von Exception. In einem catch-Block leitet throw; den Fehler mit vollständigem Stacktrace weiter – throw ex; würde den Stacktrace zurücksetzen.",
      "Exceptions sind für Ausnahmefälle gedacht, nicht für normalen Programmfluss. Erwartbare Fälle (Benutzereingabe) prüft man besser vorher (TryParse, if). Hinweis: Ganzzahldivision durch 0 wirft eine DivideByZeroException, double-Division durch 0 ergibt dagegen Unendlich (∞)."
    ],
    examples: [
      {
        title: "Mehrere catch-Blöcke und finally",
        code: `try
{
    Console.Write("Zahl: ");
    int zahl = int.Parse(Console.ReadLine()!);
    Console.WriteLine(100 / zahl);
}
catch (FormatException)
{
    Console.WriteLine("Keine gültige Zahl.");
}
catch (DivideByZeroException)
{
    Console.WriteLine("Division durch 0.");
}
catch (Exception ex)
{
    Console.WriteLine($"Unerwarteter Fehler: {ex.Message}");
}
finally
{
    Console.WriteLine("Berechnung beendet.");
}`,
        explanation: "Spezielle Exceptions zuerst, die allgemeine Exception zuletzt. finally läuft in jedem Fall."
      },
      {
        title: "Eigene Exception",
        code: `try
{
    Abheben(100m, 250m);
}
catch (DeckungException ex)
{
    Console.WriteLine(ex.Message); // Fehlbetrag: 150
}

static void Abheben(decimal saldo, decimal betrag)
{
    if (betrag > saldo)
        throw new DeckungException(betrag - saldo);
}

class DeckungException : Exception
{
    public DeckungException(decimal fehlbetrag)
        : base($"Fehlbetrag: {fehlbetrag}") { }
}`,
        explanation: "Eigene Exception-Klassen machen Fehler fachlich aussagekräftig und gezielt abfangbar."
      }
    ],
    keyPoints: [
      "try = riskanter Code, catch = Behandlung, finally = läuft immer.",
      "catch-Reihenfolge: speziell → allgemein.",
      "throw; erhält den Stacktrace, throw ex; nicht.",
      "Erwartbare Fehler vorher prüfen statt Exceptions provozieren."
    ],
    examTraps: [
      "catch (Exception) vor catch (FormatException) → Kompilierfehler (unerreichbar).",
      "Leere catch-Blöcke verschlucken Fehler – mindestens loggen.",
      "1.0 / 0 wirft keine Exception (Ergebnis ∞), 1 / 0 mit int schon (bei Variablen zur Laufzeit)."
    ],
    exercises: [
      {
        kind: "output",
        id: "cs12-o1",
        question: "Was gibt das Programm aus?",
        code: `try
{
    int[] a = new int[2];
    a[5] = 1;
    Console.WriteLine("A");
}
catch (IndexOutOfRangeException)
{
    Console.WriteLine("B");
}
finally
{
    Console.WriteLine("C");
}
Console.WriteLine("D");`,
        expected: "B\nC\nD",
        explanation: "a[5] wirft sofort eine Exception, \"A\" wird übersprungen. catch gibt B aus, finally C, danach läuft das Programm normal weiter (D)."
      },
      {
        kind: "output",
        id: "cs12-o2",
        question: "Was gibt das Programm aus?",
        code: `Console.WriteLine(Test());

static string Test()
{
    try
    {
        return "try";
    }
    finally
    {
        Console.WriteLine("finally");
    }
}`,
        expected: "finally\ntry",
        explanation: "Der Rückgabewert \"try\" wird gemerkt, dann läuft finally (Ausgabe \"finally\"), erst danach gibt Main den Rückgabewert aus."
      },
      {
        kind: "choice",
        id: "cs12-q1",
        question: "Welche Exception wirft int.Parse(\"12a\")?",
        options: ["ArgumentNullException", "FormatException", "OverflowException", "InvalidCastException"],
        correct: 1,
        explanation: "Der Text hat das falsche Format für eine Zahl → FormatException. OverflowException käme bei zu großen Zahlen."
      },
      {
        kind: "choice",
        id: "cs12-q2",
        question: "Wofür wird der finally-Block typischerweise verwendet?",
        options: [
          "Um nur im Fehlerfall Code auszuführen",
          "Um Ressourcen wie Dateien oder Verbindungen immer freizugeben",
          "Um Exceptions zu unterdrücken",
          "Um das Programm zu beenden"
        ],
        correct: 1,
        explanation: "finally läuft in jedem Fall und ist daher der richtige Ort für Aufräumarbeiten."
      },
      {
        kind: "gap",
        id: "cs12-g1",
        question: "Ergänze, um bei ungültigem Alter selbst eine Exception auszulösen:",
        code: `if (alter < 0)
    ___ new ArgumentOutOfRangeException(nameof(alter));`,
        answers: ["throw"],
        explanation: "throw löst eine Exception aus. nameof(alter) liefert den Parameternamen als Text."
      },
      {
        kind: "coding",
        id: "cs12-c1",
        question:
          "Schreibe eine Methode int LeseZahl(string frage, int min, int max), die so lange nachfragt, bis eine gültige Zahl im Bereich eingegeben wurde. Verwende keine Exceptions für den Normalfall.",
        hints: ["do-while-Schleife.", "int.TryParse plus Bereichsprüfung."],
        solution: `static int LeseZahl(string frage, int min, int max)
{
    int zahl;
    bool gueltig;
    do
    {
        Console.Write($"{frage} ({min}-{max}): ");
        gueltig = int.TryParse(Console.ReadLine(), out zahl)
                  && zahl >= min && zahl <= max;
        if (!gueltig) Console.WriteLine("Ungültige Eingabe, bitte erneut.");
    } while (!gueltig);
    return zahl;
}`,
        explanation: "Erwartbare Fehleingaben werden mit TryParse geprüft. Exceptions bleiben echten Ausnahmen vorbehalten."
      }
    ]
  }
];
