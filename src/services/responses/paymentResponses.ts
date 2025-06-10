// src/services/responses/paymentResponses.ts

export const qrCodePixUrl =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Link_pra_pagina_principal_da_Wikipedia-PT_em_codigo_QR_b.svg/1200px-Link_pra_pagina_principal_da_Wikipedia-PT_em_codigo_QR_b.svg.png';

export const handlePaymentChoice = (choice: number) => {
    if (choice === 1) {
        return {
            response: `📲 Pague com PIX agora mesmo!\n\nClique no botão abaixo ou copie o código:\n\n🔗 Copiar e Colar:\npix@jcborracharia.com.br\n\nOu escaneie o QR Code abaixo:`,
            imageUrl: qrCodePixUrl
        };
    }

    if (choice === 2) {
        return {
            response: `📍 Você optou por pagar em dinheiro.\n\nNos encontre na:\nRua das Rodas, 123, Bairro Centro\nPróximo ao posto JC.`,
            // Link estático do Google Maps (substitua pela sua localização real)
            imageUrl: 'https://maps.googleapis.com/maps/api/staticmap?center=-23.5618172,-46.6627483&zoom=15&size=400x300&markers=color:red%7Clabel:C%7C-23.5618172,-46.6627483&key=SUA_CHAVE_DO_GOOGLE_MAPS'
        };
    }

    return null;
};