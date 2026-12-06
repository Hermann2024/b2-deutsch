# B2 Deutsch Trainer

Appliation d’entraînement **Goethe / telc Deutsch B2** pour révisions quotidiennes.

## Modules

- **Vokabeln** — 300 flashcards + révision espacée
- **Grammatik** — 110 QCM corrigés
- **Lesen** — 20 textes + questions
- **Hören** — 20 audios (synthèse vocale DE) + QCM
- **Schreiben** — 24 sujets Forum / E-Mail / Stellungnahme
- **Sprechen** — 24 thèmes + timer
- **Fortschritt** — XP, série de jours, suivi local
- **Agent de correction** — sur tous les volets (local B2 ; IA si clé API)

## Agent (optionnel IA)

Sans clé : correction locale (connecteurs, registre, longueur, conseils B2).

Avec IA plus fine, sur Render ajoute une variable d’environnement :

- `GROQ_API_KEY` (recommandé, gratuit) **ou** `OPENAI_API_KEY`
- optionnel : `CORRECT_MODEL`, `CORRECT_API_URL`

## Lancer

```bash
cd b2-allemand
npm install
npm run dev
```

Ouvre l’URL affichée (souvent `http://localhost:5173`).

## Notes

- Progression sauvegardée dans le navigateur (`localStorage`)
- Pensé mobile (barre de navigation en bas)
