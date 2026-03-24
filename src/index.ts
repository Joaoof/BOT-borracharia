import { BotAdapter } from './bot/BotAdapter';

const bot = new BotAdapter();

bot.start()
    .then(() => {
        console.log('🤖 Bot da borracharia tá online!');
    })
    .catch((error: Error) => {
        console.error('❌ Não foi possível iniciar o bot.');
        console.error(error.message);
        process.exit(1);
    });
