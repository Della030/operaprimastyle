# Guida Deploy su Vercel

## Prerequisiti
- Account GitHub (gratuito)
- Account Vercel (gratuito)

## Passo 1: Carica il progetto su GitHub

### A. Crea un nuovo repository su GitHub
1. Vai su [github.com](https://github.com) e fai login
2. Clicca sul pulsante "+" in alto a destra e seleziona "New repository"
3. Nome repository: `opera-prima-style` (o quello che preferisci)
4. Imposta come **Public** o **Private** (a tua scelta)
5. **NON** selezionare "Initialize this repository with a README"
6. Clicca "Create repository"

### B. Collega il progetto locale a GitHub
Apri il terminale nella cartella del progetto e esegui:

```bash
git remote add origin https://github.com/TUO_USERNAME/opera-prima-style.git
git branch -M main
git push -u origin main
```

Sostituisci `TUO_USERNAME` con il tuo username GitHub.

## Passo 2: Deploy su Vercel

### Opzione A: Collegamento automatico (consigliato)
1. Vai su [vercel.com](https://vercel.com)
2. Fai login (puoi usare il tuo account GitHub)
3. Clicca "Add New..." → "Project"
4. Seleziona il repository `opera-prima-style` dalla lista
5. Vercel rileverà automaticamente che è un progetto Vite
6. **Impostazioni di build** (dovrebbero essere già corrette):
   - Build Command: `pnpm build` o `npm run build`
   - Output Directory: `dist`
   - Install Command: `pnpm install` o `npm install`
7. Clicca "Deploy"

### Opzione B: Deploy manuale
Se preferisci non collegare GitHub:

1. Installa Vercel CLI:
```bash
npm install -g vercel
```

2. Dalla cartella del progetto:
```bash
vercel
```

3. Segui le istruzioni interattive

## Passo 3: Configurazione Build

Vercel dovrebbe rilevare automaticamente le impostazioni, ma verifica che siano:

- **Framework Preset**: Vite
- **Build Command**: `pnpm build` (o `npm run build`)
- **Output Directory**: `dist`
- **Install Command**: `pnpm install` (o `npm install`)

## Passo 4: Deploy Completato!

Una volta completato il deploy:
- Riceverai un URL tipo `opera-prima-style.vercel.app`
- Ogni push su GitHub attiverà un nuovo deploy automatico
- Potrai configurare un dominio personalizzato dalle impostazioni Vercel

## Aggiornamenti Futuri

Per aggiornare il sito:
```bash
git add .
git commit -m "Descrizione modifiche"
git push
```

Vercel farà automaticamente il deploy della nuova versione!

## Risoluzione Problemi

### Build fallita su Vercel
- Verifica che tutte le dipendenze siano in `package.json`
- Controlla i logs di build su Vercel per errori specifici
- Prova a fare il build locale: `npm run build`

### Immagini non caricate
- Verifica che le immagini siano nella cartella `src/imports`
- Controlla che i path negli import siano corretti

### Routing non funziona
- Il file `vercel.json` è già configurato per il routing SPA
- Verifica che sia presente nella root del progetto

## Supporto
Se hai problemi, controlla:
- [Documentazione Vercel](https://vercel.com/docs)
- [Vercel Discord](https://vercel.com/discord)
