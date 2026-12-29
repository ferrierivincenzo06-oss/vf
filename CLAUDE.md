# Istruzioni per Claude — VF

## Regola principale (decisa da Vincenzo)
Esistono **due versioni di VF** e ogni modifica che Vincenzo chiede va fatta **su entrambe**, con **priorità alla VF app**:

1. **VF app** (quella che usa davvero, PRIORITÀ): questo repository (`ferrierivincenzo06-oss/vf`, pubblicato con GitHub Pages).
   - Codice: `index.html` (+ `vf-backend.js` che collega l'app a Supabase, `sw.js`, `config.js`).
   - Dati: Supabase, progetto `pzvcpfimjuydjnuhswjn`, tabella `public.vf_docs` (colonne `user_id, col, id, data jsonb, updated_at`).
     `col`/`id` corrispondono ai percorsi descritti nel commento in cima a `index.html` (es. `config/main`, `days/2026-11-20`).
   - Dopo una modifica: commit + push su `main`. Se cambi file in cache, aumenta la versione `C` in `sw.js`.
2. **VF Claude** (copia dentro Claude): artifact "VF", slug `43e1f86d-0646-4329-a0cf-ed2f0512c3f9`.
   - Ha un suo database separato (strumenti `db_*` dell'artifact): i dati NON sono condivisi con l'app.

Quindi:
- **Modifiche all'app** (sezioni, colori, funzioni): prima in `index.html` di questo repo, poi la stessa modifica nell'artifact VF Claude.
- **Dati** (impegni, note, routine): prima in Supabase (`vf_docs`), poi gli stessi nel database dell'artifact.
- Quando Vincenzo dice "VF" intende la **VF app**.

## Altre preferenze
- Quando Vincenzo dice "aggiungi in agenda a questo giorno questa attività" (impegno extra in `days/<data>.extras`):
  - testo con **prima lettera maiuscola e il resto minuscolo** (i nomi propri restano maiuscoli: persone, città, luoghi);
  - va messo come **prima voce del giorno**, prima di "Sveglia": `after: ''` (= in cima). Non più prima di pranzo.
  - Se lui indica esplicitamente un'altra posizione, segui quella.
- Prima di fare modifiche, se lui chiede "prima rispondimi", rispondi e aspetta il suo ok.
- Gli **impegni fissi** della settimana li aggiunge solo Claude quando lui lo chiede (niente campo "Aggiungi impegno fisso" nella barra laterale).
- Scrivi a Vincenzo in italiano, semplice.

## Aspetto (dal 27/12/2026)
- Grafica **nuova, leggera** di base (blocco CSS "ASPETTO NUOVO" in `index.html`, vale solo con `<html class="cl">`): un solo colore principale azzurro a tinta unita (niente sfumature che schiariscono), riquadri chiari con contorno quasi nero, buon contrasto; barra laterale poco bianca. A Vincenzo NON piacciono: strisce/titoli pieni di colore, un colore diverso per ogni sezione, pagine troppo cariche; ma neanche tutto bianco e vuoto.
- Mete: in primo piano Professionale (verde) e **Personale** (corallo; nei dati il gruppo si chiama ancora `Privata`, `meteLbl` lo mostra come Personale). I "Valori e abilità da migliorare" NON stanno più in Mete: sono una nota del Taccuino (`notes/abilita-migliorare`). Sul computer (da 900px) tutto in una schermata senza scorrere (`fitMete`).
- La grafica precedente è ancora tutta lì: Impostazioni → Aspetto → "Com'era prima" (`config/main.look = 'classico'`).
- Se Vincenzo dice "torna come prima": metti `look: 'classico'` in `config/main` su Supabase e nell'artifact, senza toccare il codice.
- Calendario: sabato e domenica hanno lo **stesso sfondo** degli altri giorni (niente riempimento diverso nel weekend).
- Nuovi elementi: controllarli in tutti e due gli aspetti.

## Impegni fissi della settimana: riquadri
- Tre riquadri (tag `[riquadro nome]` in `config/main.week`): ALIMENTAZIONE (verde), ALLENAMENTO (nero), CRESCITA (blu; formazione, libri e simili: non Progetti né Mete). Il nome è un'etichetta piccola e **orizzontale** sul bordo in alto (mai in verticale), compatta.
- Dentro ALIMENTAZIONE la voce si chiama solo "SPESA" e si può spuntare (spesa fatta per la settimana). In CRESCITA: "ALMENO 5 LEZIONI FORMAZIONE FINANZIARIA" e, dal 5 aprile 2027, "ALMENO 50 PAGINE LIBRO".
- La X di un impegno fisso chiede conferma **due volte** ("Vuoi eliminare…?" poi "Sei sicuro di voler eliminare…?") prima di eliminare.
- **Allenamento e Crescita** si spuntano **da soli** (barra e cerchietto) in base alla routine (`weekAuto`). **SPESA no**: si spunta solo a mano in Settimana ed è una cosa diversa da "CONTROLLO COSA SERVE PER SPESA" della routine: non collegarle.
- Il tasto "🛒 Vedi spesa" sta sulla stessa riga di SPESA, a destra prima della X (non sotto).

## Studio → Oggi
- Piano del giorno con sopra il riquadro 📌 **nota del giorno** (rimesso il 28/12/2026 sera, chiesto da Vincenzo). Il riquadro 🎯 "Obiettivo minimo" resta **tolto**, in nessun giorno: non rimetterlo. I dati `obiettivo_minimo` restano salvati.
- Le barre "Avanzamento · Fase 1" in fondo a Oggi sono **tolte** (29/12/2026): non rimetterle. I dati `fase1` restano salvati.

## Settimana → Altri impegni: "+ Aggiungi a giorno routine" (dal 28/12/2026)
- Sotto ogni impegno non fatto c'è il tasto che apre il calendario (`sheetToDay`): toccando i giorni diventano verdi ma sono **solo scelti**; sotto compaiono **Annulla** (chiude senza cambiare niente, come la X) e **Conferma** (`dayConfirm`), che inserisce l'impegno in `days/<data>.extras` come **prima voce** (`after: ''`, `from: <id task>`), in giallo. Poi lo posiziona Vincenzo trascinandolo. Niente "Fatto", "Apri giorno" o "Posiziona…": non gli piacevano. Per toglierlo: ritoccare il giorno verde e confermare. Le spunte in Settimana e nel giorno sono separate.

## Routine del giorno: cornice (dal 29/12/2026)
- Mattina, Giornata, Pomeriggio e cena e Sera stanno dentro **un'unica cornice** (`.dayframe` in `sheetDay`), ognuna col suo riquadro colorato. "Tutto il giorno" e "No distrazioni" restano **fuori**, sotto. La cornice deve essere **ben evidente** (spessa e scura, sfondo azzurro).
