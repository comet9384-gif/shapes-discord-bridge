# Shapes.inc <-> Discord Bridge

Bridge between Shapes.inc bots and Discord bots: forwards messages and routes commands between the two platforms.

## Features
- Message forwarding Shapes.inc -> Discord and Discord -> Shapes.inc
- Command routing across platforms
- Configuration via environment variables

## Setup
```bash
npm install
cp .env.example .env
# fill in both bot tokens
npm start
```

## Configuration
See `.env.example` for all variables.

## Structure
- `src/index.js` - entry point
- `src/discord.js` - Discord client (discord.js)
- `src/shapes.js` - Shapes.inc client (WebSocket)
- `src/router.js` - message and command routing

## License
MIT
