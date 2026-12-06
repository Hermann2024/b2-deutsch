export type GrammarQuestion = {
  id: string;
  topic: string;
  prompt: string;
  promptFr: string;
  options: string[];
  correct: number;
  explanation: string;
};

export const GRAMMAR_TOPICS = [
  "Konjunktiv II",
  "Passiv",
  "Relativsätze",
  "Nebensätze",
  "Präpositionen",
  "Nominalisierung",
  "Konnektoren",
  "Tempora",
  "Artikel & Kasus",
  "Modalverben",
  "Partizipien",
  "Vergleiche",
] as const;

export const GRAMMAR: GrammarQuestion[] = [
  // Konjunktiv II
  { id: "g1", topic: "Konjunktiv II", prompt: "Wenn ich mehr Zeit _____, würde ich Deutsch lernen.", promptFr: "Si j’avais plus de temps, j’apprendrais l’allemand.", options: ["hätte", "habe", "hatte", "haben"], correct: 0, explanation: "Irréel présent → Konjunktiv II : hätte." },
  { id: "g2", topic: "Konjunktiv II", prompt: "Könntest du mir bitte _____?", promptFr: "Pourrais-tu m’aider ?", options: ["helfen", "hilf", "geholfen", "hilfst"], correct: 0, explanation: "Après modal KII → infinitif." },
  { id: "g3", topic: "Konjunktiv II", prompt: "An deiner Stelle _____ ich das Angebot annehmen.", promptFr: "À ta place, j’accepterais l’offre.", options: ["würde", "werde", "wurde", "will"], correct: 0, explanation: "Conseil : würde + Infinitiv." },
  { id: "g4", topic: "Konjunktiv II", prompt: "Ich _____ gern nach Berlin fahren, aber ich habe keine Zeit.", promptFr: "J’aimerais aller à Berlin…", options: ["würde", "werde", "will", "wurde"], correct: 0, explanation: "Souhait : würde gern + Inf." },
  { id: "g5", topic: "Konjunktiv II", prompt: "Wenn er früher gekommen _____, hätten wir ihn gesehen.", promptFr: "S’il était venu plus tôt…", options: ["wäre", "ist", "war", "wurde"], correct: 0, explanation: "Irréel passé : wäre + Partizip II dans la subordonnée." },
  { id: "g6", topic: "Konjunktiv II", prompt: "Es _____ besser, wenn du früher anfangen würdest.", promptFr: "Ce serait mieux si tu commençais plus tôt.", options: ["wäre", "ist", "war", "wird"], correct: 0, explanation: "wäre = serait (KII de sein)." },
  { id: "g7", topic: "Konjunktiv II", prompt: "_____ Sie mir bitte die Tür öffnen?", promptFr: "Pourriez-vous m’ouvrir la porte ?", options: ["Könnten", "Können", "Könntet", "Konnten"], correct: 0, explanation: "Formule de politesse : Könnten Sie…?" },

  // Passiv
  { id: "g8", topic: "Passiv", prompt: "Das Problem _____ gerade gelöst.", promptFr: "Le problème est en train d’être résolu.", options: ["wird", "wurde", "ist", "war"], correct: 0, explanation: "Passif présent : wird + Partizip II." },
  { id: "g9", topic: "Passiv", prompt: "Die Prüfung _____ gestern geschrieben.", promptFr: "L’examen a été écrit hier.", options: ["wurde", "wird", "ist", "war"], correct: 0, explanation: "Passif Präteritum : wurde + Partizip II." },
  { id: "g10", topic: "Passiv", prompt: "Der Brief muss heute noch _____ werden.", promptFr: "La lettre doit encore être envoyée.", options: ["abgeschickt", "abschicken", "abschickt", "abschickte"], correct: 0, explanation: "Modal + Partizip II + werden." },
  { id: "g11", topic: "Passiv", prompt: "Hier _____ nicht geraucht.", promptFr: "Ici on ne fume pas / il est interdit de fumer.", options: ["darf", "wird", "ist", "kann"], correct: 0, explanation: "Passif impersonnel avec modal : Hier darf nicht geraucht werden (forme courte courante)." },
  { id: "g12", topic: "Passiv", prompt: "Das Haus _____ 1998 gebaut _____.", promptFr: "La maison a été construite en 1998.", options: ["ist … worden", "wird … werden", "wurde … worden", "ist … geworden"], correct: 0, explanation: "Passif parfait : ist + Partizip II + worden." },
  { id: "g13", topic: "Passiv", prompt: "Die Straße _____ gerade repariert.", promptFr: "La rue est en train d’être réparée.", options: ["wird", "wurde", "ist", "hat"], correct: 0, explanation: "Passif en cours : wird repariert." },

  // Relativsätze
  { id: "g14", topic: "Relativsätze", prompt: "Das ist der Mann, _____ mir geholfen hat.", promptFr: "C’est l’homme qui m’a aidé.", options: ["der", "den", "dem", "dessen"], correct: 0, explanation: "Masculin sujet → der." },
  { id: "g15", topic: "Relativsätze", prompt: "Die Frau, _____ ich gestern getroffen habe, kommt aus Berlin.", promptFr: "La femme que j’ai rencontrée…", options: ["die", "der", "deren", "denen"], correct: 0, explanation: "Féminin Akkusativ → die." },
  { id: "g16", topic: "Relativsätze", prompt: "Das ist der Freund, _____ Auto kaputt ist.", promptFr: "C’est l’ami dont la voiture…", options: ["dessen", "deren", "dem", "den"], correct: 0, explanation: "Possession m/n → dessen." },
  { id: "g17", topic: "Relativsätze", prompt: "Die Stadt, in _____ ich wohne, ist klein.", promptFr: "La ville dans laquelle j’habite…", options: ["der", "die", "denen", "dessen"], correct: 0, explanation: "in + Dativ féminin → in der." },
  { id: "g18", topic: "Relativsätze", prompt: "Das Buch, _____ du suchst, liegt auf dem Tisch.", promptFr: "Le livre que tu cherches…", options: ["das", "dem", "dessen", "denen"], correct: 0, explanation: "Neutre Akkusativ → das." },
  { id: "g19", topic: "Relativsätze", prompt: "Die Leute, mit _____ ich gesprochen habe, waren nett.", promptFr: "Les gens avec qui j’ai parlé…", options: ["denen", "die", "deren", "dem"], correct: 0, explanation: "Pluriel Dativ après mit → denen." },

  // Nebensätze
  { id: "g20", topic: "Nebensätze", prompt: "Ich bleibe zu Hause, _____ es stark regnet.", promptFr: "Je reste à la maison parce qu’il pleut.", options: ["weil", "denn", "deshalb", "obwohl"], correct: 0, explanation: "weil = subordonnée (verbe à la fin)." },
  { id: "g21", topic: "Nebensätze", prompt: "_____ er krank war, ist er zur Arbeit gegangen.", promptFr: "Bien qu’il fût malade…", options: ["Obwohl", "Weil", "Damit", "Falls"], correct: 0, explanation: "obwohl = bien que." },
  { id: "g22", topic: "Nebensätze", prompt: "Er lernt Deutsch, _____ er in Deutschland studieren kann.", promptFr: "Il apprend l’allemand pour pouvoir…", options: ["damit", "weil", "obwohl", "während"], correct: 0, explanation: "damit = but." },
  { id: "g23", topic: "Nebensätze", prompt: "Ich weiß nicht, ob er morgen _____.", promptFr: "Je ne sais pas s’il vient demain.", options: ["kommt", "kommen", "kam", "gekommen"], correct: 0, explanation: "Verbe conjugué en fin de subordonnée." },
  { id: "g24", topic: "Nebensätze", prompt: "_____ du Zeit hast, können wir uns treffen.", promptFr: "Si tu as le temps…", options: ["Wenn", "Als", "Damit", "Obwohl"], correct: 0, explanation: "wenn = si / quand (répété ou futur). als = une fois dans le passé." },
  { id: "g25", topic: "Nebensätze", prompt: "_____ ich Kind war, wohnte ich auf dem Land.", promptFr: "Quand j’étais enfant…", options: ["Als", "Wenn", "Wann", "Ob"], correct: 0, explanation: "als = événement unique passé." },
  { id: "g26", topic: "Nebensätze", prompt: "Ich lerne, _____ ich die Prüfung bestehe.", promptFr: "J’apprends pour réussir l’examen.", options: ["um … zu", "damit", "weil", "obwohl"], correct: 0, explanation: "Même sujet → um … zu + Infinitiv : um die Prüfung zu bestehen." },
  { id: "g27", topic: "Nebensätze", prompt: "Er geht joggen, _____ es kalt ist.", promptFr: "Il va courir même s’il fait froid.", options: ["obwohl", "weil", "damit", "falls"], correct: 0, explanation: "obwohl = concession." },

  // Präpositionen
  { id: "g28", topic: "Präpositionen", prompt: "Ich interessiere mich _____ Geschichte.", promptFr: "Je m’intéresse à l’histoire.", options: ["für", "an", "über", "mit"], correct: 0, explanation: "sich interessieren für + Akk." },
  { id: "g29", topic: "Präpositionen", prompt: "Er wartet _____ den Bus.", promptFr: "Il attend le bus.", options: ["auf", "für", "an", "über"], correct: 0, explanation: "warten auf + Akk." },
  { id: "g30", topic: "Präpositionen", prompt: "Sie ärgert sich _____ den Lärm.", promptFr: "Elle s’énerve à cause du bruit.", options: ["über", "auf", "an", "für"], correct: 0, explanation: "sich ärgern über + Akk." },
  { id: "g31", topic: "Präpositionen", prompt: "Ich freue mich _____ das Wochenende.", promptFr: "Je me réjouis du week-end (à venir).", options: ["auf", "über", "an", "für"], correct: 0, explanation: "freuen auf = futur." },
  { id: "g32", topic: "Präpositionen", prompt: "Er hat sich _____ den Job beworben.", promptFr: "Il a postulé pour le job.", options: ["um", "auf", "für", "an"], correct: 0, explanation: "sich bewerben um + Akk." },
  { id: "g33", topic: "Präpositionen", prompt: "Sie denkt oft _____ ihre Familie.", promptFr: "Elle pense souvent à sa famille.", options: ["an", "auf", "über", "für"], correct: 0, explanation: "denken an + Akk." },
  { id: "g34", topic: "Präpositionen", prompt: "Ich bin _____ dem Ergebnis zufrieden.", promptFr: "Je suis satisfait du résultat.", options: ["mit", "über", "von", "auf"], correct: 0, explanation: "zufrieden mit + Dat." },
  { id: "g35", topic: "Präpositionen", prompt: "Er nimmt _____ dem Wettbewerb teil.", promptFr: "Il participe au concours.", options: ["an", "bei", "zu", "auf"], correct: 0, explanation: "teilnehmen an + Dat." },

  // Nominalisierung
  { id: "g36", topic: "Nominalisierung", prompt: "Weil es stark regnete → _____ starken Regens …", promptFr: "à cause de la forte pluie", options: ["Wegen des", "Weil dem", "Trotz den", "Durch der"], correct: 0, explanation: "wegen + Genitiv." },
  { id: "g37", topic: "Nominalisierung", prompt: "Obwohl er müde war → _____ seiner Müdigkeit …", promptFr: "malgré sa fatigue", options: ["Trotz", "Wegen", "Durch", "Statt"], correct: 0, explanation: "obwohl → trotz + Gen." },
  { id: "g38", topic: "Nominalisierung", prompt: "Damit er besser lernt → _____ besseren Lernens …", promptFr: "pour un meilleur apprentissage", options: ["Durch", "Wegen", "Trotz", "Ohne"], correct: 0, explanation: "damit → durch + Akk. (souvent) / zwecks + Gen." },
  { id: "g39", topic: "Nominalisierung", prompt: "Nachdem er angekommen war → _____ seiner Ankunft …", promptFr: "après son arrivée", options: ["Nach", "Vor", "Bei", "Seit"], correct: 0, explanation: "nachdem → nach + Dat." },
  { id: "g40", topic: "Nominalisierung", prompt: "Bevor wir starten → _____ dem Start …", promptFr: "avant le départ", options: ["Vor", "Nach", "Bei", "Seit"], correct: 0, explanation: "bevor → vor + Dat." },

  // Konnektoren
  { id: "g41", topic: "Konnektoren", prompt: "Ich bin müde, _____ gehe ich früh schlafen.", promptFr: "Je suis fatigué, c’est pourquoi…", options: ["deshalb", "weil", "obwohl", "damit"], correct: 0, explanation: "deshalb = adverbe (inversion : deshalb gehe ich…)." },
  { id: "g42", topic: "Konnektoren", prompt: "Es regnet, _____ bleibe ich zu Hause.", promptFr: "Il pleut, donc je reste…", options: ["deswegen", "weil", "dass", "ob"], correct: 0, explanation: "deswegen / deshalb / daher = conséquence." },
  { id: "g43", topic: "Konnektoren", prompt: "_____ lernt er viel, _____ bekommt er gute Noten.", promptFr: "D’une part… d’autre part…", options: ["Einerseits … andererseits", "Sowohl … als auch", "Je … desto", "Nicht nur … sondern"], correct: 0, explanation: "Einerseits … andererseits = contraste." },
  { id: "g44", topic: "Konnektoren", prompt: "_____ du übst, _____ besser wirst du.", promptFr: "Plus tu t’entraînes, mieux…", options: ["Je … desto", "Sowohl … als", "Entweder … oder", "Weder … noch"], correct: 0, explanation: "je … desto / umso." },
  { id: "g45", topic: "Konnektoren", prompt: "Er kommt nicht, _____ er krank ist.", promptFr: "Il ne vient pas car il est malade.", options: ["denn", "deshalb", "trotzdem", "dann"], correct: 0, explanation: "denn = car (pas de rejet du verbe)." },
  { id: "g46", topic: "Konnektoren", prompt: "Es war kalt. _____, sind wir spazieren gegangen.", promptFr: "Il faisait froid. Pourtant…", options: ["Trotzdem", "Deshalb", "Denn", "Weil"], correct: 0, explanation: "trotzdem = pourtant." },

  // Tempora
  { id: "g47", topic: "Tempora", prompt: "Gestern _____ ich lange gelernt.", promptFr: "Hier j’ai longtemps appris.", options: ["habe", "bin", "wurde", "werde"], correct: 0, explanation: "Perfekt transitif : habe + Partizip II." },
  { id: "g48", topic: "Tempora", prompt: "Wir _____ nach Berlin gefahren.", promptFr: "Nous sommes allés à Berlin.", options: ["sind", "haben", "werden", "wurden"], correct: 0, explanation: "Verbes de mouvement → sein + Partizip II." },
  { id: "g49", topic: "Tempora", prompt: "Als Kind _____ ich oft Fußball.", promptFr: "Enfant, je jouais souvent au foot.", options: ["spielte", "habe gespielt", "spiele", "werde spielen"], correct: 0, explanation: "Habitude passée narrative → Präteritum courant à l’écrit." },
  { id: "g50", topic: "Tempora", prompt: "Bis nächsten Freitag _____ ich das Buch gelesen _____.", promptFr: "D’ici vendredi j’aurai lu le livre.", options: ["werde … haben", "habe … worden", "bin … sein", "wurde … haben"], correct: 0, explanation: "Futur II : werde + Partizip II + haben." },
  { id: "g51", topic: "Tempora", prompt: "Während sie telefonierte, _____ er gekocht.", promptFr: "Pendant qu’elle téléphonait, il cuisinait.", options: ["hat", "ist", "wird", "wurde"], correct: 0, explanation: "Simultanéité : pendant + Präteritum / Perfekt selon registre." },
  { id: "g52", topic: "Tempora", prompt: "Ich _____ gerade, als du angerufen hast.", promptFr: "J’étais en train de… quand tu as appelé.", options: ["habe … gegessen", "aß", "esse", "werde essen"], correct: 0, explanation: "Action interrompue : Perfekt courant à l’oral / Präteritum possible." },

  // Artikel & Kasus
  { id: "g53", topic: "Artikel & Kasus", prompt: "Ich gebe _____ Mann das Buch.", promptFr: "Je donne le livre à l’homme.", options: ["dem", "den", "der", "des"], correct: 0, explanation: "Datif masculin (destinataire) → dem." },
  { id: "g54", topic: "Artikel & Kasus", prompt: "Sie hilft _____ Freundin.", promptFr: "Elle aide son amie.", options: ["der", "die", "den", "dem"], correct: 0, explanation: "helfen + Datif → der Freundin." },
  { id: "g55", topic: "Artikel & Kasus", prompt: "Trotz _____ Regens gehen wir spazieren.", promptFr: "Malgré la pluie…", options: ["des", "dem", "den", "der"], correct: 0, explanation: "trotz + Genitif → des Regens." },
  { id: "g56", topic: "Artikel & Kasus", prompt: "Während _____ Reise habe ich viel gelernt.", promptFr: "Pendant le voyage…", options: ["der", "die", "dem", "des"], correct: 0, explanation: "während + Genitif féminin → der Reise." },
  { id: "g57", topic: "Artikel & Kasus", prompt: "Ich freue mich auf _____ Wochenende.", promptFr: "Je me réjouis du week-end.", options: ["das", "dem", "des", "den"], correct: 0, explanation: "auf + Akkusativ (direction/attente) → das." },
  { id: "g58", topic: "Artikel & Kasus", prompt: "Ohne _____ Hilfe schaffe ich das nicht.", promptFr: "Sans ton aide…", options: ["deine", "deiner", "deinen", "deinem"], correct: 0, explanation: "ohne + Akkusativ → deine Hilfe." },
  { id: "g59", topic: "Artikel & Kasus", prompt: "Er erinnert sich an _____ Tag.", promptFr: "Il se souvient de ce jour.", options: ["den", "dem", "des", "der"], correct: 0, explanation: "sich erinnern an + Akk. → den Tag." },
  { id: "g60", topic: "Artikel & Kasus", prompt: "Das Auto _____ Nachbarn ist neu.", promptFr: "La voiture du voisin est neuve.", options: ["des", "dem", "den", "der"], correct: 0, explanation: "Génitif masculin → des Nachbarn." },

  // Modalverben
  { id: "g61", topic: "Modalverben", prompt: "Du _____ jetzt nach Hause gehen. (permission)", promptFr: "Tu peux / as le droit d’aller…", options: ["darfst", "musst", "sollst", "willst"], correct: 0, explanation: "dürfen = permission." },
  { id: "g62", topic: "Modalverben", prompt: "Ich _____ bis 18 Uhr bleiben. (obligation)", promptFr: "Je dois rester…", options: ["muss", "darf", "kann", "mag"], correct: 0, explanation: "müssen = obligation forte." },
  { id: "g63", topic: "Modalverben", prompt: "Er _____ krank sein. Er sieht blass aus. (supposition)", promptFr: "Il doit être malade…", options: ["muss", "darf", "will", "soll"], correct: 0, explanation: "müssen + Inf. = forte probabilité." },
  { id: "g64", topic: "Modalverben", prompt: "Laut Wetterbericht _____ es morgen regnen.", promptFr: "Selon la météo, il est censé pleuvoir…", options: ["soll", "will", "darf", "mag"], correct: 0, explanation: "sollen = on dit que / censé." },
  { id: "g65", topic: "Modalverben", prompt: "Sie _____ nicht so laut sprechen. (conseil)", promptFr: "Elle ne devrait pas parler si fort.", options: ["sollte", "darf", "kann", "muss"], correct: 0, explanation: "sollte = conseil (KII)." },
  { id: "g66", topic: "Modalverben", prompt: "Früher _____ ich besser schwimmen. (capacité passée)", promptFr: "Autrefois je savais mieux nager.", options: ["konnte", "durfte", "musste", "sollte"], correct: 0, explanation: "können Präteritum → konnte." },
  { id: "g67", topic: "Modalverben", prompt: "Das Paket _____ schon angekommen sein.", promptFr: "Le colis doit déjà être arrivé (hypothèse).", options: ["könnte", "darf", "will", "mag"], correct: 0, explanation: "könnte + Perfekt infinitif = possibilité." },
  { id: "g68", topic: "Modalverben", prompt: "Ich _____ das Fenster öffnen. Es ist heiß. (souhait)", promptFr: "Je voudrais ouvrir la fenêtre…", options: ["möchte", "muss", "darf", "soll"], correct: 0, explanation: "möchte = souhait poli." },

  // Plus Konjunktiv / Nebensätze / Passiv
  { id: "g69", topic: "Konjunktiv II", prompt: "Wenn wir mehr Geld _____, würden wir umziehen.", promptFr: "Si nous avions plus d’argent…", options: ["hätten", "haben", "hatten", "gehabt"], correct: 0, explanation: "Irréel présent : hätten." },
  { id: "g70", topic: "Konjunktiv II", prompt: "Es _____ nett, wenn du mir helfen würdest.", promptFr: "Ce serait gentil si…", options: ["wäre", "ist", "war", "wird"], correct: 0, explanation: "wäre = serait." },
  { id: "g71", topic: "Nebensätze", prompt: "Ich bleibe hier, _____ du zurückkommst.", promptFr: "Je reste ici jusqu’à ce que tu reviennes.", options: ["bis", "seit", "weil", "damit"], correct: 0, explanation: "bis = jusqu’à ce que." },
  { id: "g72", topic: "Nebensätze", prompt: "_____ du Hilfe brauchst, ruf mich an.", promptFr: "Au cas où tu aurais besoin d’aide…", options: ["Falls", "Weil", "Damit", "Obwohl"], correct: 0, explanation: "falls = au cas où." },
  { id: "g73", topic: "Nebensätze", prompt: "Er arbeitet, _____ seine Frau die Kinder abholt.", promptFr: "Il travaille pendant que sa femme…", options: ["während", "weil", "falls", "obwohl"], correct: 0, explanation: "während = pendant que." },
  { id: "g74", topic: "Passiv", prompt: "Die E-Mails _____ jeden Morgen gelesen.", promptFr: "Les e-mails sont lus chaque matin.", options: ["werden", "wird", "wurde", "ist"], correct: 0, explanation: "Passif pluriel présent : werden." },
  { id: "g75", topic: "Passiv", prompt: "Das Fenster _____ geöffnet _____ können.", promptFr: "La fenêtre peut être ouverte.", options: ["kann … werden", "wird … können", "ist … worden", "wurde … können"], correct: 0, explanation: "Modal + Passiv : kann geöffnet werden." },
  { id: "g76", topic: "Relativsätze", prompt: "Das ist die Kollegin, _____ Büro nebenan ist.", promptFr: "C’est la collègue dont le bureau…", options: ["deren", "dessen", "denen", "der"], correct: 0, explanation: "Possession féminin → deren." },
  { id: "g77", topic: "Relativsätze", prompt: "Ich kenne den Ort, _____ du gesprochen hast.", promptFr: "Je connais l’endroit dont tu as parlé.", options: ["von dem", "dem", "dessen", "wohin"], correct: 0, explanation: "sprechen von + Dat. → von dem." },
  { id: "g78", topic: "Konnektoren", prompt: "_____ das Wetter schlecht war, sind wir gegangen.", promptFr: "Bien que / malgré…", options: ["Obwohl", "Deshalb", "Denn", "Dann"], correct: 0, explanation: "obwohl + subordonnée." },
  { id: "g79", topic: "Konnektoren", prompt: "Ich habe wenig Zeit. _____, helfe ich dir.", promptFr: "J’ai peu de temps. Pourtant…", options: ["Trotzdem", "Deshalb", "Denn", "Weil"], correct: 0, explanation: "trotzdem = pourtant." },
  { id: "g80", topic: "Präpositionen", prompt: "Sie hat Angst _____ den Spinnen.", promptFr: "Elle a peur des araignées.", options: ["vor", "auf", "über", "für"], correct: 0, explanation: "Angst vor + Datif." },

  // Partizipien
  { id: "g81", topic: "Partizipien", prompt: "Das _____ Auto gehört meinem Bruder. (parken)", promptFr: "La voiture garée…", options: ["parkende", "geparkte", "geparktes", "parkendes"], correct: 1, explanation: "Partizip II attributif : geparkte (fém. Nominativ)." },
  { id: "g82", topic: "Partizipien", prompt: "Die _____ Kinder spielen im Garten. (lachen)", promptFr: "Les enfants qui rient…", options: ["lachenden", "gelachten", "lachende", "gelachene"], correct: 2, explanation: "Partizip I = action en cours : lachende Kinder." },
  { id: "g83", topic: "Partizipien", prompt: "Der _____ Brief liegt auf dem Tisch. (schreiben)", promptFr: "La lettre écrite…", options: ["geschriebene", "schreibende", "geschriebenen", "schreibenden"], correct: 0, explanation: "Partizip II : geschriebene Brief (masc. Nominativ fort)." },
  { id: "g84", topic: "Partizipien", prompt: "Die gestern _____ Aufgabe war schwer. (stellen)", promptFr: "L’exercice donné hier…", options: ["gestellte", "stellende", "gestellten", "stellen"], correct: 0, explanation: "gestellte Aufgabe." },
  { id: "g85", topic: "Partizipien", prompt: "Ein _____ Problem muss gelöst werden. (wachsen)", promptFr: "Un problème croissant…", options: ["wachsendes", "gewachsenes", "wachsenden", "gewachsenen"], correct: 0, explanation: "Partizip I neutre : wachsendes Problem." },

  // Vergleiche
  { id: "g86", topic: "Vergleiche", prompt: "Berlin ist _____ als mein Dorf.", promptFr: "Berlin est plus grand que…", options: ["größer", "am größten", "groß", "größeren"], correct: 0, explanation: "Comparatif : größer als." },
  { id: "g87", topic: "Vergleiche", prompt: "Das ist _____ Buch von allen.", promptFr: "C’est le meilleur livre…", options: ["das beste", "besser", "am besten", "gute"], correct: 0, explanation: "Superlativ attribut : das beste Buch." },
  { id: "g88", topic: "Vergleiche", prompt: "Er läuft _____ als ich.", promptFr: "Il court plus vite que moi.", options: ["schneller", "am schnellsten", "schnell", "schnellsten"], correct: 0, explanation: "Comparatif adverbial : schneller." },
  { id: "g89", topic: "Vergleiche", prompt: "Je länger man übt, _____ besser wird man.", promptFr: "Plus on s’entraîne, mieux…", options: ["desto", "als", "wie", "am"], correct: 0, explanation: "je … desto …" },
  { id: "g90", topic: "Vergleiche", prompt: "Sie spricht so gut _____ ihre Lehrerin.", promptFr: "Elle parle aussi bien que…", options: ["wie", "als", "denn", "dass"], correct: 0, explanation: "Égalité : so … wie." },

  // Plus densification
  { id: "g91", topic: "Konjunktiv II", prompt: "Hättest du Zeit, _____ du mir helfen?", promptFr: "Si tu avais le temps, m’aiderais-tu ?", options: ["würdest", "wirst", "willst", "sollst"], correct: 0, explanation: "Irréel : würdest + Inf." },
  { id: "g92", topic: "Konjunktiv II", prompt: "Ich _____ an deiner Stelle anders entscheiden.", promptFr: "À ta place, je déciderais autrement.", options: ["würde", "werde", "wurde", "will"], correct: 0, explanation: "würde + Infinitiv." },
  { id: "g93", topic: "Passiv", prompt: "Hier _____ Deutsch gesprochen.", promptFr: "Ici on parle allemand.", options: ["wird", "wurde", "ist", "hat"], correct: 0, explanation: "Passif impersonnel : Hier wird … gesprochen." },
  { id: "g94", topic: "Passiv", prompt: "Die Arbeit _____ bis Freitag fertiggestellt _____ müssen.", promptFr: "Le travail doit être terminé…", options: ["muss … werden", "wird … müssen", "ist … worden", "wurde … müssen"], correct: 0, explanation: "muss fertiggestellt werden." },
  { id: "g95", topic: "Nebensätze", prompt: "Er kommt nicht, _____ er keine Zeit hat.", promptFr: "Il ne vient pas parce qu’il n’a pas le temps.", options: ["weil", "denn", "deshalb", "trotzdem"], correct: 0, explanation: "weil + verbe à la fin." },
  { id: "g96", topic: "Nebensätze", prompt: "Ich warte, _____ der Bus kommt.", promptFr: "J’attends que le bus vienne.", options: ["bis", "seit", "als", "wenn"], correct: 0, explanation: "bis = jusqu’à ce que." },
  { id: "g97", topic: "Präpositionen", prompt: "Er besteht _____ seiner Meinung.", promptFr: "Il insiste sur son avis.", options: ["auf", "an", "über", "für"], correct: 0, explanation: "bestehen auf + Dat." },
  { id: "g98", topic: "Präpositionen", prompt: "Sie ist stolz _____ ihre Tochter.", promptFr: "Elle est fière de sa fille.", options: ["auf", "über", "von", "für"], correct: 0, explanation: "stolz auf + Akk." },
  { id: "g99", topic: "Relativsätze", prompt: "Das ist alles, _____ ich weiß.", promptFr: "C’est tout ce que je sais.", options: ["was", "das", "welches", "wo"], correct: 0, explanation: "Après alles/nichts/etwas → was." },
  { id: "g100", topic: "Relativsätze", prompt: "Er hat etwas gesagt, _____ mich überrascht hat.", promptFr: "Il a dit quelque chose qui m’a surpris.", options: ["was", "das", "welches", "wo"], correct: 0, explanation: "etwas + was." },
  { id: "g101", topic: "Konnektoren", prompt: "_____ du kommst _____ nicht — ich fahre trotzdem.", promptFr: "Que tu viennes ou non…", options: ["Ob … oder", "Wenn … dann", "Je … desto", "Sowohl … als"], correct: 0, explanation: "ob … oder = que… ou…" },
  { id: "g102", topic: "Konnektoren", prompt: "_____ Deutsch _____ Englisch sind wichtig.", promptFr: "Aussi bien l’allemand que l’anglais…", options: ["Sowohl … als auch", "Entweder … oder", "Weder … noch", "Je … desto"], correct: 0, explanation: "sowohl … als auch." },
  { id: "g103", topic: "Tempora", prompt: "Morgen _____ ich nach Köln fahren.", promptFr: "Demain j’irai à Cologne.", options: ["werde", "bin", "habe", "wurde"], correct: 0, explanation: "Futur I : werde + Inf." },
  { id: "g104", topic: "Tempora", prompt: "Als er ankam, _____ wir schon gegessen.", promptFr: "Quand il est arrivé, nous avions déjà mangé.", options: ["hatten", "haben", "sind", "werden"], correct: 0, explanation: "Plus-que-parfait : hatten + Partizip II." },
  { id: "g105", topic: "Artikel & Kasus", prompt: "Ich danke _____ Lehrerin.", promptFr: "Je remercie la professeure.", options: ["der", "die", "den", "dem"], correct: 0, explanation: "danken + Datif → der Lehrerin." },
  { id: "g106", topic: "Artikel & Kasus", prompt: "Wegen _____ schlechten Wetters bleiben wir.", promptFr: "À cause du mauvais temps…", options: ["des", "dem", "den", "der"], correct: 0, explanation: "wegen + Gen. → des schlechten Wetters." },
  { id: "g107", topic: "Modalverben", prompt: "Das _____ nicht wahr sein! (incrédulité)", promptFr: "Ça ne peut pas être vrai !", options: ["kann", "muss", "darf", "soll"], correct: 0, explanation: "kann nicht = impossibilité." },
  { id: "g108", topic: "Modalverben", prompt: "Du _____ mehr schlafen. (conseil)", promptFr: "Tu devrais dormir davantage.", options: ["solltest", "darfst", "kannst", "musst"], correct: 0, explanation: "solltest = conseil." },
  { id: "g109", topic: "Nominalisierung", prompt: "Weil er krank ist → _____ seiner Krankheit …", promptFr: "à cause de sa maladie", options: ["Wegen", "Trotz", "Während", "Statt"], correct: 0, explanation: "weil → wegen + Gen." },
  { id: "g110", topic: "Vergleiche", prompt: "Das Hotel ist _____ vom Bahnhof entfernt.", promptFr: "L’hôtel est le plus éloigné…", options: ["am weitesten", "weiter", "weit", "weitesten"], correct: 0, explanation: "Superlatif adverbial : am weitesten." },

  // Lot dense — structures B2 examens
  { id: "g111", topic: "Konjunktiv II", prompt: "Wenn ich dich _____, würde ich früher kommen.", promptFr: "Si j’étais toi…", options: ["wäre", "bin", "war", "sein"], correct: 0, explanation: "Irréel : wäre." },
  { id: "g112", topic: "Konjunktiv II", prompt: "_____ du so freundlich, mir zu helfen?", promptFr: "Serais-tu assez gentil pour…", options: ["Wärst", "Bist", "Warst", "Wirst"], correct: 0, explanation: "Formule de politesse : Wärst du so freundlich…?" },
  { id: "g113", topic: "Konjunktiv II", prompt: "Ohne deine Hilfe _____ ich das nicht geschafft.", promptFr: "Sans ton aide, je n’aurais pas réussi.", options: ["hätte", "habe", "hatte", "würde"], correct: 0, explanation: "Irréel passé : hätte + Partizip II." },
  { id: "g114", topic: "Konjunktiv II", prompt: "Ich _____ lieber zu Hause geblieben.", promptFr: "J’aurais préféré rester à la maison.", options: ["wäre", "bin", "wurde", "werde"], correct: 0, explanation: "bleiben → wäre + geblieben." },
  { id: "g115", topic: "Passiv", prompt: "Der Termin _____ auf nächsten Montag verschoben.", promptFr: "Le rendez-vous a été reporté…", options: ["wurde", "wird", "ist", "war"], correct: 0, explanation: "Passif passé : wurde + Partizip II." },
  { id: "g116", topic: "Passiv", prompt: "Die Regeln _____ strikt eingehalten _____ müssen.", promptFr: "Les règles doivent être strictement respectées.", options: ["müssen … werden", "werden … müssen", "sind … worden", "wurden … müssen"], correct: 0, explanation: "müssen eingehalten werden." },
  { id: "g117", topic: "Passiv", prompt: "Im Labor _____ gerade experimentiert.", promptFr: "On est en train d’expérimenter au labo.", options: ["wird", "wurde", "ist", "hat"], correct: 0, explanation: "Passif impersonnel présent." },
  { id: "g118", topic: "Passiv", prompt: "Das Formular muss noch _____ werden.", promptFr: "Le formulaire doit encore être rempli.", options: ["ausgefüllt", "ausfüllen", "ausfüllt", "ausfüllte"], correct: 0, explanation: "Modal + Passiv : muss ausgefüllt werden." },
  { id: "g119", topic: "Relativsätze", prompt: "Das ist der Freund, _____ ich gestern getroffen habe.", promptFr: "C’est l’ami que j’ai rencontré hier.", options: ["den", "dem", "dessen", "denen"], correct: 0, explanation: "Akkusativ masculin → den." },
  { id: "g120", topic: "Relativsätze", prompt: "Die Stadt, in _____ ich wohne, ist groß.", promptFr: "La ville où j’habite…", options: ["der", "die", "dem", "denen"], correct: 0, explanation: "in + Dat. féminin → in der." },
  { id: "g121", topic: "Relativsätze", prompt: "Die Leute, mit _____ ich arbeite, sind nett.", promptFr: "Les gens avec qui je travaille…", options: ["denen", "deren", "dem", "den"], correct: 0, explanation: "mit + Dat. pluriel → denen." },
  { id: "g122", topic: "Relativsätze", prompt: "Das Kind, _____ Eltern verreist sind, bleibt bei der Oma.", promptFr: "L’enfant dont les parents…", options: ["dessen", "deren", "denen", "dem"], correct: 0, explanation: "Possession neutre/masculin → dessen." },
  { id: "g123", topic: "Nebensätze", prompt: "Ich lerne Deutsch, _____ ich in Deutschland studieren kann.", promptFr: "J’apprends l’allemand afin de…", options: ["damit", "weil", "obwohl", "falls"], correct: 0, explanation: "damit = but (sujets différents possibles)." },
  { id: "g124", topic: "Nebensätze", prompt: "_____ er müde war, hat er weitergearbeitet.", promptFr: "Bien qu’il fût fatigué…", options: ["Obwohl", "Weil", "Damit", "Seit"], correct: 0, explanation: "obwohl = bien que." },
  { id: "g125", topic: "Nebensätze", prompt: "Ruf an, _____ du angekommen bist.", promptFr: "Appelle dès que tu es arrivé.", options: ["sobald", "während", "obwohl", "ohne dass"], correct: 0, explanation: "sobald = dès que." },
  { id: "g126", topic: "Nebensätze", prompt: "Er geht weg, _____ sich zu verabschieden.", promptFr: "Il part sans dire au revoir.", options: ["ohne", "statt", "um", "durch"], correct: 0, explanation: "ohne zu + Infinitiv." },
  { id: "g127", topic: "Präpositionen", prompt: "Ich warte _____ den Bus.", promptFr: "J’attends le bus.", options: ["auf", "an", "für", "über"], correct: 0, explanation: "warten auf + Akk." },
  { id: "g128", topic: "Präpositionen", prompt: "Sie interessiert sich _____ Kunst.", promptFr: "Elle s’intéresse à l’art.", options: ["für", "an", "über", "auf"], correct: 0, explanation: "sich interessieren für + Akk." },
  { id: "g129", topic: "Präpositionen", prompt: "Er ärgert sich _____ den Lärm.", promptFr: "Il s’énerve à cause du bruit.", options: ["über", "auf", "an", "für"], correct: 0, explanation: "sich ärgern über + Akk." },
  { id: "g130", topic: "Präpositionen", prompt: "Wir sprechen _____ das Projekt.", promptFr: "Nous parlons du projet.", options: ["über", "von", "an", "auf"], correct: 0, explanation: "sprechen über = parler de (sujet)." },
  { id: "g131", topic: "Nominalisierung", prompt: "Weil es regnet → _____ des Regens …", promptFr: "à cause de la pluie", options: ["Wegen", "Trotz", "Während", "Statt"], correct: 0, explanation: "weil → wegen + Gen." },
  { id: "g132", topic: "Nominalisierung", prompt: "Obwohl es kalt ist → _____ der Kälte …", promptFr: "malgré le froid", options: ["Trotz", "Wegen", "Statt", "Durch"], correct: 0, explanation: "obwohl → trotz + Gen." },
  { id: "g133", topic: "Nominalisierung", prompt: "Bevor er geht → _____ seines Gehens …", promptFr: "avant son départ", options: ["Vor", "Nach", "Bei", "Mit"], correct: 0, explanation: "bevor → vor + Dat." },
  { id: "g134", topic: "Konnektoren", prompt: "Ich bin müde. _____, gehe ich noch joggen.", promptFr: "Je suis fatigué. Pourtant…", options: ["Trotzdem", "Deshalb", "Denn", "Weil"], correct: 0, explanation: "trotzdem = pourtant." },
  { id: "g135", topic: "Konnektoren", prompt: "Es regnet. _____, bleibe ich zu Hause.", promptFr: "Il pleut. C’est pourquoi…", options: ["Deshalb", "Obwohl", "Trotzdem", "Sondern"], correct: 0, explanation: "deshalb = c’est pourquoi." },
  { id: "g136", topic: "Konnektoren", prompt: "Nicht nur die Grammatik, _____ auch das Hören ist wichtig.", promptFr: "Non seulement… mais aussi…", options: ["sondern", "aber", "denn", "oder"], correct: 0, explanation: "nicht nur … sondern auch." },
  { id: "g137", topic: "Tempora", prompt: "Gestern _____ ich den ganzen Tag gelernt.", promptFr: "Hier j’ai appris toute la journée.", options: ["habe", "bin", "werde", "wurde"], correct: 0, explanation: "Perfekt : habe + gelernt." },
  { id: "g138", topic: "Tempora", prompt: "Als Kind _____ ich oft Fußball.", promptFr: "Enfant, je jouais souvent au foot.", options: ["spielte", "habe gespielt", "spiele", "werde spielen"], correct: 0, explanation: "Präteritum narratif / habitude passée." },
  { id: "g139", topic: "Tempora", prompt: "Bis du kommst, _____ ich den Text gelesen _____.", promptFr: "Quand tu arriveras, j’aurai lu le texte.", options: ["werde … haben", "habe … werden", "bin … geworden", "wurde … haben"], correct: 0, explanation: "Futur II : werde + Partizip + haben." },
  { id: "g140", topic: "Artikel & Kasus", prompt: "Ich helfe _____ Freund.", promptFr: "J’aide mon ami.", options: ["dem", "den", "des", "der"], correct: 0, explanation: "helfen + Datif → dem Freund." },
  { id: "g141", topic: "Artikel & Kasus", prompt: "Sie gibt _____ Kind ein Buch.", promptFr: "Elle donne un livre à l’enfant.", options: ["dem", "den", "das", "des"], correct: 0, explanation: "geben + Dat. (à qui) → dem Kind." },
  { id: "g142", topic: "Artikel & Kasus", prompt: "Trotz _____ Regen gehen wir spazieren.", promptFr: "Malgré la pluie…", options: ["des Regens", "dem Regen", "den Regen", "der Regen"], correct: 0, explanation: "trotz + Gen. → des Regens." },
  { id: "g143", topic: "Modalverben", prompt: "Er _____ gestern den ganzen Abend gearbeitet haben. (hypothèse)", promptFr: "Il a dû travailler…", options: ["muss", "darf", "will", "soll"], correct: 0, explanation: "muss + Perfektinfinitiv = forte hypothèse." },
  { id: "g144", topic: "Modalverben", prompt: "Man _____ hier nicht parken.", promptFr: "On n’a pas le droit de se garer ici.", options: ["darf", "muss", "kann", "soll"], correct: 0, explanation: "nicht dürfen = interdiction." },
  { id: "g145", topic: "Modalverben", prompt: "Laut Zeugen _____ der Unfall hier passiert sein.", promptFr: "Selon les témoins, l’accident aurait eu lieu ici.", options: ["soll", "will", "darf", "mag"], correct: 0, explanation: "soll = on dit que / ouï-dire." },
  { id: "g146", topic: "Partizipien", prompt: "Die _____ Frage war schwierig. (stellen)", promptFr: "La question posée…", options: ["gestellte", "stellende", "gestellten", "stellen"], correct: 0, explanation: "Partizip II attributif." },
  { id: "g147", topic: "Partizipien", prompt: "Der _____ Mann ist mein Nachbar. (lesen)", promptFr: "L’homme qui lit…", options: ["lesende", "gelesene", "lesenden", "gelesen"], correct: 0, explanation: "Partizip I : lesende." },
  { id: "g148", topic: "Vergleiche", prompt: "Heute ist es _____ als gestern.", promptFr: "Aujourd’hui il fait plus froid…", options: ["kälter", "am kältesten", "kalt", "kältesten"], correct: 0, explanation: "Comparatif : kälter." },
  { id: "g149", topic: "Vergleiche", prompt: "Von allen Aufgaben war das _____.", promptFr: "De tous les exercices, c’était le plus dur.", options: ["das Schwierigste", "schwieriger", "schwierig", "am schwieriger"], correct: 0, explanation: "Superlatif nominalisé : das Schwierigste." },
  { id: "g150", topic: "Konnektoren", prompt: "_____ ich müde bin, bin ich trotzdem zufrieden.", promptFr: "Même si je suis fatigué, je suis content.", options: ["Obwohl", "Weil", "Damit", "Seit"], correct: 0, explanation: "obwohl = bien que / même si." },

];
