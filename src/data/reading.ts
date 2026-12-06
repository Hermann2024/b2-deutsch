export type ReadingQuestion = {
  id: string;
  question: string;
  questionFr: string;
  options: string[];
  correct: number;
};

export type ReadingText = {
  id: string;
  title: string;
  level: "B2";
  text: string;
  questions: ReadingQuestion[];
};

export const READING: ReadingText[] = [
  {
    id: "r1",
    title: "Homeoffice — Fluch oder Segen?",
    level: "B2",
    text: `Seit der Corona-Pandemie hat sich die Arbeitswelt stark verändert. Viele Unternehmen bieten ihren Mitarbeitern die Möglichkeit, ganz oder teilweise von zu Hause aus zu arbeiten. Für die einen bedeutet das mehr Flexibilität und weniger Stress durch den Arbeitsweg. Sie können ihre Zeit freier einteilen und Beruf und Familie besser vereinbaren.

Andere dagegen vermissen den direkten Kontakt zu den Kollegen. Sie klagen über Isolation und die Schwierigkeit, Arbeit und Freizeit klar zu trennen. Studien zeigen, dass die Produktivität im Homeoffice oft gleich bleibt oder sogar steigt — vorausgesetzt, die technischen Voraussetzungen stimmen und die Kommunikation im Team gut organisiert ist.

Experten raten zu einem hybriden Modell: einige Tage im Büro, einige Tage zu Hause. So können die Vorteile beider Welten genutzt werden. Entscheidend sei, so die Forscher, dass die Mitarbeitenden selbst mitentscheiden dürfen, wann und wo sie arbeiten.`,
    questions: [
      { id: "r1q1", question: "Was ist ein Vorteil des Homeoffice laut Text?", questionFr: "Quel avantage est cité ?", options: ["Mehr Flexibilität und weniger Pendelstress", "Mehr direkte Kontakte", "Weniger technische Probleme", "Höhere Gehälter"], correct: 0 },
      { id: "r1q2", question: "Worüber klagen manche Mitarbeiter?", questionFr: "De quoi se plaignent certains ?", options: ["Von Isolation und fehlender Trennung Arbeit/Freizeit", "Von zu vielen Meetings", "Von zu hohen Mieten", "Von zu wenig Arbeit"], correct: 0 },
      { id: "r1q3", question: "Was empfehlen die Experten?", questionFr: "Que recommandent les experts ?", options: ["Ein hybrides Modell mit Mitbestimmung", "Nur noch im Büro zu arbeiten", "Homeoffice abzuschaffen", "Nur junge Mitarbeiter im Homeoffice"], correct: 0 },
      { id: "r1q4", question: "Wann steigt die Produktivität laut Text eher?", questionFr: "Quand la productivité augmente-t-elle plutôt ?", options: ["Wenn Technik und Kommunikation stimmen", "Wenn niemand im Team spricht", "Wenn man nie ins Büro geht", "Wenn Überstunden Pflicht sind"], correct: 0 },
    ],
  },
  {
    id: "r2",
    title: "Plastikvermeidung im Alltag",
    level: "B2",
    text: `Jedes Jahr gelangen Millionen Tonnen Plastik in die Meere. Viele Verbraucher möchten ihren Beitrag zur Umwelt leisten, wissen aber nicht, wo sie anfangen sollen. Dabei gibt es einfache Möglichkeiten: Mehrwegbecher statt Einwegbecher, Stoffbeutel statt Plastiktüten und unverpackte Lebensmittel auf dem Markt.

Supermärkte reagieren inzwischen auf die Nachfrage. Immer mehr Geschäfte bieten Unverpackt-Stationen und Pfandsysteme an. Dennoch bleibt Kritik: Bio-Produkte sind oft teurer, und nicht jeder hat Zeit oder Geld für den nachhaltigen Einkauf.

Umweltorganisationen fordern deshalb klarere Gesetze. Ein Verbot bestimmter Einwegprodukte allein reiche nicht aus. Notwendig seien bessere Recyclingstrukturen und die Verantwortung der Hersteller. Jeder Einzelne könne trotzdem etwas bewirken — auch kleine Schritte zählen.`,
    questions: [
      { id: "r2q1", question: "Welche Alltagsmaßnahme wird genannt?", questionFr: "Quelle mesure quotidienne ?", options: ["Stoffbeutel statt Plastiktüten", "Nur online einkaufen", "Kein Obst kaufen", "Täglich Auto fahren"], correct: 0 },
      { id: "r2q2", question: "Was kritisieren manche Menschen?", questionFr: "Que critiquent certains ?", options: ["Nachhaltige Produkte sind oft teurer", "Es gibt zu viele Unverpackt-Läden", "Recycling ist verboten", "Plastik ist zu billig"], correct: 0 },
      { id: "r2q3", question: "Was fordern Umweltorganisationen?", questionFr: "Que demandent les ONG ?", options: ["Bessere Gesetze, Recycling und Herstellerverantwortung", "Dass niemand mehr kauft", "Nur Bio zu verbieten", "Mehr Plastikproduktion"], correct: 0 },
      { id: "r2q4", question: "Welche Haltung vertritt der Text am Ende?", questionFr: "Quelle attitude à la fin ?", options: ["Auch kleine Schritte einzelner Personen zählen", "Nur die Politik kann etwas ändern", "Verbraucher können nichts tun", "Recycling ist nutzlos"], correct: 0 },
    ],
  },
  {
    id: "r3",
    title: "Sprachenlernen im Erwachsenenalter",
    level: "B2",
    text: `Viele Erwachsene glauben, Sprachen könne man nur als Kind richtig lernen. Neuere Forschungen widersprechen diesem Mythos. Zwar lernen Kinder Aussprache oft leichter, doch Erwachsene bringen wichtige Vorteile mit: Strategie, Motivation und die Fähigkeit, Grammatik bewusst zu verstehen.

Entscheidend ist die regelmäßige Praxis. Wer jeden Tag nur 20 Minuten übt, macht langfristig mehr Fortschritte als jemand, der einmal pro Woche stundenlang lernt. Auch der Austausch mit anderen Lernenden oder Muttersprachlern hilft enorm.

Apps und Online-Kurse haben das Lernen demokratisiert. Allerdings ersetzen sie den echten Kontakt nicht vollständig. Die besten Ergebnisse entstehen, wenn digitale Tools mit Gesprächen, Lesen und Schreiben kombiniert werden. Fehler sind dabei kein Rückschritt — sie sind Teil des Lernprozesses.`,
    questions: [
      { id: "r3q1", question: "Was sagt der Text über Erwachsene?", questionFr: "Que dit le texte sur les adultes ?", options: ["Sie haben Vorteile wie Strategie und Motivation", "Sie können keine Sprachen mehr lernen", "Sie lernen Aussprache immer besser", "Sie brauchen keine Übung"], correct: 0 },
      { id: "r3q2", question: "Welche Methode gilt als besonders wirksam?", questionFr: "Quelle méthode est efficace ?", options: ["Tägliche kurze Übungseinheiten", "Nur einmal pro Woche intensiv", "Nur Apps ohne Sprechen", "Grammatik ignorieren"], correct: 0 },
      { id: "r3q3", question: "Wie sollen digitale Tools eingesetzt werden?", questionFr: "Comment utiliser les outils numériques ?", options: ["In Kombination mit Gespräch, Lesen und Schreiben", "Als alleinige Methode", "Nur für Kinder", "Gar nicht"], correct: 0 },
      { id: "r3q4", question: "Wie werden Fehler bewertet?", questionFr: "Comment les erreurs sont-elles vues ?", options: ["Als Teil des Lernprozesses", "Als Beweis für Versagen", "Als Grund aufzuhören", "Als unwichtig"], correct: 0 },
    ],
  },
  {
    id: "r4",
    title: "Wohnen in der Großstadt",
    level: "B2",
    text: `In deutschen Großstädten steigen die Mieten seit Jahren. Besonders junge Menschen und Familien haben Schwierigkeiten, eine bezahlbare Wohnung zu finden. Manche ziehen deshalb in die Vororte oder sogar in kleinere Städte. Andere teilen sich eine Wohnung in einer WG, um Kosten zu sparen.

Die Politik diskutiert verschiedene Lösungen: Mietpreisbremsen, mehr sozialen Wohnungsbau und die Umwandlung von Büroflächen in Wohnraum. Kritiker argumentieren, dass Vorschriften allein nicht ausreichen, wenn zu wenig gebaut wird.

Trotz hoher Kosten bleiben Großstädte attraktiv: bessere Jobchancen, kulturelles Angebot und öffentliche Verkehrsmittel. Viele Menschen nehmen die teure Miete in Kauf, weil sie die Vorteile des urbanen Lebens nicht missen möchten.`,
    questions: [
      { id: "r4q1", question: "Warum ziehen manche aus der Großstadt?", questionFr: "Pourquoi quitter la grande ville ?", options: ["Wegen zu hoher Mieten", "Wegen zu vieler Parks", "Weil es keine Jobs gibt", "Weil Wohnungen verboten sind"], correct: 0 },
      { id: "r4q2", question: "Welche Maßnahme wird genannt?", questionFr: "Quelle mesure est citée ?", options: ["Sozialer Wohnungsbau und Mietpreisbremse", "Verbot von WGs", "Abschaffung des ÖPNV", "Nur Büros bauen"], correct: 0 },
      { id: "r4q3", question: "Warum bleiben Städte attraktiv?", questionFr: "Pourquoi restent-elles attrayantes ?", options: ["Wegen Jobs, Kultur und Verkehr", "Wegen niedriger Mieten", "Weil niemand dort wohnt", "Weil es keine Probleme gibt"], correct: 0 },
      { id: "r4q4", question: "Was sagen Kritiker zu Vorschriften?", questionFr: "Que disent les critiques ?", options: ["Sie reichen nicht, wenn zu wenig gebaut wird", "Sie lösen alles sofort", "Sie sind überflüssig", "Sie senken automatisch die Mieten"], correct: 0 },
    ],
  },
  {
    id: "r5",
    title: "Sport im Beruf",
    level: "B2",
    text: `Immer mehr Firmen bieten ihren Mitarbeitenden Sportangebote an: Yogakurse in der Mittagspause, Firmenläufe oder Zuschüsse fürs Fitnessstudio. Die Idee dahinter: Wer sich bewegt, ist gesünder, motivierter und fällt seltener aus.

Studien bestätigen positive Effekte — allerdings nur, wenn das Angebot wirklich genutzt wird. Manche Beschäftigte haben so viel Arbeit, dass sie die Kurse nicht wahrnehmen können. Andere fühlen sich unter Druck gesetzt, „fit“ wirken zu müssen.

Personalverantwortliche betonen deshalb, dass Sportangebote freiwillig bleiben müssen. Sinnvoller sei ein Gesamtkonzept: ergonomische Arbeitsplätze, realistische Arbeitszeiten und echte Pausen. Sport allein ersetze keine gesunde Arbeitskultur.`,
    questions: [
      { id: "r5q1", question: "Warum bieten Firmen Sport an?", questionFr: "Pourquoi les entreprises proposent-elles du sport ?", options: ["Für Gesundheit, Motivation und weniger Ausfälle", "Um Gehälter zu senken", "Weil es gesetzlich Pflicht ist", "Nur für Führungskräfte"], correct: 0 },
      { id: "r5q2", question: "Welches Problem wird genannt?", questionFr: "Quel problème est cité ?", options: ["Manche haben keine Zeit für die Kurse", "Es gibt zu viele Studios", "Sport ist verboten", "Niemand mag Yoga"], correct: 0 },
      { id: "r5q3", question: "Was fordern Personalverantwortliche?", questionFr: "Que demandent les RH ?", options: ["Freiwilligkeit und ein Gesamtkonzept", "Pflichtsport jeden Tag", "Abschaffung aller Pausen", "Nur Online-Fitness"], correct: 0 },
      { id: "r5q4", question: "Was ersetzt Sport laut Text nicht?", questionFr: "Que le sport ne remplace-t-il pas ?", options: ["Eine gesunde Arbeitskultur", "Das Fitnessstudio", "Firmenläufe", "Mittagsyoga"], correct: 0 },
    ],
  },
  {
    id: "r6",
    title: "Offline-Zeiten",
    level: "B2",
    text: `Viele Menschen checken ihr Smartphone über 100 Mal am Tag. Nachrichten, soziale Medien und berufliche E-Mails erzeugen das Gefühl, ständig erreichbar sein zu müssen. Psychologen warnen vor Dauerstress und Schlafproblemen.

Deshalb experimentieren immer mehr Personen mit digitalen Auszeiten: ein Abend ohne Handy, ein Wochenende offline oder Apps, die die Nutzungszeit begrenzen. Erste Erfahrungen zeigen: Wer bewusst pausiert, fühlt sich oft konzentrierter und entspannter.

Kritiker halten solche Maßnahmen für unrealistisch, besonders im Beruf. Wer Kunden betreut oder im Schichtdienst arbeitet, kann sich nicht einfach abmelden. Wichtiger sei deshalb eine klare Trennung: feste Zeiten für Erreichbarkeit und echte Erholungsphasen.`,
    questions: [
      { id: "r6q1", question: "Worauf weisen Psychologen hin?", questionFr: "Que signalent les psychologues ?", options: ["Auf Dauerstress und Schlafprobleme", "Auf mehr Produktivität durch Smartphones", "Auf weniger Nachrichten", "Auf kostenlose Apps"], correct: 0 },
      { id: "r6q2", question: "Was bewirken Offline-Zeiten oft?", questionFr: "Que provoquent souvent les temps offline ?", options: ["Mehr Konzentration und Entspannung", "Mehr Stress", "Schlechtere Noten", "Weniger Freunde"], correct: 0 },
      { id: "r6q3", question: "Warum sind Auszeiten im Beruf schwierig?", questionFr: "Pourquoi c’est difficile au travail ?", options: ["Weil manche ständig erreichbar sein müssen", "Weil Handys verboten sind", "Weil es kein Internet gibt", "Weil niemand E-Mails schreibt"], correct: 0 },
      { id: "r6q4", question: "Welche Lösung wird vorgeschlagen?", questionFr: "Quelle solution est proposée ?", options: ["Klare Zeiten für Erreichbarkeit und Erholung", "Nie wieder Smartphone nutzen", "Nur nachts arbeiten", "Alle Apps löschen"], correct: 0 },
    ],
  },
  {
    id: "r7",
    title: "Ehrenamt in Deutschland",
    level: "B2",
    text: `Millionen Menschen in Deutschland engagieren sich ehrenamtlich: in Sportvereinen, bei der Feuerwehr, in Nachbarschaftshilfe oder Kulturprojekten. Ohne dieses Engagement würden viele Angebote gar nicht existieren.

Dennoch sinkt in manchen Bereichen die Zahl der Freiwilligen. Junge Leute haben oft wenig Zeit neben Ausbildung und Job. Andere wissen nicht, wo sie mitmachen können. Organisationen reagieren mit flexibleren Formaten: kurze Projekte statt jahrelanger Verpflichtung, digitale Koordination und bessere Anerkennung.

Die Politik diskutiert sogar Anreize wie Freistellungen oder kleine Aufwandsentschädigungen. Wichtiger als Geld sei jedoch, so Experten, dass Ehrenamt sichtbar und wertgeschätzt wird — in der Schule, im Betrieb und in der Öffentlichkeit.`,
    questions: [
      { id: "r7q1", question: "Warum ist Ehrenamt wichtig?", questionFr: "Pourquoi le bénévolat est-il important ?", options: ["Viele Angebote existieren sonst nicht", "Es ersetzt alle Berufe", "Es ist Pflicht für alle", "Es bringt immer ein Gehalt"], correct: 0 },
      { id: "r7q2", question: "Warum sinkt die Zahl der Freiwilligen teils?", questionFr: "Pourquoi le nombre baisse-t-il ?", options: ["Wegen Zeitmangels und fehlender Orientierung", "Weil Vereine verboten wurden", "Weil niemand Sport mag", "Weil es zu viel Geld gibt"], correct: 0 },
      { id: "r7q3", question: "Wie reagieren Organisationen?", questionFr: "Comment réagissent les organisations ?", options: ["Mit flexibleren, kürzeren Formaten", "Mit weniger Projekten", "Mit höheren Beiträgen", "Mit Verboten"], correct: 0 },
      { id: "r7q4", question: "Was ist laut Experten besonders wichtig?", questionFr: "Qu’est-ce qui compte surtout ?", options: ["Sichtbarkeit und Wertschätzung", "Nur Geld", "Weniger Schulen", "Keine Betriebe"], correct: 0 },
    ],
  },
  {
    id: "r8",
    title: "Lebensmittelverschwendung",
    level: "B2",
    text: `In Deutschland landen jährlich Millionen Tonnen Lebensmittel im Müll — oft obwohl sie noch genießbar sind. Gründe sind falsche Lagerung, zu große Einkäufe und das Mindesthaltbarkeitsdatum, das viele zu streng interpretieren.

Supermärkte und Apps versuchen gegenzusteuern: reduzierte Waren kurz vor Ablauf, Foodsharing und Spenden an Tafeln. Auch in Haushalten hilft Planung: Einkaufslisten, Reste verwerten und richtig kühlen.

Experten fordern klarere Kennzeichnung und Bildungsangebote. Wer versteht, dass „mindestens haltbar bis“ nicht automatisch „giftig ab“ bedeutet, wirft weniger weg. Jeder Euro, der nicht im Müll landet, entlastet außerdem den Geldbeutel.`,
    questions: [
      { id: "r8q1", question: "Warum werden Lebensmittel oft weggeworfen?", questionFr: "Pourquoi jette-t-on souvent la nourriture ?", options: ["Falsche Lagerung, zu große Einkäufe, Datum falsch verstanden", "Weil Essen verboten ist", "Weil es keine Kühlschränke gibt", "Weil Tafeln alles nehmen"], correct: 0 },
      { id: "r8q2", question: "Welche Gegenmaßnahme gibt es im Handel?", questionFr: "Quelle mesure dans le commerce ?", options: ["Reduzierte Waren und Spenden", "Höhere Preise immer", "Keine Apps", "Verbot von Listen"], correct: 0 },
      { id: "r8q3", question: "Was hilft zu Hause?", questionFr: "Qu’est-ce qui aide à la maison ?", options: ["Planung, Reste verwerten, richtig kühlen", "Mehr Impulskäufe", "Nie kochen", "Alles einfrieren ohne Plan"], correct: 0 },
      { id: "r8q4", question: "Was bedeutet „mindestens haltbar bis“ nicht automatisch?", questionFr: "Que ne signifie pas automatiquement la DDM ?", options: ["Dass das Produkt sofort giftig ist", "Dass es günstiger wird", "Dass man es spenden muss", "Dass Apps nutzlos sind"], correct: 0 },
    ],
  },
  {
    id: "r9",
    title: "Mobilität der Zukunft",
    level: "B2",
    text: `Autos mit Verbrennungsmotor stehen unter Druck: Städte fördern E-Autos, Fahrräder und den öffentlichen Nahverkehr. Gleichzeitig bleibt das Auto für viele unverzichtbar — besonders auf dem Land, wo Busse selten fahren.

Carsharing und Mitfahrangebote sollen den Individualverkehr reduzieren. Voraussetzung ist eine gute digitale Infrastruktur und Vertrauen unter den Nutzern. Auch Arbeitgeber können beitragen, indem sie Jobtickets oder Fahrradleasing anbieten.

Fachleute sind sich einig: Es gibt nicht die eine Lösung. Eine Mischung aus ÖPNV, Radverkehr, Elektromobilität und smarter Planung sei nötig. Wer Städte nur für Autos baut, produziere Stau — wer Alternativen schafft, gewinne Lebensqualität.`,
    questions: [
      { id: "r9q1", question: "Warum bleibt das Auto oft nötig?", questionFr: "Pourquoi la voiture reste-t-elle nécessaire ?", options: ["Besonders auf dem Land mit wenig Bussen", "Weil Fahrräder verboten sind", "Weil niemand E-Autos will", "Weil Städte keine Straßen haben"], correct: 0 },
      { id: "r9q2", question: "Was sollen Carsharing & Co. bewirken?", questionFr: "Quel but du covoiturage/carsharing ?", options: ["Individualverkehr reduzieren", "Mehr Staus erzeugen", "ÖPNV abschaffen", "Nur Touristen helfen"], correct: 0 },
      { id: "r9q3", question: "Wie können Arbeitgeber helfen?", questionFr: "Comment les employeurs aident-ils ?", options: ["Mit Jobtickets oder Fahrradleasing", "Mit Pflichtautos", "Mit weniger Homeoffice", "Mit Parkverboten nur für Kunden"], correct: 0 },
      { id: "r9q4", question: "Welche Schlussfolgerung zieht der Text?", questionFr: "Quelle conclusion ?", options: ["Es braucht eine Mischung aus Lösungen", "Nur E-Autos reichen", "Nur Fahrräder reichen", "Man sollte nur für Autos bauen"], correct: 0 },
    ],
  },
  {
    id: "r10",
    title: "Prüfungsangst",
    level: "B2",
    text: `Kurz vor einer wichtigen Prüfung schläft man schlecht, vergisst Vokabeln und hat das Gefühl, nichts zu können — auch wenn man monatelang gelernt hat. Prüfungsangst ist weit verbreitet und kein Zeichen von Schwäche.

Hilfreich sind realistische Lernpläne, Bewegung und Techniken zur Beruhigung: langsame Atmung, kurze Pausen, positive Selbstgespräche. Wer die Prüfungssituation vorher simuliert, fühlt sich am Testtag oft sicherer.

Auch die Art der Vorbereitung zählt. Passives Wiederlesen beruhigt kurzfristig, bringt aber weniger als aktives Abrufen: Karteikarten, Probeaufgaben, Erklären vor einer anderen Person. Wer frühzeitig übt, reduziert nicht nur Wissenslücken, sondern auch Angst.`,
    questions: [
      { id: "r10q1", question: "Was sagt der Text über Prüfungsangst?", questionFr: "Que dit le texte sur le trac ?", options: ["Sie ist verbreitet und kein Zeichen von Schwäche", "Nur Schwache haben sie", "Sie bedeutet, dass man nichts gelernt hat", "Sie tritt nie bei B2 auf"], correct: 0 },
      { id: "r10q2", question: "Was hilft laut Text?", questionFr: "Qu’est-ce qui aide ?", options: ["Lernpläne, Bewegung und Beruhigungstechniken", "Nur die Nacht vor der Prüfung lernen", "Gar nicht üben", "Kaffee ohne Pause"], correct: 0 },
      { id: "r10q3", question: "Welche Vorbereitung ist wirksamer?", questionFr: "Quelle préparation est plus efficace ?", options: ["Aktives Abrufen statt nur Wiederlesen", "Nur Texte anschauen", "Nur markieren", "Nur hören ohne Notizen"], correct: 0 },
      { id: "r10q4", question: "Was bewirkt frühes Üben zusätzlich?", questionFr: "Que fait aussi le fait de s’entraîner tôt ?", options: ["Es reduziert auch die Angst", "Es erhöht die Angst immer", "Es ersetzt den Schlaf", "Es macht Pläne nutzlos"], correct: 0 },
    ],
  },
  {
    id: "r11",
    title: "Künstliche Intelligenz im Alltag",
    level: "B2",
    text: `Spracherkennung, Übersetzungsapps und Empfehlungssysteme — künstliche Intelligenz ist längst Teil des Alltags. Viele schätzen den Komfort: schnellere Suche, personalisierte Vorschläge, automatische Untertitel. Gleichzeitig wächst die Sorge um Datenschutz und Arbeitsplätze.

Unternehmen nutzen KI, um Prozesse zu beschleunigen. Kritiker warnen jedoch vor Fehlentscheidungen, wenn Algorithmen unbemerkt diskriminieren. Deshalb fordern Fachleute mehr Transparenz: Nutzerinnen und Nutzer sollten wissen, wann und wie KI eingesetzt wird.

Bildung spielt eine Schlüsselrolle. Wer versteht, wie Systeme lernen, kann Ergebnisse besser einordnen. KI ersetze kein kritisches Denken — sie könne es aber unterstützen, wenn man sie bewusst einsetzt.`,
    questions: [
      { id: "r11q1", question: "Was schätzen viele an KI?", questionFr: "Qu’est-ce que beaucoup apprécient ?", options: ["Komfort und schnellere Hilfe", "Weniger Transparenz", "Mehr Diskriminierung", "Weniger Bildung"], correct: 0 },
      { id: "r11q2", question: "Wovor warnen Kritiker?", questionFr: "Contre quoi mettent-ils en garde ?", options: ["Vor Fehlentscheidungen und Diskriminierung", "Vor zu viel Bildung", "Vor Untertiteln", "Vor langsameren Apps"], correct: 0 },
      { id: "r11q3", question: "Was wird gefordert?", questionFr: "Que demande-t-on ?", options: ["Mehr Transparenz beim KI-Einsatz", "Keine Apps mehr", "Weniger Schulen", "Nur geheime Algorithmen"], correct: 0 },
      { id: "r11q4", question: "Welche Rolle hat Bildung?", questionFr: "Quel rôle a l’éducation ?", options: ["Sie hilft, Ergebnisse kritisch einzuordnen", "Sie ersetzt KI komplett", "Sie ist unwichtig", "Sie verbietet Technik"], correct: 0 },
    ],
  },
  {
    id: "r12",
    title: "Nachbarschaftshilfe",
    level: "B2",
    text: `In manchen Vierteln organisieren sich Nachbarn über Chats: Einkäufe für Ältere, gemeinsame Gartenaktionen oder Hilfe beim Umzug. Solche Netzwerke entlasten nicht nur Einzelne, sie stärken auch das Gefühl von Gemeinschaft.

Allerdings funktioniert Nachbarschaftshilfe nicht überall gleich gut. In anonymen Hochhaussiedlungen kennen sich viele kaum. Misstrauen und Zeitmangel bremsen Engagement. Initiativen setzen deshalb auf niedrige Einstiegshürden: kurze Einsätze, klare Regeln und eine Ansprechperson.

Städte können unterstützen, indem sie Räume für Treffen bereitstellen und Projekte sichtbar machen. Am Ende zählt die Erfahrung: Wer einmal geholfen hat, macht oft wieder mit.`,
    questions: [
      { id: "r12q1", question: "Was bewirken Nachbarschaftsnetzwerke?", questionFr: "Que font les réseaux de voisinage ?", options: ["Sie entlasten und stärken Gemeinschaft", "Sie ersetzen den Staat komplett", "Sie erhöhen die Mieten", "Sie verbieten Chats"], correct: 0 },
      { id: "r12q2", question: "Warum klappt es nicht überall?", questionFr: "Pourquoi ça ne marche pas partout ?", options: ["Anonymität, Misstrauen und Zeitmangel", "Zu viele Treffen", "Zu viel Hilfe", "Zu klare Regeln"], correct: 0 },
      { id: "r12q3", question: "Was senkt die Einstiegshürde?", questionFr: "Qu’est-ce qui facilite l’entrée ?", options: ["Kurze Einsätze und klare Regeln", "Lange Verträge", "Hohe Gebühren", "Anonyme Pflicht"], correct: 0 },
      { id: "r12q4", question: "Wie können Städte helfen?", questionFr: "Comment les villes aident-elles ?", options: ["Räume bereitstellen und Projekte sichtbar machen", "Hilfe verbieten", "Nur online kommunizieren", "Nachbarschaft abschaffen"], correct: 0 },
    ],
  },
  {
    id: "r13",
    title: "Online-Shopping und Retouren",
    level: "B2",
    text: `Kostenloser Versand und einfache Rückgabe machen Online-Shopping bequem — und problematisch. Viele bestellen mehrere Größen „zur Probe“ und schicken den Großteil zurück. Für Händler bedeutet das hohe Kosten und mehr Transportwege.

Manche Anbieter reagieren mit Gebühren für Retouren oder genaueren Größenberatungen. Umweltverbände fordern außerdem bessere Informationen über den CO2-Fußabdruck einer Bestellung. Verbraucher können selbst beitragen: bewusst wählen, Maße prüfen und Sammelbestellungen nutzen.

Experten betonen: Bequemlichkeit und Verantwortung müssen zusammen gedacht werden. Wer nur auf den Preis schaut, übersieht oft die Folgen für Umwelt und Arbeitsbedingungen.`,
    questions: [
      { id: "r13q1", question: "Warum sind Retouren problematisch?", questionFr: "Pourquoi les retours sont-ils problématiques ?", options: ["Wegen Kosten und mehr Transport", "Weil Shopping verboten ist", "Weil es keine Größen gibt", "Weil Händler keine Pakete mögen"], correct: 0 },
      { id: "r13q2", question: "Wie reagieren manche Anbieter?", questionFr: "Comment réagissent certains vendeurs ?", options: ["Mit Retourengebühren oder besserer Beratung", "Mit weniger Informationen", "Mit Verbot von Maßen", "Mit langsameren Lieferungen absichtlich"], correct: 0 },
      { id: "r13q3", question: "Was können Verbraucher tun?", questionFr: "Que peuvent faire les consommateurs ?", options: ["Bewusst wählen und Maße prüfen", "Immer drei Größen bestellen", "Nie online kaufen müssen", "Nur den Preis beachten"], correct: 0 },
      { id: "r13q4", question: "Was wird am Ende betont?", questionFr: "Que souligne la fin ?", options: ["Bequemlichkeit und Verantwortung zusammen denken", "Nur den Preis sehen", "Retouren maximieren", "Umwelt ignorieren"], correct: 0 },
    ],
  },
  {
    id: "r14",
    title: "Mehrsprachigkeit",
    level: "B2",
    text: `Wer mehrere Sprachen spricht, hat oft bessere Chancen auf dem Arbeitsmarkt und mehr Zugang zu Informationen. In Europa ist Mehrsprachigkeit Alltag — in Familien, Schulen und Unternehmen. Dennoch lernen viele Erwachsene eine neue Sprache erst spät und zweifeln an ihren Fähigkeiten.

Forschung zeigt: Auch im Erwachsenenalter sind Fortschritte möglich, wenn Lernen regelmäßig und sinnvoll vernetzt ist. Besonders hilfreich sind echte Kommunikationsanlässe: Gespräche, Reisen, Podcasts und Schreiben ohne Angst vor Fehlern.

Politik und Bildungseinrichtungen können Mehrsprachigkeit fördern, indem sie frühe Angebote schaffen und Herkunftssprachen wertschätzen. Sprachen seien keine Konkurrenz, sondern eine Ressource.`,
    questions: [
      { id: "r14q1", question: "Welchen Vorteil hat Mehrsprachigkeit?", questionFr: "Quel avantage ?", options: ["Bessere Jobchancen und Informationszugang", "Weniger Reisen", "Keine Fehler mehr", "Weniger Lernen"], correct: 0 },
      { id: "r14q2", question: "Was hilft Erwachsenen besonders?", questionFr: "Qu’est-ce qui aide surtout les adultes ?", options: ["Regelmäßiges Lernen und echte Kommunikation", "Nur einmal im Jahr üben", "Fehler komplett vermeiden", "Nur Grammatikbücher ohne Sprechen"], correct: 0 },
      { id: "r14q3", question: "Wie können Institutionen fördern?", questionFr: "Comment les institutions peuvent-elles aider ?", options: ["Frühe Angebote und Wertschätzung von Herkunftssprachen", "Sprachen verbieten", "Nur eine Sprache erlauben", "Podcasts verbieten"], correct: 0 },
      { id: "r14q4", question: "Wie werden Sprachen am Ende beschrieben?", questionFr: "Comment les langues sont-elles décrites ?", options: ["Als Ressource, nicht als Konkurrenz", "Als Problem", "Als unnötig", "Als nur für Kinder"], correct: 0 },
    ],
  },
  {
    id: "r15",
    title: "Bezahlbarer Sport",
    level: "B2",
    text: `Sport hält gesund — doch Mitgliedschaften in Studios und Vereinsbeiträge sind für manche zu teuer. Städte reagieren mit kostenlosen Angeboten im Park, mit Leihrädern und offenen Sportflächen. Auch Arbeitgeber testen Zuschüsse.

Trotzdem bleibt der Zugang ungleich. Wer Schicht arbeitet oder Kinder betreut, hat oft keine Zeit für feste Kurse. Flexiblere Formate und kurze Einheiten könnten helfen. Wichtig sei, Sport nicht als Luxus zu behandeln, sondern als Teil der Gesundheitsvorsorge.

Kritik gibt es an Projekten, die nach kurzer Zeit wieder enden. Nachhaltige Finanzierung und gute Erreichbarkeit entscheiden darüber, ob Angebote wirklich genutzt werden.`,
    questions: [
      { id: "r15q1", question: "Warum ist Sport nicht für alle leicht zugänglich?", questionFr: "Pourquoi le sport n’est-il pas accessible à tous ?", options: ["Wegen Kosten und Zeitproblemen", "Weil Parks verboten sind", "Weil niemand Sport mag", "Weil es keine Vorteile gibt"], correct: 0 },
      { id: "r15q2", question: "Was bieten Städte an?", questionFr: "Que proposent les villes ?", options: ["Kostenlose Angebote, Leihräder, offene Flächen", "Nur teure Studios", "Keine Sportflächen", "Nur Online-Fitnesspflicht"], correct: 0 },
      { id: "r15q3", question: "Welche Formate könnten helfen?", questionFr: "Quels formats pourraient aider ?", options: ["Flexiblere und kurze Einheiten", "Nur Kurse um Mitternacht", "Nur Jahresverträge", "Keine Betreuung"], correct: 0 },
      { id: "r15q4", question: "Was entscheidet über den Erfolg von Angeboten?", questionFr: "Qu’est-ce qui décide du succès ?", options: ["Nachhaltige Finanzierung und Erreichbarkeit", "Nur Werbung", "Nur einmalige Events", "Höhere Preise"], correct: 0 },
    ],
  },
  {
    id: "r16",
    title: "Teure Hobbys",
    level: "B2",
    text: `Ob Fitnessstudio, Musikunterricht oder Reisen — viele Hobbys kosten Geld. Gerade junge Menschen mit kleinem Budget müssen priorisieren. Manche teilen Abos, leihen Geräte oder nutzen kostenlose Angebote der Stadt.

Gleichzeitig ist Freizeit wichtig für die Gesundheit. Wer nur arbeitet und spart, riskiert Stress. Experten raten zu einem Mittelweg: ein bezahlbares Haupt-Hobby und gelegentliche „besondere“ Aktivitäten. Wichtig sei Ehrlichkeit gegenüber dem eigenen Budget.

Online-Vergleiche und Studentenrabatte helfen. Wer plant statt impulsiv zu buchen, gibt oft weniger aus — und hat mehr Freude an dem, was übrig bleibt.`,
    questions: [
      { id: "r16q1", question: "Was tun Menschen mit kleinem Budget oft?", questionFr: "Que font-ils souvent ?", options: ["Priorisieren, teilen, leihen, kostenlose Angebote nutzen", "Alles kaufen", "Nur arbeiten ohne Pause", "Nie Freizeit haben müssen"], correct: 0 },
      { id: "r16q2", question: "Welchen Mittelweg empfehlen Experten?", questionFr: "Quel juste milieu ?", options: ["Ein bezahlbares Haupt-Hobby plus gelegentliche Extras", "Nur teure Reisen", "Keine Hobbys", "Nur Online-Spiele ohne Plan"], correct: 0 },
      { id: "r16q3", question: "Was hilft beim Sparen?", questionFr: "Qu’est-ce qui aide à économiser ?", options: ["Vergleiche, Rabatte und Planung", "Impulsbuchungen", "Mehr Abos", "Nie Preise checken"], correct: 0 },
      { id: "r16q4", question: "Warum ist Freizeit trotzdem wichtig?", questionFr: "Pourquoi les loisirs comptent ?", options: ["Wegen der Gesundheit und gegen Stress", "Weil sie immer gratis sind", "Weil Arbeit verboten ist", "Weil Experten Hobbys verbieten"], correct: 0 },
    ],
  },
  {
    id: "r17",
    title: "Barrierefreiheit",
    level: "B2",
    text: `Barrierefreiheit bedeutet, dass Menschen mit und ohne Behinderung öffentliche Räume, Websites und Verkehrsmittel nutzen können. Rampen, Aufzüge, klare Beschilderung und Untertitel sind Beispiele.

Viele Gebäude sind jedoch noch nicht angepasst. Das führt zu Ausschluss im Alltag — beim Arzt, im Theater oder im Job. Gesetze verlangen Fortschritte, aber die Umsetzung dauert.

Digitale Barrierefreiheit wird oft vergessen: Kontraste, Screenreader und einfache Sprache helfen allen, nicht nur Menschen mit Behinderung. Wer inklusiv plant, verbessert die Qualität für die ganze Gesellschaft.`,
    questions: [
      { id: "r17q1", question: "Was bedeutet Barrierefreiheit?", questionFr: "Que signifie l’accessibilité ?", options: ["Zugang für Menschen mit und ohne Behinderung", "Nur teure Gebäude", "Nur Online-Shops", "Nur Autos"], correct: 0 },
      { id: "r17q2", question: "Was passiert ohne Anpassung?", questionFr: "Que se passe-t-il sans adaptation ?", options: ["Ausschluss im Alltag", "Mehr Inklusion", "Schnellere Züge", "Weniger Gesetze"], correct: 0 },
      { id: "r17q3", question: "Was gehört zur digitalen Barrierefreiheit?", questionFr: "Qu’est-ce qui fait partie de l’accessibilité numérique ?", options: ["Kontraste, Screenreader, einfache Sprache", "Nur Werbung", "Nur Passwörter", "Nur Videos ohne Untertitel"], correct: 0 },
      { id: "r17q4", question: "Wen verbessert inklusive Planung?", questionFr: "Qui en bénéficie ?", options: ["Die ganze Gesellschaft", "Nur eine Firma", "Nur Touristen", "Niemanden"], correct: 0 },
    ],
  },
  {
    id: "r18",
    title: "Nachtarbeit",
    level: "B2",
    text: `Krankenpflege, Logistik, Polizei — viele Berufe verlangen Nachtarbeit. Sie sichert den Betrieb rund um die Uhr, belastet aber den Schlafrhythmus und das Privatleben.

Studien zeigen höheres Risiko für gesundheitliche Probleme, wenn Erholung fehlt. Gute Schichtpläne, Pausenräume und faire Zuschläge sind deshalb zentral. Auch der Weg zur Arbeit nachts muss sicher sein.

Nicht jede Nachtarbeit lässt sich vermeiden. Aber Unternehmen können Bedingungen verbessern und Beschäftigte in die Planung einbeziehen. Wer mitredet, akzeptiert Schichten oft besser.`,
    questions: [
      { id: "r18q1", question: "Welche Folge kann Nachtarbeit haben?", questionFr: "Quelle conséquence ?", options: ["Belastung von Schlaf und Privatleben", "Immer bessere Gesundheit", "Weniger Verantwortung", "Keine Zuschläge nötig"], correct: 0 },
      { id: "r18q2", question: "Was ist laut Text zentral?", questionFr: "Qu’est-ce qui est central ?", options: ["Gute Pläne, Pausen, faire Zuschläge", "Nur längere Nächte", "Keine Pausen", "Nur Homeoffice"], correct: 0 },
      { id: "r18q3", question: "Was sollten Unternehmen tun?", questionFr: "Que devraient faire les entreprises ?", options: ["Bedingungen verbessern und Beschäftigte einbeziehen", "Nachtarbeit verdoppeln", "Mitbestimmung verbieten", "Sicherheit ignorieren"], correct: 0 },
      { id: "r18q4", question: "Warum hilft Mitbestimmung?", questionFr: "Pourquoi la participation aide-t-elle ?", options: ["Schichten werden eher akzeptiert", "Man arbeitet nie nachts", "Gesetze entfallen", "Schlaf wird unwichtig"], correct: 0 },
    ],
  },
  {
    id: "r19",
    title: "Lebensmittel-Trends",
    level: "B2",
    text: `Vegan, regional, proteinreich — Ernährungstrends kommen und gehen. Manche verbessern die Gesundheit, andere sind vor allem Marketing. Wer sich informiert, erkennt den Unterschied zwischen Mode und sinnvollen Veränderungen.

Regional und saisonal einkaufen reduziert oft Transportwege. Gleichzeitig müssen Lebensmittel für alle bezahlbar bleiben. Billigprodukte mit fragwürdiger Herkunft lösen das Nachhaltigkeitsproblem nicht.

Ernährungsbildung in der Schule könnte helfen. Wer versteht, was hinter Labels steckt, trifft bewusstere Entscheidungen — ohne sich von jedem Trend treiben zu lassen.`,
    questions: [
      { id: "r19q1", question: "Was ist bei Trends wichtig?", questionFr: "Qu’est-ce qui compte avec les tendances ?", options: ["Mode und sinnvolle Änderungen unterscheiden", "Jedem Trend folgen", "Nur Marketing glauben", "Nie regional kaufen"], correct: 0 },
      { id: "r19q2", question: "Was bringt regionales Einkaufen oft?", questionFr: "Que permet souvent l’achat local ?", options: ["Weniger Transportwege", "Immer niedrigere Preise garantiert", "Keine Labels", "Mehr Fast Food"], correct: 0 },
      { id: "r19q3", question: "Welches Problem bleibt?", questionFr: "Quel problème reste ?", options: ["Bezahlbarkeit für alle", "Zu viele Schulen", "Keine Trends", "Zu wenig Marketing"], correct: 0 },
      { id: "r19q4", question: "Was würde laut Text helfen?", questionFr: "Qu’est-ce qui aiderait ?", options: ["Ernährungsbildung in der Schule", "Alle Labels verbieten", "Nur Trends kaufen", "Nie hinterfragen"], correct: 0 },
    ],
  },
  {
    id: "r20",
    title: "Lernen in Gruppen",
    level: "B2",
    text: `Lerngruppen können Motivation und Verständnis steigern: Man erklärt sich gegenseitig, entdeckt Lücken und hält Termine besser ein. Für Sprachprüfungen eignen sich Rollenspiele und gemeinsames Korrigieren besonders gut.

Allerdings funktionieren Gruppen nur mit klaren Regeln. Wenn jemand unvorbereitet kommt oder nur Smalltalk macht, sinkt der Nutzen. Feste Ziele, Zeitlimits und abwechselnde Rollen helfen.

Digitales Lernen ergänzt Treffen: gemeinsame Dokumente, kurze Calls, Karteikarten-Apps. Die Mischung aus allein üben und gemeinsam anwenden bringt oft die besten Fortschritte.`,
    questions: [
      { id: "r20q1", question: "Welche Vorteile haben Lerngruppen?", questionFr: "Quels avantages ?", options: ["Motivation, Erklärung, bessere Termine", "Weniger Lernen nötig", "Keine Regeln", "Nur Smalltalk"], correct: 0 },
      { id: "r20q2", question: "Was braucht eine gute Gruppe?", questionFr: "De quoi a besoin un bon groupe ?", options: ["Klare Regeln und Ziele", "Nur unvorbereitete Treffen", "Keine Zeitlimits", "Eine Person die alles macht"], correct: 0 },
      { id: "r20q3", question: "Was eignet sich für Sprachprüfungen?", questionFr: "Qu’est-ce qui convient pour les examens de langue ?", options: ["Rollenspiele und gemeinsames Korrigieren", "Nur stille Einzelarbeit ohne Feedback", "Nur Filme ohne Sprechen", "Keine Übungen"], correct: 0 },
      { id: "r20q4", question: "Welche Mischung gilt als wirksam?", questionFr: "Quel mix est efficace ?", options: ["Allein üben und gemeinsam anwenden", "Nur in der Gruppe ohne Solo", "Nur digital ohne Treffen", "Nur einmal im Jahr lernen"], correct: 0 },
    ],
  },

  {
    id: "r21",
    title: "Vier-Tage-Woche",
    level: "B2",
    text: `Immer mehr Unternehmen testen die Vier-Tage-Woche bei gleichem Gehalt. Befürworter argumentieren mit höherer Motivation, weniger Krankheitstagen und besserer Vereinbarkeit von Beruf und Familie. Erste Studien zeigen, dass die Produktivität oft nicht sinkt — vorausgesetzt, Meetings werden effizienter und Prioritäten klarer gesetzt.

Kritiker warnen vor Mehrbelastung an den verbleibenden Tagen und vor Branchen, in denen Schichtsysteme schwer anpassbar sind: Pflege, Verkehr, Einzelhandel. Auch kleinere Betriebe fürchten organisatorischen Aufwand.

Experten raten zu Pilotprojekten mit klaren Zielen und ehrlicher Auswertung. Eine pauschale Pflichtlösung sei unrealistisch. Entscheidend bleibe, ob Mitarbeitende und Kunden die neue Struktur langfristig mittragen.`,
    questions: [
      { id: "r21q1", question: "Was versprechen Befürworter?", questionFr: "Que promettent les partisans ?", options: ["Mehr Motivation und bessere Vereinbarkeit", "Niedrigere Gehälter", "Längere Meetings", "Weniger Freizeit"], correct: 0 },
      { id: "r21q2", question: "Wann bleibt die Produktivität oft stabil?", questionFr: "Quand la productivité reste stable ?", options: ["Wenn Meetings effizienter und Prioritäten klarer sind", "Wenn niemand arbeitet", "Wenn man Überstunden verdoppelt", "Wenn man Kunden ignoriert"], correct: 0 },
      { id: "r21q3", question: "Welche Branchen gelten als schwierig?", questionFr: "Quels secteurs sont difficiles ?", options: ["Pflege, Verkehr, Einzelhandel", "Nur IT-Start-ups", "Nur Schulen ohne Personal", "Nur Museen"], correct: 0 },
      { id: "r21q4", question: "Was empfehlen Experten?", questionFr: "Que recommandent les experts ?", options: ["Pilotprojekte mit Auswertung statt Pauschalpflicht", "Sofortige Pflicht für alle", "Keine Tests", "Gehälter halbieren"], correct: 0 },
    ],
  },
  {
    id: "r22",
    title: "Wohnungsnot in Großstädten",
    level: "B2",
    text: `In vielen deutschen Großstädten fehlen bezahlbare Wohnungen. Steigende Mieten treffen Studierende, Familien und Menschen mit mittlerem Einkommen besonders hart. Spekulation, langsame Genehmigungen und fehlender Neubau verschärfen die Lage.

Politik diskutiert Mietpreisbremsen, sozialen Wohnungsbau und die Umwandlung von Büroflächen. Jede Maßnahme hat Grenzen: Zu strenge Regeln können Investitionen hemmen, zu wenig Regulierung treibt Preise weiter.

Mietervereine fordern mehr Transparenz bei Nebenkosten und stärkeren Schutz vor Eigenbedarfskündigungen. Langfristig brauche es mehr Wohnraum und bessere Anbindung des Umlands per ÖPNV, damit Alternativen zum Stadtzentrum attraktiv werden.`,
    questions: [
      { id: "r22q1", question: "Wen treffen hohe Mieten besonders?", questionFr: "Qui est particulièrement touché ?", options: ["Studierende, Familien, mittlere Einkommen", "Nur Millionäre", "Nur Touristen", "Niemanden"], correct: 0 },
      { id: "r22q2", question: "Was verschärft die Lage?", questionFr: "Qu’est-ce qui aggrave la situation ?", options: ["Spekulation, langsame Genehmigungen, wenig Neubau", "Zu viele Wohnungen", "Zu niedrige Mieten", "Zu schneller ÖPNV"], correct: 0 },
      { id: "r22q3", question: "Welches Risiko haben zu strenge Regeln?", questionFr: "Quel risque ont des règles trop strictes ?", options: ["Sie können Investitionen hemmen", "Sie senken immer die Preise garantiert", "Sie schaffen sofort Wohnraum", "Sie lösen alles"], correct: 0 },
      { id: "r22q4", question: "Was gilt langfristig als nötig?", questionFr: "Qu’est-ce qui est nécessaire à long terme ?", options: ["Mehr Wohnraum und bessere ÖPNV-Anbindung", "Nur Spekulation fördern", "ÖPNV abschaffen", "Nur Büros bauen"], correct: 0 },
    ],
  },
  {
    id: "r23",
    title: "Handyfreie Schulen?",
    level: "B2",
    text: `Einige Schulen verbieten Handys während des Unterrichts oder sogar den ganzen Schultag. Befürworter berichten von mehr Konzentration, weniger Cybermobbing und intensiveren Pausen ohne Bildschirm. Lehrkräfte fühlen sich entlastet, weil weniger Konflikte um Geräte entstehen.

Gegner argumentieren, digitale Kompetenz sei Teil der Bildung. Ein Totalverbot verpasse die Chance, Medienkompetenz praktisch zu üben. Außerdem nutzen viele Schüler Apps für Fahrpläne, Notizen oder Übersetzungen.

Kompromisse sind verbreitet: Handys in der Tasche, Nutzung nur mit Erlaubnis oder in klaren Zeitfenstern. Entscheidend sei die konsequente und faire Umsetzung — und Gespräche mit Eltern, damit Regeln zu Hause nicht komplett widersprochen werden.`,
    questions: [
      { id: "r23q1", question: "Welche Vorteile nennen Befürworter?", questionFr: "Quels avantages citent les partisans ?", options: ["Mehr Konzentration und weniger Cybermobbing", "Mehr Ablenkung", "Mehr Werbung", "Weniger Lernen"], correct: 0 },
      { id: "r23q2", question: "Was kritisieren Gegner?", questionFr: "Que critiquent les opposants ?", options: ["Fehlende Übung von Medienkompetenz", "Zu viel Sport", "Zu wenig Handys im Laden", "Zu hohe Noten"], correct: 0 },
      { id: "r23q3", question: "Welcher Kompromiss ist verbreitet?", questionFr: "Quel compromis est répandu ?", options: ["Nutzung nur mit Erlaubnis oder in Zeitfenstern", "Handy 24 Stunden Pflicht", "Kein Unterricht mehr", "Nur Lehrer ohne Regeln"], correct: 0 },
      { id: "r23q4", question: "Was ist laut Text entscheidend?", questionFr: "Qu’est-ce qui est décisif ?", options: ["Konsequente Umsetzung und Austausch mit Eltern", "Nur Verbote ohne Erklärung", "Nur Apps ohne Schule", "Keine Gespräche"], correct: 0 },
    ],
  },
  {
    id: "r24",
    title: "Ehrenamt und Gesellschaft",
    level: "B2",
    text: `Ohne Ehrenamt würden viele Angebote fehlen: Sportvereine, Nachbarschaftshilfe, Feuerwehr, Kulturfeste. Freiwillige bringen Zeit, Wissen und soziale Netze ein. Für junge Menschen kann Engagement auch den Lebenslauf stärken und neue Freundschaften schaffen.

Dennoch sinkt in manchen Bereichen die Zahl der Aktiven. Berufliche Belastung, Umzüge und digitale Freizeit konkurrieren mit festen Terminen. Vereine experimentieren deshalb mit flexiblen Einsätzen und kürzeren Projekten statt jahrelanger Verpflichtung.

Politik kann unterstützen: Anerkennung, Versicherungsschutz, Freistellung für bestimmte Einsätze. Am wichtigsten bleibt aber, dass Engagement Spaß macht und Wirkung zeigt — sonst bleibt die Motivation aus.`,
    questions: [
      { id: "r24q1", question: "Was würde ohne Ehrenamt fehlen?", questionFr: "Que manquerait sans bénévolat ?", options: ["Viele Angebote wie Vereine und Hilfe", "Nur Unternehmen", "Nur Schulen ohne Lehrer", "Nichts"], correct: 0 },
      { id: "r24q2", question: "Warum sinkt die Zahl der Aktiven?", questionFr: "Pourquoi le nombre d’actifs baisse-t-il ?", options: ["Belastung, Umzüge, digitale Freizeit", "Zu viel Freizeit überall", "Zu hohe Gehälter im Ehrenamt", "Zu wenig Digitalisierung"], correct: 0 },
      { id: "r24q3", question: "Wie reagieren Vereine?", questionFr: "Comment réagissent les associations ?", options: ["Mit flexiblen und kürzeren Projekten", "Mit längeren Pflichtjahren", "Mit Verboten", "Mit weniger Kommunikation"], correct: 0 },
      { id: "r24q4", question: "Was hält Motivation aufrecht?", questionFr: "Qu’est-ce qui maintient la motivation ?", options: ["Spaß und sichtbare Wirkung", "Nur Druck", "Nur Geld", "Keine Anerkennung"], correct: 0 },
    ],
  },
  {
    id: "r25",
    title: "KI in Bewerbungen",
    level: "B2",
    text: `Bewerber nutzen zunehmend KI, um Anschreiben zu formulieren und Lebensläufe zu optimieren. Das spart Zeit und verbessert manchmal die Sprache. Gleichzeitig erkennen Personaler Muster: generische Texte ohne konkrete Beispiele wirken unglaubwürdig.

Unternehmen setzen selbst KI ein, um Unterlagen vorzusortieren. Das wirft Fragen der Fairness auf: Wer kennt die Kriterien? Können Bewerber mit ungewöhnlichen Profilen benachteiligt werden?

Experten empfehlen Transparenz und menschliche Endentscheidung. Für Kandidaten gilt: KI als Werkzeug nutzen, aber eigene Erfahrungen klar machen. Ein Gespräch kann sowieso nicht von einer Maschine ersetzt werden.`,
    questions: [
      { id: "r25q1", question: "Welchen Vorteil hat KI für Bewerber?", questionFr: "Quel avantage pour les candidats ?", options: ["Zeitersparnis und bessere Sprache", "Garantierte Einstellung", "Keine Vorbereitung nötig", "Kein Gespräch mehr"], correct: 0 },
      { id: "r25q2", question: "Wann wirken Texte unglaubwürdig?", questionFr: "Quand les textes paraissent peu crédibles ?", options: ["Wenn sie generisch ohne Beispiele sind", "Wenn sie zu konkret sind", "Wenn man anruft", "Wenn man lächelt"], correct: 0 },
      { id: "r25q3", question: "Welches Fairness-Problem entsteht?", questionFr: "Quel problème d’équité ?", options: ["Undurchsichtige Vorsortierung ungewöhnlicher Profile", "Zu viele Gespräche", "Zu hohe Gehälter", "Zu wenig KI"], correct: 0 },
      { id: "r25q4", question: "Was raten Experten Kandidaten?", questionFr: "Que conseillent les experts ?", options: ["KI nutzen, aber eigene Erfahrungen zeigen", "Nur KI ohne Inhalt", "Nie bewerben", "Gespräche vermeiden"], correct: 0 },
    ],
  },
  {
    id: "r26",
    title: "Öffentlicher Nahverkehr",
    level: "B2",
    text: `Ein zuverlässiger ÖPNV gilt als Schlüssel für klimafreundliche Mobilität. Pünktlichkeit, Taktfrequenz und Sicherheit entscheiden darüber, ob Menschen das Auto stehen lassen. In ländlichen Regionen fehlen oft Abend- und Wochenendverbindungen.

Ticketpreise und Tarifzonen sind für Neuankömmlinge kompliziert. Digitale Apps helfen, schaffen aber Hürden für ältere Menschen ohne Smartphone. Einheitliche Tarife und Sozialtickets werden deshalb diskutiert.

Investitionen in Bus und Bahn brauchen Zeit. Kurzfristig können On-Demand-Shuttles Lücken füllen. Langfristig zählt ein Netz, das Arbeit, Schule und Freizeit verlässlich verbindet — sonst bleibt das Auto die bequemere Wahl.`,
    questions: [
      { id: "r26q1", question: "Was entscheidet über den Umstieg vom Auto?", questionFr: "Qu’est-ce qui décide du report modal ?", options: ["Pünktlichkeit, Takt und Sicherheit", "Nur die Farbe der Busse", "Nur Werbung", "Nur Autopreise ohne ÖPNV"], correct: 0 },
      { id: "r26q2", question: "Welches Problem gibt es auf dem Land?", questionFr: "Quel problème à la campagne ?", options: ["Fehlende Abend- und Wochenendverbindungen", "Zu viele Züge", "Zu billige Tickets überall", "Keine Autos"], correct: 0 },
      { id: "r26q3", question: "Warum sind Tarife ein Thema?", questionFr: "Pourquoi les tarifs sont un sujet ?", options: ["Komplexität und Hürden ohne Smartphone", "Weil niemand fährt", "Weil Busse zu schnell sind", "Weil es keine Apps gibt"], correct: 0 },
      { id: "r26q4", question: "Was können On-Demand-Shuttles?", questionFr: "Que peuvent faire les navettes à la demande ?", options: ["Kurzfristig Lücken füllen", "Das gesamte Netz ersetzen dauerhaft ohne Investition", "Autos verbieten", "Schulen schließen"], correct: 0 },
    ],
  },
  {
    id: "r27",
    title: "Schlaf und Leistung",
    level: "B2",
    text: `Schlaf ist keine verschwendete Zeit, sondern Grundlage für Gedächtnis, Immunsystem und emotionale Stabilität. Wer chronisch zu wenig schläft, macht mehr Fehler und reagiert gereizter — im Beruf wie in der Ausbildung.

Dennoch gilt Nachtarbeit oder spätes Lernen vor Prüfungen in manchen Kreisen als „fleißig“. Forschung zeigt das Gegenteil: gezielte Pausen und ausreichend Schlaf verbessern die Leistung. Blaulicht am Abend und spätes Koffein stören den Rhythmus.

Kleine Routinen helfen: feste Zeiten, dunkles Zimmer, Bildschirme früher weglegen. Bei anhaltenden Problemen sollte man ärztlichen Rat suchen statt nur Energydrinks zu erhöhen.`,
    questions: [
      { id: "r27q1", question: "Wofür ist Schlaf wichtig?", questionFr: "Pourquoi le sommeil est important ?", options: ["Gedächtnis, Immunsystem, Stabilität", "Nur für Sportler", "Nur am Wochenende", "Gar nicht"], correct: 0 },
      { id: "r27q2", question: "Was zeigt die Forschung zu „durchlernen“?", questionFr: "Que dit la recherche sur le bachotage nocturne ?", options: ["Schlaf und Pausen verbessern die Leistung", "Nie schlafen ist besser", "Nur Kaffee hilft", "Bildschirme nachts sind ideal"], correct: 0 },
      { id: "r27q3", question: "Was stört den Schlaf?", questionFr: "Qu’est-ce qui perturbe le sommeil ?", options: ["Blaulicht und spätes Koffein", "Dunkle Zimmer", "Feste Zeiten", "Frühes Weglegen des Handys"], correct: 0 },
      { id: "r27q4", question: "Was tun bei anhaltenden Problemen?", questionFr: "Que faire si ça dure ?", options: ["Ärztlichen Rat suchen", "Nur mehr Energydrinks", "Ignorieren", "Noch später lernen"], correct: 0 },
    ],
  },
  {
    id: "r28",
    title: "Second-Hand-Boom",
    level: "B2",
    text: `Second-Hand-Mode und Flohmärkte erleben einen Boom. Junge Konsumenten wollen Kosten sparen und gleichzeitig Ressourcen schonen. Online-Plattformen machen den Handel einfach — mit Bewertungen, Versand und Rückgabeoptionen.

Kritik gibt es trotzdem: Manche Plattformen verdienen stark an Gebühren, und der Versand vieler Einzelpakete belastet die Umwelt. Außerdem ersetzen Second-Hand-Käufe nicht immer neue Käufe, sondern kommen „obendrauf“.

Nachhaltiger wird es, wenn man bewusst auswählt, lokal tauscht und Qualität vor Quantität stellt. Reparieren und Upcycling ergänzen den Trend besser als bloßes Anhäufen gebrauchter Dinge.`,
    questions: [
      { id: "r28q1", question: "Warum boomt Second Hand?", questionFr: "Pourquoi le seconde main boom ?", options: ["Sparen und Ressourcen schonen", "Weil neu immer billiger ist", "Weil Versand verboten ist", "Weil niemand online kauft"], correct: 0 },
      { id: "r28q2", question: "Welche Kritik wird genannt?", questionFr: "Quelle critique ?", options: ["Gebühren und Versandbelastung, Zusatzkäufe", "Zu wenig Plattformen", "Zu hohe Qualität immer", "Kein Interesse der Jugend"], correct: 0 },
      { id: "r28q3", question: "Wann wird Second Hand nachhaltiger?", questionFr: "Quand est-ce plus durable ?", options: ["Bei bewusster Auswahl und Qualität vor Quantität", "Bei maximal vielen Paketen", "Bei nur Impulskäufen", "Bei Ignorieren von Reparatur"], correct: 0 },
      { id: "r28q4", question: "Was ergänzt den Trend gut?", questionFr: "Qu’est-ce qui complète bien ?", options: ["Reparieren und Upcycling", "Nur Anhäufen", "Nur Neuware", "Kein Tausch"], correct: 0 },
    ],
  },
  {
    id: "r29",
    title: "Prüfungsangst meistern",
    level: "B2",
    text: `Prüfungsangst ist weit verbreitet und kein Zeichen von Schwäche. Körperliche Symptome wie Herzklopfen oder Blackouts lassen sich durch Vorbereitung und Strategien reduzieren. Wer den Ablauf der Prüfung kennt, fühlt sich sicherer.

Hilfreich sind realistische Zeitpläne, aktive Wiederholung und Simulationen unter Zeitdruck. Atemübungen und kurze Bewegungspausen senken Stress unmittelbar vor dem Start. Negatives Selbstgespräch („Ich schaffe das nie“) sollte durch konkrete nächste Schritte ersetzt werden.

Wichtig: Bei starker Angst, die den Alltag blockiert, ist professionelle Unterstützung sinnvoll. Freunde und Familie können zuhören, ersetzen aber keine gezielte Hilfe.`,
    questions: [
      { id: "r29q1", question: "Was ist Prüfungsangst laut Text?", questionFr: "Qu’est-ce que le stress d’examen ?", options: ["Verbreitet und kein Zeichen von Schwäche", "Selten und peinlich", "Nur bei Kindern", "Unheilbar immer"], correct: 0 },
      { id: "r29q2", question: "Was hilft bei der Vorbereitung?", questionFr: "Qu’est-ce qui aide ?", options: ["Zeitpläne, aktive Wiederholung, Simulationen", "Nur hoffen", "Nie üben", "Nur die Nacht vorher lernen"], correct: 0 },
      { id: "r29q3", question: "Was senkt Stress unmittelbar?", questionFr: "Qu’est-ce qui baisse le stress tout de suite ?", options: ["Atemübungen und Bewegungspausen", "Mehr Kaffee", "Negatives Selbstgespräch", "Handy ohne Pause"], correct: 0 },
      { id: "r29q4", question: "Wann ist professionelle Hilfe sinnvoll?", questionFr: "Quand une aide pro est utile ?", options: ["Wenn Angst den Alltag blockiert", "Nie", "Nur bei Sportlern", "Nur ohne Symptome"], correct: 0 },
    ],
  },
  {
    id: "r30",
    title: "Nachbarschaftshilfe",
    level: "B2",
    text: `In vielen Vierteln organisieren sich Nachbarn über Chats: Pakete annehmen, Pflanzen gießen, Werkzeug leihen. Solche Netze entlasten besonders ältere Menschen und Eltern mit kleinen Kindern. Sie schaffen Vertrauen, das in anonymen Städten oft fehlt.

Grenzen sind nötig: Nicht jeder möchte private Daten teilen, und Konflikte um Lautstärke oder Müll bleiben. Klare Absprachen und Respekt vor Privatsphäre verhindern Enttäuschungen.

Städte können Nachbarschaftszentren und Feste fördern, ohne alles zu regulieren. Das Beste an Nachbarschaftshilfe bleibt freiwillig — gerade deshalb wirkt sie oft authentischer als anonyme Dienstleistungen.`,
    questions: [
      { id: "r30q1", question: "Wozu dienen Nachbarschaftschats oft?", questionFr: "À quoi servent souvent les chats de voisinage ?", options: ["Pakete, Pflanzen, Werkzeug teilen", "Nur Werbung", "Nur Politik", "Nur Reisen"], correct: 0 },
      { id: "r30q2", question: "Wen entlasten sie besonders?", questionFr: "Qui soulage-t-ils surtout ?", options: ["Ältere Menschen und Eltern", "Nur Unternehmen", "Nur Touristen", "Niemanden"], correct: 0 },
      { id: "r30q3", question: "Was ist wichtig bei Grenzen?", questionFr: "Qu’est-ce qui compte pour les limites ?", options: ["Absprachen und Privatsphäre", "Alles teilen ohne Regel", "Keine Kommunikation", "Nur Konflikte suchen"], correct: 0 },
      { id: "r30q4", question: "Warum wirkt Hilfe oft authentisch?", questionFr: "Pourquoi l’aide paraît authentique ?", options: ["Weil sie freiwillig bleibt", "Weil sie Pflicht ist", "Weil sie anonym und teuer ist", "Weil niemand mithilft"], correct: 0 },
    ],
  },


  {
    id: "r31",
    title: "Carsharing in Kleinstädten",
    level: "B2",
    text: `Carsharing lohnt sich nicht nur in Metropolen. Auch kleinere Städte testen Stationen an Bahnhöfen. Weniger Zweitwagen entlasten Parkplätze. Kritiker bemängeln unzuverlässige Verfügbarkeit. Erfolgreiche Modelle kombinieren Carsharing mit gutem ÖPNV. Ohne Kundenservice bleibt das Angebot ungenutzt. Städte sollten Pilotphasen ehrlich auswerten.`,
    questions: [
      { id: "r31q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Carsharing in Kleinstädten", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r31q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Auch kleinere Städte testen Stationen an Bahnhöfen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r31q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Weniger Zweitwagen entlasten Parkplätze", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r31q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Städte sollten Pilotphasen ehrlich auswerten", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r32",
    title: "Studium und Nebenjob",
    level: "B2",
    text: `Viele Studierende brauchen Nebenjobs für Miete und Leben. Das fördert Selbstständigkeit, kann Prüfungen gefährden. Unis bieten teils flexible Pläne. Arbeitgeber mit Rücksicht auf Prüfungen halten Personal länger. Ein realistischer Wochenplan hilft mehr als Durchackern. Bei Überforderung früh Hilfe suchen.`,
    questions: [
      { id: "r32q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Studium und Nebenjob", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r32q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Das fördert Selbstständigkeit, kann Prüfungen gefährden.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r32q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Unis bieten teils flexible Pläne", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r32q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bei Überforderung früh Hilfe suchen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r33",
    title: "Plastiksteuer und Verbraucher",
    level: "B2",
    text: `Einige Länder belasten Einwegplastik mit Abgaben. Ziel ist weniger Müll und mehr Mehrweg. Händler geben Kosten oft weiter. Umweltverbände fordern bessere Sammelsysteme. Ohne Infrastruktur bleibt die Steuer symbolisch. Transparenz und Mehrwegoptionen erhöhen Akzeptanz. Langfristig zählt messbar weniger Plastik.`,
    questions: [
      { id: "r33q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Plastiksteuer und Verbraucher", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r33q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Ziel ist weniger Müll und mehr Mehrweg.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r33q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Händler geben Kosten oft weiter", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r33q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Langfristig zählt messbar weniger Plastik", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r34",
    title: "Remote-Work und Isolation",
    level: "B2",
    text: `Homeoffice spart Pendelzeit, kann Isolation verstärken. Teams mit Ritualen und Präsenztreffen berichten bessere Stimmung. Führung muss Erreichbarkeit klar regeln. Nicht jeder Wohnraum eignet sich. Hybride Modelle bleiben populär. Einsamkeit sollte man ansprechen.`,
    questions: [
      { id: "r34q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Remote-Work und Isolation", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r34q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Teams mit Ritualen und Präsenztreffen berichten bessere Stimmung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r34q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Führung muss Erreichbarkeit klar regeln", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r34q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Einsamkeit sollte man ansprechen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r35",
    title: "Lebensmittelverschwendung",
    level: "B2",
    text: `In Haushalten und Handel landen Tonnen essbarer Lebensmittel im Müll. Apps gegen Verschwendung helfen, reichen aber nicht allein. Klare Haltbarkeit und Planung senken Verluste. Dynamische Preise vor Ladenschluss werden getestet. Bildung in Schulen ändert Gewohnheiten. Rettungsangebote dürfen nicht stigmatisieren.`,
    questions: [
      { id: "r35q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Lebensmittelverschwendung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r35q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Apps gegen Verschwendung helfen, reichen aber nicht allein.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r35q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Klare Haltbarkeit und Planung senken Verluste", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r35q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Rettungsangebote dürfen nicht stigmatisieren", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r36",
    title: "Fahrradinfrastruktur",
    level: "B2",
    text: `Sichere Radwege erhöhen den Radanteil messbar. Lücken und zugeparkte Spuren schrecken ab. Städte mit entschärften Kreuzungen gewinnen Nutzer. Autofahrer fürchten Staus. Gut geplante Netze können den Fluss verbessern. Beteiligung der Anwohner erhöht Akzeptanz.`,
    questions: [
      { id: "r36q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Fahrradinfrastruktur", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r36q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Lücken und zugeparkte Spuren schrecken ab.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r36q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Städte mit entschärften Kreuzungen gewinnen Nutzer", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r36q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Beteiligung der Anwohner erhöht Akzeptanz", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r37",
    title: "Pflegenotstand",
    level: "B2",
    text: `In der Pflege fehlen Fachkräfte. Schlechte Bezahlung und Schichten treiben Menschen weg. Ausbildungsoffensiven und bessere Schlüssel werden gefordert. Technik ersetzt keine Zuwendung. Angehörige stemmen unbezahlte Arbeit. Ohne Aufwertung bleibt der Mangel strukturell.`,
    questions: [
      { id: "r37q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Pflegenotstand", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r37q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Schlechte Bezahlung und Schichten treiben Menschen weg.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r37q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Ausbildungsoffensiven und bessere Schlüssel werden gefordert", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r37q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Ohne Aufwertung bleibt der Mangel strukturell", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r38",
    title: "Streaming und Kultur",
    level: "B2",
    text: `Streaming macht Filme jederzeit verfügbar. Kinos und kleinere Produktionen leiden unter Marktmacht. Algorithmen verstärken Filterblasen. Manche kehren zu begrenzten Abos zurück. Kulturpolitik diskutiert Förderregeln. Vielfalt braucht Sichtbarkeit.`,
    questions: [
      { id: "r38q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Streaming und Kultur", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r38q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Kinos und kleinere Produktionen leiden unter Marktmacht.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r38q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Algorithmen verstärken Filterblasen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r38q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Vielfalt braucht Sichtbarkeit", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r39",
    title: "Wasserknappheit",
    level: "B2",
    text: `Dürreperioden belasten Landwirtschaft und Trinkwasser. Kommunen rufen zum Sparen auf. Industrie stellt auf Kreislauf um. Konflikte um Wasserrechte nehmen zu. Technik allein reicht ohne Verhaltensänderung. Frühwarnsysteme müssen langfristig geplant werden.`,
    questions: [
      { id: "r39q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Wasserknappheit", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r39q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Kommunen rufen zum Sparen auf.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r39q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Industrie stellt auf Kreislauf um", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r39q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Frühwarnsysteme müssen langfristig geplant werden", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r40",
    title: "Barrierefreie Apps",
    level: "B2",
    text: `Viele Apps ignorieren Screenreader und Kontraste. Das schließt Menschen aus. Gute Barrierefreiheit hilft auch Älteren. Teams brauchen Tests mit Betroffenen. Inklusion von Anfang an ist günstiger als Nachrüstung.`,
    questions: [
      { id: "r40q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Barrierefreie Apps", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r40q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Das schließt Menschen aus.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r40q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Gute Barrierefreiheit hilft auch Älteren", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r40q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Inklusion von Anfang an ist günstiger als Nachrüstung", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r41",
    title: "Schüleraustausch",
    level: "B2",
    text: `Austausch fördert Sprache und Interkulturalität. Kosten und Bürokratie schrecken ab. Stipendien senken Hürden. Nach der Rückkehr fehlt oft Weiterbetreuung. Schulen sollten Austausch einbinden. Begegnung bleibt wirkungsvoller als reines Online-Lernen.`,
    questions: [
      { id: "r41q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Schüleraustausch", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r41q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Kosten und Bürokratie schrecken ab.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r41q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Stipendien senken Hürden", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r41q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Begegnung bleibt wirkungsvoller als reines Online-Lernen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r42",
    title: "Stadtgrün und Hitze",
    level: "B2",
    text: `Hitzewellen machen dicht bebaute Viertel gefährlich. Bäume und Parks kühlen. Grün konkurriert mit Wohnungsbau. Bürgerinitiativen pflanzen Bäume. Städte brauchen Hitzeaktionspläne. Grün ist Infrastruktur, kein Luxus.`,
    questions: [
      { id: "r42q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Stadtgrün und Hitze", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r42q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Bäume und Parks kühlen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r42q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Grün konkurriert mit Wohnungsbau", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r42q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Grün ist Infrastruktur, kein Luxus", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r43",
    title: "Kredit und Jugend",
    level: "B2",
    text: `Junge Erwachsene geraten leichter in Konsumschulden. Finanzbildung kommt oft zu spät. Transparente Zinsen helfen. Aggressive Werbung trägt Mitverantwortung. Notgroschen und Budget schützen besser als Impulskäufe.`,
    questions: [
      { id: "r43q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Kredit und Jugend", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r43q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Finanzbildung kommt oft zu spät.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r43q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Transparente Zinsen helfen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r43q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Notgroschen und Budget schützen besser als Impulskäufe", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r44",
    title: "Museen digital",
    level: "B2",
    text: `Virtuelle Rundgänge erweitern Zugang. Vor Ort bleiben Originale unersetzlich. Digitalisierte Sammlungen dienen Forschung. Kleine Häuser brauchen Förderung. Hybridangebote gewinnen Zielgruppen. Technik soll Kuratoren unterstützen, nicht ersetzen.`,
    questions: [
      { id: "r44q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Museen digital", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r44q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Vor Ort bleiben Originale unersetzlich.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r44q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Digitalisierte Sammlungen dienen Forschung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r44q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Technik soll Kuratoren unterstützen, nicht ersetzen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r45",
    title: "Arbeitsweg und Gesundheit",
    level: "B2",
    text: `Lange Pendelzeiten korrelieren mit Stress. Flexible Orte und Jobtickets mildern. Aktives Pendeln hilft der Gesundheit. Unternehmen können Anreize setzen. Stadtplanung und Arbeitgeberpolitik gehören zusammen.`,
    questions: [
      { id: "r45q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Arbeitsweg und Gesundheit", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r45q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Flexible Orte und Jobtickets mildern.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r45q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Aktives Pendeln hilft der Gesundheit", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r45q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Stadtplanung und Arbeitgeberpolitik gehören zusammen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r46",
    title: "Mehrsprachigkeit im Job",
    level: "B2",
    text: `Sprachkenntnisse öffnen Türen. Muttersprachler ohne Zertifikat werden manchmal übersehen. Firmen mit Kursen erhöhen Bindung. Alltagsdeutsch zählt oft mehr als akademisches Vokabular. Mehrsprachigkeit ist Kompetenz, kein Defizit.`,
    questions: [
      { id: "r46q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Mehrsprachigkeit im Job", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r46q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Muttersprachler ohne Zertifikat werden manchmal übersehen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r46q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Firmen mit Kursen erhöhen Bindung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r46q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Mehrsprachigkeit ist Kompetenz, kein Defizit", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r47",
    title: "Reparaturcafés",
    level: "B2",
    text: `Ehrenamtliche reparieren mit Besuchern Alltagsgeräte. Das spart Geld und Müll. Ersatzteile bleiben Hürden. Das Recht auf Reparatur wird diskutiert. Solche Orte schaffen Miteinander. Skalierung braucht Räume und Freiwillige.`,
    questions: [
      { id: "r47q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Reparaturcafés", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r47q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Das spart Geld und Müll.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r47q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Ersatzteile bleiben Hürden", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r47q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Skalierung braucht Räume und Freiwillige", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r48",
    title: "Online-Unterricht Nachteile",
    level: "B2",
    text: `Digitaler Unterricht erreicht Remote-Lernende, schwächt manchmal Konzentration. Technische Ungleichheit verstärkt Unterschiede. Lehrkräfte brauchen Didaktik-Weiterbildung. Blended Learning gilt oft als Kompromiss. Feedback entscheidet über Qualität.`,
    questions: [
      { id: "r48q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Online-Unterricht Nachteile", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r48q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Technische Ungleichheit verstärkt Unterschiede.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r48q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Lehrkräfte brauchen Didaktik-Weiterbildung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r48q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Feedback entscheidet über Qualität", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r49",
    title: "Stadttauben und Hygiene",
    level: "B2",
    text: `Füttern führt zu Verschmutzung und Konflikten. Verbote allein ändern wenig. Tierschutz und Sauberkeit müssen zusammen gedacht werden. Kommunen setzen auf Management. Bürgerbeteiligung reduziert Widerstand.`,
    questions: [
      { id: "r49q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Stadttauben und Hygiene", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r49q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Verbote allein ändern wenig.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r49q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Tierschutz und Sauberkeit müssen zusammen gedacht werden", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r49q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bürgerbeteiligung reduziert Widerstand", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r50",
    title: "Freiwilliges Soziales Jahr",
    level: "B2",
    text: `Ein FSJ orientiert beruflich und stärkt Kompetenzen. Die Vergütung ist niedrig. Träger müssen Supervision sichern. Für manche ist es Sinn, für andere Belastung. Bessere Anerkennung erhöht Attraktivität.`,
    questions: [
      { id: "r50q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Freiwilliges Soziales Jahr", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r50q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Die Vergütung ist niedrig.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r50q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Träger müssen Supervision sichern", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r50q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bessere Anerkennung erhöht Attraktivität", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r51",
    title: "Lärmschutz Wohnen",
    level: "B2",
    text: `Straßen- und Fluglärm belasten Schlaf. Schallschutzfenster helfen begrenzt. Bauvorschriften sind umstritten. Mieter in belasteten Lagen zahlen trotzdem viel. Lärmkarten unterstützen Wohnentscheidungen.`,
    questions: [
      { id: "r51q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Lärmschutz Wohnen", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r51q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Schallschutzfenster helfen begrenzt.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r51q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Bauvorschriften sind umstritten", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r51q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Lärmkarten unterstützen Wohnentscheidungen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r52",
    title: "Bibliotheken der Zukunft",
    level: "B2",
    text: `Bibliotheken sind Lernorte und WLAN-Inseln. Maker-Spaces wachsen. Finanzierung ist ungleich. Digitale Lizenzen sind teuer. Offene Treffpunkte ohne Konsumzwang bleiben wertvoll.`,
    questions: [
      { id: "r52q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Bibliotheken der Zukunft", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r52q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Maker-Spaces wachsen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r52q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Finanzierung ist ungleich", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r52q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Offene Treffpunkte ohne Konsumzwang bleiben wertvoll", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r53",
    title: "Saisonarbeit Rechte",
    level: "B2",
    text: `Saisonkräfte sichern Ernten und Tourismus. Unklare Verträge kommen vor. Kontrollen verbessern Schutz. Preise spiegeln selten Bedingungen. Faire Zertifizierungen brauchen Durchsetzung.`,
    questions: [
      { id: "r53q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Saisonarbeit Rechte", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r53q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Unklare Verträge kommen vor.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r53q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kontrollen verbessern Schutz", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r53q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Faire Zertifizierungen brauchen Durchsetzung", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r54",
    title: "E-Scooter Regeln",
    level: "B2",
    text: `E-Scooter helfen auf kurzen Wegen, liegen oft im Weg. Helmpflicht und Parkzonen werden diskutiert. Anbieter und Städte teilen Verantwortung. Klare Regeln plus Durchsetzung wirken.`,
    questions: [
      { id: "r54q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["E-Scooter Regeln", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r54q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Helmpflicht und Parkzonen werden diskutiert.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r54q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Anbieter und Städte teilen Verantwortung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r54q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Klare Regeln plus Durchsetzung wirken", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r55",
    title: "Mentale Gesundheit Ausbildung",
    level: "B2",
    text: `Azubis und Studierende berichten Leistungsdruck. Beratungsstellen sind überlastet. Prävention sollte niedrigschwellig sein. Peersupport hilft. Schweigen aus Scham verzögert Hilfe.`,
    questions: [
      { id: "r55q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Mentale Gesundheit Ausbildung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r55q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Beratungsstellen sind überlastet.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r55q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Prävention sollte niedrigschwellig sein", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r55q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Schweigen aus Scham verzögert Hilfe", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r56",
    title: "Regionalprodukte Labels",
    level: "B2",
    text: `Labels sollen Orientierung geben, verwirren aber oft. Uneinheitliche Kriterien schwächen Vertrauen. Kurze Lieferketten stützen Klima und Region. Preis bleibt Hürde. Klare Kennzeichnung schlägt Marketing.`,
    questions: [
      { id: "r56q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Regionalprodukte Labels", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r56q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Uneinheitliche Kriterien schwächen Vertrauen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r56q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kurze Lieferketten stützen Klima und Region", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r56q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Klare Kennzeichnung schlägt Marketing", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r57",
    title: "Notstrom und Krisen",
    level: "B2",
    text: `Stromausfälle zeigen digitale Abhängigkeiten. Vorräte und analoge Alternativen machen robust. Kommunen üben Krisenkommunikation. Vorbereitung hilft mehr als Panik. Nachbarschaftshilfe zählt in den ersten Stunden.`,
    questions: [
      { id: "r57q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Notstrom und Krisen", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r57q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Vorräte und analoge Alternativen machen robust.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r57q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kommunen üben Krisenkommunikation", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r57q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Nachbarschaftshilfe zählt in den ersten Stunden", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r58",
    title: "Fitnessstudio vs Outdoor",
    level: "B2",
    text: `Studios bieten Geräte, Outdoor kostet weniger. Wetter und Motivation entscheiden. Hybridmodelle boomen. Verletzungsprävention bleibt wichtig. Spaß und Routine schlagen Perfektionismus.`,
    questions: [
      { id: "r58q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Fitnessstudio vs Outdoor", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r58q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Wetter und Motivation entscheiden.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r58q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Hybridmodelle boomen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r58q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Spaß und Routine schlagen Perfektionismus", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r59",
    title: "Paketdienste Städte",
    level: "B2",
    text: `Lieferverkehr belastet Innenstädte. Mikro-Depots und Lastenräder gelten als Alternativen. Kunden erwarten Tempo. Gebündelte Fenster könnten Emissionen senken. Ohne Verhaltensänderung bleibt Druck hoch.`,
    questions: [
      { id: "r59q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Paketdienste Städte", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r59q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Mikro-Depots und Lastenräder gelten als Alternativen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r59q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kunden erwarten Tempo", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r59q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Ohne Verhaltensänderung bleibt Druck hoch", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r60",
    title: "Stimme in Meetings",
    level: "B2",
    text: `In hybriden Meetings kommen Remote-Teilnehmer zu kurz. Moderation und Redelisten helfen. Chatfragen sichtbar machen erhöht Teilhabe. Gute Meetingkultur ist lernbar.`,
    questions: [
      { id: "r60q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Stimme in Meetings", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r60q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Moderation und Redelisten helfen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r60q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Chatfragen sichtbar machen erhöht Teilhabe", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r60q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Gute Meetingkultur ist lernbar", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r61",
    title: "Altwerden in der Stadt",
    level: "B2",
    text: `Barrierefreie Wohnungen und ÖPNV ermöglichen längeres Wohnen zu Hause. Einsamkeit steigt ohne Angebote. Quartiersarbeit setzt Impulse. Pflege und Wohnen müssen zusammen geplant werden.`,
    questions: [
      { id: "r61q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Altwerden in der Stadt", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r61q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Einsamkeit steigt ohne Angebote.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r61q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Quartiersarbeit setzt Impulse", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r61q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Pflege und Wohnen müssen zusammen geplant werden", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r62",
    title: "Schulessen Qualität",
    level: "B2",
    text: `Gesundes Schulessen beeinflusst Konzentration. Budgets begrenzen Qualität. Partizipation erhöht Akzeptanz. Regional kochen braucht Küchen und Zeit. Bildung und Essen gehören zusammen.`,
    questions: [
      { id: "r62q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Schulessen Qualität", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r62q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Budgets begrenzen Qualität.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r62q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Partizipation erhöht Akzeptanz", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r62q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bildung und Essen gehören zusammen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r63",
    title: "Datenspenden Forschung",
    level: "B2",
    text: `Gesundheitsdaten beschleunigen Forschung, werfen Datenschutzfragen auf. Einwilligung muss verständlich sein. Intransparente Nutzung zerstört Vertrauen. Bürgerdialoge können Regeln legitimieren.`,
    questions: [
      { id: "r63q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Datenspenden Forschung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r63q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Einwilligung muss verständlich sein.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r63q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Intransparente Nutzung zerstört Vertrauen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r63q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bürgerdialoge können Regeln legitimieren", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r64",
    title: "Nachtzüge Europa",
    level: "B2",
    text: `Nachtzüge sind klimafreundliche Flugalternativen. Komfort und Preis entscheiden. Investitionen sind teuer. Buchung muss einfacher werden. Für Familien zählen Preis und Sicherheit.`,
    questions: [
      { id: "r64q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Nachtzüge Europa", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r64q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Komfort und Preis entscheiden.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r64q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Investitionen sind teuer", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r64q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Für Familien zählen Preis und Sicherheit", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r65",
    title: "Handwerk Nachwuchs",
    level: "B2",
    text: `Handwerk sucht Azubis, akademische Wege gelten oft als höher. Imagekampagnen reichen nicht. Moderne Technik macht Berufe attraktiv. Gesellschaft braucht Studium und Handwerk.`,
    questions: [
      { id: "r65q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Handwerk Nachwuchs", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r65q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Imagekampagnen reichen nicht.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r65q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Moderne Technik macht Berufe attraktiv", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r65q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Gesellschaft braucht Studium und Handwerk", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r66",
    title: "Mikroplastik Textilien",
    level: "B2",
    text: `Mikroplastik findet sich in Meeren und Organismen. Quellen sind Reifen, Textilien, Kosmetik. Filter helfen begrenzt. Vorsorge spricht für Reduktion trotz Unsicherheiten.`,
    questions: [
      { id: "r66q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Mikroplastik Textilien", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r66q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Quellen sind Reifen, Textilien, Kosmetik.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r66q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Filter helfen begrenzt", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r66q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Vorsorge spricht für Reduktion trotz Unsicherheiten", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r67",
    title: "Coworking auf dem Land",
    level: "B2",
    text: `Coworking hält Fachkräfte in der Region. Schnelles Internet ist Voraussetzung. Gemeinschaft senkt Einsamkeit. Förderungen starten oft, Nutzerzahlen müssen tragen.`,
    questions: [
      { id: "r67q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Coworking auf dem Land", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r67q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Schnelles Internet ist Voraussetzung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r67q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Gemeinschaft senkt Einsamkeit", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r67q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Förderungen starten oft, Nutzerzahlen müssen tragen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r68",
    title: "Ticketpreise Kultur",
    level: "B2",
    text: `Hohe Preise schließen Gruppen aus. Sozialtarife öffnen Häuser. Institutionen brauchen Einnahmen. Sponsoring darf Inhalte nicht dominieren. Kulturfinanzierung bleibt umstritten.`,
    questions: [
      { id: "r68q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Ticketpreise Kultur", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r68q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Sozialtarife öffnen Häuser.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r68q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Institutionen brauchen Einnahmen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r68q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Kulturfinanzierung bleibt umstritten", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r69",
    title: "Algorithmen Bewerbung",
    level: "B2",
    text: `Automatisierte Vorsortierung spart Zeit, kann Biases verstärken. Intransparente Kriterien erschweren Widerspruch. Audits und menschliche Endkontrolle werden gefordert. Technik braucht Leitplanken.`,
    questions: [
      { id: "r69q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Algorithmen Bewerbung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r69q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Intransparente Kriterien erschweren Widerspruch.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r69q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Audits und menschliche Endkontrolle werden gefordert", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r69q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Technik braucht Leitplanken", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r70",
    title: "Hochwasser Vorsorge",
    level: "B2",
    text: `Nach Hochwasser steigen Versicherungen. Renaturierte Auen senken Risiken. Mobile Schutzsysteme helfen kurzfristig. Infos müssen alle erreichen. Wiederaufbau sollte resilienter sein.`,
    questions: [
      { id: "r70q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Hochwasser Vorsorge", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r70q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Renaturierte Auen senken Risiken.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r70q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Mobile Schutzsysteme helfen kurzfristig", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r70q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Wiederaufbau sollte resilienter sein", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r71",
    title: "Sprachcafés Integration",
    level: "B2",
    text: `Sprachcafés bieten Üben ohne Notendruck. Ehrenamtliche moderieren Alltagsthemen. Regelmäßigkeit schafft Fortschritt. Finanzierung ist oft unsicher. Formate ergänzen formale Kurse.`,
    questions: [
      { id: "r71q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Sprachcafés Integration", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r71q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Ehrenamtliche moderieren Alltagsthemen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r71q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Regelmäßigkeit schafft Fortschritt", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r71q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Formate ergänzen formale Kurse", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r72",
    title: "Büro ohne Schreibtisch",
    level: "B2",
    text: `Desksharing spart Fläche, erzeugt Stress um Plätze. Buchungssysteme und Rückzugsorte sind nötig. Nicht jede Tätigkeit passt. Evaluation mit Beschäftigten verhindert Fehlplanung.`,
    questions: [
      { id: "r72q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Büro ohne Schreibtisch", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r72q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Buchungssysteme und Rückzugsorte sind nötig.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r72q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Nicht jede Tätigkeit passt", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r72q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Evaluation mit Beschäftigten verhindert Fehlplanung", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r73",
    title: "Fair Fashion Preise",
    level: "B2",
    text: `Faire Mode kostet mehr wegen Löhnen und Materialien. Transparenz bleibt lückenhaft. Second Hand verlängert Nutzung. Schnäppchenkultur widerspricht Nachhaltigkeit. Bildung schlägt Moralpredigt.`,
    questions: [
      { id: "r73q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Fair Fashion Preise", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r73q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Transparenz bleibt lückenhaft.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r73q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Second Hand verlängert Nutzung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r73q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Bildung schlägt Moralpredigt", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r74",
    title: "Impfungen Aufklärung",
    level: "B2",
    text: `Aufklärung braucht verständliche Sprache. Falschinfos verbreiten sich schnell. Niedrigschwellige Angebote erhöhen Quoten. Zwang polarisiert. Dialog wirkt nachhaltiger als Belehrung.`,
    questions: [
      { id: "r74q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Impfungen Aufklärung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r74q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Falschinfos verbreiten sich schnell.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r74q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Niedrigschwellige Angebote erhöhen Quoten", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r74q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Dialog wirkt nachhaltiger als Belehrung", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r75",
    title: "Stadtbienenvölker",
    level: "B2",
    text: `Dachbienen boomen, helfen Artenvielfalt nur begrenzt. Wildbienen brauchen Lebensräume. Pestizidreduktion und Blühflächen zählen mehr. Symbolpolitik ersetzt keine Biodiversitätsstrategie.`,
    questions: [
      { id: "r75q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Stadtbienenvölker", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r75q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Wildbienen brauchen Lebensräume.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r75q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Pestizidreduktion und Blühflächen zählen mehr", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r75q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Symbolpolitik ersetzt keine Biodiversitätsstrategie", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r76",
    title: "Elternzeit Väter",
    level: "B2",
    text: `Mehr Väter nehmen Elternzeit, oft kürzer. Betriebskultur beeinflusst Entscheidungen. Frühe Beteiligung stärkt Bindung. Vorbilder verändern Normen. Flexibilität ist nötig.`,
    questions: [
      { id: "r76q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Elternzeit Väter", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r76q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Betriebskultur beeinflusst Entscheidungen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r76q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Frühe Beteiligung stärkt Bindung", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r76q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Flexibilität ist nötig", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r77",
    title: "Podcast Lernen",
    level: "B2",
    text: `Podcasts ermöglichen Lernen unterwegs. Ohne Notizen bleibt der Effekt begrenzt. Transkripte helfen. Qualität schwankt. Aktives Zusammenfassen steigert Nutzen.`,
    questions: [
      { id: "r77q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Podcast Lernen", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r77q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Ohne Notizen bleibt der Effekt begrenzt.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r77q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Transkripte helfen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r77q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Aktives Zusammenfassen steigert Nutzen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r78",
    title: "Mülltonnen Regeln",
    level: "B2",
    text: `Falsch befüllte Tonnen erhöhen Kosten. Beschriftung und Feedback helfen. Mehrsprachige Infos erreichen mehr. Sanktionen ohne Aufklärung erzeugen Widerstand.`,
    questions: [
      { id: "r78q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Mülltonnen Regeln", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r78q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Beschriftung und Feedback helfen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r78q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Mehrsprachige Infos erreichen mehr", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r78q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Sanktionen ohne Aufklärung erzeugen Widerstand", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r79",
    title: "Open-Source Bildung",
    level: "B2",
    text: `Freie Ressourcen senken Kosten. Qualitätssicherung ist Herausforderung. Lehrkräfte brauchen Zeit. Öffentliche Förderung kann Plattformen sichern.`,
    questions: [
      { id: "r79q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Open-Source Bildung", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r79q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Qualitätssicherung ist Herausforderung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r79q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Lehrkräfte brauchen Zeit", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r79q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Öffentliche Förderung kann Plattformen sichern", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r80",
    title: "Tourismus Overtourism",
    level: "B2",
    text: `Beliebte Städte leiden unter Überfüllung. Touristensteuern werden erprobt. Anwohner fordern Schutz. Alternative Ziele entlasten Hotspots. Nachhaltigkeit braucht Limits.`,
    questions: [
      { id: "r80q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Tourismus Overtourism", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r80q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Touristensteuern werden erprobt.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r80q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Anwohner fordern Schutz", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r80q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Nachhaltigkeit braucht Limits", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r81",
    title: "Robotik Pflegeheim",
    level: "B2",
    text: `Roboter erinnern an Medikamente. Akzeptanz hängt von Würde ab. Entlastung ist möglich, Beziehung bleibt menschlich. Einführung braucht Schulung und Mitbestimmung.`,
    questions: [
      { id: "r81q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Robotik Pflegeheim", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r81q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Akzeptanz hängt von Würde ab.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r81q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Entlastung ist möglich, Beziehung bleibt menschlich", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r81q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Einführung braucht Schulung und Mitbestimmung", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r82",
    title: "Campus Sicherheit",
    level: "B2",
    text: `Beleuchtung und Awareness erhöhen Sicherheit. Überwachung allein reicht nicht. Peer-Begleitung hilft. Transparenz baut Vertrauen. Prävention schlägt Symbolpolitik.`,
    questions: [
      { id: "r82q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Campus Sicherheit", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r82q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Überwachung allein reicht nicht.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r82q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Peer-Begleitung hilft", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r82q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Prävention schlägt Symbolpolitik", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r83",
    title: "Lebensmittel Lieferketten",
    level: "B2",
    text: `Globale Ketten machen Vielfalt und Störungen sichtbar. Regionale Alternativen erhöhen Resilienz. Diversifizierung gilt als Lehre. Kooperation zählt.`,
    questions: [
      { id: "r83q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Lebensmittel Lieferketten", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r83q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Regionale Alternativen erhöhen Resilienz.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r83q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Diversifizierung gilt als Lehre", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r83q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Kooperation zählt", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r84",
    title: "Smartphone Kinder Alter",
    level: "B2",
    text: `Einstiegsalter sinkt. Experten raten zu Begleitung. Schul- und Familienregeln sollten passen. Offene Gespräche wirken besser als heimliche Verbote.`,
    questions: [
      { id: "r84q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Smartphone Kinder Alter", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r84q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Experten raten zu Begleitung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r84q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Schul- und Familienregeln sollten passen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r84q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Offene Gespräche wirken besser als heimliche Verbote", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r85",
    title: "Wärmepumpen Umbau",
    level: "B2",
    text: `Wärmepumpen sind Schlüssel zur Heizwende. Kosten und Fachkräftemangel bremsen. Förderungen sind komplex. Beratung vor dem Kauf verhindert Fehlinvestitionen.`,
    questions: [
      { id: "r85q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Wärmepumpen Umbau", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r85q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Kosten und Fachkräftemangel bremsen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r85q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Förderungen sind komplex", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r85q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Beratung vor dem Kauf verhindert Fehlinvestitionen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r86",
    title: "Studentenwohnheime",
    level: "B2",
    text: `Plätze sind knapp. Private Anbieter sind teurer. Gemeinschaftsflächen fördern Integration. Mehr öffentlicher Wohnraum entlastet den Markt.`,
    questions: [
      { id: "r86q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Studentenwohnheime", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r86q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Private Anbieter sind teurer.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r86q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Gemeinschaftsflächen fördern Integration", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r86q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Mehr öffentlicher Wohnraum entlastet den Markt", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r87",
    title: "Klimaklagen Jugend",
    level: "B2",
    text: `Junge Kläger bringen Staaten vor Gericht. Gerichte setzen teils strengere Pflichten. Umsetzung bleibt zäh. Recht ersetzt keine Mehrheiten.`,
    questions: [
      { id: "r87q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Klimaklagen Jugend", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r87q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Gerichte setzen teils strengere Pflichten.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r87q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Umsetzung bleibt zäh", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r87q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Recht ersetzt keine Mehrheiten", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r88",
    title: "Übersetzungsapps Alltag",
    level: "B2",
    text: `Apps erleichtern Behördenbesuche. Fehler bei Fachbegriffen sind riskant. Dolmetscher bleiben in sensiblen Fällen nötig. Tools ersetzen keine Lernmotivation.`,
    questions: [
      { id: "r88q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Übersetzungsapps Alltag", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r88q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Fehler bei Fachbegriffen sind riskant.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r88q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Dolmetscher bleiben in sensiblen Fällen nötig", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r88q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Tools ersetzen keine Lernmotivation", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r89",
    title: "Betriebsräte Start-ups",
    level: "B2",
    text: `In Start-ups ist Mitbestimmung oft schwach. Betriebsräte können Konflikte kanalisieren. Wissensaufbau zu Arbeitsrecht hilft. Frühe Beteiligung verhindert Eskalation.`,
    questions: [
      { id: "r89q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Betriebsräte Start-ups", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r89q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Betriebsräte können Konflikte kanalisieren.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r89q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Wissensaufbau zu Arbeitsrecht hilft", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r89q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Frühe Beteiligung verhindert Eskalation", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r90",
    title: "Stadtstrand Projekte",
    level: "B2",
    text: `Temporäre Strände schaffen Freiräume, kritisieren Privatisierung. Lärm belastet Anwohner. Gute Projekte laden inklusiv ein. Evaluation sollte soziale Mischung messen.`,
    questions: [
      { id: "r90q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Stadtstrand Projekte", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r90q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Lärm belastet Anwohner.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r90q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Gute Projekte laden inklusiv ein", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r90q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Evaluation sollte soziale Mischung messen", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r91",
    title: "Anti-Diskriminierung Job",
    level: "B2",
    text: `Anonyme Bewerbungen sollen Vorurteile reduzieren. Ohne Kulturwandel ist Wirkung begrenzt. Schulungen und Beschwerdewege zählen. Messbare Ziele sind entscheidend.`,
    questions: [
      { id: "r91q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Anti-Diskriminierung Job", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r91q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Ohne Kulturwandel ist Wirkung begrenzt.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r91q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Schulungen und Beschwerdewege zählen", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r91q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Messbare Ziele sind entscheidend", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r92",
    title: "Regenwasser nutzen",
    level: "B2",
    text: `Zisternen und grüne Dächer entlasten Kanalisation. Bauordnungen können Anreize setzen. Wartung wird unterschätzt. Kombination mit Entsiegelung wirkt am besten.`,
    questions: [
      { id: "r92q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Regenwasser nutzen", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r92q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Bauordnungen können Anreize setzen.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r92q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Wartung wird unterschätzt", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r92q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Kombination mit Entsiegelung wirkt am besten", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r93",
    title: "Lernräume Bahnhof",
    level: "B2",
    text: `Bahnhöfe bieten Lern-Ecken für Pendler. Lärm ist Herausforderung. Kooperation mit Bibliotheken hebt Qualität. Erfolg braucht ruhige Zonen und WLAN.`,
    questions: [
      { id: "r93q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Lernräume Bahnhof", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r93q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Lärm ist Herausforderung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r93q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kooperation mit Bibliotheken hebt Qualität", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r93q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Erfolg braucht ruhige Zonen und WLAN", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r94",
    title: "Fleischersatz Akzeptanz",
    level: "B2",
    text: `Pflanzenbasierte Alternativen wachsen. Geschmack und Preis entscheiden. Landwirte fürchten Verluste. Transparente Kennzeichnung hilft. Vielfalt statt Dogma.`,
    questions: [
      { id: "r94q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Fleischersatz Akzeptanz", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r94q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Geschmack und Preis entscheiden.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r94q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Landwirte fürchten Verluste", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r94q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Vielfalt statt Dogma", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r95",
    title: "Whistleblowing Schutz",
    level: "B2",
    text: `Hinweisgeber riskieren Karrieren. Schutzgesetze verbessern die Lage. Interne Kanäle müssen vertrauenswürdig sein. Frühe Korrektur nutzt der Gesellschaft.`,
    questions: [
      { id: "r95q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Whistleblowing Schutz", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r95q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Schutzgesetze verbessern die Lage.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r95q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Interne Kanäle müssen vertrauenswürdig sein", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r95q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Frühe Korrektur nutzt der Gesellschaft", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r96",
    title: "Freizeitparks Nachhaltigkeit",
    level: "B2",
    text: `Parks investieren in Ökostrom, bleiben energieintensiv. Anreise per Auto dominiert. Kombitickets setzen Anreize. Glaubwürdigkeit braucht messbare Ziele.`,
    questions: [
      { id: "r96q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Freizeitparks Nachhaltigkeit", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r96q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Anreise per Auto dominiert.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r96q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Kombitickets setzen Anreize", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r96q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Glaubwürdigkeit braucht messbare Ziele", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r97",
    title: "Nachbarschaftsmediation",
    level: "B2",
    text: `Mediation entschärft Konflikte um Lärm und Müll. Freiwilligkeit ist zentral. Frühe Gespräche sind günstiger als Gerichte. Viele Konflikte sind vermittelbar.`,
    questions: [
      { id: "r97q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Nachbarschaftsmediation", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r97q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Freiwilligkeit ist zentral.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r97q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Frühe Gespräche sind günstiger als Gerichte", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r97q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Viele Konflikte sind vermittelbar", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r98",
    title: "Zeitungen Lokal",
    level: "B2",
    text: `Lokalzeitungen verlieren Abos. Nähe zur Kommune bleibt demokratisch wichtig. Gemeinnützige Modelle werden erprobt. Ohne Lokalmedien sinkt Kontrolle.`,
    questions: [
      { id: "r98q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Zeitungen Lokal", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r98q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Nähe zur Kommune bleibt demokratisch wichtig.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r98q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Gemeinnützige Modelle werden erprobt", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r98q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Ohne Lokalmedien sinkt Kontrolle", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r99",
    title: "Sportvereine Inklusion",
    level: "B2",
    text: `Vereine öffnen sich für mehr Gruppen. Trainer brauchen Fortbildung. Barrieren sind oft organisatorisch. Inklusion ist Prozess, kein Event.`,
    questions: [
      { id: "r99q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Sportvereine Inklusion", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r99q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Trainer brauchen Fortbildung.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r99q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Barrieren sind oft organisatorisch", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r99q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Inklusion ist Prozess, kein Event", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
  {
    id: "r100",
    title: "Cloud Ausfälle",
    level: "B2",
    text: `Abhängigkeit von wenigen Anbietern macht Ausfälle spürbar. Backups fehlen oft. Diversifizierung erhöht Resilienz. Digitale Souveränität betrifft auch KMU.`,
    questions: [
      { id: "r100q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: ["Cloud Ausfälle", "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 },
      { id: "r100q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: ["Backups fehlen oft.", "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 },
      { id: "r100q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: ["Diversifizierung erhöht Resilienz", "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 },
      { id: "r100q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: ["Digitale Souveränität betrifft auch KMU", "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 },
    ],
  },
];
