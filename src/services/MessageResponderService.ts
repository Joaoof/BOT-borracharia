// src/services/MessageResponderService.ts

import { BotResponse } from './types/BotResponse.types';
import * as Welcome from './responses/welcomeResponses';
import * as Tire from './responses/tireResponses';
import * as Payment from './responses/paymentResponses';

export class MessageResponderService {
    public generateResponse(message: string): Promise<BotResponse> {
        const content = message.toLowerCase();

        if (/bem[- ]vindo|ol[áa]|menu/.test(content)) {
            return Promise.resolve(Welcome.welcomeMessage());
        }

        if (/pneu/i.test(content)) {
            return Promise.resolve(Tire.tireMenu());
        }

        if (/1 - ver modelos disponíveis|1/.test(content)) {
            const tireModelsResult = Tire.listTireModels();
            return Promise.resolve({
                response: 'Aqui estão os modelos de pneus disponíveis:',
                responses: tireModelsResult.responses
            });
        }

        // Se for número entre 1 e 3 (escolha de modelo)
        const selectedModel = parseInt(content, 10);
        if (!isNaN(selectedModel) && selectedModel >= 1 && selectedModel <= Tire.tireModels.length) {
            const details = Tire.getTireDetails(selectedModel - 1);
            return Promise.resolve(details);
        }

        // Escolha de forma de pagamento
        const paymentChoice = parseInt(content, 10);
        if (!isNaN(paymentChoice)) {
            if (paymentChoice === 1 || paymentChoice === 2) {
                const payment = Payment.handlePaymentChoice(paymentChoice);
                if (payment) {
                    return Promise.resolve(payment);
                }
            }
        }

        return Promise.resolve(Welcome.defaultMessage());
    }
}