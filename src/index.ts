import { BotAdapter } from './bot/BotAdapter';

const bot = new BotAdapter();

bot.start().then(() => {
    console.log("🤖 Bot da borracharia tá online!");
});
