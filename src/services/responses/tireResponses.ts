// src/services/responses/tireResponses.ts

export const tireModels = [
    {
        name: 'Pneu Pirelli Cinturato',
        price: 'R$ 420,00',
        imageUrl: 'https://kdpneus.vteximg.com.br/arquivos/ids/176130-361-361/Pneu-Nexen-Npriz-GX-principal-kdpneus.jpg?v=637967998912000000',
        description: 'Pneu premium para carros de passeio, excelente aderência e durabilidade.'
    },
    {
        name: 'Pneu Michelin Energy',
        price: 'R$ 390,00',
        imageUrl: 'https://dxm.contentcenter.michelin.com/api/wedia/dam/transform/b98rpyxf61b4xm69hss7h6oyne/4w-387_3528708368866_tire_michelin_energy-xm2-plus_205-slash-55-r16-91v_a_main_1-30_nopad.webp?t=resize&height=500',
        description: 'Ideal para uso urbano e rodoviário, baixo consumo de combustível.'
    },
    {
        name: 'Pneu Goodyear Eagle',
        price: 'R$ 450,00',
        imageUrl: 'https://www.goodyear.lat/images/perspective/01005053045.png',
        description: 'Alta performance, indicado para veículos esportivos e SUVs.'
    }
];

export const tireMenu = () => ({
    response: `🛞 PNEUS NOVOS E USADOS

Oferecemos pneus de alta qualidade para carros, motos e picapes – tudo com garantia e preços que cabem no seu orçamento!

💰 A partir de R$ 350,00

👉 Quer ver quais modelos temos disponíveis?  
👉 Ou prefere agendar uma visita pra trocar já?

Digite:
1 - Ver modelos disponíveis
2 - Agendar horário`,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSik02xD7a4rGPAudSeAl4scEYcB2nPPUIweA&s'
});

export const listTireModels = () => ({
    responses: tireModels.map(model => ({
        text: `🛞 **${model.name}**\n\n${model.description}\n\n💰 Preço: ${model.price}`,
        imageUrl: model.imageUrl
    }))
});

export const getTireDetails = (index: number) => {
    const model = tireModels[index];
    return {
        response: `✅ Você selecionou:\n\n**${model.name}**\n\n💰 Preço: ${model.price}\n\nComo deseja pagar?\n\nDigite:\n1 - PIX\n2 - Dinheiro`
    };
};