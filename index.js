import { Client, GatewayIntentBits, ActivityType, Partials, REST, Routes } from "discord.js";
import config from "./config.js";
import * as cmdFraktionen from "./commands/fraktionen.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
  partials: [Partials.Channel]
});

// Mappe String -> ActivityType
const typeMap = {
  Playing: ActivityType.Playing,
  Streaming: ActivityType.Streaming,
  Listening: ActivityType.Listening,
  Watching: ActivityType.Watching,
  Competing: ActivityType.Competing
};

// ---- Slash-Commands in-code definieren und deployen ----
const commands = [cmdFraktionen.data.toJSON()];

async function registerCommandsGlobal() {
  const rest = new REST({ version: "10" }).setToken(config.token);
  console.log("[commands] Registriere global…");
  await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
  console.log("[commands] Global deployed ✨");
}

client.once("ready", () => {
  console.log(`Eingeloggt als ${client.user.tag}`);

  // Präsenz setzen, wenn enabled
  if (config.presence?.enabled) {
    const status = config.presence.status ?? "online"; // online | idle | dnd | invisible
    const activityText = config.presence.activityText ?? "";
    const activityType = typeMap[config.presence.activityType] ?? ActivityType.Playing;

    client.user.setPresence({
      status,
      activities: activityText ? [{ name: activityText, type: activityType }] : []
    });
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    if (interaction.commandName === cmdFraktionen.data.name) {
      await cmdFraktionen.execute(interaction);
    }
  } catch (err) {
    console.error("Command error:", err);
    const msg = "Uff, da ist was gecrasht. Check deine JSON, Bruder.";
    if (interaction.deferred || interaction.replied) {
      await interaction.followUp({ content: msg, ephemeral: true });
    } else {
      await interaction.reply({ content: msg, ephemeral: true });
    }
  }
});

(async function bootstrap() {
  try {
    await registerCommandsGlobal();
  } catch (e) {
    console.error("[commands] Deploy fehlgeschlagen:", e);
  } finally {
    client.login(config.token);
  }
})();
