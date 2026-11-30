require('dotenv').config();
const { startDiscord } = require('./discord');
const { startShapes } = require('./shapes');
const router = require('./router');

async function main() {
  const discord = await startDiscord();
  const shapes = await startShapes();
  router.connect(discord, shapes);
  console.log('[bridge] Shapes.inc <-> Discord bridge is running');
}

main().catch((err) => {
  console.error('[bridge] fatal:', err);
  process.exit(1);
});
