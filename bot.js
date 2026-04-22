// Sable + Fox Discord Gateway Bot
// Deploy this on Railway (free tier) — stays online 24/7
// Listens to Discord WebSocket, forwards messages to Base44 discordListener function
// Zero chat credits used — only Base44 integration credits on the receiving end

const { Client, GatewayIntentBits } = require('discord.js');
const https = require('https');

// ── CONFIG ──────────────────────────────────────────────────────────────────
const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;         // Sable's bot token
const SABLE_LISTENER_URL = process.env.SABLE_LISTENER_URL;       // https://sable-ea-c17b978e.base44.app/functions/discordListener
const SABLE_SECRET = process.env.SABLE_SECRET;                   // Your DISCORD_LISTENER_SECRET value

// Channels to monitor
const MONITORED_CHANNELS = new Set([
  '1496600521128149173', // #sable-commands
  '1496600518066180137', // #fox-approvals
  '1496600540606500957', // #nicholas-fox-ops
]);

// ── CLIENT ──────────────────────────────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, // Requires Message Content Intent enabled in Dev Portal
  ],
});

// ── READY ───────────────────────────────────────────────────────────────────
client.once('ready', () => {
  console.log(`✅ Sable Gateway Bot online as ${client.user.tag}`);
  console.log(`👂 Monitoring ${MONITORED_CHANNELS.size} channels`);
});

// ── MESSAGE HANDLER ─────────────────────────────────────────────────────────
client.on('messageCreate', async (message) => {
  // Only process monitored channels
  if (!MONITORED_CHANNELS.has(message.channel.id)) return;

  // Build payload
  const payload = JSON.stringify({
    channel_id: message.channel.id,
    author_id: message.author.id,
    author_username: message.author.username,
    content: message.content,
    message_id: message.id,
    is_bot: message.author.bot,
  });

  // Forward to Base44 discordListener
  const url = new URL(SABLE_LISTENER_URL);
  const options = {
    hostname: url.hostname,
    path: url.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
      'x-sable-secret': SABLE_SECRET,
    },
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log(`[${new Date().toISOString()}] #${message.channel.name} | ${message.author.username}: ${message.content.slice(0, 60)}`);
      console.log(`→ Base44 response: ${res.statusCode} ${data}`);
    });
  });

  req.on('error', (err) => {
    console.error('Error forwarding to Base44:', err.message);
  });

  req.write(payload);
  req.end();
});

// ── LOGIN ───────────────────────────────────────────────────────────────────
client.login(DISCORD_BOT_TOKEN);
