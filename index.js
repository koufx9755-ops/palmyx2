const http = require('http');
const { Client, GatewayIntentBits } = require('discord.js');

// เว็บเซิร์ฟเวอร์เพื่อให้ Render ตรวจจับว่าบอทยังออนไลน์อยู่
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
}).listen(port);

// สร้างตัวแทนบอท Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`ล็อกอินสำเร็จในชื่อ: ${client.user.tag}`);
});

// ดักจับข้อความและตอบกลับ
client.on('messageCreate', (msg) => {
  if (msg.author.bot) return; // ป้องกันบอทตอบกลับตัวเอง
  if (msg.content === 'ping') {
    msg.reply('pong');
  }
});

client.login(process.env.DISCORD_TOKEN);

