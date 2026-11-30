// Routes messages between Shapes.inc and Discord.
// Adapt event types to the real APIs of both platforms.

function connect(discordClient, shapesWs) {
  const channelId = process.env.DISCORD_CHANNEL_ID;

  // Shapes.inc -> Discord
  shapesWs.on('message', (raw) => {
    let event;
    try {
      event = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (event.type === 'message' && event.text) {
      const channel = discordClient.channels.cache.get(channelId);
      if (channel) channel.send(event.text);
    }
  });

  // Discord -> Shapes.inc
  discordClient.on('messageCreate', (msg) => {
    if (msg.author.bot) return;
    shapesWs.send(JSON.stringify({
      type: 'message',
      roomId: process.env.SHAPES_ROOM_ID,
      text: msg.content,
    }));
  });
}

module.exports = { connect };
