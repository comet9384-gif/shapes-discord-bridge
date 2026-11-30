const { Client, GatewayIntentBits } = require('discord.js');

async function startDiscord() {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  client.once('ready', () => {
    console.log(`[discord] logged in as ${client.user.tag}`);
  });

  await client.login(process.env.DISCORD_BOT_TOKEN);
  return client;
}

module.exports = { startDiscord };
