# Unlock the paper!

Tre mini-giochi in sequenza che portano a scoprire un paper di *Heart Rhythm*:

1. **Word search**: trova 10 parole del paper nella griglia.
2. **Picture puzzle**: ricomponi una figura del paper (4×4, le tessere al posto giusto si bloccano).
3. **Key word**: indovina la parola chiave principale (tipo Wordle).

Alla fine compare la scheda del paper con il link all'articolo.

## File

| File | Cosa contiene |
|------|---------------|
| `index.html` | Il gioco. Non va modificato. |
| `content.js` | **Tutti i contenuti del paper.** È l'unico file da cambiare. |
| `assets/puzzle.jpg` | L'immagine del puzzle (quadrata, circa 720×720). |
| `.nojekyll` | Serve a GitHub Pages. Non va cancellato. |

## Preparare un nuovo paper

1. Sostituisci `assets/puzzle.jpg` con una figura del nuovo paper, ritagliata quadrata.
2. In `content.js` aggiorna:
   - `title`, `authors`, `journal`, `url` (meglio il link DOI);
   - `wordsearch.words`: da 8 a 12 parole (consigliate 10), solo lettere, massimo 13 caratteri, ognuna con una `note` di 1–2 frasi;
   - `puzzle.caption`: cosa mostra l'immagine;
   - `wordle.word`, `wordle.hint`, `wordle.caption`: la parola chiave principale;
   - `facts` (4 numeri chiave), `takeaway`, `credit`.
3. **La parola chiave del Wordle non deve comparire** nelle note delle parole né nella didascalia del puzzle, altrimenti l'ultimo gioco è già svelato.

## Provare in locale

Basta un doppio clic su `index.html`. In alternativa, da questa cartella:

```
python -m http.server 8000
```

e poi apri http://localhost:8000.

## Pubblicare su GitHub Pages

1. Carica il contenuto di questa cartella in un repository GitHub.
2. Vai su *Settings → Pages*, scegli *Deploy from a branch*, branch `main`, cartella `/ (root)`.
3. Dopo un minuto il gioco è online su `https://<utente>.github.io/<repository>/`.

> Le figure dei paper sono © Heart Rhythm Society. Prima di pubblicare in modo aperto, verifica di avere il permesso di usarle.
