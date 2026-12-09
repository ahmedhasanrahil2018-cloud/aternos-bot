const mineflayer = require('mineflayer');
const http = require('http');

const config = {
  host: 'CozyCraftbyHasan.aternos.me',
  port: 38743,
  username: 'AFK_Bot',
  version: '1.21.4'
};

function createBot() {
  const bot = mineflayer.createBot(config);

  bot.on('spawn', () => {
    console.log('Bot joined the server!');
    
    // Auto-register and login for AuthMe
    setTimeout(() => {
      bot.chat('/register BotPass1234 BotPass1234');
    }, 2000);
    setTimeout(() => {
      bot.chat('/login BotPass1234');
    }, 4000);

    // Gentle jump every 45 seconds (safe for Grim Anticheat)
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 300);
    }, 45000);
  });

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err);
  });
}

createBot();

http.createServer((req, res) => res.end('Bot is running!')).listen(process.env.PORT || 3000);
