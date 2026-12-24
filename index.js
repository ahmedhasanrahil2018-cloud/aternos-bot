const mineflayer = require('mineflayer');
const express = require('express');

// 1. Keep-alive web server for Render
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(PORT, () => console.log(`Web server listening on port ${PORT}`));

// 2. Bot configuration
function createBot() {
  const bot = mineflayer.createBot({
    host: 'CozyCraftbyHasan.aternos.me', // Put your Aternos server IP here
    port: 25565,                     // Put your Aternos port here
    username: 'AFK_bot',             // Bot username
    auth: 'offline',                 // Cracked mode
    version: '1.21.4'                // Uses your ViaBackwards plugin to connect!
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
