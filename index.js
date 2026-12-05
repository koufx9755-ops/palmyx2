const http = require('http');
const { Client, GatewayIntentBits } = require('discord.js');

// เว็บเซิร์ฟเวอร์ให้ Render ตรวจว่าแอปยังรันอยู่
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
}).listen(port);

// สร้างตัวบอท Discord
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`ล็อกอินบอทสำเร็จ: ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);
