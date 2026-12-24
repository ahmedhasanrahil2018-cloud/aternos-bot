const mineflayer = require('mineflayer');
const http = require('http');

// 1. Built-in keep-alive web server for Render (no extra packages needed!)
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
}).listen(PORT, () => console.log(`Web server listening on port ${PORT}`));

// 2. Bot configuration
function createBot() {
  const bot = mineflayer.createBot({
    host: 'CozyCraftbyHasan.aternos.me',
    port: 27441,
    username: 'AFK_Bot',
    auth: 'offline',
    version: '1.21.4'
  });

  bot.on('login', () => console.log('Bot joined the server!'));

  bot.on('spawn', () => {
    // Automatically register/login for your SimpleLogin plugin
    setTimeout(() => {
      bot.chat('/register BotPass123 BotPass123');
      bot.chat('/login BotPass123');
    }, 2000);

    // Anti-AFK jump every 30 seconds
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  // Log exact kick/error reasons
  bot.on('kicked', (reason) => console.log('Kicked:', reason));
  bot.on('error', (err) => console.log('Error:', err));

  // Auto-reconnect after 10 seconds
  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });
}

createBot();
