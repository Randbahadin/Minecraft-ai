const mineflayer = require('mineflayer');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Setup AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const bot = mineflayer.createBot({
  host: 'xomana.aternos.me', // Change this to your server IP
  port: 25349,             // Change this to your server Port
  username: 'Gemini',
  version: '1.21.0'        // Match your server version
});

// ANTI-BAN: Random movement every 45 seconds
bot.on('spawn', () => {
  setInterval(() => {
    bot.look(Math.random() * 6, Math.random() * 2);
    if (Math.random() > 0.5) bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 45000);
});

// Chat Logic
bot.on('whisper', async (username, message) => {
  if (username === bot.username) return;

  // Handle Images
  if (message.toLowerCase().startsWith('draw ')) {
    const prompt = message.replace('draw ', '').replace(/ /g, '_');
    bot.whisper(username, `Here is your image: https://pollinations.ai/p/${prompt}`);
    return;
  }

  // Handle Chat
  try {
    const result = await model.generateContent(message);
    const response = await result.response;
    bot.whisper(username, response.text().substring(0, 200)); // Keeps it short
  } catch (e) {
    bot.whisper(username, "Error thinking... try again.");
  }
});
