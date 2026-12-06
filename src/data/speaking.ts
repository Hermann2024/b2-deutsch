export type SpeakingTopic = {
  id: string;
  title: string;
  titleFr: string;
  monologue: string[];
  dialogue: string[];
  phrases: { de: string; fr: string }[];
  tip: string;
};

export const SPEAKING: SpeakingTopic[] = [
  {
    id: "s1",
    title: "Gesunde Ernährung",
    titleFr: "Alimentation saine",
    monologue: [
      "Was bedeutet für Sie eine gesunde Ernährung?",
      "Wie ernähren Sie sich im Alltag?",
      "Welche Rolle spielen Fast Food und Fertiggerichte?",
      "Sollte die Schule mehr über Ernährung aufklären?",
    ],
    dialogue: [
      "A: Die Schule sollte vegetarische Menüs anbieten.",
      "B: Du bist skeptisch.",
      "Einigt euch auf einen Kompromiss.",
    ],
    phrases: [
      { de: "Für mich bedeutet das …", fr: "Pour moi, cela signifie …" },
      { de: "Ich achte darauf, dass …", fr: "Je fais attention à …" },
      { de: "Es kommt darauf an …", fr: "Ça dépend …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
    ],
    tip: "Monologue : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s2",
    title: "Lernen und Prüfungen",
    titleFr: "Apprentissage et examens",
    monologue: [
      "Wie bereiten Sie sich auf Prüfungen vor?",
      "Welche Lernmethoden funktionieren bei Ihnen?",
      "Was stresst Sie am meisten?",
      "Welche Tipps geben Sie anderen?",
    ],
    dialogue: [
      "Plant einen Lernplan für 4 Wochen vor der B2-Prüfung.",
      "Verteilt Lesen, Hören, Schreiben, Sprechen.",
      "Einigt euch auf tägliche Übungszeit.",
    ],
    phrases: [
      { de: "Ich lerne am besten, wenn …", fr: "J’apprends mieux quand …" },
      { de: "Mir hilft besonders …", fr: "Ce qui m’aide surtout …" },
      { de: "Wir könnten …", fr: "On pourrait …" },
      { de: "Einverstanden", fr: "D’accord" },
    ],
    tip: "Parle 3–4 minutes sans lire. Utilise des connecteurs.",
  },
  {
    id: "s3",
    title: "Umwelt und Konsum",
    titleFr: "Environnement et consommation",
    monologue: [
      "Was tun Sie persönlich für die Umwelt?",
      "Können Einzelpersonen wirklich etwas bewirken?",
      "Welche Maßnahmen sollte die Politik ergreifen?",
      "Wie sehen Sie die Zukunft?",
    ],
    dialogue: [
      "Diskutiert: Sollte Plastik stark besteuert werden?",
      "A dafür, B sieht Probleme für Menschen mit wenig Geld.",
      "Findet eine gemeinsame Position.",
    ],
    phrases: [
      { de: "Man sollte bedenken, dass …", fr: "Il faudrait considérer que …" },
      { de: "Ein wichtiger Punkt ist …", fr: "Un point important est …" },
      { de: "Ich sehe das differenziert", fr: "Je vois ça de façon nuancée" },
      { de: "Lass uns einen Kompromiss finden", fr: "Trouvons un compromis" },
    ],
    tip: "Nuance : einerseits / andererseits.",
  },
  {
    id: "s4",
    title: "Wohnen in der Stadt",
    titleFr: "Habiter en ville",
    monologue: [
      "Stadt oder Land — warum?",
      "Welche Probleme gibt es in Großstädten?",
      "Wie könnte Wohnen bezahlbarer werden?",
      "Ihr ideales Wohnen?",
    ],
    dialogue: [
      "Ihr zieht zusammen um.",
      "Zentrum (teuer) oder Vorort (günstig)?",
      "Trefft eine Entscheidung.",
    ],
    phrases: [
      { de: "Der Vorteil wäre …", fr: "L’avantage serait …" },
      { de: "Dagegen spricht …", fr: "Contre cela …" },
      { de: "Ich würde vorschlagen …", fr: "Je proposerais …" },
      { de: "Dann sind wir uns einig", fr: "Alors on est d’accord" },
    ],
    tip: "Dialogue : écoute, réagis, propose, concluez.",
  },
  {
    id: "s5",
    title: "Medien und Digitalisierung",
    titleFr: "Médias et numérique",
    monologue: [
      "Welche Medien nutzen Sie täglich?",
      "Vorteile und Gefahren?",
      "Wie schützen Sie Ihre Privatsphäre?",
      "Leben ohne Smartphone — vorstellbar?",
    ],
    dialogue: [
      "Schule will Handys verbieten.",
      "A dafür, B dagegen.",
      "Einigt euch auf Regeln.",
    ],
    phrases: [
      { de: "Das hat Vor- und Nachteile", fr: "Ça a des avantages et des inconvénients" },
      { de: "Besonders problematisch finde ich …", fr: "Je trouve problématique …" },
      { de: "Eine mögliche Regelung wäre …", fr: "Une règle possible serait …" },
      { de: "Das klingt vernünftig", fr: "Ça paraît raisonnable" },
    ],
    tip: "Suggestions au KII : Man könnte …",
  },
  {
    id: "s6",
    title: "Arbeit und Beruf",
    titleFr: "Travail et métier",
    monologue: [
      "Welcher Beruf interessiert Sie?",
      "Gehalt oder Spaß — was zählt mehr?",
      "Arbeitswelt in 10 Jahren?",
      "Welche Fähigkeiten sind wichtig?",
    ],
    dialogue: [
      "Plant ein Team-Event mit kleinem Budget.",
      "Diskutiert Ort und Aktivität.",
      "Begründet eure Wahl.",
    ],
    phrases: [
      { de: "Mir ist besonders wichtig …", fr: "Ce qui compte pour moi …" },
      { de: "In Zukunft wird …", fr: "À l’avenir …" },
      { de: "Wie wäre es mit …?", fr: "Et si on faisait … ?" },
      { de: "Das können wir so machen", fr: "On peut faire comme ça" },
    ],
    tip: "Varie : ich finde / ich halte … für / es scheint mir …",
  },
  {
    id: "s7",
    title: "Reisen und Kultur",
    titleFr: "Voyages et culture",
    monologue: [
      "Welche Reise war für Sie besonders?",
      "Pauschalreise oder individuell?",
      "Was lernt man durch Reisen?",
      "Nachhaltiges Reisen — wie?",
    ],
    dialogue: [
      "Plant eine Wochenendreise zu zweit.",
      "Budget begrenzt. Stadt oder Natur?",
      "Einigt euch auf Programm und Transport.",
    ],
    phrases: [
      { de: "Am beeindruckendsten war …", fr: "Le plus impressionnant était …" },
      { de: "Ich bevorzuge …, weil …", fr: "Je préfère … parce que …" },
      { de: "Wir sollten auch … einplanen", fr: "On devrait aussi prévoir …" },
      { de: "Das passt gut zu unserem Budget", fr: "Ça colle bien à notre budget" },
    ],
    tip: "Ajoute des détails concrets (lieu, durée, prix).",
  },
  {
    id: "s8",
    title: "Familie und Freunde",
    titleFr: "Famille et amis",
    monologue: [
      "Was bedeutet Familie für Sie?",
      "Wie halten Sie Kontakt zu Freunden?",
      "Generationenkonflikte — kennen Sie das?",
      "Welche Werte möchten Sie weitergeben?",
    ],
    dialogue: [
      "Plant ein Familienfest.",
      "Einer will groß feiern, der andere sparsam.",
      "Findet einen Kompromiss.",
    ],
    phrases: [
      { de: "Mir liegt besonders am Herzen …", fr: "Ce qui me tient à cœur …" },
      { de: "Man muss Rücksicht nehmen", fr: "Il faut avoir des égards" },
      { de: "Vielleicht können wir beides kombinieren", fr: "Peut-être qu’on peut combiner les deux" },
      { de: "Das wäre fair für alle", fr: "Ce serait juste pour tout le monde" },
    ],
    tip: "Montre de l’empathie et propose des solutions.",
  },
  {
    id: "s9",
    title: "Gesundheit und Stress",
    titleFr: "Santé et stress",
    monologue: [
      "Woran erkennen Sie Stress?",
      "Was hilft Ihnen, abzuschalten?",
      "Arbeit und Gesundheit — wie vereinbaren?",
      "Sollte der Arbeitgeber mehr unterstützen?",
    ],
    dialogue: [
      "Ein Kollege wirkt überarbeitet.",
      "Diskutiert: Ansprechen oder Chef informieren?",
      "Einigt euch auf den nächsten Schritt.",
    ],
    phrases: [
      { de: "Ich merke Stress daran, dass …", fr: "Je remarque le stress quand …" },
      { de: "Mir hilft …", fr: "Ce qui m’aide …" },
      { de: "Man sollte vorsichtig sein", fr: "Il faudrait être prudent" },
      { de: "Vielleicht ist ein Gespräch der beste Weg", fr: "Peut-être qu’un entretien est le mieux" },
    ],
    tip: "Vocab santé + expressions de conseil (sollte / könnte).",
  },
  {
    id: "s10",
    title: "Bildung und Chancen",
    titleFr: "Éducation et chances",
    monologue: [
      "Wie wichtig ist Bildung für den Erfolg?",
      "Studium oder Ausbildung?",
      "Sprechen mehrere Sprachen — Vorteil?",
      "Was sollte die Schule besser machen?",
    ],
    dialogue: [
      "Freund denkt über Studienabbruch nach.",
      "A rät zu bleiben, B sieht Alternativen.",
      "Gebt gemeinsam Rat.",
    ],
    phrases: [
      { de: "Bildung öffnet Türen", fr: "L’éducation ouvre des portes" },
      { de: "Es kommt auf die Person an", fr: "Ça dépend de la personne" },
      { de: "Eine Alternative wäre …", fr: "Une alternative serait …" },
      { de: "Am Ende muss er/sie entscheiden", fr: "Au final, c’est à lui/elle de décider" },
    ],
    tip: "Structure claire + exemples personnels.",
  },
  {
    id: "s11",
    title: "Geld und Konsum",
    titleFr: "Argent et consommation",
    monologue: [
      "Wie gehen Sie mit Geld um?",
      "Online-Shopping — Chance oder Risiko?",
      "Sparen oder genießen?",
      "Beeinflusst Werbung Sie?",
    ],
    dialogue: [
      "Ihr wollt ein gemeinsames Geschenk kaufen.",
      "Budget unterschiedlich.",
      "Einigt euch auf Preis und Idee.",
    ],
    phrases: [
      { de: "Ich versuche, einen Überblick zu behalten", fr: "J’essaie de garder une vue d’ensemble" },
      { de: "Das kann man sich nicht immer leisten", fr: "On ne peut pas toujours se le permettre" },
      { de: "Ein Mittelweg wäre …", fr: "Un juste milieu serait …" },
      { de: "Damit kann ich leben", fr: "Je peux vivre avec ça" },
    ],
    tip: "Utilise sich leisten / sparen / ausgeben.",
  },
  {
    id: "s12",
    title: "Zukunftspläne",
    titleFr: "Projets d’avenir",
    monologue: [
      "Wo sehen Sie sich in fünf Jahren?",
      "Welche Ziele haben Sie sprachlich?",
      "Möchten Sie im Ausland leben?",
      "Was brauchen Sie, um Ihre Ziele zu erreichen?",
    ],
    dialogue: [
      "Plant gemeinsam ein Sprachjahr in Deutschland.",
      "Stadt, Budget, Wohnen, Kurse.",
      "Erstellt einen groben Plan.",
    ],
    phrases: [
      { de: "Mein Ziel ist es, …", fr: "Mon objectif est de …" },
      { de: "Dafür brauche ich …", fr: "Pour cela j’ai besoin de …" },
      { de: "Als Nächstes würde ich …", fr: "Ensuite je …" },
      { de: "Das motiviert mich besonders", fr: "Ça me motive particulièrement" },
    ],
    tip: "Futur + KII pour les hypothèses.",
  },
  {
    id: "s13",
    title: "Technik und Alltag",
    titleFr: "Tech et quotidien",
    monologue: [
      "Welche Apps nutzen Sie täglich?",
      "Was wäre ohne Smartphone schwierig?",
      "Welche Technik möchten Sie lernen?",
      "Wo liegen die Grenzen der Digitalisierung?",
    ],
    dialogue: [
      "Plant Regeln für Handy-freie Zeiten zu Hause.",
      "A will strengere Regeln, B mehr Flexibilität.",
      "Einigt euch auf 3 konkrete Regeln.",
    ],
    phrases: [
      { de: "Ohne … wäre es schwierig", fr: "Sans … ce serait difficile" },
      { de: "Ich bin darauf angewiesen", fr: "J’en dépends" },
      { de: "Eine klare Regel wäre …", fr: "Une règle claire serait …" },
      { de: "Das können wir ausprobieren", fr: "On peut essayer ça" },
    ],
    tip: "Utilise le passif : wird genutzt / wird ersetzt.",
  },
  {
    id: "s14",
    title: "Ehrenamt und Engagement",
    titleFr: "Bénévolat et engagement",
    monologue: [
      "Haben Sie schon ehrenamtlich gearbeitet?",
      "Warum engagieren sich Menschen?",
      "Welche Projekte braucht Ihre Stadt?",
      "Sollte Engagement belohnt werden?",
    ],
    dialogue: [
      "Organisiert einen Nachmittag für Nachbarschaftshilfe.",
      "Zielgruppe, Ort, Werbung.",
      "Teilt die Aufgaben.",
    ],
    phrases: [
      { de: "Ich könnte mir vorstellen …", fr: "Je pourrais imaginer …" },
      { de: "Das würde vielen helfen", fr: "Ça aiderait beaucoup de gens" },
      { de: "Wer übernimmt …?", fr: "Qui s’occupe de … ?" },
      { de: "Lass uns realistisch bleiben", fr: "Restons réalistes" },
    ],
    tip: "Montre motivation + organisation concrète.",
  },
  {
    id: "s15",
    title: "Konsum und Minimalismus",
    titleFr: "Conso et minimalisme",
    monologue: [
      "Kaufen Sie oft impulsiv?",
      "Was bedeutet Minimalismus für Sie?",
      "Second Hand — Vorteile und Grenzen?",
      "Wie beeinflussen Influencer den Konsum?",
    ],
    dialogue: [
      "Ihr wollt nachhaltiger konsumieren.",
      "Einigt euch auf 4 konkrete Regeln für den Alltag.",
      "Begründet jede Regel kurz.",
    ],
    phrases: [
      { de: "Weniger ist manchmal mehr", fr: "Moins c’est parfois plus" },
      { de: "Bevor ich etwas kaufe, frage ich mich …", fr: "Avant d’acheter, je me demande …" },
      { de: "Eine praktische Regel wäre …", fr: "Une règle pratique serait …" },
      { de: "Das spart Geld und Ressourcen", fr: "Ça économise argent et ressources" },
    ],
    tip: "Vocab conso + arguments écologiques.",
  },
  {
    id: "s16",
    title: "Stadt der Zukunft",
    titleFr: "Ville du futur",
    monologue: [
      "Wie sieht Ihre ideale Stadt aus?",
      "Auto, Rad oder ÖPNV?",
      "Welche Probleme muss man zuerst lösen?",
      "Welche Rolle spielt Grün in der Stadt?",
    ],
    dialogue: [
      "Ihr seid im Stadtrat.",
      "Budget begrenzt: mehr Radwege oder mehr Busse?",
      "Einigt euch und begründet.",
    ],
    phrases: [
      { de: "Priorität sollte … haben", fr: "… devrait avoir la priorité" },
      { de: "Das würde den Verkehr entlasten", fr: "Ça soulagerait le trafic" },
      { de: "Auf lange Sicht …", fr: "À long terme …" },
      { de: "Ich bin für einen Mix aus …", fr: "Je suis pour un mix de …" },
    ],
    tip: "Compare Vorteile/Nachteile clairement.",
  },
  {
    id: "s17",
    title: "Prüfungsstrategie B2",
    titleFr: "Stratégie examen B2",
    monologue: [
      "Welcher Prüfungsteil ist für Sie am schwersten?",
      "Wie organisieren Sie die letzte Woche?",
      "Was tun Sie gegen Prüfungsangst?",
      "Welche Fehler wollen Sie vermeiden?",
    ],
    dialogue: [
      "Plant die letzte Woche vor der Prüfung.",
      "Tag für Tag: Lesen, Hören, Schreiben, Sprechen.",
      "Lasst Puffer für Wiederholung.",
    ],
    phrases: [
      { de: "Am schwierigsten finde ich …", fr: "Le plus difficile pour moi …" },
      { de: "Ich plane … Minuten täglich", fr: "Je prévois … minutes par jour" },
      { de: "Gegen Stress hilft mir …", fr: "Contre le stress m’aide …" },
      { de: "Wir sollten Puffer einplanen", fr: "On devrait prévoir une marge" },
    ],
    tip: "Parle concrètement (jours, minutes, modules).",
  },
  {
    id: "s18",
    title: "Nachrichten und Meinung",
    titleFr: "Infos et opinion",
    monologue: [
      "Wo informieren Sie sich?",
      "Wie erkennen Sie Fake News?",
      "Sollten Jugendliche Medienkompetenz lernen?",
      "Meinungsfreiheit — wo sind Grenzen?",
    ],
    dialogue: [
      "Diskutiert: Sollten Schulen Handys für Recherche erlauben?",
      "A dafür, B dagegen.",
      "Findet Regeln für den Unterricht.",
    ],
    phrases: [
      { de: "Die Quelle sollte überprüft werden", fr: "Il faudrait vérifier la source" },
      { de: "Das ist eine Frage der Medienkompetenz", fr: "C’est une question de culture médiatique" },
      { de: "Grenzen sind nötig, wenn …", fr: "Des limites sont nécessaires quand …" },
      { de: "Wir könnten einen Mittelweg finden", fr: "On pourrait trouver un juste milieu" },
    ],
    tip: "Reste nuancé, évite les absolus.",
  },
  {
    id: "s19",
    title: "Wohnen und Nachbarn",
    titleFr: "Logement et voisins",
    monologue: [
      "Wie wichtig ist gute Nachbarschaft?",
      "Was tun bei Lärmproblemen?",
      "WG oder allein — Vor- und Nachteile?",
      "Welche Regeln braucht ein Haus?",
    ],
    dialogue: [
      "Nachbarn beschweren sich über Musik.",
      "A entschuldigt sich, B will klare Zeiten.",
      "Einigt euch auf Hausregeln.",
    ],
    phrases: [
      { de: "Man sollte Rücksicht nehmen", fr: "Il faut avoir des égards" },
      { de: "Ein Kompromiss wäre …", fr: "Un compromis serait …" },
      { de: "Das können wir schriftlich festhalten", fr: "On peut le noter par écrit" },
      { de: "Es tut mir leid wegen …", fr: "Désolé pour …" },
    ],
    tip: "Vocab logement + expressions de politesse.",
  },
  {
    id: "s20",
    title: "Sport und Motivation",
    titleFr: "Sport et motivation",
    monologue: [
      "Welchen Sport machen Sie?",
      "Wie bleiben Sie motiviert?",
      "Studio oder draußen?",
      "Sollte Sport in der Schule mehr zählen?",
    ],
    dialogue: [
      "Plant ein gemeinsames Sportziel für 8 Wochen.",
      "Frequenz, Ort, Alternativen bei Regen.",
      "Einigt euch und motiviert euch gegenseitig.",
    ],
    phrases: [
      { de: "Mein Ziel ist …", fr: "Mon objectif est …" },
      { de: "Zweimal pro Woche schaffe ich …", fr: "Deux fois par semaine je peux …" },
      { de: "Falls es regnet, …", fr: "S’il pleut, …" },
      { de: "Wir motivieren uns gegenseitig", fr: "On se motive mutuellement" },
    ],
    tip: "Utilise falls / wenn + plan B.",
  },
  {
    id: "s21",
    title: "Geld im Alltag",
    titleFr: "Argent au quotidien",
    monologue: [
      "Führen Sie ein Haushaltsbuch?",
      "Wofür geben Sie am meisten aus?",
      "Sparen für welche Ziele?",
      "Bargeld oder Karte?",
    ],
    dialogue: [
      "Plant ein Wochenendbudget zu zweit.",
      "Essen, Transport, Aktivität.",
      "Bleibt unter einem Limit.",
    ],
    phrases: [
      { de: "Ich versuche, den Überblick zu behalten", fr: "J’essaie de garder une vue d’ensemble" },
      { de: "Dafür kann ich maximal … ausgeben", fr: "Pour ça je peux dépenser max …" },
      { de: "Das sprengt unser Budget", fr: "Ça dépasse notre budget" },
      { de: "Eine günstigere Option wäre …", fr: "Une option moins chère serait …" },
    ],
    tip: "Nombres et approximatifs : ungefähr / etwa.",
  },
  {
    id: "s22",
    title: "Kultur und Freizeit",
    titleFr: "Culture et loisirs",
    monologue: [
      "Kino, Konzert oder Museum — was bevorzugen Sie?",
      "Sollte Kultur günstiger sein?",
      "Welche Rolle spielt Streaming?",
      "Wie entdecken Sie neue Hobbys?",
    ],
    dialogue: [
      "Organisiert einen Kulturabend.",
      "Budget klein. Wählt Programm und Ort.",
      "Begründet eure Wahl.",
    ],
    phrases: [
      { de: "Ich bevorzuge …, weil …", fr: "Je préfère … parce que …" },
      { de: "Das wäre unterhaltsam und nicht zu teuer", fr: "Ce serait divertissant et pas trop cher" },
      { de: "Hast du eine bessere Idee?", fr: "Tu as une meilleure idée ?" },
      { de: "Dann buchen wir das", fr: "Alors on réserve ça" },
    ],
    tip: "Compare 2 options clairement.",
  },
  {
    id: "s23",
    title: "Gesundheitssystem",
    titleFr: "Système de santé",
    monologue: [
      "Wie wichtig ist Krankenversicherung?",
      "Prävention oder nur Behandlung?",
      "Lange Wartezeiten — Lösungen?",
      "Sport auf Rezept — gute Idee?",
    ],
    dialogue: [
      "Diskutiert: Sollte Prävention stärker gefördert werden?",
      "A dafür, B denkt an Kosten.",
      "Findet 2 gemeinsame Maßnahmen.",
    ],
    phrases: [
      { de: "Vorsorge ist günstiger als Heilung", fr: "Prévenir coûte moins cher que guérir" },
      { de: "Die Kosten darf man nicht ignorieren", fr: "Il ne faut pas ignorer les coûts" },
      { de: "Eine Maßnahme könnte … sein", fr: "Une mesure pourrait être …" },
      { de: "Das würde vielen zugutekommen", fr: "Ça profiterait à beaucoup" },
    ],
    tip: "Argumente société + exemples concrets.",
  },
  {
    id: "s24",
    title: "Migration und Sprache",
    titleFr: "Migration et langue",
    monologue: [
      "Welche Rolle spielt Sprache bei Integration?",
      "Welche Unterstützung brauchen Neuankömmlinge?",
      "Mehrsprachigkeit — Vorteil für die Gesellschaft?",
      "Ihre persönliche Erfahrung mit Sprachen?",
    ],
    dialogue: [
      "Plant ein Willkommensprojekt in eurer Stadt.",
      "Sprachcafé, Sport, Behördenhilfe.",
      "Teilt Aufgaben und Ziele.",
    ],
    phrases: [
      { de: "Sprache öffnet Türen", fr: "La langue ouvre des portes" },
      { de: "Ohne Unterstützung ist es schwer", fr: "Sans soutien, c’est difficile" },
      { de: "Wir könnten ein Sprachcafé organisieren", fr: "On pourrait organiser un café linguistique" },
      { de: "Vielfalt ist eine Stärke", fr: "La diversité est une force" },
    ],
    tip: "Reste respectueux et concret.",
  },

  {
    id: "s25",
    title: "Vier-Tage-Woche",
    titleFr: "Semaine de 4 jours",
    monologue: [
      "Würden Sie gerne nur vier Tage arbeiten — warum?",
      "Für welche Berufe ist das schwierig?",
      "Was ändert sich für Kunden und Kollegen?",
      "Pilotprojekt oder Pflicht — was ist besser?",
    ],
    dialogue: [
      "A will die Vier-Tage-Woche, B fürchtet Mehrstress.",
      "Findet Regeln für euer Team.",
      "Einigt euch auf einen Testzeitraum.",
    ],
    phrases: [
      { de: "Das würde meine Work-Life-Balance verbessern", fr: "Ça améliorerait mon équilibre vie pro/perso" },
      { de: "In der Pflege ist das schwer umsetzbar", fr: "Dans les soins, c’est difficile à appliquer" },
      { de: "Lasst uns drei Monate testen", fr: "Testons trois mois" },
      { de: "Ohne klare Prioritäten wird es chaotisch", fr: "Sans priorités claires, ça devient le chaos" },
    ],
    tip: "Monologue : opinion → 2 secteurs → conclusion nuancée.",
  },
  {
    id: "s26",
    title: "Wohnen in der Stadt",
    titleFr: "Habiter en ville",
    monologue: [
      "Stadt oder Umland — wo würden Sie wohnen?",
      "Wie lösen wir Wohnungsnot?",
      "WG vs. eigene Wohnung?",
      "Welche Rolle spielt ÖPNV?",
    ],
    dialogue: [
      "Plant eine WG: Budget, Regeln, Aufgaben.",
      "A ist sehr ordentlich, B flexibler.",
      "Schreibt 3 Hausregeln.",
    ],
    phrases: [
      { de: "Die Mieten sind kaum noch bezahlbar", fr: "Les loyers sont à peine abordables" },
      { de: "Im Umland braucht man gute Verbindungen", fr: "En périphérie, il faut de bonnes liaisons" },
      { de: "Wir sollten die Küche im Wechsel putzen", fr: "On devrait nettoyer la cuisine à tour de rôle" },
      { de: "Privatsphäre ist mir wichtig", fr: "L’intimité compte pour moi" },
    ],
    tip: "Dialogue : négocier sans couper la parole.",
  },
  {
    id: "s27",
    title: "Handy in der Schule",
    titleFr: "Téléphone à l’école",
    monologue: [
      "Sollte das Handy im Unterricht verboten sein?",
      "Wie lernt man Medienkompetenz?",
      "Was ist mit Notfällen?",
      "Ihre persönliche Erfahrung?",
    ],
    dialogue: [
      "Schulleitung vs. Schülervertretung.",
      "A will Verbot, B will geregelte Nutzung.",
      "Kompromiss für Pausen und Unterricht.",
    ],
    phrases: [
      { de: "Im Unterricht lenkt es stark ab", fr: "En cours, ça distrait beaucoup" },
      { de: "Komplett verbieten greift zu kurz", fr: "Tout interdire est trop court" },
      { de: "In Notfällen muss man erreichbar sein", fr: "En urgence, il faut être joignable" },
      { de: "Regeln nur mit klarer Kontrolle", fr: "Des règles seulement avec un contrôle clair" },
    ],
    tip: "Utilise einerseits / andererseits.",
  },
  {
    id: "s28",
    title: "Ehrenamt",
    titleFr: "Bénévolat",
    monologue: [
      "Haben Sie schon ehrenamtlich gearbeitet?",
      "Welche Projekte braucht Ihre Stadt?",
      "Was motiviert Freiwillige?",
      "Sollte Ehrenamt anerkannt werden (z. B. Zertifikat)?",
    ],
    dialogue: [
      "Organisiert einen Nachmittag für Senioren.",
      "Teilt Rollen: Werbung, Programm, Transport.",
      "Plant Budget und Zeit.",
    ],
    phrases: [
      { de: "Ich würde gerne etwas zurückgeben", fr: "J’aimerais rendre quelque chose" },
      { de: "Ohne Freiwillige läuft vieles nicht", fr: "Sans bénévoles, beaucoup ne tourne pas" },
      { de: "Kurze Projekte sind leichter zu stemmen", fr: "Les projets courts sont plus faciles à porter" },
      { de: "Anerkennung motiviert", fr: "La reconnaissance motive" },
    ],
    tip: "Sois concret : qui, quand, quoi.",
  },
  {
    id: "s29",
    title: "KI und Lernen",
    titleFr: "IA et apprentissage",
    monologue: [
      "Wie nutzen Sie KI beim Sprachenlernen?",
      "Welche Risiken gibt es (Abschreiben)?",
      "Was kann KI nicht ersetzen?",
      "Regeln für die Schule/Prüfung?",
    ],
    dialogue: [
      "A nutzt KI für Korrekturen, B ist skeptisch.",
      "Findet faire Regeln für Hausaufgaben.",
      "Einigt euch auf Transparenz.",
    ],
    phrases: [
      { de: "Als Übungspartner ist KI hilfreich", fr: "Comme partenaire d’entraînement, l’IA aide" },
      { de: "Aber man muss selbst denken", fr: "Mais il faut penser soi-même" },
      { de: "Im Gespräch zählt echte Reaktion", fr: "À l’oral, la vraie réaction compte" },
      { de: "Transparent nutzen ist besser als heimlich", fr: "Utiliser de façon transparente vaut mieux que en cachette" },
    ],
    tip: "Donne 1 exemple d’usage + 1 limite.",
  },
  {
    id: "s30",
    title: "Mobilität ohne Auto",
    titleFr: "Mobilité sans voiture",
    monologue: [
      "Könnten Sie ohne Auto leben?",
      "Fahrrad, Bus, Bahn — Vor- und Nachteile?",
      "Was muss die Politik verbessern?",
      "Wie überzeugen wir Autofahrer?",
    ],
    dialogue: [
      "Stadt plant weniger Parkplätze.",
      "A freut sich, B braucht Auto für Schichtarbeit.",
      "Findet Ausgleich (Park+Ride, Zuschüsse).",
    ],
    phrases: [
      { de: "Ohne gutes Angebot bleibt das Auto attraktiv", fr: "Sans bonne offre, la voiture reste attractive" },
      { de: "Radwege müssen sicher sein", fr: "Les pistes cyclables doivent être sûres" },
      { de: "Schichtarbeiter brauchen Alternativen", fr: "Les travailleurs postés ont besoin d’alternatives" },
      { de: "Ein schrittweiser Umbau ist realistischer", fr: "Une transformation progressive est plus réaliste" },
    ],
    tip: "Pense aux cas particuliers (nuit, famille, handicap).",
  },
  {
    id: "s31",
    title: "Gesunder Schlaf",
    titleFr: "Sommeil sain",
    monologue: [
      "Wie wichtig ist Schlaf für Leistung?",
      "Welche Gewohnheiten stören Ihren Schlaf?",
      "Tipps vor Prüfungen?",
      "Sollte die Schule später beginnen?",
    ],
    dialogue: [
      "WG-Partner: einer lernt nachts, einer will Ruhe.",
      "Findet Kompromiss zu Licht, Kopfhörern, Zeiten.",
      "Schreibt 3 Regeln.",
    ],
    phrases: [
      { de: "Schlaf ist keine Zeitverschwendung", fr: "Le sommeil n’est pas du temps perdu" },
      { de: "Bildschirme spätabends sind Gift", fr: "Les écrans tard le soir, c’est toxique" },
      { de: "Kurze Nickerchen können helfen", fr: "De courtes siestes peuvent aider" },
      { de: "Vor der Prüfung zählt Erholung", fr: "Avant l’examen, la récupération compte" },
    ],
    tip: "Lie le sommeil à la concentration B2.",
  },
  {
    id: "s32",
    title: "Konsum und Minimalismus",
    titleFr: "Conso et minimalisme",
    monologue: [
      "Kaufen Sie oft Impulsprodukte?",
      "Was bedeutet Minimalismus für Sie?",
      "Second Hand — Erfahrung?",
      "Werbung: Einfluss auf junge Menschen?",
    ],
    dialogue: [
      "Freunde planen einen Kleidertausch.",
      "Organisiert Ort, Regeln, Werbung.",
      "Überlegt, was mit Restware passiert.",
    ],
    phrases: [
      { de: "Weniger besitzen entlastet den Kopf", fr: "Posséder moins allège la tête" },
      { de: "Qualität vor Quantität", fr: "La qualité avant la quantité" },
      { de: "Reparieren ist oft günstiger", fr: "Réparer est souvent moins cher" },
      { de: "Werbung erzeugt künstliche Bedürfnisse", fr: "La pub crée des besoins artificiels" },
    ],
    tip: "Évite le jugement moral — reste pragmatique.",
  },
  {
    id: "s33",
    title: "Prüfungsstrategien",
    titleFr: "Stratégies d’examen",
    monologue: [
      "Wie planen Sie die Wochen vor B2?",
      "Lesen, Hören, Schreiben, Sprechen — Priorität?",
      "Was tun bei Blackout?",
      "Welche Fehler wollen Sie vermeiden?",
    ],
    dialogue: [
      "Bildet eine Lerngruppe für 4 Wochen.",
      "Teilt Module und Termine.",
      "Plant eine Simulation mündlich.",
    ],
    phrases: [
      { de: "Ich arbeite mit einem Wochenplan", fr: "Je travaille avec un planning hebdo" },
      { de: "Simulationen reduzieren die Angst", fr: "Les simulations réduisent le stress" },
      { de: "Bei Blackout atme ich und mache weiter", fr: "En cas de trou, je respire et je continue" },
      { de: "Feedback von anderen ist Gold wert", fr: "Le feedback des autres vaut de l’or" },
    ],
    tip: "Sois précis sur ton planning.",
  },
  {
    id: "s34",
    title: "Gesundheit digital",
    titleFr: "Santé numérique",
    monologue: [
      "Nutzen Sie Fitness-Apps oder Wearables?",
      "Vorteile und Risiken (Daten)?",
      "Ersetzt Technik den Arzt?",
      "Wie motiviert man sich zum Sport?",
    ],
    dialogue: [
      "A trackt alles, B will digital detox.",
      "Findet gesunde Mitte.",
      "Einigt euch auf 2 gemeinsame Aktivitäten.",
    ],
    phrases: [
      { de: "Daten können motivieren, aber auch stressen", fr: "Les données motivent, mais stressent aussi" },
      { de: "Der Arztbesuch bleibt wichtig", fr: "La visite chez le médecin reste importante" },
      { de: "Privatsphäre sollte geschützt werden", fr: "La vie privée devrait être protégée" },
      { de: "Kleine Routinen sind nachhaltiger", fr: "Les petites routines sont plus durables" },
    ],
    tip: "Mentionne Datenschutz une fois.",
  },
  {
    id: "s35",
    title: "Kultur und Identität",
    titleFr: "Culture et identité",
    monologue: [
      "Was bedeutet Heimat für Sie?",
      "Wie bereichert Mehrsprachigkeit?",
      "Feste und Traditionen — wichtig?",
      "Vorurteile abbauen — wie?",
    ],
    dialogue: [
      "Plant ein interkulturelles Fest in der Schule/Stadt.",
      "Programm, Essen, Sprachen, Sicherheit.",
      "Teilt Aufgaben.",
    ],
    phrases: [
      { de: "Heimat ist für mich …", fr: "Pour moi, la Heimat c’est …" },
      { de: "Sprachen öffnen Perspektiven", fr: "Les langues ouvrent des perspectives" },
      { de: "Begegnung baut Vorurteile ab", fr: "La rencontre réduit les préjugés" },
      { de: "Respekt beginnt beim Zuhören", fr: "Le respect commence par l’écoute" },
    ],
    tip: "Reste personnel et respectueux.",
  },
  {
    id: "s36",
    title: "Geld und Alltag",
    titleFr: "Argent et quotidien",
    monologue: [
      "Führen Sie ein Budget?",
      "Sparen vs. genießen — Balance?",
      "Schulden und Ratenzahlung — Risiken?",
      "Tipps für Studierende / Azubis?",
    ],
    dialogue: [
      "Freunde planen eine Reise mit kleinem Budget.",
      "Transport, Unterkunft, Essen — Prioritäten.",
      "Einigt euch ohne Streit.",
    ],
    phrases: [
      { de: "Ich tracke meine Ausgaben monatlich", fr: "Je suis mes dépenses chaque mois" },
      { de: "Ratenzahlung kann teurer werden", fr: "Le paiement échelonné peut coûter plus" },
      { de: "Ein Notgroschen gibt Sicherheit", fr: "Une réserve de précaution rassure" },
      { de: "Gemeinsam sparen macht die Reise möglich", fr: "Économiser ensemble rend le voyage possible" },
    ],
    tip: "Chiffres simples = plus crédible.",
  },


  {
    id: "s37",
    title: "Carsharing",
    titleFr: "Autopartage",
    monologue: [
      "Nutzen Sie Carsharing?",
      "Vorteile gegenüber eigenem Auto?",
      "Probleme in Ihrer Stadt?",
      "Zukunft der Mobilität?"
    ],
    dialogue: [
      "Plant Carsharing für Uni oder Firma.",
      "Regeln, Preise, Standorte.",
      "Einigt euch auf 3 Maßnahmen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s38",
    title: "Nebenjob",
    titleFr: "Job étudiant",
    monologue: [
      "Wie viele Stunden sind okay?",
      "Was lernen Sie im Job?",
      "Konflikte mit Prüfungen?",
      "Tipps für Balance?"
    ],
    dialogue: [
      "A braucht Geld, B will lernen.",
      "Findet Wochenplan.",
      "Kompromiss Schicht und Lernen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s39",
    title: "Reparaturkultur",
    titleFr: "Culture réparation",
    monologue: [
      "Reparieren Sie selbst?",
      "Recht auf Reparatur?",
      "Welche Hürden?",
      "Ideen für Ihre Stadt?"
    ],
    dialogue: [
      "Organisiert ein Reparaturcafé.",
      "Rollen und Material.",
      "Werbung planen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s40",
    title: "Schultag Rhythmus",
    titleFr: "Rythme scolaire",
    monologue: [
      "Späterer Schulbeginn?",
      "Wann lernen Sie am besten?",
      "Pausenqualität?",
      "Hausaufgabenmenge?"
    ],
    dialogue: [
      "Lehrer vs Schülervertretung.",
      "Kompromiss Zeiten.",
      "2 konkrete Regeln."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s41",
    title: "Tourismus lokal",
    titleFr: "Tourisme local",
    monologue: [
      "Überfüllung in Ihrer Stadt?",
      "Touristensteuer fair?",
      "Was zeigen Sie Gästen?",
      "Nachhaltiger Tourismus?"
    ],
    dialogue: [
      "Plant nachhaltiges Wochenende.",
      "ÖPNV, Kultur, Essen.",
      "Budget klein halten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s42",
    title: "Wohnheim Leben",
    titleFr: "Vie en résidence",
    monologue: [
      "Vorteile Wohnheim?",
      "Konflikte?",
      "Alternative WG?",
      "Tipps für Neuankömmlinge?"
    ],
    dialogue: [
      "WG-Casting simulieren.",
      "Fragen stellen.",
      "Regeln notieren."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s43",
    title: "Meeting Kultur",
    titleFr: "Culture réunion",
    monologue: [
      "Zu viele Meetings?",
      "Handy erlaubt?",
      "Online vs Präsenz?",
      "Wie moderieren?"
    ],
    dialogue: [
      "Plant 20-Minuten-Besprechung.",
      "Agenda und Rollen.",
      "Anti-Ablenkungsregeln."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s44",
    title: "Minimalismus",
    titleFr: "Minimalisme",
    monologue: [
      "Was aussortieren?",
      "Konsumdruck jung?",
      "Second Hand Erfahrung?",
      "Glück ohne Zeug?"
    ],
    dialogue: [
      "Plant Tauschabend.",
      "Regeln und Ort.",
      "Was mit Resten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s45",
    title: "Feedback Job",
    titleFr: "Feedback pro",
    monologue: [
      "Wie wichtig ist Feedback?",
      "Professionell danken?",
      "Kritik annehmen?",
      "Ihre Erfahrung?"
    ],
    dialogue: [
      "Übt Feedbackgespräch.",
      "A positiv, B Verbesserungen.",
      "Höflicher Abschluss."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s46",
    title: "Nachtzug",
    titleFr: "Train de nuit",
    monologue: [
      "Bahn statt Flug?",
      "Komfort vs Preis?",
      "Erlebnis Nachtzug?",
      "Was muss besser werden?"
    ],
    dialogue: [
      "Plant klimafreundliche Reise.",
      "Vergleicht Optionen.",
      "Entscheidet gemeinsam."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s47",
    title: "Prüfungsangst",
    titleFr: "Stress oral",
    monologue: [
      "Was löst Angst aus?",
      "Strategien?",
      "Hilft Simulation?",
      "Freunde unterstützen?"
    ],
    dialogue: [
      "Simuliert mündliche Prüfung.",
      "Feedback geben.",
      "Tipps notieren."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s48",
    title: "Lärm Nachbarn",
    titleFr: "Bruit voisins",
    monologue: [
      "Wie ansprechen?",
      "Wann Eskalation?",
      "Kompromisse?",
      "Ihre Geschichte?"
    ],
    dialogue: [
      "Rollenspiel höfliches Gespräch.",
      "A genervt, B feiert.",
      "Lösung finden."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s49",
    title: "KI Ethik Schule",
    titleFr: "Éthique IA école",
    monologue: [
      "KI für Hausaufgaben?",
      "Was ist Betrug?",
      "Vorteile Lernen?",
      "Regeln vorschlagen?"
    ],
    dialogue: [
      "Schule schreibt KI-Regeln.",
      "A streng, B liberal.",
      "3 gemeinsame Regeln."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s50",
    title: "Mode und Klima",
    titleFr: "Mode et climat",
    monologue: [
      "Fast Fashion Problem?",
      "Faire Labels glaubwürdig?",
      "Ihr Konsum?",
      "Was ändern Politik?"
    ],
    dialogue: [
      "Kampagne bewusster Konsum.",
      "Slogan und Kanäle.",
      "Zielgruppe Jugend."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s51",
    title: "Referat Stress",
    titleFr: "Stress exposé",
    monologue: [
      "Wie vorbereiten?",
      "Lampenfieber Tipps?",
      "Teamarbeit?",
      "Feedbackkultur?"
    ],
    dialogue: [
      "Plant Kurzreferat zu zweit.",
      "Teilt Teile.",
      "Zeitlimit 3 Minuten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s52",
    title: "Mindestlohn",
    titleFr: "Salaire minimum",
    monologue: [
      "Sollte er steigen?",
      "Auswirkung Firmen?",
      "Würde der Arbeit?",
      "Ihre Position?"
    ],
    dialogue: [
      "Podiumsdiskussion.",
      "Argumente und Gegenargumente.",
      "Schlussplädoyer."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s53",
    title: "Podcast Lernen",
    titleFr: "Podcast apprendre",
    monologue: [
      "Lernen per Podcast?",
      "Welche Formate?",
      "Ablenkung?",
      "Selbst produzieren?"
    ],
    dialogue: [
      "Erfindet Lernpodcast.",
      "Titel, Länge, Rubriken.",
      "Erste Folge planen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s54",
    title: "Amt und Sprache",
    titleFr: "Admin et langue",
    monologue: [
      "Schwierigkeiten Behörden?",
      "Einfache Sprache?",
      "Digitale Termine?",
      "Was verbessern?"
    ],
    dialogue: [
      "Simuliert Amtstermin.",
      "Formulare erklären.",
      "Höflich nachfragen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s55",
    title: "Einwegplastik",
    titleFr: "Plastique jetable",
    monologue: [
      "Wo verzichten Sie?",
      "Verbote sinnvoll?",
      "Alternativen teuer?",
      "Tipps unterwegs?"
    ],
    dialogue: [
      "Challenge 7 Tage weniger Plastik.",
      "Regeln und Kontrolle.",
      "Belohnung festlegen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s56",
    title: "WG Demokratie",
    titleFr: "Démocratie coloc",
    monologue: [
      "Putzplan fair?",
      "Entscheidungen treffen?",
      "Gäste Regeln?",
      "Konfliktkultur?"
    ],
    dialogue: [
      "Beschließt 5 WG-Regeln.",
      "Abstimmung.",
      "Schriftlich festhalten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s57",
    title: "Verein Sponsoring",
    titleFr: "Sponsoring club",
    monologue: [
      "Brauchen Vereine Sponsoren?",
      "Gegenleistung?",
      "Ethische Grenzen?",
      "Ihre Idee?"
    ],
    dialogue: [
      "Pitch an Sponsor.",
      "Nutzen klar machen.",
      "Fragen beantworten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s58",
    title: "Überwachung Stadt",
    titleFr: "Surveillance urbaine",
    monologue: [
      "Mehr Kameras?",
      "Privatsphäre?",
      "Wirkt gegen Kriminalität?",
      "Alternativen?"
    ],
    dialogue: [
      "Stadtrat-Debatte.",
      "Sicherheit vs Freiheit.",
      "Kompromiss finden."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s59",
    title: "Lernmethoden",
    titleFr: "Méthodes d’apprentissage",
    monologue: [
      "Glauben Sie an Lerntypen?",
      "Was hilft wirklich?",
      "Routine vs Talent?",
      "Ihre Methode?"
    ],
    dialogue: [
      "Tauscht Lernmethoden.",
      "Testet eine neue.",
      "Feedbackrunde."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s60",
    title: "Onlinekauf Rechte",
    titleFr: "Droits achat en ligne",
    monologue: [
      "Probleme Retouren?",
      "Welche Rechte?",
      "Fallen erkennen?",
      "Tipps?"
    ],
    dialogue: [
      "Beschwerde-Rollenspiel.",
      "Kunde vs Shop.",
      "Faire Lösung."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s61",
    title: "Wahlalter 16",
    titleFr: "Vote à 16 ans",
    monologue: [
      "Reif genug?",
      "Betroffen von Politik?",
      "Politische Bildung?",
      "Ihre Stimme?"
    ],
    dialogue: [
      "Klassendebatte.",
      "Pro und Contra.",
      "Abstimmung."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s62",
    title: "Urban Gardening",
    titleFr: "Jardinage urbain",
    monologue: [
      "Gärten in der Stadt?",
      "Mitmachen?",
      "Nutzen sozial?",
      "Hürden?"
    ],
    dialogue: [
      "Plant Beet im Hof.",
      "Aufgaben teilen.",
      "Wassern und Ernte."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s63",
    title: "Empfehlungsschreiben",
    titleFr: "Lettre de recommandation",
    monologue: [
      "Wann bitten?",
      "Was gehört rein?",
      "Wie bedanken?",
      "Online-Netzwerke?"
    ],
    dialogue: [
      "Übt die Bitte höflich.",
      "A Lehrkraft, B Schüler.",
      "Frist klären."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s64",
    title: "Homeschooling",
    titleFr: "École à la maison",
    monologue: [
      "Vorteile?",
      "Risiken?",
      "Nur Krise oder Wahl?",
      "Rolle der Schule?"
    ],
    dialogue: [
      "Eltern-Lehrer Gespräch.",
      "Sorgen und Chancen.",
      "Hybridlösung."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s65",
    title: "Achtsamkeit",
    titleFr: "Pleine conscience",
    monologue: [
      "Hype oder Hilfe?",
      "Praktiken?",
      "Für Prüfungen?",
      "Kritik?"
    ],
    dialogue: [
      "Atemübung erklären.",
      "Danach reflektieren.",
      "Alltagsintegration."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s66",
    title: "Hotel Service",
    titleFr: "Service hôtel",
    monologue: [
      "Was ist guter Service?",
      "Wie reklamieren?",
      "Offline vs App?",
      "Ihre Erwartung?"
    ],
    dialogue: [
      "Reklamation Empfang.",
      "Höflich aber klar.",
      "Lösung verhandeln."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s67",
    title: "Tempolimit",
    titleFr: "Limitation vitesse",
    monologue: [
      "Autobahnlimit?",
      "Freiheit vs Sicherheit?",
      "Klimaargument?",
      "Kompromiss 130?"
    ],
    dialogue: [
      "Talkshow 2 Lager.",
      "Fakten nennen.",
      "Publikumsfrage."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s68",
    title: "Ehrenamt finden",
    titleFr: "Trouver bénévolat",
    monologue: [
      "Welche Themen?",
      "Zeitbudget?",
      "Hemmungen?",
      "Nutzen Lebenslauf?"
    ],
    dialogue: [
      "Matcht Personen zu Projekten.",
      "Begründet Wahl.",
      "Ersten Schritt planen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s69",
    title: "IT Störung",
    titleFr: "Panne IT",
    monologue: [
      "Ablauf bei Störungen?",
      "Homeoffice Risiken?",
      "Kommunikation Team?",
      "Backup-Tipps?"
    ],
    dialogue: [
      "Incident-Call simulieren.",
      "Rollen Support Nutzer Chef.",
      "Status updaten."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s70",
    title: "Schuluniform",
    titleFr: "Uniforme",
    monologue: [
      "Gleichheit oder Zwang?",
      "Kosten?",
      "Ausdruck Identität?",
      "Dresscodes?"
    ],
    dialogue: [
      "Schülerrat entscheidet.",
      "Umfrage auswerten.",
      "Vorschlag Direktor."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s71",
    title: "Digital detox",
    titleFr: "Détox digitale",
    monologue: [
      "Was fällt schwer?",
      "Regeln realistisch?",
      "Soziale Kosten?",
      "Gewinne?"
    ],
    dialogue: [
      "Definiert 48h-Detox.",
      "Ausnahmen.",
      "Check-in danach."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s72",
    title: "Sprachcafé leiten",
    titleFr: "Animer café langues",
    monologue: [
      "Wie motivieren?",
      "Themen wählen?",
      "Fehler korrigieren?",
      "Inklusion Anfänger?"
    ],
    dialogue: [
      "Moderiert Café 5 Minuten.",
      "Fragen stellen.",
      "Alle zu Wort."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s73",
    title: "Haustiere Stadt",
    titleFr: "Animaux ville",
    monologue: [
      "Regeln nötig?",
      "Hunde vs Nachbarn?",
      "Gesundheit Vorteile?",
      "Ihre Haltung?"
    ],
    dialogue: [
      "Nachbarschaftsversammlung.",
      "Konflikt lösen.",
      "3 Regeln."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s74",
    title: "Lernplateau",
    titleFr: "Plateau d’apprentissage",
    monologue: [
      "Kennzeichen?",
      "Was tun?",
      "Pause sinnvoll?",
      "Hilfe holen?"
    ],
    dialogue: [
      "Coaching-Gespräch.",
      "Ziele neu setzen.",
      "Wochenplan."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s75",
    title: "Praktikum Feedback",
    titleFr: "Feedback stage",
    monologue: [
      "Wie oft Feedback?",
      "Kritik annehmen?",
      "Zwischenstand mailen?",
      "Zeugnisgespräch?"
    ],
    dialogue: [
      "Zwischenfeedback üben.",
      "Stärken und Ziele.",
      "Nächste 2 Wochen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s76",
    title: "Alkohol Events",
    titleFr: "Alcool événements",
    monologue: [
      "Verbote in Stadien?",
      "Jugendschutz?",
      "Feierkultur?",
      "Alternativen?"
    ],
    dialogue: [
      "Eventregeln schreiben.",
      "Sicherheit und Spaß.",
      "Kontrolle klären."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s77",
    title: "Land Mobilität",
    titleFr: "Mobilité rurale",
    monologue: [
      "Ohne Auto leben?",
      "Mitfahrbänke?",
      "ÖPNV Takt?",
      "Jugendliche Nachteile?"
    ],
    dialogue: [
      "Plant On-Demand-Bus.",
      "Zeiten und Preis.",
      "Zielgruppen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s78",
    title: "Kurs Feedback",
    titleFr: "Feedback cours",
    monologue: [
      "Warum Feedback wichtig?",
      "Wie konstruktiv?",
      "Anonym oder offen?",
      "Erfahrung?"
    ],
    dialogue: [
      "Gibt Kursfeedback.",
      "Positiv plus Wunsch.",
      "Höflich bleiben."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s79",
    title: "Politiker Social Media",
    titleFr: "Politiques réseaux",
    monologue: [
      "Nähe oder Populismus?",
      "Ausschluss Älterer?",
      "Debattenkultur?",
      "Regeln?"
    ],
    dialogue: [
      "Debatte Pflichtkanal vs Vielfalt.",
      "Argumente.",
      "Fazit."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s80",
    title: "Einsamkeit Stadt",
    titleFr: "Solitude urbaine",
    monologue: [
      "Ursachen?",
      "Was hilft?",
      "Nachbarschaft?",
      "Digitale Kontakte genug?"
    ],
    dialogue: [
      "Plant niederschwelliges Treffen.",
      "Ort Thema Einladung.",
      "Inklusion."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s81",
    title: "Meeting Verspätung",
    titleFr: "Retard réunion",
    monologue: [
      "Wie entschuldigen?",
      "Kultur Pünktlichkeit?",
      "Online andere Regeln?",
      "Tipps?"
    ],
    dialogue: [
      "Entschuldigung plus Zusammenfassung.",
      "Aufgaben klar.",
      "Nächster Termin."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s82",
    title: "Impfpflicht Berufe",
    titleFr: "Obligation vaccinale",
    monologue: [
      "Schutz vs Freiheit?",
      "Alternativen?",
      "Vertrauen?",
      "Ihre Position?"
    ],
    dialogue: [
      "Ethik-Diskussion.",
      "Beispiel Pflege.",
      "Nuancierte Position."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s83",
    title: "Kurzstrecke Flug",
    titleFr: "Vol courte distance",
    monologue: [
      "Verbote Inlandflüge?",
      "Bahnqualität?",
      "Geschäftreisen?",
      "Persönliche Wahl?"
    ],
    dialogue: [
      "Firmenrichtlinie entwerfen.",
      "Ausnahmen.",
      "Kommunikation Team."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s84",
    title: "Barrierefreiheit Event",
    titleFr: "Accessibilité event",
    monologue: [
      "Was oft fehlt?",
      "Kostenargument?",
      "Nutzen für alle?",
      "Ihre Idee?"
    ],
    dialogue: [
      "Checkliste Event.",
      "Prioritäten.",
      "Verantwortlich wer."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s85",
    title: "Kunstrasen Sport",
    titleFr: "Gazon synthétique",
    monologue: [
      "Vorteile Nutzung?",
      "Umweltkritik?",
      "Naturrasen Alternative?",
      "Gemeindeentscheid?"
    ],
    dialogue: [
      "Gemeinderat Abstimmung.",
      "Pro Contra.",
      "Entscheidung begründen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s86",
    title: "Fehler beim Sprechen",
    titleFr: "Erreurs à l’oral",
    monologue: [
      "Angst vor Fehlern?",
      "Wie korrigieren Freunde?",
      "Fortschritt messen?",
      "Mut-Strategien?"
    ],
    dialogue: [
      "Fehlerfreundliche Übung.",
      "Nur Inhalt zuerst.",
      "Danach 2 Korrekturen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s87",
    title: "Einladung absagen",
    titleFr: "Refuser invitation",
    monologue: [
      "Höflich absagen?",
      "Ehrlich oder ausweichen?",
      "Beziehung pflegen?",
      "Alternative anbieten?"
    ],
    dialogue: [
      "Absage telefonisch üben.",
      "Dank plus Grund.",
      "Gegenvorschlag."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s88",
    title: "Grundeinkommen",
    titleFr: "Revenu de base",
    monologue: [
      "Pilotprojekte?",
      "Motivation Arbeit?",
      "Finanzierung?",
      "Utopie oder Chance?"
    ],
    dialogue: [
      "Talkrunde 3 Meinungen.",
      "Fakten vs Gefühl.",
      "Offene Fragen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s89",
    title: "Stadtteilfest",
    titleFr: "Fête de quartier",
    monologue: [
      "Was macht gutes Fest aus?",
      "Inklusion?",
      "Lärmkonflikt?",
      "Ehrenamt organisieren?"
    ],
    dialogue: [
      "Organteam Meeting.",
      "Programm und Sicherheit.",
      "Aufgabenliste."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s90",
    title: "Lieferung ändern",
    titleFr: "Changer livraison",
    monologue: [
      "Erfahrungen Onlinehandel?",
      "Kundenrechte?",
      "Umwelt Lieferungen?",
      "Retouren vermeiden?"
    ],
    dialogue: [
      "Kundenservice Gespräch.",
      "Adresse ändern.",
      "Bestätigung."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s91",
    title: "Kinder Smartphone",
    titleFr: "Enfants smartphone",
    monologue: [
      "Ab welchem Alter?",
      "Begleitung?",
      "Schule Regeln?",
      "Kindheit vs heute?"
    ],
    dialogue: [
      "Elternabend Diskussion.",
      "Gemeinsame Regeln.",
      "Ausnahmen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s92",
    title: "Examenswoche",
    titleFr: "Semaine d’examens",
    monologue: [
      "Wie planen?",
      "Schlaf opfern?",
      "Gruppe vs allein?",
      "Belohnung danach?"
    ],
    dialogue: [
      "Erstellt Wochenplan zu zweit.",
      "Module verteilen.",
      "Puffer für Stress."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s93",
    title: "Nachbarschaftshilfe",
    titleFr: "Entraide voisinage",
    monologue: [
      "Chats nützlich?",
      "Privatsphäre?",
      "Grenzen?",
      "Offline Treffen?"
    ],
    dialogue: [
      "Regeln Nachbarschaftschat.",
      "Moderation.",
      "Beispiele Hilfe."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s94",
    title: "Gesundheit Apps",
    titleFr: "Apps santé",
    monologue: [
      "Tracken Sie Daten?",
      "Motivation oder Stress?",
      "Datenschutz?",
      "Arztersatz?"
    ],
    dialogue: [
      "Pro Contra Wearables.",
      "Gesunde Mitte.",
      "2 Regeln Nutzung."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s95",
    title: "Kultur ohne Geld",
    titleFr: "Culture sans argent",
    monologue: [
      "Freie Angebote?",
      "Sozialtarife?",
      "Ihre Tipps?",
      "Politik fördern?"
    ],
    dialogue: [
      "Stadtführer gratis Kultur.",
      "3 Orte.",
      "Bekannt machen."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
  {
    id: "s96",
    title: "Beruf Handwerk",
    titleFr: "Métiers manuels",
    monologue: [
      "Imageproblem?",
      "Chancen?",
      "Studium vs Ausbildung?",
      "Empfehlung?"
    ],
    dialogue: [
      "Beratung Jugendlicher.",
      "Vorurteile abbauen.",
      "Konkrete Infos."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Termine par un compromis clair.",
  },
  {
    id: "s97",
    title: "Klima Alltag",
    titleFr: "Climat quotidien",
    monologue: [
      "Was ändern Sie wirklich?",
      "Schuldgefühle?",
      "System vs Individuum?",
      "Wirksamste Hebel?"
    ],
    dialogue: [
      "Challenge 5 Änderungen.",
      "Messbar machen.",
      "Nach 2 Wochen checken."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
  },
  {
    id: "s98",
    title: "Freundschaft Distanz",
    titleFr: "Amitié à distance",
    monologue: [
      "Wie halten?",
      "Digitale Rituale?",
      "Besuche?",
      "Wann endet Freundschaft?"
    ],
    dialogue: [
      "Plant Ritual Fernfreundschaft.",
      "Kanal und Frequenz.",
      "Erste Aktion."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
  },
  {
    id: "s99",
    title: "Medienkompetenz",
    titleFr: "Éducation médias",
    monologue: [
      "Fake News erkennen?",
      "Schule genug?",
      "Algorithmen?",
      "Ihre Strategie?"
    ],
    dialogue: [
      "Faktencheck Übung.",
      "Quelle prüfen.",
      "Teilen oder nicht."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Reste concret : chiffres, exemples personnels.",
  },
  {
    id: "s100",
    title: "Zukunft Wohnen",
    titleFr: "Futur logement",
    monologue: [
      "Tiny Houses?",
      "Mehrgeneration?",
      "Wohnen und Arbeiten?",
      "Vision 2035?"
    ],
    dialogue: [
      "Entwirft Wohnprojekt.",
      "Zielgruppe.",
      "3 Prinzipien."
    ],
    phrases: [
      { de: "Meiner Meinung nach …", fr: "À mon avis …" },
      { de: "Ein gutes Beispiel ist …", fr: "Un bon exemple est …" },
      { de: "Da bin ich anderer Meinung", fr: "Je ne suis pas d’accord" },
      { de: "Können wir uns darauf einigen, dass …?", fr: "Peut-on se mettre d’accord sur … ?" }
    ],
    tip: "Dialogue : écoute active + reformulation.",
  },
];
