const WebSocket = require('ws');

async function startShapes() {
  const ws = new WebSocket(process.env.SHAPES_WS_URL, {
    headers: { Authorization: `Bearer ${process.env.SHAPES_BOT_TOKEN}` },
  });

  ws.on('open', () => {
    console.log('[shapes] connected');
    ws.send(JSON.stringify({ type: 'join', roomId: process.env.SHAPES_ROOM_ID }));
  });

  ws.on('error', (err) => console.error('[shapes] error:', err.message));

  return ws;
}

module.exports = { startShapes };
