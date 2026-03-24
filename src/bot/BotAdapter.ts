import { MessageResponderService } from '../services/MessageResponderService';

interface VenomModule {
    create: (...args: unknown[]) => Promise<any>;
}

type WhatsAppClient = {
    onMessage: (callback: (msg: any) => Promise<void>) => void;
    sendText: (to: string, content: string) => Promise<unknown>;
    sendImage: (image: string, to: string, filename: string, caption: string) => Promise<unknown>;
};

export class BotAdapter {
    private client!: WhatsAppClient;
    private responder: MessageResponderService;
    private greetedUsers: Set<string> = new Set();

    constructor() {
        this.responder = new MessageResponderService();
    }

    private async loadVenomModule(): Promise<VenomModule> {
        try {
            return (await import('venom-bot')) as unknown as VenomModule;
        } catch (error) {
            const details = error instanceof Error ? `\nDetalhes técnicos: ${error.message}` : '';
            throw new Error(
                [
                    'Falha ao carregar o venom-bot.',
                    'Se aparecer erro relacionado ao sharp/libvips, execute:',
                    '1) npm install --include=optional',
                    '2) sudo apt-get install -y libvips (Linux)',
                    'ou configure as dependências nativas equivalentes no seu sistema.'
                ].join('\n') + details
            );
        }
    }

    public async start(): Promise<WhatsAppClient> {
        const { create } = await this.loadVenomModule();

        const browserPathExecutable = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH;

        this.client = await create(
            'JCBorrachariaBot',
            (base64Qrimg: string, asciiQR: string, attempts: number, urlCode: string) => {
                console.log('QR Code recebido:', base64Qrimg);
                console.log('QR Code ASCII:', asciiQR);
                console.log('Tentativas:', attempts);
                console.log('URL Code:', urlCode);
            },
            (statusSession: string, sessionData: string) => {
                console.log('Status da sessão:', statusSession);
                console.log('Dados da sessão:', sessionData);
            },
            {
                headless: false,
                devtools: false,
                debug: false,
                logQR: true,
                browserPathExecutable,
                browserArgs: ['--no-sandbox', '--disable-setuid-sandbox'],
                updatesLog: true,
                autoClose: 60000,
                disableSpins: true,
                disableWelcome: true
            }
        );

        this.client.onMessage(async (msg: any) => {
            if (!msg.isGroupMsg && msg.from.endsWith('@c.us')) {
                const userKey = msg.from;
                const messageText = msg.body.trim().toLowerCase();

                if (!this.greetedUsers.has(userKey)) {
                    const welcome = await this.responder.generateResponse(msg.body);
                    await this.client.sendText(userKey, welcome.response);
                    this.greetedUsers.add(userKey);
                    return;
                }

                const selectedOption = parseInt(messageText, 10);
                if (!isNaN(selectedOption) && selectedOption >= 1 && selectedOption <= 4) {
                    const services = ['Pneus', 'Alinhamento', 'Remendo', 'Peças'];
                    const serviceName = services[selectedOption - 1];

                    const result = await this.responder.generateResponse(serviceName);

                    let fullMessage = result.response;

                    if (result.options && result.options.length > 0) {
                        fullMessage += '\n\nDigite:\n';
                        result.options.forEach((option, index) => {
                            fullMessage += `${index + 1} - ${option}\n`;
                        });
                    }

                    await this.client.sendText(userKey, fullMessage);

                    if (result.imageUrl) {
                        try {
                            await this.client.sendImage(result.imageUrl, userKey, 'imagem', '');
                        } catch (error) {
                            console.error('Erro ao enviar imagem:', error);
                        }
                    }

                    return;
                }

                const result = await this.responder.generateResponse(messageText);

                if (result.responses && Array.isArray(result.responses)) {
                    await this.client.sendText(userKey, '🛞 Aqui estão os modelos de pneus disponíveis:');

                    for (const item of result.responses) {
                        await this.client.sendText(userKey, item.text);
                        if (item.imageUrl) {
                            try {
                                await this.client.sendImage(item.imageUrl, userKey, 'modelo', '');
                            } catch (error) {
                                console.error('Erro ao enviar imagem:', error);
                            }
                        }
                    }

                    await this.client.sendText(userKey, 'Digite o número do modelo escolhido (1, 2 ou 3):');
                    return;
                }

                let fullMessage = result.response || '';

                if (result.options && result.options.length > 0) {
                    fullMessage += '\n\nDigite:\n';
                    result.options.forEach((option, index) => {
                        fullMessage += `${index + 1} - ${option}\n`;
                    });
                }

                await this.client.sendText(userKey, fullMessage);

                if (result.imageUrl) {
                    try {
                        await this.client.sendImage(result.imageUrl, userKey, 'imagem', '');
                    } catch (error) {
                        console.error('Erro ao enviar imagem:', error);
                    }
                }
            }
        });

        return this.client;
    }
}
