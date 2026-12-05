const http = require('http');
const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
}).listen(port);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', (msg) => {
  if (msg.author.bot) return;

  if (msg.content === 'ping') {
    msg.reply('pong');
  }

  if (msg.content === '!join') {
    const voiceChannel = msg.member?.voice?.channel;
    if (!voiceChannel) {
      return msg.reply('เข้าไปอยู่ในห้องเสียงก่อนสิครับ');
    }

    joinVoiceChannel({
      channelId: voiceChannel.id,
      guildId: voiceChannel.guild.id,
      adapterCreator: voiceChannel.guild.voiceAdapterCreator
    });

    msg.reply(`เข้ามาในห้อง **${voiceChannel.name}** แล้วครับ`);
  }
});

client.login(process.env.DISCORD_TOKEN);
