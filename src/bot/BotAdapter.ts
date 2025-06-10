import { create, Whatsapp } from 'venom-bot';
import { MessageResponderService } from '../services/MessageResponderService';

export class BotAdapter {
    private client!: Whatsapp;
    private responder: MessageResponderService;
    private greetedUsers: Set<string> = new Set(); // Registro de usuários já saudados

    constructor() {
        this.responder = new MessageResponderService();
    }

    public async start(): Promise<Whatsapp> {
        this.client = await create(
            'JCBorrachariaBot',
            (base64Qrimg, asciiQR, attempts, urlCode) => {
                console.log('QR Code recebido:', base64Qrimg);
                console.log('QR Code ASCII:', asciiQR);
                console.log('Tentativas:', attempts);
                console.log('URL Code:', urlCode);
            },
            (statusSession, sessionData) => {
                console.log('Status da sessão:', statusSession);
                console.log('Dados da sessão:', sessionData);
            },
            {
                headless: false,
                devtools: false,
                debug: false,
                logQR: true,
                browserPathExecutable: '/usr/bin/google-chrome',
                browserArgs: ['--no-sandbox', '--disable-setuid-sandbox'],
                updatesLog: true,
                autoClose: 60000,
                disableSpins: true,
                disableWelcome: true
            }
        );

        this.client.onMessage(async (msg) => {
            if (!msg.isGroupMsg && msg.from.endsWith('@c.us')) {
                const userKey = msg.from;
                const messageText = msg.body.trim().toLowerCase();

                // Se for a primeira interação, envia boas-vindas
                if (!this.greetedUsers.has(userKey)) {
                    const welcome = await this.responder.generateResponse(msg.body);
                    await this.client.sendText(userKey, welcome.response);
                    this.greetedUsers.add(userKey);
                    return;
                }

                // Verifica se é um número válido (1 a 4)
                const selectedOption = parseInt(messageText, 10);
                if (!isNaN(selectedOption) && selectedOption >= 1 && selectedOption <= 4) {
                    const services = ["Pneus", "Alinhamento", "Remendo", "Peças"];
                    const serviceName = services[selectedOption - 1];

                    const result = await this.responder.generateResponse(serviceName);

                    let fullMessage = result.response;

                    if (result.options && result.options.length > 0) {
                        fullMessage += "\n\nDigite:\n";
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

                // Processa como texto normal (ex: "pneu", "alinhamento")
                const result = await this.responder.generateResponse(messageText);

                // Se for resposta com várias mensagens (ex: lista de modelos)
                if (result.responses && Array.isArray(result.responses)) {
                    await this.client.sendText(userKey, "🛞 Aqui estão os modelos de pneus disponíveis:");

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

                    await this.client.sendText(userKey, "Digite o número do modelo escolhido (1, 2 ou 3):");
                    return;
                }

                // Resposta única com ou sem imagem
                let fullMessage = result.response || '';

                if (result.options && result.options.length > 0) {
                    fullMessage += "\n\nDigite:\n";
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