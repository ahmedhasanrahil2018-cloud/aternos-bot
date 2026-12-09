const mineflayer = require('mineflayer');
const http = require('http');

const config = {
  host: 'CozyCraftbyHasan.aternos.me',
  port: 38743,
  username: 'AFK_Bot',
  version: false
};

function createBot() {
  const bot = mineflayer.createBot(config);

  bot.on('spawn', () => {
    console.log('Bot joined the server!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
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
