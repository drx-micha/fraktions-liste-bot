# Fraktionen-Bot (discord.js v14)

## Setup
1. `npm i`
2. `config.js` mit Token/ClientID ausfüllen und optional Presence anpassen
3. `npm start` → Commands werden global deployed

## Datenformat
`fraktionen.json` erwartet pro Eintrag:
```json
{ "name": "Polizei", "leitung": null }
```
- `leitung: null`  → **Leitung gesucht** (✅ Verfügbar)

- `leitung: true`  → **Leitung vorhanden** (❌ Belegt)

## Slash Commands
- `/fraktionen` zeigt die Übersicht als Embed.
