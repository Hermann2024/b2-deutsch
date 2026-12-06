export type WritingPrompt = {
  id: string;
  type: "Forum" | "E-Mail" | "Stellungnahme";
  title: string;
  titleFr: string;
  situation: string;
  points: string[];
  usefulPhrases: { de: string; fr: string }[];
  modelStart: string;
};

export const WRITING: WritingPrompt[] = [
  {
    id: "w1",
    type: "Forum",
    title: "Homeoffice für alle?",
    titleFr: "Le télétravail pour tous ?",
    situation: "In einem Online-Forum wird diskutiert, ob Unternehmen Homeoffice verpflichtend anbieten sollten. Schreiben Sie einen Forumsbeitrag (ca. 150–180 Wörter).",
    points: ["Vor- und Nachteile nennen", "Eigenes Beispiel", "Klare Meinung", "Konkreten Vorschlag machen"],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Zusammenfassend lässt sich sagen, dass …", fr: "En résumé …" },
    ],
    modelStart: "Hallo zusammen,\nich habe eure Diskussion mit Interesse gelesen. Meiner Meinung nach sollte Homeoffice eine Option sein, aber nicht verpflichtend …",
  },
  {
    id: "w2",
    type: "E-Mail",
    title: "Beschwerde über einen Kurs",
    titleFr: "Réclamation cours",
    situation: "Sie haben einen Online-Deutschkurs gebucht. Der Kurs entspricht nicht der Beschreibung. Schreiben Sie eine formelle E-Mail.",
    points: ["Problem höflich erklären", "Konkrete Beispiele", "Lösung fordern", "Frist setzen"],
    usefulPhrases: [
      { de: "hiermit möchte ich mich über … beschweren", fr: "je souhaite me plaindre de …" },
      { de: "Leider entspricht … nicht …", fr: "Malheureusement … ne correspond pas …" },
      { de: "Ich bitte Sie daher, …", fr: "Je vous prie donc de …" },
      { de: "Ich erwarte Ihre Antwort bis zum …", fr: "J’attends votre réponse d’ici le …" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nhiermit möchte ich mich über den Online-Kurs „Deutsch B2 Intensiv“ beschweren …",
  },
  {
    id: "w3",
    type: "Stellungnahme",
    title: "Soziale Medien und Jugendliche",
    titleFr: "Réseaux sociaux et jeunes",
    situation: "„Soziale Medien schaden jungen Menschen mehr als sie nützen.“ Schreiben Sie eine Stellungnahme (ca. 180 Wörter).",
    points: ["These in der Einleitung", "Pro und Contra", "Alltagsbeispiel", "Eigene Position am Schluss"],
    usefulPhrases: [
      { de: "Es wird häufig behauptet, dass …", fr: "On affirme souvent que …" },
      { de: "Dem ist entgegenzuhalten, dass …", fr: "On peut objecter que …" },
      { de: "Ein weiteres Argument ist …", fr: "Un autre argument est …" },
      { de: "Abschließend möchte ich betonen, dass …", fr: "Pour conclure …" },
    ],
    modelStart: "In der heutigen Gesellschaft spielen soziale Medien eine zentrale Rolle. Es wird häufig behauptet, dass sie Jugendlichen schaden. Ich möchte diese These differenzieren …",
  },
  {
    id: "w4",
    type: "E-Mail",
    title: "Anfrage Praktikum",
    titleFr: "Demande de stage",
    situation: "Sie möchten ein Praktikum in einem deutschen Unternehmen machen. Schreiben Sie eine formelle E-Mail.",
    points: ["Kurz vorstellen", "Motivation erklären", "Zeitraum fragen", "Gespräch erbitten"],
    usefulPhrases: [
      { de: "hiermit bewerbe ich mich um …", fr: "je postule pour …" },
      { de: "Besonders interessiert mich …", fr: "Ce qui m’intéresse …" },
      { de: "Über eine positive Rückmeldung würde ich mich freuen", fr: "Je me réjouirais d’une réponse positive" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" },
    ],
    modelStart: "Sehr geehrte Frau Müller,\nhiermit bewerbe ich mich um ein Praktikum in Ihrer Marketing-Abteilung …",
  },
  {
    id: "w5",
    type: "Forum",
    title: "Öffentliche Verkehrsmittel kostenlos?",
    titleFr: "Transports gratuits ?",
    situation: "Eine Stadt möchte den ÖPNV kostenlos machen. Schreiben Sie einen Forumsbeitrag.",
    points: ["Vorteile Umwelt/Bürger", "Nachteile Kosten/Überfüllung", "Vergleich Auto", "Ihr Vorschlag"],
    usefulPhrases: [
      { de: "Das hätte den Vorteil, dass …", fr: "Cela aurait l’avantage que …" },
      { de: "Allerdings darf man nicht vergessen, dass …", fr: "Il ne faut pas oublier que …" },
      { de: "Ein Kompromiss könnte sein …", fr: "Un compromis pourrait être …" },
      { de: "Was meint ihr dazu?", fr: "Qu’en pensez-vous ?" },
    ],
    modelStart: "Hallo,\nich finde die Idee grundsätzlich gut. Kostenlose Busse und Bahnen würden den Autoverkehr reduzieren …",
  },
  {
    id: "w6",
    type: "E-Mail",
    title: "Absage eines Termins",
    titleFr: "Annulation de rendez-vous",
    situation: "Sie können einen wichtigen Termin beim Amt / Arzt / Kurs nicht wahrnehmen. Schreiben Sie eine höfliche E-Mail mit Alternativtermin.",
    points: ["Grund kurz nennen", "Entschuldigung", "Neuen Termin vorschlagen", "Um Bestätigung bitten"],
    usefulPhrases: [
      { de: "Leider muss ich den Termin absagen", fr: "Je dois malheureusement annuler le rendez-vous" },
      { de: "aus persönlichen / beruflichen Gründen", fr: "pour raisons personnelles / professionnelles" },
      { de: "Wäre der … möglich?", fr: "Le … serait-il possible ?" },
      { de: "Vielen Dank für Ihr Verständnis", fr: "Merci de votre compréhension" },
    ],
    modelStart: "Sehr geehrte Frau Schneider,\nleider muss ich den Termin am Donnerstag, den 12. März, absagen …",
  },
  {
    id: "w7",
    type: "Stellungnahme",
    title: "Schuluniformen?",
    titleFr: "Uniformes scolaires ?",
    situation: "Sollten Schulen Schuluniformen einführen? Schreiben Sie eine begründete Stellungnahme.",
    points: ["Einleitung mit Position", "Argumente für Gleichheit / Kosten", "Gegenargument Freiheit", "Fazit"],
    usefulPhrases: [
      { de: "Befürworter argumentieren, dass …", fr: "Les partisans disent que …" },
      { de: "Kritiker wenden ein, dass …", fr: "Les critiques objectent que …" },
      { de: "Ein Kompromiss wäre …", fr: "Un compromis serait …" },
      { de: "Alles in allem …", fr: "En somme …" },
    ],
    modelStart: "Die Frage nach Schuluniformen spaltet die Meinung. Ich möchte die wichtigsten Argumente abwägen …",
  },
  {
    id: "w8",
    type: "Forum",
    title: "4-Tage-Woche",
    titleFr: "Semaine de 4 jours",
    situation: "Ein Unternehmen testet die 4-Tage-Woche bei gleichem Gehalt. Schreiben Sie Ihre Meinung im Forum.",
    points: ["Produktivität", "Work-Life-Balance", "Mögliche Nachteile", "Ob Sie das wollen würden"],
    usefulPhrases: [
      { de: "Das klingt verlockend, weil …", fr: "Ça semble tentant parce que …" },
      { de: "Man sollte jedoch bedenken …", fr: "Il faudrait toutefois penser à …" },
      { de: "In meinem Fall …", fr: "Dans mon cas …" },
      { de: "Ich würde das Modell begrüßen / ablehnen", fr: "J’approuverais / refuserais ce modèle" },
    ],
    modelStart: "Hi zusammen,\nich finde die 4-Tage-Woche spannend. Zum einen hätte man mehr Erholung, zum anderen …",
  },
  {
    id: "w9",
    type: "E-Mail",
    title: "Anfrage Wohnungsbesichtigung",
    titleFr: "Demande de visite appartement",
    situation: "Sie haben eine Wohnungsanzeige gesehen und möchten eine Besichtigung vereinbaren.",
    points: ["Bezug auf die Anzeige", "Kurz vorstellen", "Verfügbarkeit nennen", "Unterlagen anbieten"],
    usefulPhrases: [
      { de: "mit großem Interesse habe ich Ihre Anzeige gelesen", fr: "j’ai lu votre annonce avec grand intérêt" },
      { de: "Ich bin zurzeit auf der Suche nach …", fr: "Je cherche actuellement …" },
      { de: "Wäre eine Besichtigung am … möglich?", fr: "Une visite le … serait-elle possible ?" },
      { de: "Gerne sende ich Ihnen Referenzen zu", fr: "Je vous enverrai volontiers des références" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nmit großem Interesse habe ich Ihre Anzeige für die 2-Zimmer-Wohnung in der … gelesen.",
  },
  {
    id: "w10",
    type: "Stellungnahme",
    title: "Handyverbot in der Schule",
    titleFr: "Interdiction du téléphone à l’école",
    situation: "Sollte das Handy während der Unterrichtszeit komplett verboten werden?",
    points: ["Konzentration vs. Notfall", "Digitale Kompetenz", "Regeln statt Totalverbot?", "Schlussfolgerung"],
    usefulPhrases: [
      { de: "Ein Totalverbot halte ich für …", fr: "Une interdiction totale me semble …" },
      { de: "Stattdessen könnte man …", fr: "À la place, on pourrait …" },
      { de: "Ein Beispiel aus dem Alltag zeigt …", fr: "Un exemple du quotidien montre …" },
      { de: "Daher plädiere ich für …", fr: "C’est pourquoi je plaide pour …" },
    ],
    modelStart: "Smartphones sind aus dem Alltag nicht mehr wegzudenken — auch nicht aus der Schule. Die Frage ist, wie streng man regeln sollte …",
  },
  {
    id: "w11",
    type: "Forum",
    title: "Fleischfreier Tag in Kantinen",
    titleFr: "Jour sans viande à la cantine",
    situation: "Eine Uni will einen fleischfreien Tag pro Woche einführen. Diskutieren Sie im Forum.",
    points: ["Umweltargument", "Wahlfreiheit", "Gesundheit", "Ihr Kompromiss"],
    usefulPhrases: [
      { de: "Aus Umweltsicht …", fr: "Du point de vue écologique …" },
      { de: "Die Wahlfreiheit sollte bleiben", fr: "Le libre choix devrait rester" },
      { de: "Ein fleischfreier Tag wäre ein Anfang", fr: "Un jour sans viande serait un début" },
      { de: "Wie seht ihr das?", fr: "Comment voyez-vous ça ?" },
    ],
    modelStart: "Hallo,\nich finde den Vorschlag grundsätzlich sinnvoll, weil der Fleischkonsum die Umwelt belastet. Allerdings …",
  },
  {
    id: "w12",
    type: "E-Mail",
    title: "Dankesmail nach Vorstellungsgespräch",
    titleFr: "Mail de remerciement après entretien",
    situation: "Nach einem Vorstellungsgespräch schreiben Sie eine kurze, professionelle Dankesmail.",
    points: ["Danken", "Interesse bekräftigen", "Kurz Bezug aufs Gespräch", "Auf Rückmeldung hoffen"],
    usefulPhrases: [
      { de: "vielen Dank für das angenehme Gespräch", fr: "merci pour l’entretien agréable" },
      { de: "Das Gespräch hat mein Interesse noch verstärkt", fr: "L’entretien a encore renforcé mon intérêt" },
      { de: "Besonders spannend fand ich …", fr: "J’ai trouvé particulièrement intéressant …" },
      { de: "Ich freue mich auf Ihre Rückmeldung", fr: "J’attends votre retour avec intérêt" },
    ],
    modelStart: "Sehr geehrte Frau Keller,\nvielen Dank für das angenehme Vorstellungsgespräch gestern …",
  },
  {
    id: "w13",
    type: "Forum",
    title: "KI in der Schule",
    titleFr: "IA à l’école",
    situation: "Dürfen Schüler KI-Tools für Hausaufgaben nutzen? Schreiben Sie einen Forumsbeitrag.",
    points: ["Chancen (Lernen, Feedback)", "Risiken (Abschreiben, Fehler)", "Klare Regeln vorschlagen", "Ihre Meinung"],
    usefulPhrases: [
      { de: "Man sollte unterscheiden zwischen …", fr: "Il faudrait distinguer entre …" },
      { de: "Ein sinnvoller Einsatz wäre …", fr: "Un usage sensé serait …" },
      { de: "Ohne Regeln entsteht Chaos", fr: "Sans règles, ça devient le chaos" },
      { de: "Ich plädiere für …", fr: "Je plaide pour …" },
    ],
    modelStart: "Hallo,\nKI ist schon Alltag. Die Frage ist nicht ob, sondern wie Schüler sie nutzen dürfen …",
  },
  {
    id: "w14",
    type: "E-Mail",
    title: "Anfrage Banktermin",
    titleFr: "Demande rendez-vous banque",
    situation: "Sie möchten ein Konto eröffnen und brauchen einen Beratungstermin.",
    points: ["Grund nennen", "Verfügbarkeit", "Unterlagen fragen", "Höflich schließen"],
    usefulPhrases: [
      { de: "ich möchte gerne einen Termin vereinbaren", fr: "je voudrais convenir d’un rendez-vous" },
      { de: "Welche Unterlagen benötige ich?", fr: "De quels documents ai-je besoin ?" },
      { de: "Ich bin verfügbar am …", fr: "Je suis disponible le …" },
      { de: "Vielen Dank im Voraus", fr: "Merci d’avance" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nich möchte gerne einen Termin zur Kontoeröffnung vereinbaren …",
  },
  {
    id: "w15",
    type: "Stellungnahme",
    title: "Tourismus in der Innenstadt",
    titleFr: "Tourisme en centre-ville",
    situation: "Massentourismus belastet Wohnviertel. Sollte man Touristenzahlen begrenzen?",
    points: ["Wirtschaftliche Vorteile", "Belastung für Bewohner", "Maßnahmen (Steuern, Zonen)", "Fazit"],
    usefulPhrases: [
      { de: "Einerseits bringt Tourismus …", fr: "D’un côté le tourisme apporte …" },
      { de: "Andererseits leiden …", fr: "D’un autre côté souffrent …" },
      { de: "Eine mögliche Maßnahme wäre …", fr: "Une mesure possible serait …" },
      { de: "Ein ausgewogener Ansatz …", fr: "Une approche équilibrée …" },
    ],
    modelStart: "Tourismus schafft Arbeitsplätze, kann aber das Leben vor Ort erschweren. Ich möchte die Argumente abwägen …",
  },
  {
    id: "w16",
    type: "Forum",
    title: "Sportpflicht in Firmen?",
    titleFr: "Sport obligatoire en entreprise ?",
    situation: "Ein Chef will wöchentlichen Firmensport verpflichtend machen. Ihre Meinung?",
    points: ["Gesundheit", "Freiwilligkeit", "Zeitdruck", "Alternative vorschlagen"],
    usefulPhrases: [
      { de: "Gesundheit ist wichtig, aber …", fr: "La santé compte, mais …" },
      { de: "Verpflichtung erzeugt Widerstand", fr: "L’obligation crée de la résistance" },
      { de: "Besser wäre ein freiwilliges Angebot", fr: "Mieux vaudrait une offre volontaire" },
      { de: "Was würdet ihr machen?", fr: "Que feriez-vous ?" },
    ],
    modelStart: "Hi,\nich finde Sportangebote super — verpflichtend allerdings problematisch …",
  },
  {
    id: "w17",
    type: "E-Mail",
    title: "Reklamation Onlinebestellung",
    titleFr: "Réclamation commande en ligne",
    situation: "Ihre Bestellung ist beschädigt angekommen. Schreiben Sie eine Reklamationsmail.",
    points: ["Bestellnummer", "Problem beschreiben", "Foto anbieten", "Umtausch/Erstattung fordern"],
    usefulPhrases: [
      { de: "leider ist die Lieferung beschädigt angekommen", fr: "malheureusement la livraison est arrivée endommagée" },
      { de: "Bestellnummer …", fr: "Numéro de commande …" },
      { de: "Ich bitte um Umtausch oder Erstattung", fr: "Je demande un échange ou un remboursement" },
      { de: "Anbei finden Sie Fotos", fr: "Ci-joint des photos" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nleider ist meine Bestellung Nr. 45821 beschädigt angekommen …",
  },
  {
    id: "w18",
    type: "Stellungnahme",
    title: "Homeoffice und Teamkultur",
    titleFr: "Télétravail et culture d’équipe",
    situation: "Schadet dauerhaftes Homeoffice dem Teamgeist? Schreiben Sie eine Stellungnahme.",
    points: ["Flexibilität", "Weniger spontaner Austausch", "Hybride Lösungen", "Eigene Position"],
    usefulPhrases: [
      { de: "Teamgeist entsteht durch …", fr: "L’esprit d’équipe naît de …" },
      { de: "Digitale Tools ersetzen nicht alles", fr: "Les outils numériques ne remplacent pas tout" },
      { de: "Ein hybrides Modell könnte …", fr: "Un modèle hybride pourrait …" },
      { de: "Aus eigener Erfahrung …", fr: "D’après mon expérience …" },
    ],
    modelStart: "Homeoffice bietet Freiheit, wirft aber Fragen zur Teamkultur auf. Meiner Ansicht nach …",
  },
  {
    id: "w19",
    type: "Forum",
    title: "Second-Hand statt neu?",
    titleFr: "Seconde main plutôt que neuf ?",
    situation: "Sollte man Kleidung und Technik möglichst second-hand kaufen? Forumsbeitrag schreiben.",
    points: ["Umwelt", "Qualität/Risiken", "Preis", "Ihr Fazit"],
    usefulPhrases: [
      { de: "Second-Hand schont Ressourcen", fr: "La seconde main préserve les ressources" },
      { de: "Allerdings muss man auf Qualität achten", fr: "Toutefois, il faut veiller à la qualité" },
      { de: "Für mich kommt … in Frage", fr: "Pour moi … entre en ligne de compte" },
      { de: "Ein guter Kompromiss ist …", fr: "Un bon compromis est …" },
    ],
    modelStart: "Hallo,\nich kaufe inzwischen oft second-hand — vor allem Kleidung. Gründe sind Umwelt und Preis …",
  },
  {
    id: "w20",
    type: "E-Mail",
    title: "Krankmeldung an den Arbeitgeber",
    titleFr: "Arrêt maladie à l’employeur",
    situation: "Sie sind krank und können nicht arbeiten. Schreiben Sie eine kurze, klare E-Mail.",
    points: ["Krankheit nennen", "Voraussichtliche Dauer", "Erreichbarkeit", "Attest ankündigen"],
    usefulPhrases: [
      { de: "leider kann ich heute nicht zur Arbeit kommen", fr: "je ne peux malheureusement pas venir travailler aujourd’hui" },
      { de: "ich melde mich krank", fr: "je me mets en arrêt maladie" },
      { de: "Voraussichtlich bin ich bis … wieder fit", fr: "Je devrais être remis d’ici …" },
      { de: "Das Attest reiche ich nach", fr: "Je fournirai le certificat ensuite" },
    ],
    modelStart: "Sehr geehrte Frau Braun,\nleider kann ich heute und voraussichtlich auch morgen nicht zur Arbeit kommen …",
  },
  {
    id: "w21",
    type: "Stellungnahme",
    title: "Kostenlose Kulturangebote",
    titleFr: "Offres culturelles gratuites",
    situation: "Sollten Museen einmal im Monat gratis sein? Begründete Stellungnahme.",
    points: ["Zugang für alle", "Finanzierung", "Überfüllung", "Ihr Vorschlag"],
    usefulPhrases: [
      { de: "Kultur darf kein Luxus sein", fr: "La culture ne doit pas être un luxe" },
      { de: "Die Finanzierung bleibt die Herausforderung", fr: "Le financement reste le défi" },
      { de: "Ein monatlicher Gratistag …", fr: "Une journée gratuite mensuelle …" },
      { de: "Insgesamt befürworte ich …", fr: "Dans l’ensemble j’approuve …" },
    ],
    modelStart: "Der Zugang zu Kultur ist ungleich verteilt. Ein Gratistag im Monat könnte …",
  },
  {
    id: "w22",
    type: "Forum",
    title: "Lernen mit KI-Chatbots",
    titleFr: "Apprendre avec des chatbots IA",
    situation: "Hilft ein KI-Chatbot beim Deutschlernen — oder schadet er?",
    points: ["Schnelles Feedback", "Fehler der KI", "Eigene Aktivität", "Wie Sie es nutzen würden"],
    usefulPhrases: [
      { de: "Als Ergänzung finde ich … sinnvoll", fr: "En complément, je trouve … utile" },
      { de: "Man darf die Antworten nicht blind übernehmen", fr: "Il ne faut pas reprendre les réponses aveuglément" },
      { de: "Besser ist eine Kombination aus …", fr: "Mieux vaut une combinaison de …" },
      { de: "Was sind eure Erfahrungen?", fr: "Quelles sont vos expériences ?" },
    ],
    modelStart: "Hi,\nich nutze KI zum Erklären von Grammatik, aber nicht als Ersatz für echtes Sprechen …",
  },
  {
    id: "w23",
    type: "E-Mail",
    title: "Anfrage Nachhilfe",
    titleFr: "Demande de soutien scolaire",
    situation: "Sie suchen Nachhilfe in Deutsch B2. Schreiben Sie an eine Lehrkraft / ein Institut.",
    points: ["Niveau nennen", "Ziele (Prüfung)", "Verfügbarkeit", "Preisfrage"],
    usefulPhrases: [
      { de: "ich bereite mich auf die B2-Prüfung vor", fr: "je me prépare à l’examen B2" },
      { de: "Besonders brauche ich Hilfe bei …", fr: "J’ai surtout besoin d’aide pour …" },
      { de: "Ich wäre dienstags und donnerstags verfügbar", fr: "Je serais dispo mardi et jeudi" },
      { de: "Könnten Sie mir Ihre Konditionen nennen?", fr: "Pourriez-vous me donner vos conditions ?" },
    ],
    modelStart: "Sehr geehrte Frau Lang,\nich bereite mich auf die Goethe-B2-Prüfung vor und suche gezielte Nachhilfe …",
  },
  {
    id: "w24",
    type: "Stellungnahme",
    title: "Auto in der Innenstadt",
    titleFr: "Voiture en centre-ville",
    situation: "Sollten Innenstädte autofrei werden? Schreiben Sie eine Stellungnahme.",
    points: ["Luft/Lärm", "Erreichbarkeit für alle", "ÖPNV-Ausbau", "Kompromiss"],
    usefulPhrases: [
      { de: "Autofreie Zonen verbessern …", fr: "Les zones sans voiture améliorent …" },
      { de: "Allerdings müssen Alternativen stehen", fr: "Toutefois, des alternatives doivent exister" },
      { de: "Ein schrittweises Vorgehen …", fr: "Une approche progressive …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" },
    ],
    modelStart: "Die Frage nach autofreien Innenstädten polarisiert. Ich möchte Vor- und Nachteile abwägen …",
  },

  {
    id: "w25",
    type: "Forum",
    title: "Vier-Tage-Woche",
    titleFr: "Semaine de 4 jours",
    situation: "In einem Forum wird über die Vier-Tage-Woche diskutiert. Schreiben Sie einen Beitrag (ca. 150–180 Wörter).",
    points: ["Vorteile für Gesundheit", "Risiken für Branchen", "Eigenes Beispiel", "Kompromissvorschlag"],
    usefulPhrases: [
      { de: "Meiner Ansicht nach …", fr: "À mon avis …" },
      { de: "Es kommt stark auf die Branche an", fr: "Ça dépend beaucoup du secteur" },
      { de: "Ein Pilotprojekt wäre sinnvoll", fr: "Un projet pilote serait sensé" },
      { de: "Abschließend plädiere ich für …", fr: "Pour conclure, je plaide pour …" },
    ],
    modelStart: "Hallo zusammen,\nich finde die Idee spannend, aber nicht für jede Branche pauschal …",
  },
  {
    id: "w26",
    type: "E-Mail",
    title: "Mietminderung wegen Heizung",
    titleFr: "Baisse de loyer chauffage",
    situation: "Seit einer Woche funktioniert die Heizung nicht. Schreiben Sie eine formelle E-Mail an die Hausverwaltung.",
    points: ["Problem schildern", "Bisherige Meldungen", "Frist setzen", "Mietminderung/Handwerker fordern"],
    usefulPhrases: [
      { de: "hiermit möchte ich Sie auf … hinweisen", fr: "par la présente je souhaite vous signaler …" },
      { de: "Trotz meiner Meldung am …", fr: "Malgré mon signalement du …" },
      { de: "Ich setze Ihnen eine Frist bis zum …", fr: "Je vous fixe un délai jusqu’au …" },
      { de: "Andernfalls behalte ich mir vor, …", fr: "À défaut, je me réserve le droit de …" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nseit dem 1. des Monats fällt die Heizung in meiner Wohnung aus …",
  },
  {
    id: "w27",
    type: "Stellungnahme",
    title: "Handyverbot in Schulen",
    titleFr: "Interdiction du téléphone à l’école",
    situation: "Sollte das Handy in Schulen komplett verboten werden? Schreiben Sie eine Stellungnahme.",
    points: ["Konzentration", "Medienkompetenz", "Sicherheit der Kinder", "Ihr Kompromiss"],
    usefulPhrases: [
      { de: "Einerseits fördert ein Verbot …", fr: "D’un côté, une interdiction favorise …" },
      { de: "Andererseits gehört digitale Bildung dazu", fr: "D’un autre côté, l’éducation numérique en fait partie" },
      { de: "Ein differenzierter Ansatz …", fr: "Une approche différenciée …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" },
    ],
    modelStart: "Die Debatte um Handyverbote an Schulen ist aktuell. Ich möchte beide Seiten abwägen …",
  },
  {
    id: "w28",
    type: "Forum",
    title: "Second Hand statt neu?",
    titleFr: "Seconde main plutôt que neuf ?",
    situation: "Viele kaufen Second Hand. Schreiben Sie einen Forumsbeitrag zu Vorteilen und Grenzen.",
    points: ["Umwelt", "Geld sparen", "Qualität/Hygiene", "Tipp für Einsteiger"],
    usefulPhrases: [
      { de: "Aus eigener Erfahrung …", fr: "D’après mon expérience …" },
      { de: "Was oft übersehen wird …", fr: "Ce qu’on oublie souvent …" },
      { de: "Ein guter Einstieg ist …", fr: "Un bon début, c’est …" },
      { de: "Unterm Strich …", fr: "Au final …" },
    ],
    modelStart: "Hi,\nich kaufe seit zwei Jahren viel second hand und spare dabei echt Geld …",
  },
  {
    id: "w29",
    type: "E-Mail",
    title: "Bewerbung Praktikum",
    titleFr: "Candidature stage",
    situation: "Sie bewerben sich um ein Praktikum in einem deutschen Unternehmen (Marketing/Verwaltung).",
    points: ["Motivation", "Kenntnisse", "Verfügbarkeit", "Höflicher Abschluss"],
    usefulPhrases: [
      { de: "hiermit bewerbe ich mich um …", fr: "par la présente je postule pour …" },
      { de: "Durch mein Studium habe ich … erworben", fr: "Grâce à mes études, j’ai acquis …" },
      { de: "Ich bin ab … verfügbar", fr: "Je suis disponible à partir de …" },
      { de: "Über eine Einladung zum Gespräch würde ich mich freuen", fr: "Je serais ravi(e) d’être invité(e) à un entretien" },
    ],
    modelStart: "Sehr geehrte Frau Berger,\nhiermit bewerbe ich mich um ein Praktikum in Ihrer Marketingabteilung …",
  },
  {
    id: "w30",
    type: "Stellungnahme",
    title: "ÖPNV kostenlos?",
    titleFr: "Transports en commun gratuits ?",
    situation: "Sollten Bus und Bahn kostenlos sein? Schreiben Sie eine Stellungnahme.",
    points: ["Klimaschutz", "Finanzierung", "Qualität des Angebots", "Fazit"],
    usefulPhrases: [
      { de: "Kostenloser ÖPNV könnte …", fr: "Des transports gratuits pourraient …" },
      { de: "Die Finanzierung bleibt die Kernfrage", fr: "Le financement reste la question centrale" },
      { de: "Ohne Qualität hilft der Preis wenig", fr: "Sans qualité, le prix n’aide guère" },
      { de: "Daher halte ich … für sinnvoller", fr: "C’est pourquoi je trouve … plus sensé" },
    ],
    modelStart: "Ob der ÖPNV kostenlos sein sollte, wird kontrovers diskutiert …",
  },
  {
    id: "w31",
    type: "Forum",
    title: "Lernapps und Disziplin",
    titleFr: "Apps d’apprentissage et discipline",
    situation: "Helfen Lernapps wirklich beim B2 — oder braucht man vor allem Disziplin? Forumsbeitrag.",
    points: ["Vorteile von Apps", "Ablenkung", "Ihre Methode", "Empfehlung"],
    usefulPhrases: [
      { de: "Apps sind ein Werkzeug, kein Wundermittel", fr: "Les apps sont un outil, pas un miracle" },
      { de: "Ohne Routine bringt Technik wenig", fr: "Sans routine, la tech sert peu" },
      { de: "Bei mir funktioniert …", fr: "Chez moi, ça marche …" },
      { de: "Mein Tipp an euch …", fr: "Mon conseil …" },
    ],
    modelStart: "Hey,\nich nutze Anki und eine Hör-App, aber ohne festen Plan wäre ich verloren …",
  },
  {
    id: "w32",
    type: "E-Mail",
    title: "Absage / Umbuchung Kurs",
    titleFr: "Annulation / report de cours",
    situation: "Sie können einen gebuchten Sprachkurs nicht antreten. Schreiben Sie eine höfliche E-Mail.",
    points: ["Grund kurz", "Umbuchung oder Erstattung bitten", "Alternative Termine", "Dank"],
    usefulPhrases: [
      { de: "leider kann ich am … nicht teilnehmen", fr: "malheureusement je ne peux pas participer le …" },
      { de: "Könnten Sie mich auf den Kurs am … umbuchen?", fr: "Pourriez-vous me reporter sur le cours du … ?" },
      { de: "Falls das nicht möglich ist, bitte ich um Erstattung", fr: "Si ce n’est pas possible, je demande un remboursement" },
      { de: "Vielen Dank für Ihr Verständnis", fr: "Merci de votre compréhension" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nleider kann ich den Kurs am 12. nicht antreten …",
  },
  {
    id: "w33",
    type: "Stellungnahme",
    title: "Tierversuche in der Forschung",
    titleFr: "Expérimentation animale",
    situation: "Sind Tierversuche in der medizinischen Forschung noch vertretbar? Stellungnahme.",
    points: ["Nutzen für Patienten", "ethische Bedenken", "Alternativen", "Ihre Position"],
    usefulPhrases: [
      { de: "Es lässt sich nicht leugnen, dass …", fr: "On ne peut nier que …" },
      { de: "Gleichzeitig stellt sich die ethische Frage …", fr: "En même temps se pose la question éthique …" },
      { de: "Wo Alternativen existieren, …", fr: "Là où des alternatives existent, …" },
      { de: "Meine Position lautet daher …", fr: "Ma position est donc …" },
    ],
    modelStart: "Tierversuche sind ein ethisch schwieriges Thema. Ich möchte Nutzen und Grenzen abwägen …",
  },
  {
    id: "w34",
    type: "Forum",
    title: "Nachbarschaftslärm",
    titleFr: "Bruit de voisinage",
    situation: "Im Forum: Wie geht man mit lautem Nachbarn um, bevor man eskaliert?",
    points: ["Erstes Gespräch", "Hausordnung/Zeiten", "Vermittlung", "Wann Amt/Polizei"],
    usefulPhrases: [
      { de: "Zuerst würde ich das Gespräch suchen", fr: "D’abord je chercherais le dialogue" },
      { de: "Laut Hausordnung gilt …", fr: "Selon le règlement …" },
      { de: "Eine neutrale Vermittlung kann helfen", fr: "Une médiation neutre peut aider" },
      { de: "Erst wenn nichts hilft, …", fr: "Seulement si rien n’aide, …" },
    ],
    modelStart: "Hallo,\nbei uns hat ruhiges Ansprechen oft mehr gebracht als sofortige Beschwerde …",
  },
  {
    id: "w35",
    type: "E-Mail",
    title: "Anfrage Barrierefreiheit Veranstaltung",
    titleFr: "Accessibilité événement",
    situation: "Sie möchten eine Konferenz besuchen und fragen nach Barrierefreiheit (Rollstuhl, Untertitel, Ruhezone).",
    points: ["Anlass nennen", "Konkrete Bedarfe", "Frist für Antwort", "Dank"],
    usefulPhrases: [
      { de: "ich plane, an Ihrer Veranstaltung teilzunehmen", fr: "je prévois de participer à votre événement" },
      { de: "Könnten Sie mir mitteilen, ob …", fr: "Pourriez-vous me dire si …" },
      { de: "Besonders wichtig wären …", fr: "Serait particulièrement important …" },
      { de: "Über eine Rückmeldung bis … wäre ich dankbar", fr: "Je vous serais reconnaissant d’une réponse d’ici …" },
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nich möchte gerne an Ihrer Konferenz am 20. teilnehmen und habe Fragen zur Barrierefreiheit …",
  },
  {
    id: "w36",
    type: "Stellungnahme",
    title: "Soziale Medien ab 16?",
    titleFr: "Réseaux sociaux dès 16 ans ?",
    situation: "Sollten soziale Medien erst ab 16 Jahren erlaubt sein? Stellungnahme.",
    points: ["Schutz vor Druck", "Realität der Nutzung", "Medienkompetenz", "Fazit"],
    usefulPhrases: [
      { de: "Der Schutz Jugendlicher ist wichtig", fr: "La protection des jeunes est importante" },
      { de: "Verbote allein lösen selten das Problem", fr: "Les interdictions seules résolvent rarement le problème" },
      { de: "Entscheidend ist Aufklärung …", fr: "L’essentiel, c’est l’éducation …" },
      { de: "Alles in allem …", fr: "En somme …" },
    ],
    modelStart: "Die Altersgrenze für soziale Medien wird heiß diskutiert. Meine Meinung dazu …",
  },


  {
    id: "w37",
    type: "Forum",
    title: "Carsharing nutzen?",
    titleFr: "Utiliser l’autopartage ?",
    situation: "Diskutieren Sie Vor- und Nachteile von Carsharing. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Kosten",
      "Verfügbarkeit",
      "Umwelt",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Carsharing nutzen? » teilen …",
  },
  {
    id: "w38",
    type: "E-Mail",
    title: "Beschwerde Lieferverzug",
    titleFr: "Réclamation retard",
    situation: "Eine Online-Bestellung kommt nicht an. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Bestellnummer",
      "Frist",
      "Lösung",
      "Höflicher Ton"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Beschwerde Lieferverzug » wende ich mich an Sie …",
  },
  {
    id: "w39",
    type: "Stellungnahme",
    title: "Schultage später starten",
    titleFr: "École plus tard",
    situation: "Sollten Schulen später beginnen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Schlaf",
      "Eltern und Job",
      "ÖPNV",
      "Kompromiss"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Schultage später starten » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w40",
    type: "Forum",
    title: "Reparieren statt neu",
    titleFr: "Réparer plutôt que neuf",
    situation: "Forumsbeitrag zur Reparaturkultur. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Geld",
      "Umwelt",
      "Hürden",
      "Tipp"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Reparieren statt neu » teilen …",
  },
  {
    id: "w41",
    type: "E-Mail",
    title: "Einladung Jobshadowing",
    titleFr: "Invitation job shadowing",
    situation: "Laden Sie eine Schülerin zum Jobshadowing ein. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Tag und Zeit",
      "Ablauf",
      "Mitbringen",
      "Kontakt"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Einladung Jobshadowing » wende ich mich an Sie …",
  },
  {
    id: "w42",
    type: "Stellungnahme",
    title: "Touristensteuer",
    titleFr: "Taxe touristique",
    situation: "Ist eine Touristensteuer fair? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Einnahmen",
      "Belastung Gäste",
      "Anwohner",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Touristensteuer » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w43",
    type: "Forum",
    title: "Lerngruppe online",
    titleFr: "Groupe d’étude en ligne",
    situation: "Vor- und Nachteile digitaler Lerngruppen. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Flexibilität",
      "Disziplin",
      "Technik",
      "Empfehlung"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Lerngruppe online » teilen …",
  },
  {
    id: "w44",
    type: "E-Mail",
    title: "Anfrage Wohnheim",
    titleFr: "Demande résidence",
    situation: "Anfrage nach freiem Wohnheimplatz. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Studiengang",
      "Zeitraum",
      "Budget",
      "Unterlagen"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Anfrage Wohnheim » wende ich mich an Sie …",
  },
  {
    id: "w45",
    type: "Stellungnahme",
    title: "Handy in Meetings",
    titleFr: "Téléphone en réunion",
    situation: "Handys in Meetings verbieten? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Konzentration",
      "Notfälle",
      "Kultur",
      "Regel"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Handy in Meetings » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w46",
    type: "Forum",
    title: "Minimalismus Alltag",
    titleFr: "Minimalisme quotidien",
    situation: "Erfahrungen mit Weniger-Konsum. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Vorteile",
      "Grenzen",
      "Tipps",
      "Frage"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Minimalismus Alltag » teilen …",
  },
  {
    id: "w47",
    type: "E-Mail",
    title: "Dank nach Interview",
    titleFr: "Remerciement entretien",
    situation: "Dankesmail nach Vorstellungsgespräch. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Bezug Stelle",
      "Stärke",
      "Unterlagen",
      "Höflichkeit"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Dank nach Interview » wende ich mich an Sie …",
  },
  {
    id: "w48",
    type: "Stellungnahme",
    title: "Nachtzüge fördern",
    titleFr: "Favoriser trains de nuit",
    situation: "Sollten Staaten Nachtzüge fördern? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Klima",
      "Komfort Preis",
      "Investitionen",
      "Meinung"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Nachtzüge fördern » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w49",
    type: "Forum",
    title: "Nebenjob und Studium",
    titleFr: "Job et études",
    situation: "Wie viel Nebenjob ist okay? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Geld",
      "Zeit",
      "Tipps",
      "Grenze"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Nebenjob und Studium » teilen …",
  },
  {
    id: "w50",
    type: "E-Mail",
    title: "Krankmeldung Kurs",
    titleFr: "Absence maladie",
    situation: "Informieren Sie den Kursleiter über Krankheit. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Fehltermin",
      "Nacharbeit",
      "Attest",
      "Rückkehr"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Krankmeldung Kurs » wende ich mich an Sie …",
  },
  {
    id: "w51",
    type: "Stellungnahme",
    title: "Werbung an Schulen",
    titleFr: "Pub à l’école",
    situation: "Dürfen Firmen an Schulen werben? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Geld Schule",
      "Beeinflussung",
      "Regeln",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Werbung an Schulen » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w52",
    type: "Forum",
    title: "Fahrradstadt",
    titleFr: "Ville cyclable",
    situation: "Was braucht eine gute Fahrradstadt? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Infrastruktur",
      "Sicherheit",
      "Kultur",
      "Beispiel"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Fahrradstadt » teilen …",
  },
  {
    id: "w53",
    type: "E-Mail",
    title: "Praktikum verlängern",
    titleFr: "Prolongation stage",
    situation: "Bitten Sie um Verlängerung des Praktikums. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Grund",
      "Dauer",
      "Nutzen",
      "Dank"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Praktikum verlängern » wende ich mich an Sie …",
  },
  {
    id: "w54",
    type: "Stellungnahme",
    title: "Fleischsteuer",
    titleFr: "Taxe viande",
    situation: "Wäre eine Fleischsteuer sinnvoll? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Umwelt",
      "Gerechtigkeit",
      "Alternativen",
      "Position"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Fleischsteuer » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w55",
    type: "Forum",
    title: "Prüfungsangst Tipps",
    titleFr: "Astuces stress examen",
    situation: "Tipps gegen Prüfungsangst. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Vorbereitung",
      "Rituale",
      "Hilfe",
      "Ermutigung"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Prüfungsangst Tipps » teilen …",
  },
  {
    id: "w56",
    type: "E-Mail",
    title: "Nachbar Lärm",
    titleFr: "Bruit voisin",
    situation: "Schreiben Sie dem Nachbarn höflich wegen Lärm. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Problem",
      "Zeit",
      "Bitte",
      "Gespräch"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Nachbar Lärm » wende ich mich an Sie …",
  },
  {
    id: "w57",
    type: "Stellungnahme",
    title: "KI Hausaufgaben",
    titleFr: "IA devoirs",
    situation: "Dürfen Schüler KI nutzen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Lernen",
      "Betrug",
      "Regeln",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « KI Hausaufgaben » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w58",
    type: "Forum",
    title: "Second-Hand Mode",
    titleFr: "Mode seconde main",
    situation: "Überzeugt Second Hand? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Preis",
      "Qualität",
      "Nachhaltigkeit",
      "Erfahrung"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Second-Hand Mode » teilen …",
  },
  {
    id: "w59",
    type: "E-Mail",
    title: "Referat absagen",
    titleFr: "Annuler exposé",
    situation: "Sie können Ihr Referat nicht halten. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Grund",
      "Ersatztermin",
      "Material",
      "Entschuldigung"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Referat absagen » wende ich mich an Sie …",
  },
  {
    id: "w60",
    type: "Stellungnahme",
    title: "Mindestlohn erhöhen",
    titleFr: "Augmenter SMIC",
    situation: "Sollte der Mindestlohn steigen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Würde",
      "Firmen",
      "Inflation",
      "Meinung"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Mindestlohn erhöhen » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w61",
    type: "Forum",
    title: "Podcasts Deutsch",
    titleFr: "Podcasts allemand",
    situation: "Podcasts für B2 empfehlen. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Formate",
      "Methode",
      "Fallen",
      "Aufruf"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Podcasts Deutsch » teilen …",
  },
  {
    id: "w62",
    type: "E-Mail",
    title: "Amtstermin verlegen",
    titleFr: "Reporter RDV admin",
    situation: "Bitten Sie um Verlegung eines Amtstermins. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Alter Termin",
      "Neuer Wunsch",
      "Grund",
      "Unterlagen"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Amtstermin verlegen » wende ich mich an Sie …",
  },
  {
    id: "w63",
    type: "Stellungnahme",
    title: "Plastik to go verbieten",
    titleFr: "Interdiction plastique",
    situation: "Einwegplastik to go verbieten? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Umwelt",
      "Kosten",
      "Alternativen",
      "Position"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Plastik to go verbieten » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w64",
    type: "Forum",
    title: "WG Konflikte",
    titleFr: "Conflits coloc",
    situation: "WG-Konflikte fair lösen. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Gespräch",
      "Regeln",
      "Mediation",
      "Humor"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « WG Konflikte » teilen …",
  },
  {
    id: "w65",
    type: "E-Mail",
    title: "Sponsoring Verein",
    titleFr: "Sponsoring club",
    situation: "Bitten Sie um Sponsoring für den Verein. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Projekt",
      "Gegenleistung",
      "Summe",
      "Dank"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Sponsoring Verein » wende ich mich an Sie …",
  },
  {
    id: "w66",
    type: "Stellungnahme",
    title: "Kameras Innenstadt",
    titleFr: "Caméras centre-ville",
    situation: "Mehr Kameras in der Innenstadt? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Sicherheit",
      "Privatsphäre",
      "Wirksamkeit",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Kameras Innenstadt » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w67",
    type: "Forum",
    title: "Früh oder spät lernen",
    titleFr: "Apprendre tôt ou tard",
    situation: "Beste Tageszeit zum Lernen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Früh",
      "Spät",
      "Kompromiss",
      "Tipp"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Früh oder spät lernen » teilen …",
  },
  {
    id: "w68",
    type: "E-Mail",
    title: "Rückgabe Onlinekauf",
    titleFr: "Retour en ligne",
    situation: "Fordern Sie Rückgabe oder Erstattung. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Artikel",
      "Grund",
      "Frist",
      "Konto"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Rückgabe Onlinekauf » wende ich mich an Sie …",
  },
  {
    id: "w69",
    type: "Stellungnahme",
    title: "Wahlalter 16",
    titleFr: "Vote à 16 ans",
    situation: "Wahlalter auf 16 senken? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Reife",
      "Betroffenheit",
      "Bildung",
      "Meinung"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Wahlalter 16 » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w70",
    type: "Forum",
    title: "Mehr Stadtgrün",
    titleFr: "Plus de verdure",
    situation: "Ideen für mehr Grün in Ihrer Stadt. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Orte",
      "Nutzen",
      "Mitmachen",
      "Politik"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Mehr Stadtgrün » teilen …",
  },
  {
    id: "w71",
    type: "E-Mail",
    title: "Empfehlung bitten",
    titleFr: "Demander recommandation",
    situation: "Bitten Sie um ein Empfehlungsschreiben. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Zweck",
      "Frist",
      "Stärken",
      "Dank"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Empfehlung bitten » wende ich mich an Sie …",
  },
  {
    id: "w72",
    type: "Stellungnahme",
    title: "Homeschooling",
    titleFr: "École à la maison",
    situation: "Homeschooling nur in Krisen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Freiheit",
      "Ungleichheit",
      "Qualität",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Homeschooling » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w73",
    type: "Forum",
    title: "Achtsamkeit Hype",
    titleFr: "Hype mindfulness",
    situation: "Hilft Achtsamkeit oder Marketing? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Nutzen",
      "Kritik",
      "Praxis",
      "Frage"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Achtsamkeit Hype » teilen …",
  },
  {
    id: "w74",
    type: "E-Mail",
    title: "Hotel Reklamation",
    titleFr: "Réclamation hôtel",
    situation: "Beschwerde über Zimmer oder Service. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Aufenthalt",
      "Problem",
      "Belege",
      "Wunsch"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Hotel Reklamation » wende ich mich an Sie …",
  },
  {
    id: "w75",
    type: "Stellungnahme",
    title: "Tempolimit Autobahn",
    titleFr: "Limitation autoroute",
    situation: "Generelles Tempolimit? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Sicherheit",
      "Freiheit",
      "Klima",
      "Position"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Tempolimit Autobahn » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w76",
    type: "Forum",
    title: "Ehrenamt starten",
    titleFr: "Début bénévolat",
    situation: "Passendes Ehrenamt finden. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Interessen",
      "Zeit",
      "Hürden",
      "Aufruf"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Ehrenamt starten » teilen …",
  },
  {
    id: "w77",
    type: "E-Mail",
    title: "IT Störung melden",
    titleFr: "Signaler panne IT",
    situation: "Melden Sie eine IT-Störung intern. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Was",
      "Seit wann",
      "Auswirkung",
      "Erreichbarkeit"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « IT Störung melden » wende ich mich an Sie …",
  },
  {
    id: "w78",
    type: "Stellungnahme",
    title: "Schuluniform",
    titleFr: "Uniforme scolaire",
    situation: "Schuluniformen einführen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Gleichheit",
      "Kosten",
      "Identität",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Schuluniform » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w79",
    type: "Forum",
    title: "Digital detox",
    titleFr: "Détox digitale",
    situation: "Digital Detox ausprobiert? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Regeln",
      "Wirkung",
      "Rückfall",
      "Tipp"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Digital detox » teilen …",
  },
  {
    id: "w80",
    type: "E-Mail",
    title: "Sprachcafé Einladung",
    titleFr: "Invitation café langues",
    situation: "Laden Sie Freunde zum Sprachcafé ein. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Ort Zeit",
      "Ablauf",
      "Sprachen",
      "RSVP"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Sprachcafé Einladung » wende ich mich an Sie …",
  },
  {
    id: "w81",
    type: "Stellungnahme",
    title: "Hunde in der Stadt",
    titleFr: "Chiens en ville",
    situation: "Strengere Hunderegeln? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Sauberkeit",
      "Freiheit",
      "Kompromiss",
      "Meinung"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Hunde in der Stadt » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w82",
    type: "Forum",
    title: "Lernplateau B2",
    titleFr: "Plateau B2",
    situation: "Was tun bei Lernplateau? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Ursachen",
      "Methoden",
      "Pause",
      "Ermutigung"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Lernplateau B2 » teilen …",
  },
  {
    id: "w83",
    type: "E-Mail",
    title: "Praktikum Zwischenstand",
    titleFr: "Point stage",
    situation: "Zwischenbericht an den Betreuer. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Aufgaben",
      "Gelerntes",
      "Fragen",
      "Nächste Schritte"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Praktikum Zwischenstand » wende ich mich an Sie …",
  },
  {
    id: "w84",
    type: "Stellungnahme",
    title: "Alkohol in Stadien",
    titleFr: "Alcool stades",
    situation: "Alkoholverkauf in Stadien verbieten? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Sicherheit",
      "Kultur",
      "Einnahmen",
      "Position"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Alkohol in Stadien » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w85",
    type: "Forum",
    title: "Mitfahrbank Land",
    titleFr: "Banc covoiturage",
    situation: "Mitfahrbänke auf dem Land? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Mobilität",
      "Sicherheit",
      "Erfahrung",
      "Idee"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Mitfahrbank Land » teilen …",
  },
  {
    id: "w86",
    type: "E-Mail",
    title: "Kurs Feedback positiv",
    titleFr: "Feedback positif",
    situation: "Positives Feedback an die Kursleitung. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Was half",
      "Atmosphäre",
      "Wunsch",
      "Dank"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Kurs Feedback positiv » wende ich mich an Sie …",
  },
  {
    id: "w87",
    type: "Stellungnahme",
    title: "Politiker nur Social Media",
    titleFr: "Politiques réseaux seuls",
    situation: "Nur noch Social Media für Politik? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Nähe",
      "Fake News",
      "Ausschluss",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Politiker nur Social Media » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w88",
    type: "Forum",
    title: "Kochabend Einsamkeit",
    titleFr: "Soirée cuisine",
    situation: "Kochabende gegen Einsamkeit. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Nutzen",
      "Organisation",
      "Kosten",
      "Mitmachen"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Kochabend Einsamkeit » teilen …",
  },
  {
    id: "w89",
    type: "E-Mail",
    title: "Meeting Verspätung",
    titleFr: "Excuse retard",
    situation: "Entschuldigung für Verspätung plus Zusammenfassung. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Grund",
      "Kernpunkte",
      "Aufgaben",
      "Nächstes Treffen"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Meeting Verspätung » wende ich mich an Sie …",
  },
  {
    id: "w90",
    type: "Stellungnahme",
    title: "Impfpflicht Pflege",
    titleFr: "Vaccination soins",
    situation: "Pflichtimpfung in Pflegeberufen? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Schutz",
      "Freiheit",
      "Alternativen",
      "Meinung"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Impfpflicht Pflege » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w91",
    type: "Forum",
    title: "Bahn statt Flug",
    titleFr: "Train plutôt qu’avion",
    situation: "Inland lieber Bahn? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Zeit",
      "Preis",
      "Klima",
      "Tipp"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Bahn statt Flug » teilen …",
  },
  {
    id: "w92",
    type: "E-Mail",
    title: "Barrierefreiheit Kurs",
    titleFr: "Accessibilité cours",
    situation: "Fragen Sie nach barrierefreiem Zugang. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Bedarf",
      "Technik",
      "Frist",
      "Dank"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Barrierefreiheit Kurs » wende ich mich an Sie …",
  },
  {
    id: "w93",
    type: "Stellungnahme",
    title: "Kunstrasen",
    titleFr: "Gazon synthétique",
    situation: "Kunstrasen trotz Kritik? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Nutzung",
      "Mikroplastik",
      "Alternativen",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Kunstrasen » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w94",
    type: "Forum",
    title: "Fehlerkultur Sprache",
    titleFr: "Culture de l’erreur",
    situation: "Warum Fehler beim Lernen helfen. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Beispiele",
      "Angst",
      "Strategien",
      "Aufruf"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Fehlerkultur Sprache » teilen …",
  },
  {
    id: "w95",
    type: "E-Mail",
    title: "Einladung absagen",
    titleFr: "Refuser invitation",
    situation: "Sagen Sie eine Einladung höflich ab. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Dank",
      "Grund",
      "Alternative",
      "Grüße"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Einladung absagen » wende ich mich an Sie …",
  },
  {
    id: "w96",
    type: "Stellungnahme",
    title: "Grundeinkommen Test",
    titleFr: "Revenu de base",
    situation: "Pilotprojekte ausweiten? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Würde",
      "Kosten",
      "Motivation",
      "Position"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Grundeinkommen Test » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w97",
    type: "Forum",
    title: "Stadtteilfest planen",
    titleFr: "Fête de quartier",
    situation: "Tipps für inklusives Fest. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Programm",
      "Budget",
      "Sicherheit",
      "Hilfe"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « Stadtteilfest planen » teilen …",
  },
  {
    id: "w98",
    type: "E-Mail",
    title: "Lieferadresse ändern",
    titleFr: "Changer adresse",
    situation: "Ändern Sie die Lieferadresse. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Bestellnummer",
      "Neue Adresse",
      "Frist",
      "Bestätigung"
    ],
    usefulPhrases: [
      { de: "hiermit möchte ich …", fr: "par la présente je souhaite …" },
      { de: "Ich bitte Sie um …", fr: "Je vous prie de …" },
      { de: "Für eine rasche Rückmeldung bin ich dankbar", fr: "Je vous serais reconnaissant d’une réponse rapide" },
      { de: "Mit freundlichen Grüßen", fr: "Cordialement" }
    ],
    modelStart: "Sehr geehrte Damen und Herren,\nbezüglich « Lieferadresse ändern » wende ich mich an Sie …",
  },
  {
    id: "w99",
    type: "Stellungnahme",
    title: "Smartphone ab 12",
    titleFr: "Smartphone dès 12",
    situation: "Smartphones erst ab 12? Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Schutz",
      "Realität",
      "Medienkompetenz",
      "Fazit"
    ],
    usefulPhrases: [
      { de: "Es lässt sich nicht bestreiten, dass …", fr: "On ne peut nier que …" },
      { de: "Allerdings sollte man bedenken …", fr: "Toutefois il faut considérer …" },
      { de: "Im Vergleich dazu …", fr: "En comparaison …" },
      { de: "Ich komme zu dem Schluss, dass …", fr: "J’en conclus que …" }
    ],
    modelStart: "Das Thema « Smartphone ab 12 » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
  },
  {
    id: "w100",
    type: "Forum",
    title: "PrüfungsWoche Plan",
    titleFr: "Planning examens",
    situation: "Ihren Wochenplan vor der Prüfung teilen. Schreiben Sie ca. 150–180 Wörter.",
    points: [
      "Module",
      "Pausen",
      "Fallen",
      "Feedback"
    ],
    usefulPhrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Einerseits … andererseits …", fr: "D’un côté … de l’autre …" },
      { de: "Zusammenfassend …", fr: "En résumé …" },
      { de: "Ein konkreter Vorschlag wäre …", fr: "Une proposition concrète serait …" }
    ],
    modelStart: "Hallo zusammen,\nich möchte kurz meine Sicht zu « PrüfungsWoche Plan » teilen …",
  },
];
