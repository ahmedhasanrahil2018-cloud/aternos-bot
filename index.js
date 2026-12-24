const mineflayer = require('mineflayer');
const http = require('http');

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
}).listen(PORT, () => console.log(`Web server listening on port ${PORT}`));

function createBot() {
  const bot = mineflayer.createBot({
    host: 'CozyCraftbyHasan.aternos.me',
    username: 'AFK_Bot',
    auth: 'offline',
    version: '1.21.4',
    physicsEnabled: false // Prevents invalid movement packets from being sent!
  });

  bot.on('login', () => console.log('Bot joined the server!'));

  bot.on('spawn', () => {
    setTimeout(() => {
      bot.chat('/register BotPass123 BotPass123');
      bot.chat('/login BotPass123');
    }, 2000);

    // Swing arm every 30s instead of jumping so no move packets are sent
    setInterval(() => {
      bot.swingArm();
    }, 30000);
  });

  bot.on('kicked', (reason) => console.log('Kicked:', JSON.stringify(reason)));
  bot.on('error', (err) => console.log('Error:', err.message));

  bot.on('end', (reason) => {
    console.log('Disconnected:', reason, 'Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });
}

createBot();
