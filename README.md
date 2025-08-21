# Fraktionen-Bot (discord.js v14)

Weil das ja jemand verkauft aktuell, wobei das nicht viel Arbeit an sich ist, habe ich das hier mal nachgebaut, nicht ganz wie er es hatte bestimmt aber es ist trotzdem was gutes geworden meiner Meinung nach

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
