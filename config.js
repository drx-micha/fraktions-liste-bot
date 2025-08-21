export default {
  token: "DEIN_BOT_TOKEN_HIER",
  clientId: "DEINE_CLIENT_ID_HIER",

  // Präsenz / Status
  presence: {
    // true = setze Custom-Status, false = ignoriere die folgenden Felder
    enabled: true,
    // online | idle | dnd | invisible ("offline" → invisible)
    status: "online",
    // Activity-Type: Playing | Streaming | Listening | Watching | Competing
    activityType: "Playing",
    // Was er macht
    activityText: "mit den Fraktionsslots"
  }
};
