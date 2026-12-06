export type ListeningQuestion = {
  id: string;
  question: string;
  questionFr: string;
  options: string[];
  correct: number;
};

export type ListeningItem = {
  id: string;
  title: string;
  titleFr: string;
  type: "Dialog" | "Monolog" | "Durchsage";
  script: string;
  questions: ListeningQuestion[];
};

export const LISTENING: ListeningItem[] = [
  {
    id: "h1",
    title: "Im Sprachkurs",
    titleFr: "Au cours de langue",
    type: "Dialog",
    script: `A: Entschuldigung, hast du die Hausaufgaben für heute schon gemacht?
B: Ja, aber die Grammatik war echt schwer. Besonders die Relativsätze.
A: Mir geht es genauso. Soll ich dir meine Notizen schicken?
B: Das wäre super. Und danach können wir zusammen die Probeaufgabe machen.
A: Gerne. Treffen wir uns um fünf im Café gegenüber vom Bahnhof?
B: Perfekt. Ich bringe auch die Vokabelliste mit.`,
    questions: [
      { id: "h1q1", question: "Was war besonders schwer?", questionFr: "Qu’est-ce qui était difficile ?", options: ["Relativsätze", "Aussprache", "Hören", "Schreiben einer E-Mail"], correct: 0 },
      { id: "h1q2", question: "Wann treffen sie sich?", questionFr: "Quand se retrouvent-ils ?", options: ["Um fünf", "Um drei", "Morgen früh", "Am Wochenende"], correct: 0 },
      { id: "h1q3", question: "Wo treffen sie sich?", questionFr: "Où se voient-ils ?", options: ["Im Café gegenüber vom Bahnhof", "In der Bibliothek", "Zu Hause", "Im Park"], correct: 0 },
    ],
  },
  {
    id: "h2",
    title: "Bahnansage",
    titleFr: "Annonce ferroviaire",
    type: "Durchsage",
    script: `Sehr geehrte Fahrgäste, der Intercity nach Hamburg, planmäßige Abfahrt um 14:22 Uhr, hat heute voraussichtlich 25 Minuten Verspätung. Grund ist eine technische Störung auf der Strecke. Wir bitten um Ihr Verständnis. Reisende mit Anschluss nach Kiel nutzen bitte den Regionalzug um 15:10 Uhr von Gleis 4. Weitere Informationen erhalten Sie am Service-Punkt.`,
    questions: [
      { id: "h2q1", question: "Wohin fährt der Zug?", questionFr: "Où va le train ?", options: ["Nach Hamburg", "Nach Berlin", "Nach München", "Nach Köln"], correct: 0 },
      { id: "h2q2", question: "Wie groß ist die Verspätung?", questionFr: "Quel est le retard ?", options: ["Etwa 25 Minuten", "5 Minuten", "Eine Stunde", "Keine Verspätung"], correct: 0 },
      { id: "h2q3", question: "Was sollen Reisende nach Kiel tun?", questionFr: "Que doivent faire les voyageurs pour Kiel ?", options: ["Den Regionalzug um 15:10 von Gleis 4 nehmen", "Warten ohne Alternative", "Ein Taxi nehmen", "Nach Hause gehen"], correct: 0 },
    ],
  },
  {
    id: "h3",
    title: "Jobinterview",
    titleFr: "Entretien d’embauche",
    type: "Dialog",
    script: `Personalchefin: Warum möchten Sie gerade bei uns arbeiten?
Bewerber: Weil Ihr Unternehmen Weiterbildungen fördert und international tätig ist. Ich spreche Deutsch und Englisch und möchte Verantwortung übernehmen.
Personalchefin: Haben Sie schon Berufserfahrung im Kundenservice?
Bewerber: Ja, zwei Jahre. Ich habe Beschwerden bearbeitet und Termine organisiert.
Personalchefin: Gut. Wann könnten Sie anfangen?
Bewerber: Ab dem ersten Juni, nach meiner Probezeit beim aktuellen Arbeitgeber.`,
    questions: [
      { id: "h3q1", question: "Warum bewirbt sich die Person?", questionFr: "Pourquoi postule-t-elle ?", options: ["Wegen Weiterbildung und internationaler Arbeit", "Wegen kurzer Arbeitszeiten", "Weil Freunde dort arbeiten", "Nur wegen des Gehalts"], correct: 0 },
      { id: "h3q2", question: "Wie viel Erfahrung hat sie?", questionFr: "Quelle expérience ?", options: ["Zwei Jahre Kundenservice", "Keine Erfahrung", "Zehn Jahre", "Nur Praktikum ohne Kunden"], correct: 0 },
      { id: "h3q3", question: "Ab wann kann sie starten?", questionFr: "À partir de quand ?", options: ["Ab dem ersten Juni", "Sofort", "Nächstes Jahr", "Im September"], correct: 0 },
    ],
  },
  {
    id: "h4",
    title: "Podcast: Schlaf",
    titleFr: "Podcast : sommeil",
    type: "Monolog",
    script: `Viele unterschätzen, wie wichtig guter Schlaf für Konzentration und Gesundheit ist. Experten empfehlen feste Zeiten zum Schlafengehen, weniger Bildschirmzeit am Abend und ausreichend Bewegung am Tag. Koffein nach 16 Uhr kann den Schlaf stören. Wer unter Prüfungsstress steht, sollte kurze Pausen einplanen statt die ganze Nacht durchzulernen. Schon eine Woche mit besserer Routine kann die Leistung spürbar verbessern.`,
    questions: [
      { id: "h4q1", question: "Was wird für besseren Schlaf empfohlen?", questionFr: "Que recommande-t-on ?", options: ["Feste Zeiten, weniger Bildschirm, Bewegung", "Mehr Kaffee abends", "Nur nachts lernen", "Kein Sport"], correct: 0 },
      { id: "h4q2", question: "Wann kann Koffein problematisch sein?", questionFr: "Quand la caféine pose problème ?", options: ["Nach 16 Uhr", "Nur morgens", "Nie", "Nur am Wochenende"], correct: 0 },
      { id: "h4q3", question: "Was rät der Text bei Prüfungsstress?", questionFr: "Que conseille le texte en période d’examen ?", options: ["Pausen statt die ganze Nacht lernen", "Gar nicht schlafen", "Nur Videos schauen", "Kaffee ohne Pause"], correct: 0 },
    ],
  },
  {
    id: "h5",
    title: "Arztgespräch",
    titleFr: "Chez le médecin",
    type: "Dialog",
    script: `Arzt: Seit wann haben Sie die Beschwerden?
Patientin: Seit etwa drei Tagen. Ich habe Halsschmerzen und fühle mich schlapp.
Arzt: Haben Sie Fieber?
Patientin: Gestern Abend 38,5 Grad. Heute etwas weniger.
Arzt: Ich verschreibe Ihnen ein Medikament und empfehle zwei Tage Ruhe. Wenn es schlimmer wird, kommen Sie bitte wieder.
Patientin: Kann ich trotzdem zur Arbeit gehen?
Arzt: Besser nicht. Sie brauchen eine Krankmeldung.`,
    questions: [
      { id: "h5q1", question: "Seit wann gibt es Beschwerden?", questionFr: "Depuis quand ?", options: ["Seit etwa drei Tagen", "Seit einer Woche", "Seit heute Morgen", "Seit einem Monat"], correct: 0 },
      { id: "h5q2", question: "Was empfiehlt der Arzt?", questionFr: "Que recommande le médecin ?", options: ["Medikament und zwei Tage Ruhe", "Sofort Sport", "Nur Wasser trinken", "Weiterarbeiten"], correct: 0 },
      { id: "h5q3", question: "Darf die Patientin arbeiten?", questionFr: "Peut-elle travailler ?", options: ["Nein, sie braucht eine Krankmeldung", "Ja, voll", "Nur nachts", "Nur im Homeoffice ohne Pause"], correct: 0 },
    ],
  },
  {
    id: "h6",
    title: "WG-Casting",
    titleFr: "Casting colocation",
    type: "Dialog",
    script: `Bewohner: Also, das Zimmer ist 16 Quadratmeter, warmmiete 480 Euro inklusive Internet.
Interessentin: Klingt gut. Wie ist das mit Putzen und Gästen?
Bewohner: Wir haben einen Putzplan und Gäste sind okay, wenn man vorher Bescheid sagt.
Interessentin: Ich studiere und arbeite samstags. Bin relativ ruhig.
Bewohner: Passt. Du kannst nächste Woche Freitag einziehen, falls die Unterlagen stimmen.`,
    questions: [
      { id: "h6q1", question: "Wie hoch ist die Warmmiete?", questionFr: "Quel est le loyer charges comprises ?", options: ["480 Euro", "160 Euro", "800 Euro", "240 Euro"], correct: 0 },
      { id: "h6q2", question: "Was gilt für Gäste?", questionFr: "Quelle règle pour les invités ?", options: ["Okay, wenn man vorher Bescheid sagt", "Niemals erlaubt", "Nur am Wochenende", "Nur mit Kaution extra"], correct: 0 },
      { id: "h6q3", question: "Wann wäre der Einzug möglich?", questionFr: "Quand l’emménagement est-il possible ?", options: ["Nächste Woche Freitag", "Sofort heute", "In einem Jahr", "Nur im Sommer"], correct: 0 },
    ],
  },
  {
    id: "h7",
    title: "Kundengespräch Telekom",
    titleFr: "SAV télécom",
    type: "Dialog",
    script: `Mitarbeiterin: Guten Tag, wie kann ich Ihnen helfen?
Kunde: Mein Internet funktioniert seit gestern Abend nicht.
Mitarbeiterin: Haben Sie den Router schon neu gestartet?
Kunde: Ja, zweimal. Die Lichter blinken rot.
Mitarbeiterin: Dann schicke ich einen Techniker. Frühester Termin ist Donnerstag zwischen 10 und 14 Uhr. Geht das?
Kunde: Donnerstag ja. Bekomme ich eine Bestätigung?
Mitarbeiterin: Ja, per SMS und E-Mail.`,
    questions: [
      { id: "h7q1", question: "Seit wann gibt es das Problem?", questionFr: "Depuis quand y a-t-il un problème ?", options: ["Seit gestern Abend", "Seit einer Stunde", "Seit einer Woche", "Seit Montag früh"], correct: 0 },
      { id: "h7q2", question: "Wann kommt der Techniker?", questionFr: "Quand vient le technicien ?", options: ["Donnerstag zwischen 10 und 14 Uhr", "Heute Nachmittag", "Samstag früh", "Montag Abend"], correct: 0 },
      { id: "h7q3", question: "Wie kommt die Bestätigung?", questionFr: "Comment arrive la confirmation ?", options: ["Per SMS und E-Mail", "Nur per Post", "Nur telefonisch", "Gar nicht"], correct: 0 },
    ],
  },
  {
    id: "h8",
    title: "Radiobeitrag: Ehrenamt",
    titleFr: "Radio : bénévolat",
    type: "Monolog",
    script: `Heute sprechen wir über Ehrenamt. Viele Vereine suchen dringend Helferinnen und Helfer — vor allem für Nachmittagsangebote und Wochenendaktionen. Wer mitmachen möchte, braucht keine Vorerfahrung, sondern Zuverlässigkeit und Lust auf Teamarbeit. Auf der Plattform freiwillig.de findet man Angebote in der Nähe. Schon zwei Stunden pro Woche können einen großen Unterschied machen.`,
    questions: [
      { id: "h8q1", question: "Wofür werden Helfer besonders gesucht?", questionFr: "Pour quoi cherche-t-on surtout des bénévoles ?", options: ["Nachmittagsangebote und Wochenendaktionen", "Nur Nachtschichten", "Nur Bürojobs", "Nur Reisen"], correct: 0 },
      { id: "h8q2", question: "Was ist wichtiger als Vorerfahrung?", questionFr: "Qu’est-ce qui compte plus que l’expérience ?", options: ["Zuverlässigkeit und Teamarbeit", "Ein Auto", "Ein Studium", "Englisch C1"], correct: 0 },
      { id: "h8q3", question: "Wo findet man Angebote?", questionFr: "Où trouve-t-on des offres ?", options: ["Auf freiwillig.de", "Nur in der Zeitung", "Nur bei der Bank", "Nur in der Schule"], correct: 0 },
    ],
  },
  {
    id: "h9",
    title: "Im Bürgeramt",
    titleFr: "À la mairie",
    type: "Dialog",
    script: `Mitarbeiter: Guten Tag, was kann ich für Sie tun?
Bürgerin: Ich brauche eine Meldebescheinigung und möchte meine Adresse ummelden.
Mitarbeiter: Haben Sie Ihren Ausweis und den Mietvertrag dabei?
Bürgerin: Ja, beides. Wie lange dauert die Bearbeitung?
Mitarbeiter: Die Bescheinigung bekommen Sie heute. Die Ummeldung ist in wenigen Minuten erledigt.
Bürgerin: Super. Und was kostet das?
Mitarbeiter: Zwölf Euro insgesamt. Kartenzahlung ist möglich.`,
    questions: [
      { id: "h9q1", question: "Was braucht die Bürgerin?", questionFr: "De quoi a-t-elle besoin ?", options: ["Meldebescheinigung und Ummeldung", "Nur einen Pass", "Ein Visum", "Einen Führerschein"], correct: 0 },
      { id: "h9q2", question: "Welche Unterlagen muss sie zeigen?", questionFr: "Quels documents ?", options: ["Ausweis und Mietvertrag", "Nur Fotos", "Nur eine E-Mail", "Nur die Krankenkasse"], correct: 0 },
      { id: "h9q3", question: "Was kostet alles zusammen?", questionFr: "Combien ça coûte ?", options: ["Zwölf Euro", "Frei", "Fünfzig Euro", "Hundert Euro"], correct: 0 },
    ],
  },
  {
    id: "h10",
    title: "Wetterbericht",
    titleFr: "Bulletin météo",
    type: "Durchsage",
    script: `Guten Abend. Morgen erwartet uns ein wechselhafter Tag. Am Vormittag gibt es noch Sonne, am Nachmittag ziehen Wolken auf und lokal sind Schauer möglich. Die Temperaturen liegen zwischen 12 und 16 Grad. Am Wochenende wird es milder, aber windig. Nehmen Sie am besten eine Jacke mit, wenn Sie länger draußen sind.`,
    questions: [
      { id: "h10q1", question: "Wie ist das Wetter am Nachmittag?", questionFr: "Quel temps l’après-midi ?", options: ["Wolken und lokale Schauer möglich", "Nur Sonne", "Starker Schneefall", "Hitze über 30 Grad"], correct: 0 },
      { id: "h10q2", question: "Welche Temperaturen werden genannt?", questionFr: "Quelles températures ?", options: ["Zwischen 12 und 16 Grad", "Unter null", "Über 25 Grad", "Genau 20 Grad den ganzen Tag"], correct: 0 },
      { id: "h10q3", question: "Was wird fürs Wochenende gesagt?", questionFr: "Que dit-on pour le week-end ?", options: ["Milder, aber windig", "Extrem kalt", "Nur Regen ohne Pause", "Keine Änderung"], correct: 0 },
    ],
  },
  {
    id: "h11",
    title: "Uni-Info B2-Kurs",
    titleFr: "Info université cours B2",
    type: "Monolog",
    script: `Liebe Studierende, der Intensivkurs Deutsch B2 startet am 3. April und findet montags und mittwochs von 17:30 bis 19:45 Uhr statt. Bitte bringen Sie zum ersten Termin Ihren Einstufungstest und ein Heft mit. Die Kursgebühr beträgt 180 Euro. Bei Fragen schreiben Sie an deutschkurs@uni-beispiel.de. Plätze sind begrenzt.`,
    questions: [
      { id: "h11q1", question: "Wann startet der Kurs?", questionFr: "Quand commence le cours ?", options: ["Am 3. April", "Im Juni", "Am Montagfrüh ohne Datum", "Nächstes Jahr"], correct: 0 },
      { id: "h11q2", question: "Wann findet der Kurs statt?", questionFr: "Quand a lieu le cours ?", options: ["Montag und Mittwoch 17:30–19:45", "Nur samstags", "Täglich morgens", "Nur online ohne Zeiten"], correct: 0 },
      { id: "h11q3", question: "Was kostet der Kurs?", questionFr: "Combien coûte le cours ?", options: ["180 Euro", "Kostenlos", "50 Euro", "500 Euro"], correct: 0 },
    ],
  },
  {
    id: "h12",
    title: "Restaurant reservieren",
    titleFr: "Réserver au restaurant",
    type: "Dialog",
    script: `Kellnerin: Restaurant Lindenhof, guten Tag?
Gast: Hallo, ich möchte für Samstagabend einen Tisch für vier Personen reservieren.
Kellnerin: Gerne. Um wie viel Uhr?
Gast: Um 19:30, wenn möglich in der Nähe vom Fenster.
Kellnerin: 19:30 ist noch frei. Auf welchen Namen?
Gast: Berger. Und bitte ohne Schweinefleisch — zwei Gäste essen kein Schwein.
Kellnerin: Notiert. Bis Samstag!`,
    questions: [
      { id: "h12q1", question: "Für wann ist die Reservierung?", questionFr: "Pour quand ?", options: ["Samstagabend um 19:30", "Freitagmittag", "Sonntagfrüh", "Montag 12 Uhr"], correct: 0 },
      { id: "h12q2", question: "Wie viele Personen?", questionFr: "Combien de personnes ?", options: ["Vier", "Zwei", "Sechs", "Zehn"], correct: 0 },
      { id: "h12q3", question: "Welcher Wunsch wird genannt?", questionFr: "Quel souhait ?", options: ["Kein Schweinefleisch / Fensterplatz", "Nur Pizza", "Nur Stehtische", "Keine Reservierung nötig"], correct: 0 },
    ],
  },
  {
    id: "h13",
    title: "Podcast: Lernen mit Podcasts",
    titleFr: "Podcast : apprendre avec des podcasts",
    type: "Monolog",
    script: `Podcasts sind ideal für Zwischendurch: im Bus, beim Kochen oder beim Sport. Wählen Sie Themen, die Sie interessieren, und hören Sie zuerst ohne Text. Beim zweiten Mal können Sie mitschreiben. Pause und Wiederholen sind erlaubt. Zehn Minuten täglich bringen mehr als zwei Stunden einmal pro Monat.`,
    questions: [
      { id: "h13q1", question: "Wann kann man Podcasts nutzen?", questionFr: "Quand utiliser les podcasts ?", options: ["Zwischendurch, z. B. im Bus", "Nur in der Schule", "Nur nachts", "Nur ohne Handy"], correct: 0 },
      { id: "h13q2", question: "Was empfiehlt der Text zuerst?", questionFr: "Que recommande-t-il d’abord ?", options: ["Ohne Text hören", "Nur lesen ohne Hören", "Sofort übersetzen jedes Wort", "Zwei Stunden am Stück"], correct: 0 },
      { id: "h13q3", question: "Welche Lernfrequenz gilt als besser?", questionFr: "Quelle fréquence est meilleure ?", options: ["Zehn Minuten täglich", "Zwei Stunden einmal im Monat", "Nie wiederholen", "Nur einmal hören"], correct: 0 },
    ],
  },
  {
    id: "h14",
    title: "Fahrradwerkstatt",
    titleFr: "Atelier vélo",
    type: "Dialog",
    script: `Mechaniker: Was ist mit dem Rad los?
Kundin: Die Bremsen quietschen und der Reifen verliert Luft.
Mechaniker: Ich schaue mir das an. Reparatur dauert etwa eine Stunde und kostet ungefähr 45 Euro.
Kundin: Gut. Kann ich in der Zeit einen Leihwagen — äh, ein Leihrad bekommen?
Mechaniker: Ja, kostenlos für Kundinnen und Kunden. Bitte Ausweis dagelassen.
Kundin: Super, danke!`,
    questions: [
      { id: "h14q1", question: "Welche Probleme hat das Rad?", questionFr: "Quels problèmes ?", options: ["Bremsen quietschen und Reifen verliert Luft", "Nur die Klingel fehlt", "Motor kaputt", "Kein Schloss"], correct: 0 },
      { id: "h14q2", question: "Was kostet die Reparatur ungefähr?", questionFr: "Quel prix approx. ?", options: ["45 Euro", "10 Euro", "100 Euro", "Kostenlos"], correct: 0 },
      { id: "h14q3", question: "Was bekommt die Kundin während der Reparatur?", questionFr: "Que reçoit-elle pendant la réparation ?", options: ["Ein Leihrad gegen Ausweis", "Ein Auto", "Nichts", "Nur Kaffee"], correct: 0 },
    ],
  },
  {
    id: "h15",
    title: "Fitnessstudio-Beratung",
    titleFr: "Conseil salle de sport",
    type: "Dialog",
    script: `Berater: Willkommen! Suchen Sie ein Abo fürs Fitnessstudio?
Kundin: Ja, ich möchte zwei- bis dreimal pro Woche trainieren. Was kostet das?
Berater: Das Standardabo liegt bei 29,90 Euro im Monat, plus 50 Euro Startgebühr. Ohne Mindestlaufzeit.
Kundin: Gibt es Kursangebote?
Berater: Ja, Yoga und Rückenfit sind inklusive. Geräte-Einführung machen wir heute in 20 Minuten.`,
    questions: [
      { id: "h15q1", question: "Was kostet das Standardabo?", questionFr: "Quel prix l’abo standard ?", options: ["29,90 Euro im Monat", "50 Euro im Monat", "Kostenlos", "100 Euro"], correct: 0 },
      { id: "h15q2", question: "Gibt es eine Mindestlaufzeit?", questionFr: "Y a-t-il une durée minimale ?", options: ["Nein", "Ja, 24 Monate", "Ja, 12 Monate", "Nur für Yoga"], correct: 0 },
      { id: "h15q3", question: "Welche Kurse sind inklusive?", questionFr: "Quels cours sont inclus ?", options: ["Yoga und Rückenfit", "Nur Schwimmen", "Nur Boxen", "Keine Kurse"], correct: 0 },
    ],
  },
  {
    id: "h16",
    title: "Wohnungsübergabe",
    titleFr: "État des lieux",
    type: "Dialog",
    script: `Vermieter: Bitte schauen wir uns die Wohnung gemeinsam an. Hier ist das Übergabeprotokoll.
Mieterin: Der Wasserhahn tropft etwas. Können wir das notieren?
Vermieter: Ja. Die Kaution beträgt zwei Monatsmieten und wird auf ein Separatkonto gelegt.
Mieterin: Wann bekomme ich die Schlüssel?
Vermieter: Nach der Unterschrift, also in wenigen Minuten. Strom und Internet melden Sie selbst an.`,
    questions: [
      { id: "h16q1", question: "Was wird notiert?", questionFr: "Qu’est-ce qui est noté ?", options: ["Ein tropfender Wasserhahn", "Ein kaputtes Auto", "Fehlende Möbel", "Kein Protokoll"], correct: 0 },
      { id: "h16q2", question: "Wie hoch ist die Kaution?", questionFr: "Quelle caution ?", options: ["Zwei Monatsmieten", "Eine Monatsmiete", "Keine Kaution", "Sechs Monatsmieten"], correct: 0 },
      { id: "h16q3", question: "Wer meldet Strom und Internet an?", questionFr: "Qui souscrit électricité/internet ?", options: ["Die Mieterin selbst", "Der Vermieter immer", "Die Nachbarn", "Das Amt"], correct: 0 },
    ],
  },
  {
    id: "h17",
    title: "Durchsage Flughafen",
    titleFr: "Annonce aéroport",
    type: "Durchsage",
    script: `Attention please. Flug LH 482 nach Frankfurt hat Gatewechsel. Neues Gate ist B17. Boarding beginnt in zehn Minuten. Reisende mit Kindern und Personen mit eingeschränkter Mobilität dürfen zuerst boarden. Bitte halten Sie Boardingpass und Ausweis bereit.`,
    questions: [
      { id: "h17q1", question: "Was ändert sich?", questionFr: "Qu’est-ce qui change ?", options: ["Das Gate — neu B17", "Die Flugnummer komplett", "Das Ziel ist Paris", "Der Flug ist gestrichen"], correct: 0 },
      { id: "h17q2", question: "Wann beginnt das Boarding?", questionFr: "Quand commence l’embarquement ?", options: ["In zehn Minuten", "In einer Stunde", "Morgen", "Sofort ohne Pause"], correct: 0 },
      { id: "h17q3", question: "Wer darf zuerst boarden?", questionFr: "Qui embarque en premier ?", options: ["Familien mit Kindern und Personen mit eingeschränkter Mobilität", "Nur Business Class ohne Regel", "Niemand", "Nur Crew ohne Passagiere"], correct: 0 },
    ],
  },
  {
    id: "h18",
    title: "Podcast: Minimalismus",
    titleFr: "Podcast : minimalisme",
    type: "Monolog",
    script: `Minimalismus heißt nicht, nichts zu besitzen. Es bedeutet, bewusst zu entscheiden, was man wirklich braucht. Viele beginnen mit dem Kleiderschrank: Was wurde ein Jahr nicht getragen? Verschenken, verkaufen oder spenden. Danach fühlt sich der Alltag oft leichter an — weniger Chaos, klarere Prioritäten.`,
    questions: [
      { id: "h18q1", question: "Was bedeutet Minimalismus laut Text?", questionFr: "Que signifie le minimalisme ?", options: ["Bewusst entscheiden, was man braucht", "Gar nichts besitzen", "Nur online shoppen", "Alles wegwerfen sofort"], correct: 0 },
      { id: "h18q2", question: "Womit beginnen viele?", questionFr: "Par où commencent beaucoup ?", options: ["Mit dem Kleiderschrank", "Mit dem Auto kaufen", "Mit mehr Abos", "Mit Umzug ins Ausland"], correct: 0 },
      { id: "h18q3", question: "Welcher Effekt wird genannt?", questionFr: "Quel effet est cité ?", options: ["Weniger Chaos, klarere Prioritäten", "Mehr Stress", "Mehr Schulden", "Weniger Freizeit"], correct: 0 },
    ],
  },
  {
    id: "h19",
    title: "Bibliothek Anmeldung",
    titleFr: "Inscription bibliothèque",
    type: "Dialog",
    script: `Mitarbeiterin: Zur Anmeldung brauche ich einen Ausweis und eine Meldebescheinigung.
Student: Hier bitte. Was kostet der Ausweis für Studierende?
Mitarbeiterin: Zehn Euro im Jahr. Sie können bis zu zehn Medien gleichzeitig ausleihen, Leihfrist drei Wochen.
Student: Kann ich auch E-Books nutzen?
Mitarbeiterin: Ja, mit der Bibliotheksnummer und einem Passwort, das Sie heute festlegen.`,
    questions: [
      { id: "h19q1", question: "Welche Dokumente braucht man?", questionFr: "Quels documents ?", options: ["Ausweis und Meldebescheinigung", "Nur den Führerschein", "Nur eine E-Mail", "Keine Dokumente"], correct: 0 },
      { id: "h19q2", question: "Was kostet es für Studierende?", questionFr: "Quel tarif étudiant ?", options: ["Zehn Euro im Jahr", "Frei für immer", "50 Euro im Monat", "100 Euro"], correct: 0 },
      { id: "h19q3", question: "Wie lange ist die Leihfrist?", questionFr: "Quelle durée de prêt ?", options: ["Drei Wochen", "Einen Tag", "Ein Jahr", "Unbegrenzt"], correct: 0 },
    ],
  },
  {
    id: "h20",
    title: "Teammeeting",
    titleFr: "Réunion d’équipe",
    type: "Dialog",
    script: `Chefin: Kurz zur Lage: Die Deadline ist Freitag. Wer braucht Unterstützung?
Kollege: Ich bei der Präsentation. Die Zahlen sind fertig, aber das Design noch nicht.
Chefin: Okay, Lea hilft dir heute Nachmittag. Und bitte keine Überstunden ohne Absprache.
Kollegin: Soll das Meeting online oder im Büro sein?
Chefin: Hybrid — wer mag, kommt rein, die anderen per Video um 15 Uhr.`,
    questions: [
      { id: "h20q1", question: "Wann ist die Deadline?", questionFr: "Quelle deadline ?", options: ["Freitag", "Montag", "In einem Monat", "Keine Deadline"], correct: 0 },
      { id: "h20q2", question: "Wobei braucht der Kollege Hilfe?", questionFr: "Pour quoi a-t-il besoin d’aide ?", options: ["Beim Design der Präsentation", "Bei der Buchhaltung komplett", "Beim Umzug", "Beim Kochen"], correct: 0 },
      { id: "h20q3", question: "Wie findet das Meeting statt?", questionFr: "Comment se passe la réunion ?", options: ["Hybrid um 15 Uhr", "Nur offline um Mitternacht", "Nur per Brief", "Gar nicht"], correct: 0 },
    ],
  },

  {
    id: "h21",
    title: "Apotheke Beratung",
    titleFr: "Conseil en pharmacie",
    type: "Dialog",
    script: `Kundin: Guten Tag, ich habe seit zwei Tagen starke Halsschmerzen und leichtes Fieber.
Apotheker: Haben Sie Allergien gegen Medikamente?
Kundin: Nein. Ich brauche etwas zum Arbeiten, nichts, das müde macht.
Apotheker: Dann empfehle ich Lutschtabletten und ein Fiebersaft ohne stark sedierende Wirkung. Viel trinken, und wenn das Fieber über 39 steigt oder länger als drei Tage bleibt, bitte zum Arzt.
Kundin: Kann ich trotzdem Sport machen?
Apotheker: Besser nicht — schonen Sie sich heute und morgen.`,
    questions: [
      { id: "h21q1", question: "Welche Symptome hat die Kundin?", questionFr: "Quels symptômes ?", options: ["Halsschmerzen und leichtes Fieber", "Nur Beinbruch", "Nur Allergie gegen alles", "Keine Beschwerden"], correct: 0 },
      { id: "h21q2", question: "Was wünscht sie vom Medikament?", questionFr: "Que souhaite-t-elle ?", options: ["Dass es nicht müde macht", "Dass es stark sediert", "Nur Sportbooster", "Kein Rat"], correct: 0 },
      { id: "h21q3", question: "Wann soll sie zum Arzt?", questionFr: "Quand aller chez le médecin ?", options: ["Fieber über 39 oder länger als drei Tage", "Nie", "Nur nach dem Sport", "Sofort ohne Symptome"], correct: 0 },
    ],
  },
  {
    id: "h22",
    title: "Jobcenter Termin",
    titleFr: "Rendez-vous Jobcenter",
    type: "Dialog",
    script: `Berater: Guten Tag. Sie suchen eine Stelle im Lager. Haben Sie einen Staplerschein?
Bewerber: Noch nicht, aber ich kann den Kurs in zwei Wochen machen.
Berater: Gut. Bringen Sie zum nächsten Termin Lebenslauf, Zeugnisse und die Kursbestätigung mit. Wir haben auch eine Maßnahme zur Bewerbungsunterstützung dienstags.
Bewerber: Bekomme ich Fahrtkosten erstattet?
Berater: Ja, wenn Sie die Belege innerhalb von vierzehn Tagen einreichen.`,
    questions: [
      { id: "h22q1", question: "Was fehlt dem Bewerber noch?", questionFr: "Que lui manque-t-il ?", options: ["Der Staplerschein", "Der Lebenslauf komplett unmöglich", "Eine Wohnung", "Ein Visum"], correct: 0 },
      { id: "h22q2", question: "Was soll er zum nächsten Termin mitbringen?", questionFr: "Que doit-il apporter ?", options: ["Lebenslauf, Zeugnisse, Kursbestätigung", "Nur ein Foto", "Nur Bargeld", "Nichts"], correct: 0 },
      { id: "h22q3", question: "Wann Fahrtkosten erstatten?", questionFr: "Quand rembourser les frais ?", options: ["Belege in vierzehn Tagen einreichen", "Nie", "Nach einem Jahr", "Nur mündlich ohne Beleg"], correct: 0 },
    ],
  },
  {
    id: "h23",
    title: "Museumführung",
    titleFr: "Visite guidée musée",
    type: "Monolog",
    script: `Herzlich willkommen im Stadtmuseum. Die heutige Führung dauert 45 Minuten und endet in der Sonderausstellung zur Industriegeschichte. Fotografieren ohne Blitz ist erlaubt, bitte aber keine Selfie-Sticks. Toiletten finden Sie im Erdgeschoss links. Nach der Führung können Sie bis 18 Uhr frei durch die Sammlungen gehen. Fragen gerne am Ende jeder Station.`,
    questions: [
      { id: "h23q1", question: "Wie lange dauert die Führung?", questionFr: "Quelle durée ?", options: ["45 Minuten", "Zwei Stunden", "Fünf Minuten", "Den ganzen Tag ohne Ende"], correct: 0 },
      { id: "h23q2", question: "Was gilt für Fotos?", questionFr: "Quelle règle photos ?", options: ["Ohne Blitz, keine Selfie-Sticks", "Blitz Pflicht", "Keine Fotos je", "Nur Selfie-Sticks"], correct: 0 },
      { id: "h23q3", question: "Bis wann darf man danach bleiben?", questionFr: "Jusqu’à quand rester ?", options: ["Bis 18 Uhr", "Nur bis 12 Uhr", "Nur eine Minute", "Über Nacht"], correct: 0 },
    ],
  },
  {
    id: "h24",
    title: "Paketshop",
    titleFr: "Point relais colis",
    type: "Dialog",
    script: `Mitarbeiter: Guten Tag, Abholung oder Versand?
Kundin: Abholung. Hier ist der Code.
Mitarbeiter: Moment … Das Paket ist da, aber es braucht einen Ausweis. Unterschreiben Sie bitte hier.
Kundin: Kann ich auch das Nachbarpaket für Herrn Klein mitnehmen? Ich habe seine Vollmacht.
Mitarbeiter: Ja, mit Vollmacht und Ihrem Ausweis. Bitte innerhalb von sieben Tagen abholen, sonst geht es zurück.`,
    questions: [
      { id: "h24q1", question: "Was braucht man zur Abholung?", questionFr: "Que faut-il pour retirer ?", options: ["Code, Ausweis und Unterschrift", "Nur den Vornamen", "Nur Bargeld", "Nichts"], correct: 0 },
      { id: "h24q2", question: "Kann sie das Paket für Herrn Klein mitnehmen?", questionFr: "Peut-elle prendre le colis de M. Klein ?", options: ["Ja, mit Vollmacht und Ausweis", "Nein nie", "Nur ohne Ausweis", "Nur nach einem Monat"], correct: 0 },
      { id: "h24q3", question: "Was passiert nach sieben Tagen?", questionFr: "Que se passe-t-il après 7 jours ?", options: ["Das Paket geht zurück", "Es wird teurer unbegrenzt gelagert", "Es wird vernichtet ohne Info", "Nichts"], correct: 0 },
    ],
  },
  {
    id: "h25",
    title: "Uni-Mensa Ansage",
    titleFr: "Annonce cantine univ.",
    type: "Durchsage",
    script: `Achtung in der Mensa: Wegen einer Störung der Spülstraße gibt es heute nur Einweggeschirr. Das vegetarische Menü ist ausverkauft, alternativ gibt es Pasta mit Tomatensauce. Ab 14 Uhr schließen wir früher, um aufzuräumen. Studierendenausweis nicht vergessen — ohne Ausweis zahlen Sie den Gästepreis.`,
    questions: [
      { id: "h25q1", question: "Warum Einweggeschirr?", questionFr: "Pourquoi vaisselle jetable ?", options: ["Störung der Spülstraße", "Feiertag", "Zu viel Porzellan", "Nur zum Spaß"], correct: 0 },
      { id: "h25q2", question: "Was ist ausverkauft?", questionFr: "Qu’est-ce qui est épuisé ?", options: ["Das vegetarische Menü", "Alles", "Nur Wasser", "Nur Brot"], correct: 0 },
      { id: "h25q3", question: "Was ohne Studierendenausweis?", questionFr: "Sans carte étudiante ?", options: ["Gästepreis zahlen", "Essen gratis", "Kein Eintritt ins Gebäude überhaupt", "Extra Menü"], correct: 0 },
    ],
  },
  {
    id: "h26",
    title: "Bank Telefonat",
    titleFr: "Appel banque",
    type: "Dialog",
    script: `Bank: Guten Tag, Sicherheitshotline. Haben Sie gerade eine Kartenzahlung in Madrid versucht?
Kundin: Nein, ich bin in Köln. Bitte sperren Sie die Karte.
Bank: Erledigt. Eine neue Karte kommt in drei Werktagen per Post. Bis dahin können Sie mit der App bezahlen, Limit 500 Euro am Tag.
Kundin: Fallen Gebühren an?
Bank: Für die Sperrung und Ersatzkarte nein, wenn Betrug vorliegt.`,
    questions: [
      { id: "h26q1", question: "Warum ruft die Bank an?", questionFr: "Pourquoi la banque appelle ?", options: ["Verdächtige Zahlung in Madrid", "Nur Werbung", "Kreditangebot", "Konto schließen ohne Grund"], correct: 0 },
      { id: "h26q2", question: "Wann kommt die neue Karte?", questionFr: "Quand arrive la nouvelle carte ?", options: ["In drei Werktagen", "Sofort heute per Drohne", "In einem Jahr", "Nie"], correct: 0 },
      { id: "h26q3", question: "Wie hoch ist das App-Limit?", questionFr: "Quelle limite app ?", options: ["500 Euro am Tag", "Unbegrenzt", "5 Euro", "Kein Bezahlen möglich"], correct: 0 },
    ],
  },
  {
    id: "h27",
    title: "Wetterwarnung",
    titleFr: "Alerte météo",
    type: "Durchsage",
    script: `Unwetterwarnung für den Großraum: Am Nachmittag sind starke Böen und lokal Hagel möglich. Sichern Sie Gartenmöbel und vermeiden Sie Waldspaziergänge. Im Straßenverkehr rechnen Sie mit Behinderungen auf der A3. Die Warnung gilt bis 21 Uhr, danach lässt der Wind nach.`,
    questions: [
      { id: "h27q1", question: "Was droht am Nachmittag?", questionFr: "Que menace l’après-midi ?", options: ["Starke Böen und lokal Hagel", "Nur Sonne", "Schneechaos im Juli", "Erdbeben"], correct: 0 },
      { id: "h27q2", question: "Was soll man vermeiden?", questionFr: "Que faut-il éviter ?", options: ["Waldspaziergänge", "Das Sichern von Möbeln", "Radio hören", "Zu Hause bleiben ohne Grund"], correct: 0 },
      { id: "h27q3", question: "Bis wann gilt die Warnung?", questionFr: "Jusqu’à quand l’alerte ?", options: ["Bis 21 Uhr", "Bis morgen früh unklar", "Nur eine Minute", "Für immer"], correct: 0 },
    ],
  },
  {
    id: "h28",
    title: "WG-Casting",
    titleFr: "Casting colocation",
    type: "Dialog",
    script: `Bewohner: Also, die Miete beträgt 420 Euro warm, Kaution zwei Monatsmieten. Rauchen auf dem Balkon okay, in den Zimmern nicht.
Bewerberin: Ich studiere und arbeite samstags. Wie ist es mit Ruhezeiten?
Bewohner: Nach 23 Uhr bitte leise. Küche putzen wir im Wechselplan.
Bewerberin: Wann könnte ich einziehen?
Bewohner: Ab dem Ersten. Schick uns bis Sonntag eine kurze Nachricht, ob du die Zusage willst.`,
    questions: [
      { id: "h28q1", question: "Wie hoch ist die Warmmiete?", questionFr: "Quel loyer charges comprises ?", options: ["420 Euro", "100 Euro", "1000 Euro", "Kostenlos"], correct: 0 },
      { id: "h28q2", question: "Ab wann Ruhe?", questionFr: "Silence à partir de ?", options: ["Nach 23 Uhr", "Nach 12 Uhr mittags nur", "Nie", "Nur am Wochenende"], correct: 0 },
      { id: "h28q3", question: "Ab wann Einzug möglich?", questionFr: "Emménagement possible dès ?", options: ["Ab dem Ersten", "Sofort heute Nacht", "In zwei Jahren", "Nur im Sommer ohne Datum"], correct: 0 },
    ],
  },
  {
    id: "h29",
    title: "Fitnesskurs Absage",
    titleFr: "Annulation cours sport",
    type: "Monolog",
    script: `Hallo zusammen, hier ist das Studio Move. Der Yogakurs heute um 18 Uhr fällt wegen Erkrankung der Trainerin aus. Ihr könnt kostenlos auf den Kurs morgen 10 Uhr oder auf Pilates um 19 Uhr wechseln. Bitte sagt uns in der App bis 16 Uhr Bescheid. Wer nicht umbucht, erhält ein Guthaben für nächste Woche.`,
    questions: [
      { id: "h29q1", question: "Warum fällt Yoga aus?", questionFr: "Pourquoi yoga annulé ?", options: ["Erkrankung der Trainerin", "Zu schönes Wetter", "Studio geschlossen für immer", "Keine Anmeldungen je"], correct: 0 },
      { id: "h29q2", question: "Welche Alternativen gibt es?", questionFr: "Quelles alternatives ?", options: ["Morgen 10 Uhr Yoga oder Pilates 19 Uhr", "Nur Schwimmen nachts", "Keine Alternative", "Nur Refund in bar sofort ohne App"], correct: 0 },
      { id: "h29q3", question: "Bis wann in der App melden?", questionFr: "Répondre dans l’app avant ?", options: ["Bis 16 Uhr", "Bis Mitternacht nächste Woche", "Sofort ohne App", "Nie"], correct: 0 },
    ],
  },
  {
    id: "h30",
    title: "Praktikum Feedback",
    titleFr: "Feedback stage",
    type: "Dialog",
    script: `Chefin: Dein Bericht war klar strukturiert. Besonders gut: die Kundenstatistik.
Praktikant: Danke. Woran soll ich noch arbeiten?
Chefin: Präsentationen kürzer halten — maximal acht Folien — und E-Mails formeller an externe Partner.
Praktikant: Bekomme ich eine Empfehlung für die Uni?
Chefin: Ja, wenn du die nächsten zwei Wochen so weiterarbeitest. Das Abschlussgespräch ist Freitag um 11.`,
    questions: [
      { id: "h30q1", question: "Was war besonders gut?", questionFr: "Qu’est-ce qui était particulièrement bien ?", options: ["Die Kundenstatistik", "Nur die Länge der E-Mails", "Zu viele Folien", "Unpünktlichkeit"], correct: 0 },
      { id: "h30q2", question: "Was soll verbessert werden?", questionFr: "Que faut-il améliorer ?", options: ["Kürzere Präsentationen und formellere externe Mails", "Längere Folien ohne Ende", "Keine Berichte mehr", "Nur Smalltalk"], correct: 0 },
      { id: "h30q3", question: "Wann ist das Abschlussgespräch?", questionFr: "Quand l’entretien de fin ?", options: ["Freitag um 11", "Montag um Mitternacht", "In einem Jahr", "Gar nicht"], correct: 0 },
    ],
  },


  {
    id: "h31",
    title: "Bahnstreik Info",
    titleFr: "Info grève train",
    type: "Durchsage",
    script: `Achtung Reisende: Aufgrund eines Warnstreiks fallen heute zwischen 10 und 14 Uhr mehrere Regionalzüge aus. Bitte nutzen Sie die Ersatzbusse ab Gleis 1. Fernverkehr rollt mit etwa 20 Minuten Verspätung. Aktuelle Verbindungen finden Sie in der App oder am Schalter.`,
    questions: [
      { id: "h31q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Bahnstreik Info", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h31q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Achtung Reisende: Aufgrund eines Warnstreiks fallen heute zwischen 10 und 14 Uhr mehrere R", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h31q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Achtung Reisende: Aufgrund eines Warnstreiks fallen heute zwischen 10 und 14 Uhr mehrere R", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h32",
    title: "Arzt Termin verschieben",
    titleFr: "Report RDV médecin",
    type: "Dialog",
    script: `Patient: Guten Tag, ich muss meinen Termin am Donnerstag verschieben, ich habe Grippe.
Praxis: Passt Ihnen Montag um 9:30?
Patient: Ja. Brauche ich ein neues Rezept für mein Asthmaspray?
Praxis: Bringen Sie die Packung mit. Kommen Sie bitte 10 Minuten früher.`,
    questions: [
      { id: "h32q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Arzt Termin verschieben", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h32q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Praxis: Passt Ihnen Montag um 9:30?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h32q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Praxis: Bringen Sie die Packung mit. Kommen Sie bitte 10 Minuten früher.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h33",
    title: "Supermarkt Durchsage",
    titleFr: "Annonce supermarché",
    type: "Durchsage",
    script: `Liebe Kunden, in Gang 3 gibt es Obst zum Aktionspreis. Die Käsetheke schließt heute um 19 Uhr. Pfandflaschen bitte am Automaten am Eingang. Unser Personal hilft bei schweren Einkäufen bis zum Parkplatz.`,
    questions: [
      { id: "h33q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Supermarkt Durchsage", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h33q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Liebe Kunden, in Gang 3 gibt es Obst zum Aktionspreis. Die Käsetheke schließt heute um 19 ", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h33q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Liebe Kunden, in Gang 3 gibt es Obst zum Aktionspreis. Die Käsetheke schließt heute um 19 ", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h34",
    title: "IT Helpdesk",
    titleFr: "Support informatique",
    type: "Dialog",
    script: `Mitarbeiter: Mein Laptop startet seit heute früh nicht richtig.
Support: Haben Sie Updates installiert?
Mitarbeiter: Ja, gestern Abend.
Support: Starten Sie im abgesicherten Modus und notieren Sie die Meldung. Anleitung per Mail. Sonst Gerät bis 16 Uhr in Raum 2.12.`,
    questions: [
      { id: "h34q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["IT Helpdesk", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h34q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Support: Haben Sie Updates installiert?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h34q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Support: Starten Sie im abgesicherten Modus und notieren Sie die Meldung. Anleitung per Ma", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h35",
    title: "Fitnessstudio Abo",
    titleFr: "Abonnement salle",
    type: "Dialog",
    script: `Beraterin: Das Flex-Abo kostet 39 Euro, Pause möglich ab dem zweiten Monat.
Kunde: Sind Handtücher inklusive?
Beraterin: Nein, Verleih für 1 Euro. Einführungstraining gratis in der ersten Woche.
Kunde: Kann ich heute starten?
Beraterin: Ja, nach den Gesundheitsfragen.`,
    questions: [
      { id: "h35q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Fitnessstudio Abo", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h35q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kunde: Sind Handtücher inklusive?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h35q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Beraterin: Ja, nach den Gesundheitsfragen.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h36",
    title: "Hotel Check-in",
    titleFr: "Check-in hôtel",
    type: "Dialog",
    script: `Rezeption: Zimmer 412, Frühstück 6:30 bis 10. WLAN-Passwort liegt auf dem Tisch.
Gast: Parkplatz?
Rezeption: 12 Euro pro Nacht in der Tiefgarage. Sauna bis 21 Uhr.
Gast: Wecken um 6:45?
Rezeption: Ich notiere das.`,
    questions: [
      { id: "h36q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Hotel Check-in", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h36q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Gast: Parkplatz?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h36q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Rezeption: Ich notiere das.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h37",
    title: "Uni Einschreibung",
    titleFr: "Inscription univ.",
    type: "Dialog",
    script: `Student: Ich möchte mich für den Sprachkurs B2 nachträglich anmelden.
Sekretariat: Plätze sind knapp. Einstufungstest?
Student: Ja, 68 Punkte.
Sekretariat: Warteliste Kurs C. Bestätigung bis Freitag. Gebühr 120 Euro bei Zusage.`,
    questions: [
      { id: "h37q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Uni Einschreibung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h37q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Sekretariat: Plätze sind knapp. Einstufungstest?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h37q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Sekretariat: Warteliste Kurs C. Bestätigung bis Freitag. Gebühr 120 Euro bei Zusage.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h38",
    title: "Wetter Warnung Stadt",
    titleFr: "Alerte météo ville",
    type: "Durchsage",
    script: `Die Stadt warnt vor Glätte ab Mitternacht. Bitte Tempo reduzieren und ÖPNV nutzen. Stadtbusse im 20-Minuten-Takt. Schulen bleiben geöffnet. Infos unter stadt.de/wetter.`,
    questions: [
      { id: "h38q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Wetter Warnung Stadt", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h38q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Die Stadt warnt vor Glätte ab Mitternacht. Bitte Tempo reduzieren und ÖPNV nutzen. Stadtbu", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h38q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Die Stadt warnt vor Glätte ab Mitternacht. Bitte Tempo reduzieren und ÖPNV nutzen. Stadtbu", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h39",
    title: "Friseur Termin",
    titleFr: "RDV coiffeur",
    type: "Dialog",
    script: `Kundin: Haben Sie morgen früh Schnitt und Farbe?
Friseur: Um 8:30 frei, Dauer ca. 90 Minuten.
Kundin: Passt. Ich bringe ein Foto.
Friseur: Absagen bis 18 Uhr heute, sonst Gebühr.`,
    questions: [
      { id: "h39q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Friseur Termin", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h39q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Friseur: Um 8:30 frei, Dauer ca. 90 Minuten.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h39q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Friseur: Absagen bis 18 Uhr heute, sonst Gebühr.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h40",
    title: "Polizei Fahrrad",
    titleFr: "Police vélo",
    type: "Dialog",
    script: `Polizist: Ihr Licht geht nicht. Normal 20 Euro, heute ein Hinweis wenn Sie es reparieren.
Fahrer: Ich fahre zur Werkstatt.
Polizist: Helm empfohlen, keine Pflicht für Erwachsene.`,
    questions: [
      { id: "h40q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Polizei Fahrrad", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h40q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Fahrer: Ich fahre zur Werkstatt.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h40q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Polizist: Helm empfohlen, keine Pflicht für Erwachsene.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h41",
    title: "Mensa Menüänderung",
    titleFr: "Changement menu",
    type: "Durchsage",
    script: `In der Mensa entfällt das Fischmenü. Stattdessen Gemüsecurry mit Reis. Allergene an der Theke. Online-Vorbesteller erhalten Gutschrift in der App innerhalb von 24 Stunden.`,
    questions: [
      { id: "h41q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Mensa Menüänderung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h41q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["In der Mensa entfällt das Fischmenü. Stattdessen Gemüsecurry mit Reis. Allergene an der Th", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h41q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["In der Mensa entfällt das Fischmenü. Stattdessen Gemüsecurry mit Reis. Allergene an der Th", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h42",
    title: "Vermieter Reparatur",
    titleFr: "Réparation proprio",
    type: "Dialog",
    script: `Mieter: Der Boiler liefert nur kaltes Wasser seit gestern.
Vermieter: Techniker morgen zwischen 10 und 12. Sind Sie da?
Mieter: Ja. Versicherung?
Vermieter: Zuerst Ursache klären. Sicherungskasten zugänglich lassen.`,
    questions: [
      { id: "h42q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Vermieter Reparatur", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h42q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Vermieter: Techniker morgen zwischen 10 und 12. Sind Sie da?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h42q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Vermieter: Zuerst Ursache klären. Sicherungskasten zugänglich lassen.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h43",
    title: "Flughafen Gate",
    titleFr: "Porte aéroport",
    type: "Durchsage",
    script: `Flug LH401 nach Berlin: Gate wechselt von A12 auf A18. Boarding in 15 Minuten. Familien und mobilitätseingeschränkte Personen zuerst. Bordkarte und Ausweis bereithalten.`,
    questions: [
      { id: "h43q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Flughafen Gate", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h43q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Flug LH401 nach Berlin: Gate wechselt von A12 auf A18. Boarding in 15 Minuten. Familien un", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h43q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Flug LH401 nach Berlin: Gate wechselt von A12 auf A18. Boarding in 15 Minuten. Familien un", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h44",
    title: "Nachhilfe Absprache",
    titleFr: "Cours de soutien",
    type: "Dialog",
    script: `Lehrerin: Donnerstags 17 Uhr Grammatik, samstags Hörverstehen online.
Schüler: Schicht — verschieben möglich?
Lehrerin: 24 Stunden vorher Bescheid. Materialien in der Cloud.`,
    questions: [
      { id: "h44q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Nachhilfe Absprache", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h44q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Schüler: Schicht — verschieben möglich?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h44q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Lehrerin: 24 Stunden vorher Bescheid. Materialien in der Cloud.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h45",
    title: "Stadtbücherei Lesung",
    titleFr: "Lecture bibliothèque",
    type: "Monolog",
    script: `Freitag 19 Uhr liest Mira Kell aus ihrem Roman. Eintritt frei, Anmeldung in der App. Restkarten ab 18:30. Danach Signierstunde im Café. Keine Kinderbetreuung.`,
    questions: [
      { id: "h45q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Stadtbücherei Lesung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h45q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Freitag 19 Uhr liest Mira Kell aus ihrem Roman. Eintritt frei, Anmeldung in der App. Restk", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h45q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Freitag 19 Uhr liest Mira Kell aus ihrem Roman. Eintritt frei, Anmeldung in der App. Restk", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h46",
    title: "Versicherung Schaden",
    titleFr: "Sinistre assurance",
    type: "Dialog",
    script: `Kunde: Handy-Display kaputt, ich habe Geräteversicherung.
Agentin: Fotos und Rechnung in fünf Tagen. Selbstbeteiligung 50 Euro.
Kunde: Prüfdauer?
Agentin: Etwa sieben Werktage, dann SMS.`,
    questions: [
      { id: "h46q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Versicherung Schaden", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h46q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Agentin: Fotos und Rechnung in fünf Tagen. Selbstbeteiligung 50 Euro.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h46q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Agentin: Etwa sieben Werktage, dann SMS.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h47",
    title: "Bus Verspätung",
    titleFr: "Retard bus",
    type: "Durchsage",
    script: `Linie 8 Richtung Hauptbahnhof hat 12 Minuten Verspätung wegen Unfall. Alternative: Linie 3 bis Marktplatz umsteigen. Zeitkarten ohne Aufpreis im Ersatzverkehr.`,
    questions: [
      { id: "h47q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Bus Verspätung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h47q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Linie 8 Richtung Hauptbahnhof hat 12 Minuten Verspätung wegen Unfall. Alternative: Linie 3", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h47q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Linie 8 Richtung Hauptbahnhof hat 12 Minuten Verspätung wegen Unfall. Alternative: Linie 3", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h48",
    title: "Praktikum Zeugnis",
    titleFr: "Attestation stage",
    type: "Dialog",
    script: `Praktikantin: Wann bekomme ich mein Zeugnis?
Chefin: Entwurf bis Mittwoch, Korrekturen möglich.
Praktikantin: Stempel und Original?
Chefin: Abholung Freitag oder Scan am selben Tag.`,
    questions: [
      { id: "h48q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Praktikum Zeugnis", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h48q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Chefin: Entwurf bis Mittwoch, Korrekturen möglich.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h48q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Chefin: Abholung Freitag oder Scan am selben Tag.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h49",
    title: "Konzert Einlass",
    titleFr: "Entrée concert",
    type: "Durchsage",
    script: `Einlass 19 Uhr, Beginn 20 Uhr. Taschen größer als DIN A4 an die Garderobe, 2 Euro. Keine Getränke von außen. Notausgänge sind ausgeschildert.`,
    questions: [
      { id: "h49q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Konzert Einlass", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h49q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Einlass 19 Uhr, Beginn 20 Uhr. Taschen größer als DIN A4 an die Garderobe, 2 Euro. Keine G", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h49q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Einlass 19 Uhr, Beginn 20 Uhr. Taschen größer als DIN A4 an die Garderobe, 2 Euro. Keine G", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h50",
    title: "Steuerberatung Termin",
    titleFr: "RDV impôts",
    type: "Dialog",
    script: `Berater: Ich brauche Lohnsteuerbescheinigung und Mietvertrag.
Klient: Digital schicken?
Berater: Ja, bis zum 10. Gespräch ca. 45 Minuten.
Klient: Kosten?
Berater: 180 Euro inkl. Einreichung.`,
    questions: [
      { id: "h50q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Steuerberatung Termin", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h50q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Klient: Digital schicken?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h50q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Berater: 180 Euro inkl. Einreichung.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h51",
    title: "Schwimmbad Regeln",
    titleFr: "Règles piscine",
    type: "Monolog",
    script: `Bitte duschen vor dem Becken. Kinder unter 8 mit Aufsicht. Rutsche bis 18 Uhr. Ringe nur im Nichtschwimmerbereich. Fundbüro neben dem Kiosk.`,
    questions: [
      { id: "h51q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Schwimmbad Regeln", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h51q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Bitte duschen vor dem Becken. Kinder unter 8 mit Aufsicht. Rutsche bis 18 Uhr. Ringe nur i", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h51q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Bitte duschen vor dem Becken. Kinder unter 8 mit Aufsicht. Rutsche bis 18 Uhr. Ringe nur i", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h52",
    title: "Job Interview online",
    titleFr: "Entretien en ligne",
    type: "Dialog",
    script: `HR: Video um 10, Kamera an, ruhiger Raum.
Bewerber: Präsentation teilen?
HR: Maximal fünf Folien, dann 15 Minuten Fragen.
Bewerber: Ich teste den Link heute Abend.`,
    questions: [
      { id: "h52q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Job Interview online", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h52q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Bewerber: Präsentation teilen?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h52q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Bewerber: Ich teste den Link heute Abend.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h53",
    title: "Apotheken Notdienst",
    titleFr: "Pharmacie de garde",
    type: "Durchsage",
    script: `Dienstapotheke heute Nacht: Nord-Apotheke, Schillerstraße 5, bis 8 Uhr. Rezepte mitbringen. Notfall 112. Adressen unter apotheken.de.`,
    questions: [
      { id: "h53q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Apotheken Notdienst", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h53q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Dienstapotheke heute Nacht: Nord-Apotheke, Schillerstraße 5, bis 8 Uhr. Rezepte mitbringen", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h53q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Dienstapotheke heute Nacht: Nord-Apotheke, Schillerstraße 5, bis 8 Uhr. Rezepte mitbringen", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h54",
    title: "Umzug Helfer",
    titleFr: "Aide déménagement",
    type: "Dialog",
    script: `Freund: Samstag ab 9 helfen? Pizza gibt’s.
Helfer: Wie viele Kartons?
Freund: Etwa 40 plus Sofa. Transporter bis 14 Uhr.
Helfer: Ich bringe zwei Freunde. Parken im Hof?
Freund: Ja.`,
    questions: [
      { id: "h54q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Umzug Helfer", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h54q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Helfer: Wie viele Kartons?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h54q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Freund: Ja.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h55",
    title: "Theater Abendkasse",
    titleFr: "Caisse théâtre",
    type: "Dialog",
    script: `Besucher: Noch Karten für heute?
Kasse: Reihe 12 seitlich, 28 Euro. Ermäßigung mit Studierendenausweis.
Besucher: Beginn?
Kasse: 19:30, Einlass 19:00. Pause ca. 20 Minuten.`,
    questions: [
      { id: "h55q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Theater Abendkasse", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h55q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kasse: Reihe 12 seitlich, 28 Euro. Ermäßigung mit Studierendenausweis.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h55q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Kasse: 19:30, Einlass 19:00. Pause ca. 20 Minuten.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h56",
    title: "Werkstatt Auto",
    titleFr: "Garage auto",
    type: "Dialog",
    script: `Mechatroniker: Bremsbeläge runter, Wechsel ca. 220 Euro.
Kundin: Dauer?
Mechatroniker: Zwei Stunden. Leihwagen 15 Euro plus Führerschein.
Kundin: Bitte machen. Warten möglich?
Mechatroniker: Ja, WLAN im Warteraum.`,
    questions: [
      { id: "h56q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Werkstatt Auto", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h56q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kundin: Dauer?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h56q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Mechatroniker: Ja, WLAN im Warteraum.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h57",
    title: "Kindergarten Info",
    titleFr: "Info crèche",
    type: "Monolog",
    script: `Elternabend Dienstag 18 Uhr, Gruppe Sonne. Thema Ausflüge und Allergien. Bring- und Abholzeiten pünktlich. Flohmarkt-Spenden bis Freitag. Fragen an kita@stadt.de.`,
    questions: [
      { id: "h57q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Kindergarten Info", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h57q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Elternabend Dienstag 18 Uhr, Gruppe Sonne. Thema Ausflüge und Allergien. Bring- und Abholz", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h57q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Elternabend Dienstag 18 Uhr, Gruppe Sonne. Thema Ausflüge und Allergien. Bring- und Abholz", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h58",
    title: "Post Filiale",
    titleFr: "Bureau de poste",
    type: "Dialog",
    script: `Kunde: Paket nach Frankreich, wie lange?
Mitarbeiter: Standard 3–5 Werktage, Express bis 48 Stunden.
Kunde: Zollpapiere?
Mitarbeiter: Unter 150 Euro meist nicht, Inhalt deklarieren.`,
    questions: [
      { id: "h58q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Post Filiale", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h58q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Mitarbeiter: Standard 3–5 Werktage, Express bis 48 Stunden.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h58q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Mitarbeiter: Unter 150 Euro meist nicht, Inhalt deklarieren.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h59",
    title: "Sportplatz Buchung",
    titleFr: "Réservation terrain",
    type: "Dialog",
    script: `Spieler: Platz Samstag 10–11?
Verwalter: Frei, 18 Euro. Kaution 20 Euro.
Spieler: Flutlicht?
Verwalter: Ab 17 Uhr plus 5 Euro. Absage bis Freitag 12 Uhr.`,
    questions: [
      { id: "h59q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Sportplatz Buchung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h59q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Verwalter: Frei, 18 Euro. Kaution 20 Euro.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h59q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Verwalter: Ab 17 Uhr plus 5 Euro. Absage bis Freitag 12 Uhr.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h60",
    title: "Campus WLAN Störung",
    titleFr: "Panne Wi-Fi campus",
    type: "Durchsage",
    script: `Campus-WLAN heute 13–15 Uhr eingeschränkt. Gastzugang in Bibliotheken oder mobile Daten. VPN kann betroffen sein. Entschuldigung — IT-Service.`,
    questions: [
      { id: "h60q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Campus WLAN Störung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h60q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Campus-WLAN heute 13–15 Uhr eingeschränkt. Gastzugang in Bibliotheken oder mobile Daten. V", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h60q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Campus-WLAN heute 13–15 Uhr eingeschränkt. Gastzugang in Bibliotheken oder mobile Daten. V", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h61",
    title: "Zahnarzt Kontrolle",
    titleFr: "Contrôle dentiste",
    type: "Dialog",
    script: `Zahnärztin: Kontrolle unauffällig, Reinigung sinnvoll.
Patient: Kosten?
Zahnärztin: 80 Euro, Dienstag 8 Uhr frei.
Patient: Vorher Kaffee?
Zahnärztin: Besser danach.`,
    questions: [
      { id: "h61q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Zahnarzt Kontrolle", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h61q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Patient: Kosten?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h61q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Zahnärztin: Besser danach.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h62",
    title: "Marktstand Bio",
    titleFr: "Stand bio marché",
    type: "Dialog",
    script: `Verkäufer: Äpfel regional, 3 Euro das Kilo.
Kundin: Auch Eier?
Verkäufer: Freiland, 6er 2,80. Karte ab 5 Euro.
Kundin: Ein Kilo Äpfel und Eier.`,
    questions: [
      { id: "h62q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Marktstand Bio", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h62q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kundin: Auch Eier?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h62q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Kundin: Ein Kilo Äpfel und Eier.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h63",
    title: "Bahn Sitzplatz",
    titleFr: "Place assise train",
    type: "Dialog",
    script: `Schaffner: Reservierung Wagen 3 Sitz 42. Zug stark besetzt.
Fahrgast: Anschluss Köln?
Schaffner: Bei 10 Minuten Verspätung schaffen Sie ihn, sonst über Düsseldorf.`,
    questions: [
      { id: "h63q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Bahn Sitzplatz", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h63q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Fahrgast: Anschluss Köln?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h63q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Schaffner: Bei 10 Minuten Verspätung schaffen Sie ihn, sonst über Düsseldorf.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h64",
    title: "Coaching Termin",
    titleFr: "Séance coaching",
    type: "Dialog",
    script: `Coach: Heute Vorstellungsgespräch üben, 50 Minuten.
Klientin: Business-Outfit?
Coach: Ja. Feedback mündlich und als Notiz.
Klientin: Aufnehmen?
Coach: Nur privat für dich.`,
    questions: [
      { id: "h64q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Coaching Termin", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h64q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Klientin: Business-Outfit?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h64q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Coach: Nur privat für dich.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h65",
    title: "Stadtfest Absperrung",
    titleFr: "Festival fermeture",
    type: "Durchsage",
    script: `Wegen Stadtfest Hauptstraße Samstag und Sonntag gesperrt. Busse über Ringstraße. Anwohner mit Ausweis durch. Parkhäuser Ost und West frühzeitig nutzen.`,
    questions: [
      { id: "h65q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Stadtfest Absperrung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h65q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Wegen Stadtfest Hauptstraße Samstag und Sonntag gesperrt. Busse über Ringstraße. Anwohner ", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h65q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Wegen Stadtfest Hauptstraße Samstag und Sonntag gesperrt. Busse über Ringstraße. Anwohner ", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h66",
    title: "Laptop Leihe Uni",
    titleFr: "Prêt laptop univ.",
    type: "Dialog",
    script: `Student: Leihgerät für die Prüfung?
Bib: Gegen Ausweis, Rückgabe 18 Uhr. Keine eigenen Installationen.
Student: Office drauf?
Bib: Ja plus Browser. Schaden sofort melden.`,
    questions: [
      { id: "h66q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Laptop Leihe Uni", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h66q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Bib: Gegen Ausweis, Rückgabe 18 Uhr. Keine eigenen Installationen.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h66q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Bib: Ja plus Browser. Schaden sofort melden.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h67",
    title: "Hundeschule Kurs",
    titleFr: "Cours école canine",
    type: "Dialog",
    script: `Trainer: Welpenkurs mittwochs 17 Uhr, sechs Termine, 90 Euro.
Halterin: Impfungen?
Trainer: Nachweis erste Stunde. Bei Regen in der Halle.
Halterin: Ich melde online an.`,
    questions: [
      { id: "h67q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Hundeschule Kurs", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h67q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Halterin: Impfungen?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h67q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Halterin: Ich melde online an.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h68",
    title: "Strom Ablesung",
    titleFr: "Relève compteur",
    type: "Durchsage",
    script: `Stadtwerke bitten um Selbstablesung bis zum 15. Foto in der App. Sonst Schätzung. Hotline 0800-123456, Mo–Fr 8–18.`,
    questions: [
      { id: "h68q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Strom Ablesung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h68q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Stadtwerke bitten um Selbstablesung bis zum 15. Foto in der App. Sonst Schätzung. Hotline ", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h68q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Stadtwerke bitten um Selbstablesung bis zum 15. Foto in der App. Sonst Schätzung. Hotline ", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h69",
    title: "Café Bestellung",
    titleFr: "Commande café",
    type: "Dialog",
    script: `Kellner: Was darf’s sein?
Gast: Cappuccino und Apfelkuchen zum Mitnehmen.
Kellner: Mit Sahne?
Gast: Ohne. Karte?
Kellner: Ab 5 Euro. Etwa fünf Minuten.`,
    questions: [
      { id: "h69q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Café Bestellung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h69q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Gast: Cappuccino und Apfelkuchen zum Mitnehmen.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h69q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Kellner: Ab 5 Euro. Etwa fünf Minuten.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h70",
    title: "Sicherheitsübung Büro",
    titleFr: "Exercice sécurité",
    type: "Durchsage",
    script: `Um 11 Uhr Evakuierungsübung. Treppenhäuser nutzen, keine Aufzüge. Sammelpunkt Parkplatz Nord. Ca. 15 Minuten. Danke für Mitarbeit.`,
    questions: [
      { id: "h70q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Sicherheitsübung Büro", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h70q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Um 11 Uhr Evakuierungsübung. Treppenhäuser nutzen, keine Aufzüge. Sammelpunkt Parkplatz No", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h70q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Um 11 Uhr Evakuierungsübung. Treppenhäuser nutzen, keine Aufzüge. Sammelpunkt Parkplatz No", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h71",
    title: "Fahrradverleih Tourist",
    titleFr: "Location vélo",
    type: "Dialog",
    script: `Touristin: Zwei Räder für den Tag?
Verleih: 12 Euro inkl. Schloss, Helm optional 2 Euro. Rückgabe bis 19 Uhr.
Touristin: Radwege-Karte?
Verleih: Kostenlos. Pfand 50 Euro oder Ausweis.`,
    questions: [
      { id: "h71q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Fahrradverleih Tourist", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h71q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Verleih: 12 Euro inkl. Schloss, Helm optional 2 Euro. Rückgabe bis 19 Uhr.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h71q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Verleih: Kostenlos. Pfand 50 Euro oder Ausweis.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h72",
    title: "Eltern Sprechstunde",
    titleFr: "Heure parents",
    type: "Dialog",
    script: `Lehrer: Mündlich gut, schriftlich fehlen Konnektoren.
Mutter: Hilfe zu Hause?
Lehrer: Kurze Texte und 15 Minuten Lesen täglich.
Mutter: Nächster Test?
Lehrer: In zwei Wochen, Themenblatt per Mail.`,
    questions: [
      { id: "h72q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Eltern Sprechstunde", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h72q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Mutter: Hilfe zu Hause?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h72q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Lehrer: In zwei Wochen, Themenblatt per Mail.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h73",
    title: "Lebensmittel Rückruf",
    titleFr: "Rappel alimentaire",
    type: "Durchsage",
    script: `Rückruf: Joghurt FrischTag Charge 22B wegen möglicher Fremdkörper. Nicht verzehren, zurückgeben gegen Erstattung. Hotline 0800-555000.`,
    questions: [
      { id: "h73q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Lebensmittel Rückruf", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h73q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Rückruf: Joghurt FrischTag Charge 22B wegen möglicher Fremdkörper. Nicht verzehren, zurück", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h73q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Rückruf: Joghurt FrischTag Charge 22B wegen möglicher Fremdkörper. Nicht verzehren, zurück", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h74",
    title: "Coworking Tagespass",
    titleFr: "Pass coworking",
    type: "Dialog",
    script: `Gast: Tagespass inkl. WLAN und Kaffee?
Host: 18 Euro, Meetingraum 5 Euro/Stunde. Ruhezone ab 14 Uhr.
Gast: Drucken?
Host: 10 Cent s/w, Anmeldung mit Ausweis.`,
    questions: [
      { id: "h74q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Coworking Tagespass", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h74q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Host: 18 Euro, Meetingraum 5 Euro/Stunde. Ruhezone ab 14 Uhr.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h74q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Host: 10 Cent s/w, Anmeldung mit Ausweis.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h75",
    title: "Nachtbus Info",
    titleFr: "Bus de nuit",
    type: "Durchsage",
    script: `Nachtbus N2 ab 0:30 stündlich Hauptbahnhof bis Uni-Campus. Fahrscheine wie tagsüber. Bei Großveranstaltungen Extra-Kurse in der App. Security an Bord.`,
    questions: [
      { id: "h75q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Nachtbus Info", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h75q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Nachtbus N2 ab 0:30 stündlich Hauptbahnhof bis Uni-Campus. Fahrscheine wie tagsüber. Bei G", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h75q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Nachtbus N2 ab 0:30 stündlich Hauptbahnhof bis Uni-Campus. Fahrscheine wie tagsüber. Bei G", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h76",
    title: "Fotograf Termin",
    titleFr: "RDV photographe",
    type: "Dialog",
    script: `Kundin: Bewerbungsfotos, wann frei?
Fotograf: Donnerstag 16 Uhr, 45 Minuten, 60 Euro inkl. 4 Retuschen.
Kundin: Kleidung?
Fotograf: Unifarben. Bitte 5 Minuten früher.`,
    questions: [
      { id: "h76q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Fotograf Termin", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h76q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Fotograf: Donnerstag 16 Uhr, 45 Minuten, 60 Euro inkl. 4 Retuschen.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h76q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Fotograf: Unifarben. Bitte 5 Minuten früher.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h77",
    title: "Behörden Wartenummer",
    titleFr: "File administration",
    type: "Dialog",
    script: `Bürger: Termin 10:20, wo Nummer ziehen?
Sachbearbeiterin: Automat links, Kategorie B. Wartezeit ca. 15 Minuten.
Bürger: Unterlage nachreichen?
Sachbearbeiterin: Innerhalb einer Woche im Portal.`,
    questions: [
      { id: "h77q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Behörden Wartenummer", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h77q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Sachbearbeiterin: Automat links, Kategorie B. Wartezeit ca. 15 Minuten.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h77q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Sachbearbeiterin: Innerhalb einer Woche im Portal.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h78",
    title: "Festival Camping",
    titleFr: "Camping festival",
    type: "Monolog",
    script: `Campingöffnung Freitag 12 Uhr. Zelte Zone C, Gas max. 5 kg. Duschen 1 Euro. Keine Glasflaschen. Fundbüro neben Bühne 2. Unwetter-Ansagen beachten.`,
    questions: [
      { id: "h78q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Festival Camping", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h78q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Campingöffnung Freitag 12 Uhr. Zelte Zone C, Gas max. 5 kg. Duschen 1 Euro. Keine Glasflas", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h78q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Campingöffnung Freitag 12 Uhr. Zelte Zone C, Gas max. 5 kg. Duschen 1 Euro. Keine Glasflas", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h79",
    title: "Sprachtest Ergebnis",
    titleFr: "Résultat test langue",
    type: "Dialog",
    script: `Prüferin: Mündlich B2, Schreiben Grenze B1+/B2.
Kandidat: Was üben?
Prüferin: Formelle E-Mails und Konnektoren. Nächster Termin in acht Wochen.
Kandidat: Schriftlich?
Prüferin: PDF heute Abend.`,
    questions: [
      { id: "h79q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Sprachtest Ergebnis", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h79q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kandidat: Was üben?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h79q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Prüferin: PDF heute Abend.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h80",
    title: "Parkhaus Störung",
    titleFr: "Panne parking",
    type: "Durchsage",
    script: `Ausfahrt Ost wegen Schrankenstörung geschlossen. Bitte Ausfahrt West. Hilfe über Notrufsäule. Gebühren stoppen nach 20 Minuten Stauung — Beleg aufbewahren.`,
    questions: [
      { id: "h80q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Parkhaus Störung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h80q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Ausfahrt Ost wegen Schrankenstörung geschlossen. Bitte Ausfahrt West. Hilfe über Notrufsäu", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h80q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Ausfahrt Ost wegen Schrankenstörung geschlossen. Bitte Ausfahrt West. Hilfe über Notrufsäu", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h81",
    title: "Yoga Probetraining",
    titleFr: "Cours essai yoga",
    type: "Dialog",
    script: `Trainerin: Probetraining 10 Euro, anrechenbar aufs Abo.
Teilnehmer: Matte?
Trainerin: Leihmatte da, rutschfeste Socken. Kurs 18:15–19:15.
Teilnehmer: Knieverletzung?
Trainerin: Sag Bescheid, Alternativen möglich.`,
    questions: [
      { id: "h81q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Yoga Probetraining", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h81q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Teilnehmer: Matte?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h81q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Trainerin: Sag Bescheid, Alternativen möglich.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h82",
    title: "Firmenfeier Absage",
    titleFr: "Annulation soirée",
    type: "Durchsage",
    script: `Firmenfeier Freitag entfällt wegen Erkrankung. Neuer Termin per Kalender. Geschenke werden eingelagert. Fragen an events@firma.de.`,
    questions: [
      { id: "h82q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Firmenfeier Absage", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h82q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Firmenfeier Freitag entfällt wegen Erkrankung. Neuer Termin per Kalender. Geschenke werden", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h82q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Firmenfeier Freitag entfällt wegen Erkrankung. Neuer Termin per Kalender. Geschenke werden", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h83",
    title: "Schneider Änderung",
    titleFr: "Retouche couture",
    type: "Dialog",
    script: `Kundin: Hose kürzen und Bund enger?
Schneider: 25 Euro, fertig in drei Tagen.
Kundin: Express?
Schneider: Morgen Abend plus 10 Euro.`,
    questions: [
      { id: "h83q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Schneider Änderung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h83q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Schneider: 25 Euro, fertig in drei Tagen.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h83q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Schneider: Morgen Abend plus 10 Euro.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h84",
    title: "Museum Audioguide",
    titleFr: "Audioguide musée",
    type: "Monolog",
    script: `Audioguides gegen Ausweis an der Kasse, 20 Stationen DE/EN/FR. Dauer ca. 70 Minuten. Bitte lautlos. Rückgabe vor dem Verlassen.`,
    questions: [
      { id: "h84q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Museum Audioguide", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h84q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Audioguides gegen Ausweis an der Kasse, 20 Stationen DE/EN/FR. Dauer ca. 70 Minuten. Bitte", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h84q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Audioguides gegen Ausweis an der Kasse, 20 Stationen DE/EN/FR. Dauer ca. 70 Minuten. Bitte", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h85",
    title: "WG Putzplan",
    titleFr: "Planning ménage coloc",
    type: "Dialog",
    script: `Mitbewohner: Küche war diese Woche deine Aufgabe.
Mitbewohnerin: Mache ich heute Abend. Bad Samstag du?
Mitbewohner: Ja. Einkauf Sonntag?
Mitbewohnerin: Liste in der App, Budget 15 Euro.`,
    questions: [
      { id: "h85q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["WG Putzplan", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h85q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Mitbewohnerin: Mache ich heute Abend. Bad Samstag du?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h85q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Mitbewohnerin: Liste in der App, Budget 15 Euro.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h86",
    title: "Taxi Flughafen",
    titleFr: "Taxi aéroport",
    type: "Dialog",
    script: `Fahrer: Terminal 1? Ca. 25 Minuten, Pauschale 32 Euro.
Gast: Kurz Geldautomat?
Fahrer: Kurz ja, Meter läuft. Karte oder bar.
Gast: Karte mit Beleg.`,
    questions: [
      { id: "h86q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Taxi Flughafen", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h86q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Gast: Kurz Geldautomat?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h86q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Gast: Karte mit Beleg.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h87",
    title: "Schulausflug Einverständnis",
    titleFr: "Autorisation sortie",
    type: "Durchsage",
    script: `Einverständnis für Museumsausflug bis Mittwoch abgeben. Treffpunkt 8:15 Haupteingang, Rückkehr ca. 15:30. Lunchpaket, max. 10 Euro bar. Bei Regen indoor.`,
    questions: [
      { id: "h87q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Schulausflug Einverständnis", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h87q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Einverständnis für Museumsausflug bis Mittwoch abgeben. Treffpunkt 8:15 Haupteingang, Rück", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h87q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Einverständnis für Museumsausflug bis Mittwoch abgeben. Treffpunkt 8:15 Haupteingang, Rück", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h88",
    title: "Bank Kontoeröffnung",
    titleFr: "Ouverture compte",
    type: "Dialog",
    script: `Beraterin: Ausweis und Meldebescheinigung nötig.
Kunde: Online-Banking inkl.?
Beraterin: Ja, PIN in 3–4 Tagen. Dispo nach Gehalt.
Kunde: Gebühren?
Beraterin: 5,90, unter 26 gratis.`,
    questions: [
      { id: "h88q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Bank Kontoeröffnung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h88q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kunde: Online-Banking inkl.?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h88q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Beraterin: 5,90, unter 26 gratis.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h89",
    title: "Kirmes Sicherheit",
    titleFr: "Fête foraine sécu",
    type: "Durchsage",
    script: `Alkoholverbot unter 16 in der Öffentlichkeit. Rucksäcke stichprobenartig. Fundsachen Infostand. Sanitätscontainer neben dem Riesenrad.`,
    questions: [
      { id: "h89q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Kirmes Sicherheit", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h89q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Alkoholverbot unter 16 in der Öffentlichkeit. Rucksäcke stichprobenartig. Fundsachen Infos", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h89q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Alkoholverbot unter 16 in der Öffentlichkeit. Rucksäcke stichprobenartig. Fundsachen Infos", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h90",
    title: "Übersetzung Auftrag",
    titleFr: "Commande traduction",
    type: "Dialog",
    script: `Kunde: Beglaubigte Zeugnisübersetzung bis Freitag.
Übersetzerin: 45 Euro pro Seite.
Kunde: Express bis Mittwoch?
Übersetzerin: Plus 30 Prozent, Zahlung bei Abgabe.`,
    questions: [
      { id: "h90q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Übersetzung Auftrag", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h90q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Übersetzerin: 45 Euro pro Seite.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h90q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Übersetzerin: Plus 30 Prozent, Zahlung bei Abgabe.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h91",
    title: "Sporthalle Sperrung",
    titleFr: "Gymnase fermé",
    type: "Durchsage",
    script: `Halle Nord wegen Bodenrenovierung bis Monatsende zu. Training in Halle Süd, Eingang Parkplatz B. Helle Sohlen Pflicht. Schließfächer begrenzt.`,
    questions: [
      { id: "h91q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Sporthalle Sperrung", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h91q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Halle Nord wegen Bodenrenovierung bis Monatsende zu. Training in Halle Süd, Eingang Parkpl", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h91q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Halle Nord wegen Bodenrenovierung bis Monatsende zu. Training in Halle Süd, Eingang Parkpl", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h92",
    title: "Podcast Aufnahme",
    titleFr: "Enregistrement podcast",
    type: "Dialog",
    script: `Host: 30 Minuten, Thema Prüfungsangst.
Gast: Skript oder frei?
Host: Stichpunkte reichen. Mikro 15 cm Abstand.
Gast: Wann online?
Host: Nach Schnitt nächste Woche Dienstag.`,
    questions: [
      { id: "h92q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Podcast Aufnahme", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h92q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Gast: Skript oder frei?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h92q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Host: Nach Schnitt nächste Woche Dienstag.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h93",
    title: "Straßenbahn Streik",
    titleFr: "Grève tram",
    type: "Durchsage",
    script: `Linie 5 heute nur alle 20 Minuten. Ersatzbus SEV Markt–Stadion. Monatskarte ohne Aufpreis. Lage in der VRR-App.`,
    questions: [
      { id: "h93q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Straßenbahn Streik", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h93q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Linie 5 heute nur alle 20 Minuten. Ersatzbus SEV Markt–Stadion. Monatskarte ohne Aufpreis.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h93q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Linie 5 heute nur alle 20 Minuten. Ersatzbus SEV Markt–Stadion. Monatskarte ohne Aufpreis.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h94",
    title: "Bewerbung Nachfassmail",
    titleFr: "Mail de relance",
    type: "Dialog",
    script: `Freund: Nachfassen nach 10 Tagen ohne Antwort?
Mentorin: Kurze höfliche Mail mit Bezug auf Datum und Stelle.
Freund: Telefon?
Mentorin: Erst Mail, nach einer Woche anrufen.`,
    questions: [
      { id: "h94q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Bewerbung Nachfassmail", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h94q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Mentorin: Kurze höfliche Mail mit Bezug auf Datum und Stelle.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h94q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Mentorin: Erst Mail, nach einer Woche anrufen.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h95",
    title: "Camping ban Wetter",
    titleFr: "Camping mauv. temps",
    type: "Monolog",
    script: `Unwetterwarnung: ab 16 Uhr keine Neuanreisen. Angereiste Zelte sichern und ins Gemeinschaftshaus. Strom kann ausfallen. Updates per SMS.`,
    questions: [
      { id: "h95q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Camping ban Wetter", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h95q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Unwetterwarnung: ab 16 Uhr keine Neuanreisen. Angereiste Zelte sichern und ins Gemeinschaf", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h95q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Unwetterwarnung: ab 16 Uhr keine Neuanreisen. Angereiste Zelte sichern und ins Gemeinschaf", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h96",
    title: "Optiker Sehtest",
    titleFr: "Test vue opticien",
    type: "Dialog",
    script: `Optiker: Sehtest 20 Minuten, gratis bei Brillenkauf.
Kundin: Kontaktlinsen?
Optiker: Anprobe möglich. Freitag 11 Uhr?
Kundin: Auto danach?
Optiker: Ja, keine Tropfen.`,
    questions: [
      { id: "h96q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Optiker Sehtest", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h96q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Kundin: Kontaktlinsen?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h96q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Optiker: Ja, keine Tropfen.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h97",
    title: "Fundbüro Bahnhof",
    titleFr: "Objets trouvés gare",
    type: "Dialog",
    script: `Reisende: Schwarze Tasche im RE verloren.
Mitarbeiter: Zugnummer und Uhrzeit?
Reisende: RE 4215 gegen 14 Uhr.
Mitarbeiter: Telefon und E-Mail hinterlassen. Aufbewahrung 4 Wochen.`,
    questions: [
      { id: "h97q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Fundbüro Bahnhof", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h97q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Mitarbeiter: Zugnummer und Uhrzeit?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h97q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Mitarbeiter: Telefon und E-Mail hinterlassen. Aufbewahrung 4 Wochen.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h98",
    title: "Kanu Verleih",
    titleFr: "Location canoe",
    type: "Dialog",
    script: `Verleiher: Tour 12 km, 3 Stunden, 35 Euro inkl. Westen.
Gruppe: Erfahrung?
Verleiher: Grundkenntnisse, Briefing 10 Minuten. Starkregen: Absage mit Gutschein.
Gruppe: Start 10 Uhr Steg 2.`,
    questions: [
      { id: "h98q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Kanu Verleih", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h98q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Gruppe: Erfahrung?", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h98q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Gruppe: Start 10 Uhr Steg 2.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h99",
    title: "Labor Blutabnahme",
    titleFr: "Prise de sang",
    type: "Dialog",
    script: `Nurse: Nüchtern seit 8 Stunden?
Patient: Ja, nur Wasser.
Nurse: Ergebnis in 2–3 Tagen im Portal. Pflaster 20 Minuten.
Patient: Sport?
Nurse: Heute leicht, nichts Heben.`,
    questions: [
      { id: "h99q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Labor Blutabnahme", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h99q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Patient: Ja, nur Wasser.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h99q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Nurse: Heute leicht, nichts Heben.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
  {
    id: "h100",
    title: "Stadtrad Defekt",
    titleFr: "Vélo ville HS",
    type: "Dialog",
    script: `Nutzer: Stadtrad Display leer, Ausleihe geht nicht.
Hotline: Foto und Stationsnummer senden. Gutschrift in 24 Stunden. Station 14 meist frei.`,
    questions: [
      { id: "h100q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: ["Stadtrad Defekt", "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 },
      { id: "h100q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: ["Hotline: Foto und Stationsnummer senden. Gutschrift in 24 Stunden. Station 14 meist frei.", "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 },
      { id: "h100q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: ["Hotline: Foto und Stationsnummer senden. Gutschrift in 24 Stunden. Station 14 meist frei.", "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 },
    ],
  },
];
