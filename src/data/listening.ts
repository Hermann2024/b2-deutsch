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

];
