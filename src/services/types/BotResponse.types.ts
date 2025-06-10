// src/services/types/BotResponse.types.ts

export type BotResponse = {
    response: string;
    options?: string[];
    imageUrl?: string;
    responses?: Array<{ text: string; imageUrl: string }>;
};