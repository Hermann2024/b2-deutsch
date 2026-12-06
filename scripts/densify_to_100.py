#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Append Lesen/Hören/Schreiben/Sprechen items up to 100 each."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data"


def esc_tpl(s: str) -> str:
    return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")


def count_ids(path: Path, prefix: str) -> int:
    text = path.read_text(encoding="utf-8")
    return len(re.findall(rf'^\s+id: "{prefix}\d+",', text, re.M))


def append_before_end(path: Path, extra: str) -> None:
    text = path.read_text(encoding="utf-8")
    idx = text.rfind("];")
    if idx < 0:
        raise SystemExit(f"No array end in {path}")
    path.write_text(text[:idx] + "\n" + extra.rstrip() + "\n" + text[idx:], encoding="utf-8")


def j(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


# --- Reading topics (70) ---
READING = [
    ("Carsharing in Kleinstädten", "Carsharing lohnt sich nicht nur in Metropolen. Auch kleinere Städte testen Stationen an Bahnhöfen. Weniger Zweitwagen entlasten Parkplätze. Kritiker bemängeln unzuverlässige Verfügbarkeit. Erfolgreiche Modelle kombinieren Carsharing mit gutem ÖPNV. Ohne Kundenservice bleibt das Angebot ungenutzt. Städte sollten Pilotphasen ehrlich auswerten."),
    ("Studium und Nebenjob", "Viele Studierende brauchen Nebenjobs für Miete und Leben. Das fördert Selbstständigkeit, kann Prüfungen gefährden. Unis bieten teils flexible Pläne. Arbeitgeber mit Rücksicht auf Prüfungen halten Personal länger. Ein realistischer Wochenplan hilft mehr als Durchackern. Bei Überforderung früh Hilfe suchen."),
    ("Plastiksteuer und Verbraucher", "Einige Länder belasten Einwegplastik mit Abgaben. Ziel ist weniger Müll und mehr Mehrweg. Händler geben Kosten oft weiter. Umweltverbände fordern bessere Sammelsysteme. Ohne Infrastruktur bleibt die Steuer symbolisch. Transparenz und Mehrwegoptionen erhöhen Akzeptanz. Langfristig zählt messbar weniger Plastik."),
    ("Remote-Work und Isolation", "Homeoffice spart Pendelzeit, kann Isolation verstärken. Teams mit Ritualen und Präsenztreffen berichten bessere Stimmung. Führung muss Erreichbarkeit klar regeln. Nicht jeder Wohnraum eignet sich. Hybride Modelle bleiben populär. Einsamkeit sollte man ansprechen."),
    ("Lebensmittelverschwendung", "In Haushalten und Handel landen Tonnen essbarer Lebensmittel im Müll. Apps gegen Verschwendung helfen, reichen aber nicht allein. Klare Haltbarkeit und Planung senken Verluste. Dynamische Preise vor Ladenschluss werden getestet. Bildung in Schulen ändert Gewohnheiten. Rettungsangebote dürfen nicht stigmatisieren."),
    ("Fahrradinfrastruktur", "Sichere Radwege erhöhen den Radanteil messbar. Lücken und zugeparkte Spuren schrecken ab. Städte mit entschärften Kreuzungen gewinnen Nutzer. Autofahrer fürchten Staus. Gut geplante Netze können den Fluss verbessern. Beteiligung der Anwohner erhöht Akzeptanz."),
    ("Pflegenotstand", "In der Pflege fehlen Fachkräfte. Schlechte Bezahlung und Schichten treiben Menschen weg. Ausbildungsoffensiven und bessere Schlüssel werden gefordert. Technik ersetzt keine Zuwendung. Angehörige stemmen unbezahlte Arbeit. Ohne Aufwertung bleibt der Mangel strukturell."),
    ("Streaming und Kultur", "Streaming macht Filme jederzeit verfügbar. Kinos und kleinere Produktionen leiden unter Marktmacht. Algorithmen verstärken Filterblasen. Manche kehren zu begrenzten Abos zurück. Kulturpolitik diskutiert Förderregeln. Vielfalt braucht Sichtbarkeit."),
    ("Wasserknappheit", "Dürreperioden belasten Landwirtschaft und Trinkwasser. Kommunen rufen zum Sparen auf. Industrie stellt auf Kreislauf um. Konflikte um Wasserrechte nehmen zu. Technik allein reicht ohne Verhaltensänderung. Frühwarnsysteme müssen langfristig geplant werden."),
    ("Barrierefreie Apps", "Viele Apps ignorieren Screenreader und Kontraste. Das schließt Menschen aus. Gute Barrierefreiheit hilft auch Älteren. Teams brauchen Tests mit Betroffenen. Inklusion von Anfang an ist günstiger als Nachrüstung."),
    ("Schüleraustausch", "Austausch fördert Sprache und Interkulturalität. Kosten und Bürokratie schrecken ab. Stipendien senken Hürden. Nach der Rückkehr fehlt oft Weiterbetreuung. Schulen sollten Austausch einbinden. Begegnung bleibt wirkungsvoller als reines Online-Lernen."),
    ("Stadtgrün und Hitze", "Hitzewellen machen dicht bebaute Viertel gefährlich. Bäume und Parks kühlen. Grün konkurriert mit Wohnungsbau. Bürgerinitiativen pflanzen Bäume. Städte brauchen Hitzeaktionspläne. Grün ist Infrastruktur, kein Luxus."),
    ("Kredit und Jugend", "Junge Erwachsene geraten leichter in Konsumschulden. Finanzbildung kommt oft zu spät. Transparente Zinsen helfen. Aggressive Werbung trägt Mitverantwortung. Notgroschen und Budget schützen besser als Impulskäufe."),
    ("Museen digital", "Virtuelle Rundgänge erweitern Zugang. Vor Ort bleiben Originale unersetzlich. Digitalisierte Sammlungen dienen Forschung. Kleine Häuser brauchen Förderung. Hybridangebote gewinnen Zielgruppen. Technik soll Kuratoren unterstützen, nicht ersetzen."),
    ("Arbeitsweg und Gesundheit", "Lange Pendelzeiten korrelieren mit Stress. Flexible Orte und Jobtickets mildern. Aktives Pendeln hilft der Gesundheit. Unternehmen können Anreize setzen. Stadtplanung und Arbeitgeberpolitik gehören zusammen."),
    ("Mehrsprachigkeit im Job", "Sprachkenntnisse öffnen Türen. Muttersprachler ohne Zertifikat werden manchmal übersehen. Firmen mit Kursen erhöhen Bindung. Alltagsdeutsch zählt oft mehr als akademisches Vokabular. Mehrsprachigkeit ist Kompetenz, kein Defizit."),
    ("Reparaturcafés", "Ehrenamtliche reparieren mit Besuchern Alltagsgeräte. Das spart Geld und Müll. Ersatzteile bleiben Hürden. Das Recht auf Reparatur wird diskutiert. Solche Orte schaffen Miteinander. Skalierung braucht Räume und Freiwillige."),
    ("Online-Unterricht Nachteile", "Digitaler Unterricht erreicht Remote-Lernende, schwächt manchmal Konzentration. Technische Ungleichheit verstärkt Unterschiede. Lehrkräfte brauchen Didaktik-Weiterbildung. Blended Learning gilt oft als Kompromiss. Feedback entscheidet über Qualität."),
    ("Stadttauben und Hygiene", "Füttern führt zu Verschmutzung und Konflikten. Verbote allein ändern wenig. Tierschutz und Sauberkeit müssen zusammen gedacht werden. Kommunen setzen auf Management. Bürgerbeteiligung reduziert Widerstand."),
    ("Freiwilliges Soziales Jahr", "Ein FSJ orientiert beruflich und stärkt Kompetenzen. Die Vergütung ist niedrig. Träger müssen Supervision sichern. Für manche ist es Sinn, für andere Belastung. Bessere Anerkennung erhöht Attraktivität."),
    ("Lärmschutz Wohnen", "Straßen- und Fluglärm belasten Schlaf. Schallschutzfenster helfen begrenzt. Bauvorschriften sind umstritten. Mieter in belasteten Lagen zahlen trotzdem viel. Lärmkarten unterstützen Wohnentscheidungen."),
    ("Bibliotheken der Zukunft", "Bibliotheken sind Lernorte und WLAN-Inseln. Maker-Spaces wachsen. Finanzierung ist ungleich. Digitale Lizenzen sind teuer. Offene Treffpunkte ohne Konsumzwang bleiben wertvoll."),
    ("Saisonarbeit Rechte", "Saisonkräfte sichern Ernten und Tourismus. Unklare Verträge kommen vor. Kontrollen verbessern Schutz. Preise spiegeln selten Bedingungen. Faire Zertifizierungen brauchen Durchsetzung."),
    ("E-Scooter Regeln", "E-Scooter helfen auf kurzen Wegen, liegen oft im Weg. Helmpflicht und Parkzonen werden diskutiert. Anbieter und Städte teilen Verantwortung. Klare Regeln plus Durchsetzung wirken."),
    ("Mentale Gesundheit Ausbildung", "Azubis und Studierende berichten Leistungsdruck. Beratungsstellen sind überlastet. Prävention sollte niedrigschwellig sein. Peersupport hilft. Schweigen aus Scham verzögert Hilfe."),
    ("Regionalprodukte Labels", "Labels sollen Orientierung geben, verwirren aber oft. Uneinheitliche Kriterien schwächen Vertrauen. Kurze Lieferketten stützen Klima und Region. Preis bleibt Hürde. Klare Kennzeichnung schlägt Marketing."),
    ("Notstrom und Krisen", "Stromausfälle zeigen digitale Abhängigkeiten. Vorräte und analoge Alternativen machen robust. Kommunen üben Krisenkommunikation. Vorbereitung hilft mehr als Panik. Nachbarschaftshilfe zählt in den ersten Stunden."),
    ("Fitnessstudio vs Outdoor", "Studios bieten Geräte, Outdoor kostet weniger. Wetter und Motivation entscheiden. Hybridmodelle boomen. Verletzungsprävention bleibt wichtig. Spaß und Routine schlagen Perfektionismus."),
    ("Paketdienste Städte", "Lieferverkehr belastet Innenstädte. Mikro-Depots und Lastenräder gelten als Alternativen. Kunden erwarten Tempo. Gebündelte Fenster könnten Emissionen senken. Ohne Verhaltensänderung bleibt Druck hoch."),
    ("Stimme in Meetings", "In hybriden Meetings kommen Remote-Teilnehmer zu kurz. Moderation und Redelisten helfen. Chatfragen sichtbar machen erhöht Teilhabe. Gute Meetingkultur ist lernbar."),
    ("Altwerden in der Stadt", "Barrierefreie Wohnungen und ÖPNV ermöglichen längeres Wohnen zu Hause. Einsamkeit steigt ohne Angebote. Quartiersarbeit setzt Impulse. Pflege und Wohnen müssen zusammen geplant werden."),
    ("Schulessen Qualität", "Gesundes Schulessen beeinflusst Konzentration. Budgets begrenzen Qualität. Partizipation erhöht Akzeptanz. Regional kochen braucht Küchen und Zeit. Bildung und Essen gehören zusammen."),
    ("Datenspenden Forschung", "Gesundheitsdaten beschleunigen Forschung, werfen Datenschutzfragen auf. Einwilligung muss verständlich sein. Intransparente Nutzung zerstört Vertrauen. Bürgerdialoge können Regeln legitimieren."),
    ("Nachtzüge Europa", "Nachtzüge sind klimafreundliche Flugalternativen. Komfort und Preis entscheiden. Investitionen sind teuer. Buchung muss einfacher werden. Für Familien zählen Preis und Sicherheit."),
    ("Handwerk Nachwuchs", "Handwerk sucht Azubis, akademische Wege gelten oft als höher. Imagekampagnen reichen nicht. Moderne Technik macht Berufe attraktiv. Gesellschaft braucht Studium und Handwerk."),
    ("Mikroplastik Textilien", "Mikroplastik findet sich in Meeren und Organismen. Quellen sind Reifen, Textilien, Kosmetik. Filter helfen begrenzt. Vorsorge spricht für Reduktion trotz Unsicherheiten."),
    ("Coworking auf dem Land", "Coworking hält Fachkräfte in der Region. Schnelles Internet ist Voraussetzung. Gemeinschaft senkt Einsamkeit. Förderungen starten oft, Nutzerzahlen müssen tragen."),
    ("Ticketpreise Kultur", "Hohe Preise schließen Gruppen aus. Sozialtarife öffnen Häuser. Institutionen brauchen Einnahmen. Sponsoring darf Inhalte nicht dominieren. Kulturfinanzierung bleibt umstritten."),
    ("Algorithmen Bewerbung", "Automatisierte Vorsortierung spart Zeit, kann Biases verstärken. Intransparente Kriterien erschweren Widerspruch. Audits und menschliche Endkontrolle werden gefordert. Technik braucht Leitplanken."),
    ("Hochwasser Vorsorge", "Nach Hochwasser steigen Versicherungen. Renaturierte Auen senken Risiken. Mobile Schutzsysteme helfen kurzfristig. Infos müssen alle erreichen. Wiederaufbau sollte resilienter sein."),
    ("Sprachcafés Integration", "Sprachcafés bieten Üben ohne Notendruck. Ehrenamtliche moderieren Alltagsthemen. Regelmäßigkeit schafft Fortschritt. Finanzierung ist oft unsicher. Formate ergänzen formale Kurse."),
    ("Büro ohne Schreibtisch", "Desksharing spart Fläche, erzeugt Stress um Plätze. Buchungssysteme und Rückzugsorte sind nötig. Nicht jede Tätigkeit passt. Evaluation mit Beschäftigten verhindert Fehlplanung."),
    ("Fair Fashion Preise", "Faire Mode kostet mehr wegen Löhnen und Materialien. Transparenz bleibt lückenhaft. Second Hand verlängert Nutzung. Schnäppchenkultur widerspricht Nachhaltigkeit. Bildung schlägt Moralpredigt."),
    ("Impfungen Aufklärung", "Aufklärung braucht verständliche Sprache. Falschinfos verbreiten sich schnell. Niedrigschwellige Angebote erhöhen Quoten. Zwang polarisiert. Dialog wirkt nachhaltiger als Belehrung."),
    ("Stadtbienenvölker", "Dachbienen boomen, helfen Artenvielfalt nur begrenzt. Wildbienen brauchen Lebensräume. Pestizidreduktion und Blühflächen zählen mehr. Symbolpolitik ersetzt keine Biodiversitätsstrategie."),
    ("Elternzeit Väter", "Mehr Väter nehmen Elternzeit, oft kürzer. Betriebskultur beeinflusst Entscheidungen. Frühe Beteiligung stärkt Bindung. Vorbilder verändern Normen. Flexibilität ist nötig."),
    ("Podcast Lernen", "Podcasts ermöglichen Lernen unterwegs. Ohne Notizen bleibt der Effekt begrenzt. Transkripte helfen. Qualität schwankt. Aktives Zusammenfassen steigert Nutzen."),
    ("Mülltonnen Regeln", "Falsch befüllte Tonnen erhöhen Kosten. Beschriftung und Feedback helfen. Mehrsprachige Infos erreichen mehr. Sanktionen ohne Aufklärung erzeugen Widerstand."),
    ("Open-Source Bildung", "Freie Ressourcen senken Kosten. Qualitätssicherung ist Herausforderung. Lehrkräfte brauchen Zeit. Öffentliche Förderung kann Plattformen sichern."),
    ("Tourismus Overtourism", "Beliebte Städte leiden unter Überfüllung. Touristensteuern werden erprobt. Anwohner fordern Schutz. Alternative Ziele entlasten Hotspots. Nachhaltigkeit braucht Limits."),
    ("Robotik Pflegeheim", "Roboter erinnern an Medikamente. Akzeptanz hängt von Würde ab. Entlastung ist möglich, Beziehung bleibt menschlich. Einführung braucht Schulung und Mitbestimmung."),
    ("Campus Sicherheit", "Beleuchtung und Awareness erhöhen Sicherheit. Überwachung allein reicht nicht. Peer-Begleitung hilft. Transparenz baut Vertrauen. Prävention schlägt Symbolpolitik."),
    ("Lebensmittel Lieferketten", "Globale Ketten machen Vielfalt und Störungen sichtbar. Regionale Alternativen erhöhen Resilienz. Diversifizierung gilt als Lehre. Kooperation zählt."),
    ("Smartphone Kinder Alter", "Einstiegsalter sinkt. Experten raten zu Begleitung. Schul- und Familienregeln sollten passen. Offene Gespräche wirken besser als heimliche Verbote."),
    ("Wärmepumpen Umbau", "Wärmepumpen sind Schlüssel zur Heizwende. Kosten und Fachkräftemangel bremsen. Förderungen sind komplex. Beratung vor dem Kauf verhindert Fehlinvestitionen."),
    ("Studentenwohnheime", "Plätze sind knapp. Private Anbieter sind teurer. Gemeinschaftsflächen fördern Integration. Mehr öffentlicher Wohnraum entlastet den Markt."),
    ("Klimaklagen Jugend", "Junge Kläger bringen Staaten vor Gericht. Gerichte setzen teils strengere Pflichten. Umsetzung bleibt zäh. Recht ersetzt keine Mehrheiten."),
    ("Übersetzungsapps Alltag", "Apps erleichtern Behördenbesuche. Fehler bei Fachbegriffen sind riskant. Dolmetscher bleiben in sensiblen Fällen nötig. Tools ersetzen keine Lernmotivation."),
    ("Betriebsräte Start-ups", "In Start-ups ist Mitbestimmung oft schwach. Betriebsräte können Konflikte kanalisieren. Wissensaufbau zu Arbeitsrecht hilft. Frühe Beteiligung verhindert Eskalation."),
    ("Stadtstrand Projekte", "Temporäre Strände schaffen Freiräume, kritisieren Privatisierung. Lärm belastet Anwohner. Gute Projekte laden inklusiv ein. Evaluation sollte soziale Mischung messen."),
    ("Anti-Diskriminierung Job", "Anonyme Bewerbungen sollen Vorurteile reduzieren. Ohne Kulturwandel ist Wirkung begrenzt. Schulungen und Beschwerdewege zählen. Messbare Ziele sind entscheidend."),
    ("Regenwasser nutzen", "Zisternen und grüne Dächer entlasten Kanalisation. Bauordnungen können Anreize setzen. Wartung wird unterschätzt. Kombination mit Entsiegelung wirkt am besten."),
    ("Lernräume Bahnhof", "Bahnhöfe bieten Lern-Ecken für Pendler. Lärm ist Herausforderung. Kooperation mit Bibliotheken hebt Qualität. Erfolg braucht ruhige Zonen und WLAN."),
    ("Fleischersatz Akzeptanz", "Pflanzenbasierte Alternativen wachsen. Geschmack und Preis entscheiden. Landwirte fürchten Verluste. Transparente Kennzeichnung hilft. Vielfalt statt Dogma."),
    ("Whistleblowing Schutz", "Hinweisgeber riskieren Karrieren. Schutzgesetze verbessern die Lage. Interne Kanäle müssen vertrauenswürdig sein. Frühe Korrektur nutzt der Gesellschaft."),
    ("Freizeitparks Nachhaltigkeit", "Parks investieren in Ökostrom, bleiben energieintensiv. Anreise per Auto dominiert. Kombitickets setzen Anreize. Glaubwürdigkeit braucht messbare Ziele."),
    ("Nachbarschaftsmediation", "Mediation entschärft Konflikte um Lärm und Müll. Freiwilligkeit ist zentral. Frühe Gespräche sind günstiger als Gerichte. Viele Konflikte sind vermittelbar."),
    ("Zeitungen Lokal", "Lokalzeitungen verlieren Abos. Nähe zur Kommune bleibt demokratisch wichtig. Gemeinnützige Modelle werden erprobt. Ohne Lokalmedien sinkt Kontrolle."),
    ("Sportvereine Inklusion", "Vereine öffnen sich für mehr Gruppen. Trainer brauchen Fortbildung. Barrieren sind oft organisatorisch. Inklusion ist Prozess, kein Event."),
    ("Cloud Ausfälle", "Abhängigkeit von wenigen Anbietern macht Ausfälle spürbar. Backups fehlen oft. Diversifizierung erhöht Resilienz. Digitale Souveränität betrifft auch KMU."),
]

LISTEN = [
    ("Bahnstreik Info", "Info grève train", "Durchsage", "Achtung Reisende: Aufgrund eines Warnstreiks fallen heute zwischen 10 und 14 Uhr mehrere Regionalzüge aus. Bitte nutzen Sie die Ersatzbusse ab Gleis 1. Fernverkehr rollt mit etwa 20 Minuten Verspätung. Aktuelle Verbindungen finden Sie in der App oder am Schalter."),
    ("Arzt Termin verschieben", "Report RDV médecin", "Dialog", "Patient: Guten Tag, ich muss meinen Termin am Donnerstag verschieben, ich habe Grippe.\nPraxis: Passt Ihnen Montag um 9:30?\nPatient: Ja. Brauche ich ein neues Rezept für mein Asthmaspray?\nPraxis: Bringen Sie die Packung mit. Kommen Sie bitte 10 Minuten früher."),
    ("Supermarkt Durchsage", "Annonce supermarché", "Durchsage", "Liebe Kunden, in Gang 3 gibt es Obst zum Aktionspreis. Die Käsetheke schließt heute um 19 Uhr. Pfandflaschen bitte am Automaten am Eingang. Unser Personal hilft bei schweren Einkäufen bis zum Parkplatz."),
    ("IT Helpdesk", "Support informatique", "Dialog", "Mitarbeiter: Mein Laptop startet seit heute früh nicht richtig.\nSupport: Haben Sie Updates installiert?\nMitarbeiter: Ja, gestern Abend.\nSupport: Starten Sie im abgesicherten Modus und notieren Sie die Meldung. Anleitung per Mail. Sonst Gerät bis 16 Uhr in Raum 2.12."),
    ("Fitnessstudio Abo", "Abonnement salle", "Dialog", "Beraterin: Das Flex-Abo kostet 39 Euro, Pause möglich ab dem zweiten Monat.\nKunde: Sind Handtücher inklusive?\nBeraterin: Nein, Verleih für 1 Euro. Einführungstraining gratis in der ersten Woche.\nKunde: Kann ich heute starten?\nBeraterin: Ja, nach den Gesundheitsfragen."),
    ("Hotel Check-in", "Check-in hôtel", "Dialog", "Rezeption: Zimmer 412, Frühstück 6:30 bis 10. WLAN-Passwort liegt auf dem Tisch.\nGast: Parkplatz?\nRezeption: 12 Euro pro Nacht in der Tiefgarage. Sauna bis 21 Uhr.\nGast: Wecken um 6:45?\nRezeption: Ich notiere das."),
    ("Uni Einschreibung", "Inscription univ.", "Dialog", "Student: Ich möchte mich für den Sprachkurs B2 nachträglich anmelden.\nSekretariat: Plätze sind knapp. Einstufungstest?\nStudent: Ja, 68 Punkte.\nSekretariat: Warteliste Kurs C. Bestätigung bis Freitag. Gebühr 120 Euro bei Zusage."),
    ("Wetter Warnung Stadt", "Alerte météo ville", "Durchsage", "Die Stadt warnt vor Glätte ab Mitternacht. Bitte Tempo reduzieren und ÖPNV nutzen. Stadtbusse im 20-Minuten-Takt. Schulen bleiben geöffnet. Infos unter stadt.de/wetter."),
    ("Friseur Termin", "RDV coiffeur", "Dialog", "Kundin: Haben Sie morgen früh Schnitt und Farbe?\nFriseur: Um 8:30 frei, Dauer ca. 90 Minuten.\nKundin: Passt. Ich bringe ein Foto.\nFriseur: Absagen bis 18 Uhr heute, sonst Gebühr."),
    ("Polizei Fahrrad", "Police vélo", "Dialog", "Polizist: Ihr Licht geht nicht. Normal 20 Euro, heute ein Hinweis wenn Sie es reparieren.\nFahrer: Ich fahre zur Werkstatt.\nPolizist: Helm empfohlen, keine Pflicht für Erwachsene."),
    ("Mensa Menüänderung", "Changement menu", "Durchsage", "In der Mensa entfällt das Fischmenü. Stattdessen Gemüsecurry mit Reis. Allergene an der Theke. Online-Vorbesteller erhalten Gutschrift in der App innerhalb von 24 Stunden."),
    ("Vermieter Reparatur", "Réparation proprio", "Dialog", "Mieter: Der Boiler liefert nur kaltes Wasser seit gestern.\nVermieter: Techniker morgen zwischen 10 und 12. Sind Sie da?\nMieter: Ja. Versicherung?\nVermieter: Zuerst Ursache klären. Sicherungskasten zugänglich lassen."),
    ("Flughafen Gate", "Porte aéroport", "Durchsage", "Flug LH401 nach Berlin: Gate wechselt von A12 auf A18. Boarding in 15 Minuten. Familien und mobilitätseingeschränkte Personen zuerst. Bordkarte und Ausweis bereithalten."),
    ("Nachhilfe Absprache", "Cours de soutien", "Dialog", "Lehrerin: Donnerstags 17 Uhr Grammatik, samstags Hörverstehen online.\nSchüler: Schicht — verschieben möglich?\nLehrerin: 24 Stunden vorher Bescheid. Materialien in der Cloud."),
    ("Stadtbücherei Lesung", "Lecture bibliothèque", "Monolog", "Freitag 19 Uhr liest Mira Kell aus ihrem Roman. Eintritt frei, Anmeldung in der App. Restkarten ab 18:30. Danach Signierstunde im Café. Keine Kinderbetreuung."),
    ("Versicherung Schaden", "Sinistre assurance", "Dialog", "Kunde: Handy-Display kaputt, ich habe Geräteversicherung.\nAgentin: Fotos und Rechnung in fünf Tagen. Selbstbeteiligung 50 Euro.\nKunde: Prüfdauer?\nAgentin: Etwa sieben Werktage, dann SMS."),
    ("Bus Verspätung", "Retard bus", "Durchsage", "Linie 8 Richtung Hauptbahnhof hat 12 Minuten Verspätung wegen Unfall. Alternative: Linie 3 bis Marktplatz umsteigen. Zeitkarten ohne Aufpreis im Ersatzverkehr."),
    ("Praktikum Zeugnis", "Attestation stage", "Dialog", "Praktikantin: Wann bekomme ich mein Zeugnis?\nChefin: Entwurf bis Mittwoch, Korrekturen möglich.\nPraktikantin: Stempel und Original?\nChefin: Abholung Freitag oder Scan am selben Tag."),
    ("Konzert Einlass", "Entrée concert", "Durchsage", "Einlass 19 Uhr, Beginn 20 Uhr. Taschen größer als DIN A4 an die Garderobe, 2 Euro. Keine Getränke von außen. Notausgänge sind ausgeschildert."),
    ("Steuerberatung Termin", "RDV impôts", "Dialog", "Berater: Ich brauche Lohnsteuerbescheinigung und Mietvertrag.\nKlient: Digital schicken?\nBerater: Ja, bis zum 10. Gespräch ca. 45 Minuten.\nKlient: Kosten?\nBerater: 180 Euro inkl. Einreichung."),
    ("Schwimmbad Regeln", "Règles piscine", "Monolog", "Bitte duschen vor dem Becken. Kinder unter 8 mit Aufsicht. Rutsche bis 18 Uhr. Ringe nur im Nichtschwimmerbereich. Fundbüro neben dem Kiosk."),
    ("Job Interview online", "Entretien en ligne", "Dialog", "HR: Video um 10, Kamera an, ruhiger Raum.\nBewerber: Präsentation teilen?\nHR: Maximal fünf Folien, dann 15 Minuten Fragen.\nBewerber: Ich teste den Link heute Abend."),
    ("Apotheken Notdienst", "Pharmacie de garde", "Durchsage", "Dienstapotheke heute Nacht: Nord-Apotheke, Schillerstraße 5, bis 8 Uhr. Rezepte mitbringen. Notfall 112. Adressen unter apotheken.de."),
    ("Umzug Helfer", "Aide déménagement", "Dialog", "Freund: Samstag ab 9 helfen? Pizza gibt’s.\nHelfer: Wie viele Kartons?\nFreund: Etwa 40 plus Sofa. Transporter bis 14 Uhr.\nHelfer: Ich bringe zwei Freunde. Parken im Hof?\nFreund: Ja."),
    ("Theater Abendkasse", "Caisse théâtre", "Dialog", "Besucher: Noch Karten für heute?\nKasse: Reihe 12 seitlich, 28 Euro. Ermäßigung mit Studierendenausweis.\nBesucher: Beginn?\nKasse: 19:30, Einlass 19:00. Pause ca. 20 Minuten."),
    ("Werkstatt Auto", "Garage auto", "Dialog", "Mechatroniker: Bremsbeläge runter, Wechsel ca. 220 Euro.\nKundin: Dauer?\nMechatroniker: Zwei Stunden. Leihwagen 15 Euro plus Führerschein.\nKundin: Bitte machen. Warten möglich?\nMechatroniker: Ja, WLAN im Warteraum."),
    ("Kindergarten Info", "Info crèche", "Monolog", "Elternabend Dienstag 18 Uhr, Gruppe Sonne. Thema Ausflüge und Allergien. Bring- und Abholzeiten pünktlich. Flohmarkt-Spenden bis Freitag. Fragen an kita@stadt.de."),
    ("Post Filiale", "Bureau de poste", "Dialog", "Kunde: Paket nach Frankreich, wie lange?\nMitarbeiter: Standard 3–5 Werktage, Express bis 48 Stunden.\nKunde: Zollpapiere?\nMitarbeiter: Unter 150 Euro meist nicht, Inhalt deklarieren."),
    ("Sportplatz Buchung", "Réservation terrain", "Dialog", "Spieler: Platz Samstag 10–11?\nVerwalter: Frei, 18 Euro. Kaution 20 Euro.\nSpieler: Flutlicht?\nVerwalter: Ab 17 Uhr plus 5 Euro. Absage bis Freitag 12 Uhr."),
    ("Campus WLAN Störung", "Panne Wi-Fi campus", "Durchsage", "Campus-WLAN heute 13–15 Uhr eingeschränkt. Gastzugang in Bibliotheken oder mobile Daten. VPN kann betroffen sein. Entschuldigung — IT-Service."),
    ("Zahnarzt Kontrolle", "Contrôle dentiste", "Dialog", "Zahnärztin: Kontrolle unauffällig, Reinigung sinnvoll.\nPatient: Kosten?\nZahnärztin: 80 Euro, Dienstag 8 Uhr frei.\nPatient: Vorher Kaffee?\nZahnärztin: Besser danach."),
    ("Marktstand Bio", "Stand bio marché", "Dialog", "Verkäufer: Äpfel regional, 3 Euro das Kilo.\nKundin: Auch Eier?\nVerkäufer: Freiland, 6er 2,80. Karte ab 5 Euro.\nKundin: Ein Kilo Äpfel und Eier."),
    ("Bahn Sitzplatz", "Place assise train", "Dialog", "Schaffner: Reservierung Wagen 3 Sitz 42. Zug stark besetzt.\nFahrgast: Anschluss Köln?\nSchaffner: Bei 10 Minuten Verspätung schaffen Sie ihn, sonst über Düsseldorf."),
    ("Coaching Termin", "Séance coaching", "Dialog", "Coach: Heute Vorstellungsgespräch üben, 50 Minuten.\nKlientin: Business-Outfit?\nCoach: Ja. Feedback mündlich und als Notiz.\nKlientin: Aufnehmen?\nCoach: Nur privat für dich."),
    ("Stadtfest Absperrung", "Festival fermeture", "Durchsage", "Wegen Stadtfest Hauptstraße Samstag und Sonntag gesperrt. Busse über Ringstraße. Anwohner mit Ausweis durch. Parkhäuser Ost und West frühzeitig nutzen."),
    ("Laptop Leihe Uni", "Prêt laptop univ.", "Dialog", "Student: Leihgerät für die Prüfung?\nBib: Gegen Ausweis, Rückgabe 18 Uhr. Keine eigenen Installationen.\nStudent: Office drauf?\nBib: Ja plus Browser. Schaden sofort melden."),
    ("Hundeschule Kurs", "Cours école canine", "Dialog", "Trainer: Welpenkurs mittwochs 17 Uhr, sechs Termine, 90 Euro.\nHalterin: Impfungen?\nTrainer: Nachweis erste Stunde. Bei Regen in der Halle.\nHalterin: Ich melde online an."),
    ("Strom Ablesung", "Relève compteur", "Durchsage", "Stadtwerke bitten um Selbstablesung bis zum 15. Foto in der App. Sonst Schätzung. Hotline 0800-123456, Mo–Fr 8–18."),
    ("Café Bestellung", "Commande café", "Dialog", "Kellner: Was darf’s sein?\nGast: Cappuccino und Apfelkuchen zum Mitnehmen.\nKellner: Mit Sahne?\nGast: Ohne. Karte?\nKellner: Ab 5 Euro. Etwa fünf Minuten."),
    ("Sicherheitsübung Büro", "Exercice sécurité", "Durchsage", "Um 11 Uhr Evakuierungsübung. Treppenhäuser nutzen, keine Aufzüge. Sammelpunkt Parkplatz Nord. Ca. 15 Minuten. Danke für Mitarbeit."),
    ("Fahrradverleih Tourist", "Location vélo", "Dialog", "Touristin: Zwei Räder für den Tag?\nVerleih: 12 Euro inkl. Schloss, Helm optional 2 Euro. Rückgabe bis 19 Uhr.\nTouristin: Radwege-Karte?\nVerleih: Kostenlos. Pfand 50 Euro oder Ausweis."),
    ("Eltern Sprechstunde", "Heure parents", "Dialog", "Lehrer: Mündlich gut, schriftlich fehlen Konnektoren.\nMutter: Hilfe zu Hause?\nLehrer: Kurze Texte und 15 Minuten Lesen täglich.\nMutter: Nächster Test?\nLehrer: In zwei Wochen, Themenblatt per Mail."),
    ("Lebensmittel Rückruf", "Rappel alimentaire", "Durchsage", "Rückruf: Joghurt FrischTag Charge 22B wegen möglicher Fremdkörper. Nicht verzehren, zurückgeben gegen Erstattung. Hotline 0800-555000."),
    ("Coworking Tagespass", "Pass coworking", "Dialog", "Gast: Tagespass inkl. WLAN und Kaffee?\nHost: 18 Euro, Meetingraum 5 Euro/Stunde. Ruhezone ab 14 Uhr.\nGast: Drucken?\nHost: 10 Cent s/w, Anmeldung mit Ausweis."),
    ("Nachtbus Info", "Bus de nuit", "Durchsage", "Nachtbus N2 ab 0:30 stündlich Hauptbahnhof bis Uni-Campus. Fahrscheine wie tagsüber. Bei Großveranstaltungen Extra-Kurse in der App. Security an Bord."),
    ("Fotograf Termin", "RDV photographe", "Dialog", "Kundin: Bewerbungsfotos, wann frei?\nFotograf: Donnerstag 16 Uhr, 45 Minuten, 60 Euro inkl. 4 Retuschen.\nKundin: Kleidung?\nFotograf: Unifarben. Bitte 5 Minuten früher."),
    ("Behörden Wartenummer", "File administration", "Dialog", "Bürger: Termin 10:20, wo Nummer ziehen?\nSachbearbeiterin: Automat links, Kategorie B. Wartezeit ca. 15 Minuten.\nBürger: Unterlage nachreichen?\nSachbearbeiterin: Innerhalb einer Woche im Portal."),
    ("Festival Camping", "Camping festival", "Monolog", "Campingöffnung Freitag 12 Uhr. Zelte Zone C, Gas max. 5 kg. Duschen 1 Euro. Keine Glasflaschen. Fundbüro neben Bühne 2. Unwetter-Ansagen beachten."),
    ("Sprachtest Ergebnis", "Résultat test langue", "Dialog", "Prüferin: Mündlich B2, Schreiben Grenze B1+/B2.\nKandidat: Was üben?\nPrüferin: Formelle E-Mails und Konnektoren. Nächster Termin in acht Wochen.\nKandidat: Schriftlich?\nPrüferin: PDF heute Abend."),
    ("Parkhaus Störung", "Panne parking", "Durchsage", "Ausfahrt Ost wegen Schrankenstörung geschlossen. Bitte Ausfahrt West. Hilfe über Notrufsäule. Gebühren stoppen nach 20 Minuten Stauung — Beleg aufbewahren."),
    ("Yoga Probetraining", "Cours essai yoga", "Dialog", "Trainerin: Probetraining 10 Euro, anrechenbar aufs Abo.\nTeilnehmer: Matte?\nTrainerin: Leihmatte da, rutschfeste Socken. Kurs 18:15–19:15.\nTeilnehmer: Knieverletzung?\nTrainerin: Sag Bescheid, Alternativen möglich."),
    ("Firmenfeier Absage", "Annulation soirée", "Durchsage", "Firmenfeier Freitag entfällt wegen Erkrankung. Neuer Termin per Kalender. Geschenke werden eingelagert. Fragen an events@firma.de."),
    ("Schneider Änderung", "Retouche couture", "Dialog", "Kundin: Hose kürzen und Bund enger?\nSchneider: 25 Euro, fertig in drei Tagen.\nKundin: Express?\nSchneider: Morgen Abend plus 10 Euro."),
    ("Museum Audioguide", "Audioguide musée", "Monolog", "Audioguides gegen Ausweis an der Kasse, 20 Stationen DE/EN/FR. Dauer ca. 70 Minuten. Bitte lautlos. Rückgabe vor dem Verlassen."),
    ("WG Putzplan", "Planning ménage coloc", "Dialog", "Mitbewohner: Küche war diese Woche deine Aufgabe.\nMitbewohnerin: Mache ich heute Abend. Bad Samstag du?\nMitbewohner: Ja. Einkauf Sonntag?\nMitbewohnerin: Liste in der App, Budget 15 Euro."),
    ("Taxi Flughafen", "Taxi aéroport", "Dialog", "Fahrer: Terminal 1? Ca. 25 Minuten, Pauschale 32 Euro.\nGast: Kurz Geldautomat?\nFahrer: Kurz ja, Meter läuft. Karte oder bar.\nGast: Karte mit Beleg."),
    ("Schulausflug Einverständnis", "Autorisation sortie", "Durchsage", "Einverständnis für Museumsausflug bis Mittwoch abgeben. Treffpunkt 8:15 Haupteingang, Rückkehr ca. 15:30. Lunchpaket, max. 10 Euro bar. Bei Regen indoor."),
    ("Bank Kontoeröffnung", "Ouverture compte", "Dialog", "Beraterin: Ausweis und Meldebescheinigung nötig.\nKunde: Online-Banking inkl.?\nBeraterin: Ja, PIN in 3–4 Tagen. Dispo nach Gehalt.\nKunde: Gebühren?\nBeraterin: 5,90, unter 26 gratis."),
    ("Kirmes Sicherheit", "Fête foraine sécu", "Durchsage", "Alkoholverbot unter 16 in der Öffentlichkeit. Rucksäcke stichprobenartig. Fundsachen Infostand. Sanitätscontainer neben dem Riesenrad."),
    ("Übersetzung Auftrag", "Commande traduction", "Dialog", "Kunde: Beglaubigte Zeugnisübersetzung bis Freitag.\nÜbersetzerin: 45 Euro pro Seite.\nKunde: Express bis Mittwoch?\nÜbersetzerin: Plus 30 Prozent, Zahlung bei Abgabe."),
    ("Sporthalle Sperrung", "Gymnase fermé", "Durchsage", "Halle Nord wegen Bodenrenovierung bis Monatsende zu. Training in Halle Süd, Eingang Parkplatz B. Helle Sohlen Pflicht. Schließfächer begrenzt."),
    ("Podcast Aufnahme", "Enregistrement podcast", "Dialog", "Host: 30 Minuten, Thema Prüfungsangst.\nGast: Skript oder frei?\nHost: Stichpunkte reichen. Mikro 15 cm Abstand.\nGast: Wann online?\nHost: Nach Schnitt nächste Woche Dienstag."),
    ("Straßenbahn Streik", "Grève tram", "Durchsage", "Linie 5 heute nur alle 20 Minuten. Ersatzbus SEV Markt–Stadion. Monatskarte ohne Aufpreis. Lage in der VRR-App."),
    ("Bewerbung Nachfassmail", "Mail de relance", "Dialog", "Freund: Nachfassen nach 10 Tagen ohne Antwort?\nMentorin: Kurze höfliche Mail mit Bezug auf Datum und Stelle.\nFreund: Telefon?\nMentorin: Erst Mail, nach einer Woche anrufen."),
    ("Camping ban Wetter", "Camping mauv. temps", "Monolog", "Unwetterwarnung: ab 16 Uhr keine Neuanreisen. Angereiste Zelte sichern und ins Gemeinschaftshaus. Strom kann ausfallen. Updates per SMS."),
    ("Optiker Sehtest", "Test vue opticien", "Dialog", "Optiker: Sehtest 20 Minuten, gratis bei Brillenkauf.\nKundin: Kontaktlinsen?\nOptiker: Anprobe möglich. Freitag 11 Uhr?\nKundin: Auto danach?\nOptiker: Ja, keine Tropfen."),
    ("Fundbüro Bahnhof", "Objets trouvés gare", "Dialog", "Reisende: Schwarze Tasche im RE verloren.\nMitarbeiter: Zugnummer und Uhrzeit?\nReisende: RE 4215 gegen 14 Uhr.\nMitarbeiter: Telefon und E-Mail hinterlassen. Aufbewahrung 4 Wochen."),
    ("Kanu Verleih", "Location canoe", "Dialog", "Verleiher: Tour 12 km, 3 Stunden, 35 Euro inkl. Westen.\nGruppe: Erfahrung?\nVerleiher: Grundkenntnisse, Briefing 10 Minuten. Starkregen: Absage mit Gutschein.\nGruppe: Start 10 Uhr Steg 2."),
    ("Labor Blutabnahme", "Prise de sang", "Dialog", "Nurse: Nüchtern seit 8 Stunden?\nPatient: Ja, nur Wasser.\nNurse: Ergebnis in 2–3 Tagen im Portal. Pflaster 20 Minuten.\nPatient: Sport?\nNurse: Heute leicht, nichts Heben."),
    ("Stadtrad Defekt", "Vélo ville HS", "Dialog", "Nutzer: Stadtrad Display leer, Ausleihe geht nicht.\nHotline: Foto und Stationsnummer senden. Gutschrift in 24 Stunden. Station 14 meist frei."),
]

WRITING = [
    ("Forum", "Carsharing nutzen?", "Utiliser l’autopartage ?", "Diskutieren Sie Vor- und Nachteile von Carsharing.", ["Kosten", "Verfügbarkeit", "Umwelt", "Fazit"]),
    ("E-Mail", "Beschwerde Lieferverzug", "Réclamation retard", "Eine Online-Bestellung kommt nicht an.", ["Bestellnummer", "Frist", "Lösung", "Höflicher Ton"]),
    ("Stellungnahme", "Schultage später starten", "École plus tard", "Sollten Schulen später beginnen?", ["Schlaf", "Eltern und Job", "ÖPNV", "Kompromiss"]),
    ("Forum", "Reparieren statt neu", "Réparer plutôt que neuf", "Forumsbeitrag zur Reparaturkultur.", ["Geld", "Umwelt", "Hürden", "Tipp"]),
    ("E-Mail", "Einladung Jobshadowing", "Invitation job shadowing", "Laden Sie eine Schülerin zum Jobshadowing ein.", ["Tag und Zeit", "Ablauf", "Mitbringen", "Kontakt"]),
    ("Stellungnahme", "Touristensteuer", "Taxe touristique", "Ist eine Touristensteuer fair?", ["Einnahmen", "Belastung Gäste", "Anwohner", "Fazit"]),
    ("Forum", "Lerngruppe online", "Groupe d’étude en ligne", "Vor- und Nachteile digitaler Lerngruppen.", ["Flexibilität", "Disziplin", "Technik", "Empfehlung"]),
    ("E-Mail", "Anfrage Wohnheim", "Demande résidence", "Anfrage nach freiem Wohnheimplatz.", ["Studiengang", "Zeitraum", "Budget", "Unterlagen"]),
    ("Stellungnahme", "Handy in Meetings", "Téléphone en réunion", "Handys in Meetings verbieten?", ["Konzentration", "Notfälle", "Kultur", "Regel"]),
    ("Forum", "Minimalismus Alltag", "Minimalisme quotidien", "Erfahrungen mit Weniger-Konsum.", ["Vorteile", "Grenzen", "Tipps", "Frage"]),
    ("E-Mail", "Dank nach Interview", "Remerciement entretien", "Dankesmail nach Vorstellungsgespräch.", ["Bezug Stelle", "Stärke", "Unterlagen", "Höflichkeit"]),
    ("Stellungnahme", "Nachtzüge fördern", "Favoriser trains de nuit", "Sollten Staaten Nachtzüge fördern?", ["Klima", "Komfort Preis", "Investitionen", "Meinung"]),
    ("Forum", "Nebenjob und Studium", "Job et études", "Wie viel Nebenjob ist okay?", ["Geld", "Zeit", "Tipps", "Grenze"]),
    ("E-Mail", "Krankmeldung Kurs", "Absence maladie", "Informieren Sie den Kursleiter über Krankheit.", ["Fehltermin", "Nacharbeit", "Attest", "Rückkehr"]),
    ("Stellungnahme", "Werbung an Schulen", "Pub à l’école", "Dürfen Firmen an Schulen werben?", ["Geld Schule", "Beeinflussung", "Regeln", "Fazit"]),
    ("Forum", "Fahrradstadt", "Ville cyclable", "Was braucht eine gute Fahrradstadt?", ["Infrastruktur", "Sicherheit", "Kultur", "Beispiel"]),
    ("E-Mail", "Praktikum verlängern", "Prolongation stage", "Bitten Sie um Verlängerung des Praktikums.", ["Grund", "Dauer", "Nutzen", "Dank"]),
    ("Stellungnahme", "Fleischsteuer", "Taxe viande", "Wäre eine Fleischsteuer sinnvoll?", ["Umwelt", "Gerechtigkeit", "Alternativen", "Position"]),
    ("Forum", "Prüfungsangst Tipps", "Astuces stress examen", "Tipps gegen Prüfungsangst.", ["Vorbereitung", "Rituale", "Hilfe", "Ermutigung"]),
    ("E-Mail", "Nachbar Lärm", "Bruit voisin", "Schreiben Sie dem Nachbarn höflich wegen Lärm.", ["Problem", "Zeit", "Bitte", "Gespräch"]),
    ("Stellungnahme", "KI Hausaufgaben", "IA devoirs", "Dürfen Schüler KI nutzen?", ["Lernen", "Betrug", "Regeln", "Fazit"]),
    ("Forum", "Second-Hand Mode", "Mode seconde main", "Überzeugt Second Hand?", ["Preis", "Qualität", "Nachhaltigkeit", "Erfahrung"]),
    ("E-Mail", "Referat absagen", "Annuler exposé", "Sie können Ihr Referat nicht halten.", ["Grund", "Ersatztermin", "Material", "Entschuldigung"]),
    ("Stellungnahme", "Mindestlohn erhöhen", "Augmenter SMIC", "Sollte der Mindestlohn steigen?", ["Würde", "Firmen", "Inflation", "Meinung"]),
    ("Forum", "Podcasts Deutsch", "Podcasts allemand", "Podcasts für B2 empfehlen.", ["Formate", "Methode", "Fallen", "Aufruf"]),
    ("E-Mail", "Amtstermin verlegen", "Reporter RDV admin", "Bitten Sie um Verlegung eines Amtstermins.", ["Alter Termin", "Neuer Wunsch", "Grund", "Unterlagen"]),
    ("Stellungnahme", "Plastik to go verbieten", "Interdiction plastique", "Einwegplastik to go verbieten?", ["Umwelt", "Kosten", "Alternativen", "Position"]),
    ("Forum", "WG Konflikte", "Conflits coloc", "WG-Konflikte fair lösen.", ["Gespräch", "Regeln", "Mediation", "Humor"]),
    ("E-Mail", "Sponsoring Verein", "Sponsoring club", "Bitten Sie um Sponsoring für den Verein.", ["Projekt", "Gegenleistung", "Summe", "Dank"]),
    ("Stellungnahme", "Kameras Innenstadt", "Caméras centre-ville", "Mehr Kameras in der Innenstadt?", ["Sicherheit", "Privatsphäre", "Wirksamkeit", "Fazit"]),
    ("Forum", "Früh oder spät lernen", "Apprendre tôt ou tard", "Beste Tageszeit zum Lernen?", ["Früh", "Spät", "Kompromiss", "Tipp"]),
    ("E-Mail", "Rückgabe Onlinekauf", "Retour en ligne", "Fordern Sie Rückgabe oder Erstattung.", ["Artikel", "Grund", "Frist", "Konto"]),
    ("Stellungnahme", "Wahlalter 16", "Vote à 16 ans", "Wahlalter auf 16 senken?", ["Reife", "Betroffenheit", "Bildung", "Meinung"]),
    ("Forum", "Mehr Stadtgrün", "Plus de verdure", "Ideen für mehr Grün in Ihrer Stadt.", ["Orte", "Nutzen", "Mitmachen", "Politik"]),
    ("E-Mail", "Empfehlung bitten", "Demander recommandation", "Bitten Sie um ein Empfehlungsschreiben.", ["Zweck", "Frist", "Stärken", "Dank"]),
    ("Stellungnahme", "Homeschooling", "École à la maison", "Homeschooling nur in Krisen?", ["Freiheit", "Ungleichheit", "Qualität", "Fazit"]),
    ("Forum", "Achtsamkeit Hype", "Hype mindfulness", "Hilft Achtsamkeit oder Marketing?", ["Nutzen", "Kritik", "Praxis", "Frage"]),
    ("E-Mail", "Hotel Reklamation", "Réclamation hôtel", "Beschwerde über Zimmer oder Service.", ["Aufenthalt", "Problem", "Belege", "Wunsch"]),
    ("Stellungnahme", "Tempolimit Autobahn", "Limitation autoroute", "Generelles Tempolimit?", ["Sicherheit", "Freiheit", "Klima", "Position"]),
    ("Forum", "Ehrenamt starten", "Début bénévolat", "Passendes Ehrenamt finden.", ["Interessen", "Zeit", "Hürden", "Aufruf"]),
    ("E-Mail", "IT Störung melden", "Signaler panne IT", "Melden Sie eine IT-Störung intern.", ["Was", "Seit wann", "Auswirkung", "Erreichbarkeit"]),
    ("Stellungnahme", "Schuluniform", "Uniforme scolaire", "Schuluniformen einführen?", ["Gleichheit", "Kosten", "Identität", "Fazit"]),
    ("Forum", "Digital detox", "Détox digitale", "Digital Detox ausprobiert?", ["Regeln", "Wirkung", "Rückfall", "Tipp"]),
    ("E-Mail", "Sprachcafé Einladung", "Invitation café langues", "Laden Sie Freunde zum Sprachcafé ein.", ["Ort Zeit", "Ablauf", "Sprachen", "RSVP"]),
    ("Stellungnahme", "Hunde in der Stadt", "Chiens en ville", "Strengere Hunderegeln?", ["Sauberkeit", "Freiheit", "Kompromiss", "Meinung"]),
    ("Forum", "Lernplateau B2", "Plateau B2", "Was tun bei Lernplateau?", ["Ursachen", "Methoden", "Pause", "Ermutigung"]),
    ("E-Mail", "Praktikum Zwischenstand", "Point stage", "Zwischenbericht an den Betreuer.", ["Aufgaben", "Gelerntes", "Fragen", "Nächste Schritte"]),
    ("Stellungnahme", "Alkohol in Stadien", "Alcool stades", "Alkoholverkauf in Stadien verbieten?", ["Sicherheit", "Kultur", "Einnahmen", "Position"]),
    ("Forum", "Mitfahrbank Land", "Banc covoiturage", "Mitfahrbänke auf dem Land?", ["Mobilität", "Sicherheit", "Erfahrung", "Idee"]),
    ("E-Mail", "Kurs Feedback positiv", "Feedback positif", "Positives Feedback an die Kursleitung.", ["Was half", "Atmosphäre", "Wunsch", "Dank"]),
    ("Stellungnahme", "Politiker nur Social Media", "Politiques réseaux seuls", "Nur noch Social Media für Politik?", ["Nähe", "Fake News", "Ausschluss", "Fazit"]),
    ("Forum", "Kochabend Einsamkeit", "Soirée cuisine", "Kochabende gegen Einsamkeit.", ["Nutzen", "Organisation", "Kosten", "Mitmachen"]),
    ("E-Mail", "Meeting Verspätung", "Excuse retard", "Entschuldigung für Verspätung plus Zusammenfassung.", ["Grund", "Kernpunkte", "Aufgaben", "Nächstes Treffen"]),
    ("Stellungnahme", "Impfpflicht Pflege", "Vaccination soins", "Pflichtimpfung in Pflegeberufen?", ["Schutz", "Freiheit", "Alternativen", "Meinung"]),
    ("Forum", "Bahn statt Flug", "Train plutôt qu’avion", "Inland lieber Bahn?", ["Zeit", "Preis", "Klima", "Tipp"]),
    ("E-Mail", "Barrierefreiheit Kurs", "Accessibilité cours", "Fragen Sie nach barrierefreiem Zugang.", ["Bedarf", "Technik", "Frist", "Dank"]),
    ("Stellungnahme", "Kunstrasen", "Gazon synthétique", "Kunstrasen trotz Kritik?", ["Nutzung", "Mikroplastik", "Alternativen", "Fazit"]),
    ("Forum", "Fehlerkultur Sprache", "Culture de l’erreur", "Warum Fehler beim Lernen helfen.", ["Beispiele", "Angst", "Strategien", "Aufruf"]),
    ("E-Mail", "Einladung absagen", "Refuser invitation", "Sagen Sie eine Einladung höflich ab.", ["Dank", "Grund", "Alternative", "Grüße"]),
    ("Stellungnahme", "Grundeinkommen Test", "Revenu de base", "Pilotprojekte ausweiten?", ["Würde", "Kosten", "Motivation", "Position"]),
    ("Forum", "Stadtteilfest planen", "Fête de quartier", "Tipps für inklusives Fest.", ["Programm", "Budget", "Sicherheit", "Hilfe"]),
    ("E-Mail", "Lieferadresse ändern", "Changer adresse", "Ändern Sie die Lieferadresse.", ["Bestellnummer", "Neue Adresse", "Frist", "Bestätigung"]),
    ("Stellungnahme", "Smartphone ab 12", "Smartphone dès 12", "Smartphones erst ab 12?", ["Schutz", "Realität", "Medienkompetenz", "Fazit"]),
    ("Forum", "PrüfungsWoche Plan", "Planning examens", "Ihren Wochenplan vor der Prüfung teilen.", ["Module", "Pausen", "Fallen", "Feedback"]),
]

SPEAKING = [
    ("Carsharing", "Autopartage", ["Nutzen Sie Carsharing?", "Vorteile gegenüber eigenem Auto?", "Probleme in Ihrer Stadt?", "Zukunft der Mobilität?"], ["Plant Carsharing für Uni oder Firma.", "Regeln, Preise, Standorte.", "Einigt euch auf 3 Maßnahmen."]),
    ("Nebenjob", "Job étudiant", ["Wie viele Stunden sind okay?", "Was lernen Sie im Job?", "Konflikte mit Prüfungen?", "Tipps für Balance?"], ["A braucht Geld, B will lernen.", "Findet Wochenplan.", "Kompromiss Schicht und Lernen."]),
    ("Reparaturkultur", "Culture réparation", ["Reparieren Sie selbst?", "Recht auf Reparatur?", "Welche Hürden?", "Ideen für Ihre Stadt?"], ["Organisiert ein Reparaturcafé.", "Rollen und Material.", "Werbung planen."]),
    ("Schultag Rhythmus", "Rythme scolaire", ["Späterer Schulbeginn?", "Wann lernen Sie am besten?", "Pausenqualität?", "Hausaufgabenmenge?"], ["Lehrer vs Schülervertretung.", "Kompromiss Zeiten.", "2 konkrete Regeln."]),
    ("Tourismus lokal", "Tourisme local", ["Überfüllung in Ihrer Stadt?", "Touristensteuer fair?", "Was zeigen Sie Gästen?", "Nachhaltiger Tourismus?"], ["Plant nachhaltiges Wochenende.", "ÖPNV, Kultur, Essen.", "Budget klein halten."]),
    ("Wohnheim Leben", "Vie en résidence", ["Vorteile Wohnheim?", "Konflikte?", "Alternative WG?", "Tipps für Neuankömmlinge?"], ["WG-Casting simulieren.", "Fragen stellen.", "Regeln notieren."]),
    ("Meeting Kultur", "Culture réunion", ["Zu viele Meetings?", "Handy erlaubt?", "Online vs Präsenz?", "Wie moderieren?"], ["Plant 20-Minuten-Besprechung.", "Agenda und Rollen.", "Anti-Ablenkungsregeln."]),
    ("Minimalismus", "Minimalisme", ["Was aussortieren?", "Konsumdruck jung?", "Second Hand Erfahrung?", "Glück ohne Zeug?"], ["Plant Tauschabend.", "Regeln und Ort.", "Was mit Resten."]),
    ("Feedback Job", "Feedback pro", ["Wie wichtig ist Feedback?", "Professionell danken?", "Kritik annehmen?", "Ihre Erfahrung?"], ["Übt Feedbackgespräch.", "A positiv, B Verbesserungen.", "Höflicher Abschluss."]),
    ("Nachtzug", "Train de nuit", ["Bahn statt Flug?", "Komfort vs Preis?", "Erlebnis Nachtzug?", "Was muss besser werden?"], ["Plant klimafreundliche Reise.", "Vergleicht Optionen.", "Entscheidet gemeinsam."]),
    ("Prüfungsangst", "Stress oral", ["Was löst Angst aus?", "Strategien?", "Hilft Simulation?", "Freunde unterstützen?"], ["Simuliert mündliche Prüfung.", "Feedback geben.", "Tipps notieren."]),
    ("Lärm Nachbarn", "Bruit voisins", ["Wie ansprechen?", "Wann Eskalation?", "Kompromisse?", "Ihre Geschichte?"], ["Rollenspiel höfliches Gespräch.", "A genervt, B feiert.", "Lösung finden."]),
    ("KI Ethik Schule", "Éthique IA école", ["KI für Hausaufgaben?", "Was ist Betrug?", "Vorteile Lernen?", "Regeln vorschlagen?"], ["Schule schreibt KI-Regeln.", "A streng, B liberal.", "3 gemeinsame Regeln."]),
    ("Mode und Klima", "Mode et climat", ["Fast Fashion Problem?", "Faire Labels glaubwürdig?", "Ihr Konsum?", "Was ändern Politik?"], ["Kampagne bewusster Konsum.", "Slogan und Kanäle.", "Zielgruppe Jugend."]),
    ("Referat Stress", "Stress exposé", ["Wie vorbereiten?", "Lampenfieber Tipps?", "Teamarbeit?", "Feedbackkultur?"], ["Plant Kurzreferat zu zweit.", "Teilt Teile.", "Zeitlimit 3 Minuten."]),
    ("Mindestlohn", "Salaire minimum", ["Sollte er steigen?", "Auswirkung Firmen?", "Würde der Arbeit?", "Ihre Position?"], ["Podiumsdiskussion.", "Argumente und Gegenargumente.", "Schlussplädoyer."]),
    ("Podcast Lernen", "Podcast apprendre", ["Lernen per Podcast?", "Welche Formate?", "Ablenkung?", "Selbst produzieren?"], ["Erfindet Lernpodcast.", "Titel, Länge, Rubriken.", "Erste Folge planen."]),
    ("Amt und Sprache", "Admin et langue", ["Schwierigkeiten Behörden?", "Einfache Sprache?", "Digitale Termine?", "Was verbessern?"], ["Simuliert Amtstermin.", "Formulare erklären.", "Höflich nachfragen."]),
    ("Einwegplastik", "Plastique jetable", ["Wo verzichten Sie?", "Verbote sinnvoll?", "Alternativen teuer?", "Tipps unterwegs?"], ["Challenge 7 Tage weniger Plastik.", "Regeln und Kontrolle.", "Belohnung festlegen."]),
    ("WG Demokratie", "Démocratie coloc", ["Putzplan fair?", "Entscheidungen treffen?", "Gäste Regeln?", "Konfliktkultur?"], ["Beschließt 5 WG-Regeln.", "Abstimmung.", "Schriftlich festhalten."]),
    ("Verein Sponsoring", "Sponsoring club", ["Brauchen Vereine Sponsoren?", "Gegenleistung?", "Ethische Grenzen?", "Ihre Idee?"], ["Pitch an Sponsor.", "Nutzen klar machen.", "Fragen beantworten."]),
    ("Überwachung Stadt", "Surveillance urbaine", ["Mehr Kameras?", "Privatsphäre?", "Wirkt gegen Kriminalität?", "Alternativen?"], ["Stadtrat-Debatte.", "Sicherheit vs Freiheit.", "Kompromiss finden."]),
    ("Lernmethoden", "Méthodes d’apprentissage", ["Glauben Sie an Lerntypen?", "Was hilft wirklich?", "Routine vs Talent?", "Ihre Methode?"], ["Tauscht Lernmethoden.", "Testet eine neue.", "Feedbackrunde."]),
    ("Onlinekauf Rechte", "Droits achat en ligne", ["Probleme Retouren?", "Welche Rechte?", "Fallen erkennen?", "Tipps?"], ["Beschwerde-Rollenspiel.", "Kunde vs Shop.", "Faire Lösung."]),
    ("Wahlalter 16", "Vote à 16 ans", ["Reif genug?", "Betroffen von Politik?", "Politische Bildung?", "Ihre Stimme?"], ["Klassendebatte.", "Pro und Contra.", "Abstimmung."]),
    ("Urban Gardening", "Jardinage urbain", ["Gärten in der Stadt?", "Mitmachen?", "Nutzen sozial?", "Hürden?"], ["Plant Beet im Hof.", "Aufgaben teilen.", "Wassern und Ernte."]),
    ("Empfehlungsschreiben", "Lettre de recommandation", ["Wann bitten?", "Was gehört rein?", "Wie bedanken?", "Online-Netzwerke?"], ["Übt die Bitte höflich.", "A Lehrkraft, B Schüler.", "Frist klären."]),
    ("Homeschooling", "École à la maison", ["Vorteile?", "Risiken?", "Nur Krise oder Wahl?", "Rolle der Schule?"], ["Eltern-Lehrer Gespräch.", "Sorgen und Chancen.", "Hybridlösung."]),
    ("Achtsamkeit", "Pleine conscience", ["Hype oder Hilfe?", "Praktiken?", "Für Prüfungen?", "Kritik?"], ["Atemübung erklären.", "Danach reflektieren.", "Alltagsintegration."]),
    ("Hotel Service", "Service hôtel", ["Was ist guter Service?", "Wie reklamieren?", "Offline vs App?", "Ihre Erwartung?"], ["Reklamation Empfang.", "Höflich aber klar.", "Lösung verhandeln."]),
    ("Tempolimit", "Limitation vitesse", ["Autobahnlimit?", "Freiheit vs Sicherheit?", "Klimaargument?", "Kompromiss 130?"], ["Talkshow 2 Lager.", "Fakten nennen.", "Publikumsfrage."]),
    ("Ehrenamt finden", "Trouver bénévolat", ["Welche Themen?", "Zeitbudget?", "Hemmungen?", "Nutzen Lebenslauf?"], ["Matcht Personen zu Projekten.", "Begründet Wahl.", "Ersten Schritt planen."]),
    ("IT Störung", "Panne IT", ["Ablauf bei Störungen?", "Homeoffice Risiken?", "Kommunikation Team?", "Backup-Tipps?"], ["Incident-Call simulieren.", "Rollen Support Nutzer Chef.", "Status updaten."]),
    ("Schuluniform", "Uniforme", ["Gleichheit oder Zwang?", "Kosten?", "Ausdruck Identität?", "Dresscodes?"], ["Schülerrat entscheidet.", "Umfrage auswerten.", "Vorschlag Direktor."]),
    ("Digital detox", "Détox digitale", ["Was fällt schwer?", "Regeln realistisch?", "Soziale Kosten?", "Gewinne?"], ["Definiert 48h-Detox.", "Ausnahmen.", "Check-in danach."]),
    ("Sprachcafé leiten", "Animer café langues", ["Wie motivieren?", "Themen wählen?", "Fehler korrigieren?", "Inklusion Anfänger?"], ["Moderiert Café 5 Minuten.", "Fragen stellen.", "Alle zu Wort."]),
    ("Haustiere Stadt", "Animaux ville", ["Regeln nötig?", "Hunde vs Nachbarn?", "Gesundheit Vorteile?", "Ihre Haltung?"], ["Nachbarschaftsversammlung.", "Konflikt lösen.", "3 Regeln."]),
    ("Lernplateau", "Plateau d’apprentissage", ["Kennzeichen?", "Was tun?", "Pause sinnvoll?", "Hilfe holen?"], ["Coaching-Gespräch.", "Ziele neu setzen.", "Wochenplan."]),
    ("Praktikum Feedback", "Feedback stage", ["Wie oft Feedback?", "Kritik annehmen?", "Zwischenstand mailen?", "Zeugnisgespräch?"], ["Zwischenfeedback üben.", "Stärken und Ziele.", "Nächste 2 Wochen."]),
    ("Alkohol Events", "Alcool événements", ["Verbote in Stadien?", "Jugendschutz?", "Feierkultur?", "Alternativen?"], ["Eventregeln schreiben.", "Sicherheit und Spaß.", "Kontrolle klären."]),
    ("Land Mobilität", "Mobilité rurale", ["Ohne Auto leben?", "Mitfahrbänke?", "ÖPNV Takt?", "Jugendliche Nachteile?"], ["Plant On-Demand-Bus.", "Zeiten und Preis.", "Zielgruppen."]),
    ("Kurs Feedback", "Feedback cours", ["Warum Feedback wichtig?", "Wie konstruktiv?", "Anonym oder offen?", "Erfahrung?"], ["Gibt Kursfeedback.", "Positiv plus Wunsch.", "Höflich bleiben."]),
    ("Politiker Social Media", "Politiques réseaux", ["Nähe oder Populismus?", "Ausschluss Älterer?", "Debattenkultur?", "Regeln?"], ["Debatte Pflichtkanal vs Vielfalt.", "Argumente.", "Fazit."]),
    ("Einsamkeit Stadt", "Solitude urbaine", ["Ursachen?", "Was hilft?", "Nachbarschaft?", "Digitale Kontakte genug?"], ["Plant niederschwelliges Treffen.", "Ort Thema Einladung.", "Inklusion."]),
    ("Meeting Verspätung", "Retard réunion", ["Wie entschuldigen?", "Kultur Pünktlichkeit?", "Online andere Regeln?", "Tipps?"], ["Entschuldigung plus Zusammenfassung.", "Aufgaben klar.", "Nächster Termin."]),
    ("Impfpflicht Berufe", "Obligation vaccinale", ["Schutz vs Freiheit?", "Alternativen?", "Vertrauen?", "Ihre Position?"], ["Ethik-Diskussion.", "Beispiel Pflege.", "Nuancierte Position."]),
    ("Kurzstrecke Flug", "Vol courte distance", ["Verbote Inlandflüge?", "Bahnqualität?", "Geschäftreisen?", "Persönliche Wahl?"], ["Firmenrichtlinie entwerfen.", "Ausnahmen.", "Kommunikation Team."]),
    ("Barrierefreiheit Event", "Accessibilité event", ["Was oft fehlt?", "Kostenargument?", "Nutzen für alle?", "Ihre Idee?"], ["Checkliste Event.", "Prioritäten.", "Verantwortlich wer."]),
    ("Kunstrasen Sport", "Gazon synthétique", ["Vorteile Nutzung?", "Umweltkritik?", "Naturrasen Alternative?", "Gemeindeentscheid?"], ["Gemeinderat Abstimmung.", "Pro Contra.", "Entscheidung begründen."]),
    ("Fehler beim Sprechen", "Erreurs à l’oral", ["Angst vor Fehlern?", "Wie korrigieren Freunde?", "Fortschritt messen?", "Mut-Strategien?"], ["Fehlerfreundliche Übung.", "Nur Inhalt zuerst.", "Danach 2 Korrekturen."]),
    ("Einladung absagen", "Refuser invitation", ["Höflich absagen?", "Ehrlich oder ausweichen?", "Beziehung pflegen?", "Alternative anbieten?"], ["Absage telefonisch üben.", "Dank plus Grund.", "Gegenvorschlag."]),
    ("Grundeinkommen", "Revenu de base", ["Pilotprojekte?", "Motivation Arbeit?", "Finanzierung?", "Utopie oder Chance?"], ["Talkrunde 3 Meinungen.", "Fakten vs Gefühl.", "Offene Fragen."]),
    ("Stadtteilfest", "Fête de quartier", ["Was macht gutes Fest aus?", "Inklusion?", "Lärmkonflikt?", "Ehrenamt organisieren?"], ["Organteam Meeting.", "Programm und Sicherheit.", "Aufgabenliste."]),
    ("Lieferung ändern", "Changer livraison", ["Erfahrungen Onlinehandel?", "Kundenrechte?", "Umwelt Lieferungen?", "Retouren vermeiden?"], ["Kundenservice Gespräch.", "Adresse ändern.", "Bestätigung."]),
    ("Kinder Smartphone", "Enfants smartphone", ["Ab welchem Alter?", "Begleitung?", "Schule Regeln?", "Kindheit vs heute?"], ["Elternabend Diskussion.", "Gemeinsame Regeln.", "Ausnahmen."]),
    ("Examenswoche", "Semaine d’examens", ["Wie planen?", "Schlaf opfern?", "Gruppe vs allein?", "Belohnung danach?"], ["Erstellt Wochenplan zu zweit.", "Module verteilen.", "Puffer für Stress."]),
    ("Nachbarschaftshilfe", "Entraide voisinage", ["Chats nützlich?", "Privatsphäre?", "Grenzen?", "Offline Treffen?"], ["Regeln Nachbarschaftschat.", "Moderation.", "Beispiele Hilfe."]),
    ("Gesundheit Apps", "Apps santé", ["Tracken Sie Daten?", "Motivation oder Stress?", "Datenschutz?", "Arztersatz?"], ["Pro Contra Wearables.", "Gesunde Mitte.", "2 Regeln Nutzung."]),
    ("Kultur ohne Geld", "Culture sans argent", ["Freie Angebote?", "Sozialtarife?", "Ihre Tipps?", "Politik fördern?"], ["Stadtführer gratis Kultur.", "3 Orte.", "Bekannt machen."]),
    ("Beruf Handwerk", "Métiers manuels", ["Imageproblem?", "Chancen?", "Studium vs Ausbildung?", "Empfehlung?"], ["Beratung Jugendlicher.", "Vorurteile abbauen.", "Konkrete Infos."]),
    ("Klima Alltag", "Climat quotidien", ["Was ändern Sie wirklich?", "Schuldgefühle?", "System vs Individuum?", "Wirksamste Hebel?"], ["Challenge 5 Änderungen.", "Messbar machen.", "Nach 2 Wochen checken."]),
    ("Freundschaft Distanz", "Amitié à distance", ["Wie halten?", "Digitale Rituale?", "Besuche?", "Wann endet Freundschaft?"], ["Plant Ritual Fernfreundschaft.", "Kanal und Frequenz.", "Erste Aktion."]),
    ("Medienkompetenz", "Éducation médias", ["Fake News erkennen?", "Schule genug?", "Algorithmen?", "Ihre Strategie?"], ["Faktencheck Übung.", "Quelle prüfen.", "Teilen oder nicht."]),
    ("Zukunft Wohnen", "Futur logement", ["Tiny Houses?", "Mehrgeneration?", "Wohnen und Arbeiten?", "Vision 2035?"], ["Entwirft Wohnprojekt.", "Zielgruppe.", "3 Prinzipien."]),
]

PHRASES = {
    "Forum": [
        ("Meiner Meinung nach …", "À mon avis …"),
        ("Einerseits … andererseits …", "D’un côté … de l’autre …"),
        ("Zusammenfassend …", "En résumé …"),
        ("Ein konkreter Vorschlag wäre …", "Une proposition concrète serait …"),
    ],
    "E-Mail": [
        ("hiermit möchte ich …", "par la présente je souhaite …"),
        ("Ich bitte Sie um …", "Je vous prie de …"),
        ("Für eine rasche Rückmeldung bin ich dankbar", "Je vous serais reconnaissant d’une réponse rapide"),
        ("Mit freundlichen Grüßen", "Cordialement"),
    ],
    "Stellungnahme": [
        ("Es lässt sich nicht bestreiten, dass …", "On ne peut nier que …"),
        ("Allerdings sollte man bedenken …", "Toutefois il faut considérer …"),
        ("Im Vergleich dazu …", "En comparaison …"),
        ("Ich komme zu dem Schluss, dass …", "J’en conclus que …"),
    ],
}

TIPS = [
    "Monologue structuré : intro → 2 arguments → exemple → conclusion.",
    "Utilise des connecteurs B2 : allerdings, deshalb, einerseits…",
    "Reste concret : chiffres, exemples personnels.",
    "Dialogue : écoute active + reformulation.",
    "Termine par un compromis clair.",
]


def build_reading(start: int, need: int) -> str:
    chunks = []
    for offset in range(need):
        i = start + offset
        title, text = READING[offset]
        sentences = [s.strip() for s in text.replace("\n", " ").split(".") if s.strip()]
        s1 = (sentences[1] if len(sentences) > 1 else sentences[0])[:110]
        s2 = (sentences[2] if len(sentences) > 2 else sentences[-1])[:110]
        s3 = sentences[-1][:110]
        chunks.append(
            f"""  {{
    id: "r{i}",
    title: {j(title)},
    level: "B2",
    text: `{esc_tpl(text)}`,
    questions: [
      {{ id: "r{i}q1", question: "Worum geht es im Text hauptsächlich?", questionFr: "De quoi parle surtout le texte ?", options: [{j(title)}, "Nur Sport ohne Bezug", "Nur Kochrezepte", "Nur Wetterdaten ohne Kontext"], correct: 0 }},
      {{ id: "r{i}q2", question: "Welche Aussage passt zum Text?", questionFr: "Quelle affirmation correspond ?", options: [{j(s1 + ".")}, "Alles sei völlig problemlos und ohne Kritik.", "Das Thema sei ausschließlich historisch irrelevant.", "Es gebe keinerlei Handlungsbedarf."], correct: 0 }},
      {{ id: "r{i}q3", question: "Was wird als Herausforderung genannt?", questionFr: "Quel défi est cité ?", options: [{j(s2)}, "Es gebe zu viele Fachkräfte überall.", "Preise seien nie ein Thema.", "Technik löse jedes Problem sofort."], correct: 0 }},
      {{ id: "r{i}q4", question: "Welche Schlussfolgerung legt der Text nahe?", questionFr: "Quelle conclusion suggère le texte ?", options: [{j(s3)}, "Man solle das Thema ignorieren.", "Nur Verbote ohne Alternativen reichen immer.", "Einzelpersonen können nichts beeinflussen."], correct: 0 }},
    ],
  }},"""
        )
    return "\n".join(chunks)


def build_listening(start: int, need: int) -> str:
    chunks = []
    for offset in range(need):
        i = start + offset
        title, title_fr, typ, script = LISTEN[offset]
        lines = [ln.strip() for ln in script.split("\n") if ln.strip()]
        fact2 = lines[1][:90] if len(lines) > 1 else lines[0][:90]
        fact3 = lines[-1][:90]
        chunks.append(
            f"""  {{
    id: "h{i}",
    title: {j(title)},
    titleFr: {j(title_fr)},
    type: {j(typ)},
    script: `{esc_tpl(script)}`,
    questions: [
      {{ id: "h{i}q1", question: "Worum geht es?", questionFr: "De quoi s’agit-il ?", options: [{j(title)}, "Nur Kochkurs ohne Bezug", "Nur Urlaub auf dem Mond", "Nur Musiktheorie"], correct: 0 }},
      {{ id: "h{i}q2", question: "Welche Info kommt vor?", questionFr: "Quelle info apparaît ?", options: [{j(fact2)}, "Alles sei kostenlos und ohne Regeln.", "Der Termin sei erst in zehn Jahren.", "Man brauche keinerlei Dokumente je."], correct: 0 }},
      {{ id: "h{i}q3", question: "Was bleibt als Hinweis?", questionFr: "Quel rappel final ?", options: [{j(fact3)}, "Man solle alles ignorieren.", "Es gebe keine Alternativen je.", "Nur Schweigen ohne Handlung."], correct: 0 }},
    ],
  }},"""
        )
    return "\n".join(chunks)


def build_writing(start: int, need: int) -> str:
    chunks = []
    for offset in range(need):
        i = start + offset
        typ, title, title_fr, sit, points = WRITING[offset]
        ph = PHRASES[typ]
        pts = ",\n      ".join(j(p) for p in points)
        phs = ",\n      ".join(f'{{ de: {j(a)}, fr: {j(b)} }}' for a, b in ph)
        starts = {
            "Forum": f"Hallo zusammen,\\nich möchte kurz meine Sicht zu « {title} » teilen …",
            "E-Mail": f"Sehr geehrte Damen und Herren,\\nbezüglich « {title} » wende ich mich an Sie …",
            "Stellungnahme": f"Das Thema « {title} » wird kontrovers diskutiert. Im Folgenden wäge ich ab …",
        }
        chunks.append(
            f"""  {{
    id: "w{i}",
    type: {j(typ)},
    title: {j(title)},
    titleFr: {j(title_fr)},
    situation: {j(sit + " Schreiben Sie ca. 150–180 Wörter.")},
    points: [
      {pts}
    ],
    usefulPhrases: [
      {phs}
    ],
    modelStart: "{starts[typ]}",
  }},"""
        )
    return "\n".join(chunks)


def build_speaking(start: int, need: int) -> str:
    chunks = []
    phrases = [
        ("Meiner Meinung nach …", "À mon avis …"),
        ("Ein gutes Beispiel ist …", "Un bon exemple est …"),
        ("Da bin ich anderer Meinung", "Je ne suis pas d’accord"),
        ("Können wir uns darauf einigen, dass …?", "Peut-on se mettre d’accord sur … ?"),
    ]
    phs = ",\n      ".join(f'{{ de: {j(a)}, fr: {j(b)} }}' for a, b in phrases)
    for offset in range(need):
        i = start + offset
        title, title_fr, mono, dia = SPEAKING[offset]
        mono_s = ",\n      ".join(j(m) for m in mono)
        dia_s = ",\n      ".join(j(d) for d in dia)
        tip = TIPS[offset % len(TIPS)]
        chunks.append(
            f"""  {{
    id: "s{i}",
    title: {j(title)},
    titleFr: {j(title_fr)},
    monologue: [
      {mono_s}
    ],
    dialogue: [
      {dia_s}
    ],
    phrases: [
      {phs}
    ],
    tip: {j(tip)},
  }},"""
        )
    return "\n".join(chunks)


def main() -> None:
    assert len(READING) >= 70, len(READING)
    assert len(LISTEN) >= 70, len(LISTEN)
    assert len(WRITING) >= 64, len(WRITING)
    assert len(SPEAKING) >= 64, len(SPEAKING)

    targets = {
        "reading": (DATA / "reading.ts", "r", 100, lambda n, need: build_reading(n, need)),
        "listening": (DATA / "listening.ts", "h", 100, lambda n, need: build_listening(n, need)),
        "writing": (DATA / "writing.ts", "w", 100, lambda n, need: build_writing(n, need)),
        "speaking": (DATA / "speaking.ts", "s", 100, lambda n, need: build_speaking(n, need)),
    }

    for name, (path, prefix, target, builder) in targets.items():
        current = count_ids(path, prefix)
        need = target - current
        print(f"{name}: {current} -> need {need}")
        if need <= 0:
            continue
        start = current + 1
        extra = builder(start, need)
        append_before_end(path, extra)
        print(f"  appended {need}, now {count_ids(path, prefix)}")

    print("done")


if __name__ == "__main__":
    main()
