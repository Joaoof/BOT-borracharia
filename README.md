# 🤖 Bot Borracharia WhatsApp

Bot automatizado para atendimento de serviços de borracharia via WhatsApp, desenvolvido com TypeScript e Venom Bot.

## 📋 Sobre o Projeto

O Bot Borracharia é uma solução automatizada que facilita o atendimento de clientes via WhatsApp. O bot oferece um menu interativo para consulta de serviços, visualização de produtos (pneus), informações sobre alinhamento, remendos e peças, além de processar formas de pagamento.

## ✨ Funcionalidades

- 💬 **Atendimento Automatizado**: Responde automaticamente às mensagens dos clientes com menu interativo
- 🛞 **Catálogo de Pneus**: Exibe modelos de pneus disponíveis com imagens e especificações
- 🔧 **Serviços Disponíveis**: 
  - Venda de pneus
  - Alinhamento e balanceamento
  - Remendo de pneus
  - Peças e acessórios
- 💳 **Formas de Pagamento**: Suporte para PIX e cartão de crédito
- 📸 **Envio de Imagens**: Compartilha fotos dos produtos automaticamente
- 🎯 **Navegação por Números**: Interface simples com opções numeradas

## 🚀 Tecnologias Utilizadas

- **TypeScript** - Linguagem de programação
- **Node.js** - Runtime JavaScript
- **Venom Bot** - Framework para automação do WhatsApp Web
- **Puppeteer** - Controle do navegador para WhatsApp Web

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Google Chrome instalado no sistema

## 🔧 Instalação

### Instalação Local

1. Clone o repositório:
```bash
git clone https://github.com/Joaoof/bot-borracharia.git
cd bot-borracharia
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o caminho do Chrome (se necessário):

Edite o arquivo `src/bot/BotAdapter.ts` e ajuste o caminho do navegador:
```typescript
browserPathExecutable: '/usr/bin/google-chrome', // Ajuste conforme seu sistema
```

Caminhos comuns:
- Linux: `/usr/bin/google-chrome`
- macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`
- Windows: `C:Program FilesGoogleChromeApplicationchrome.exe`

4. Inicie o bot:
```bash
npm start
```

Se necessário, informe o caminho do Chrome via variável de ambiente:
```bash
CHROME_PATH=/usr/bin/google-chrome npm start
```

5. Escaneie o QR Code que aparecerá no terminal com seu WhatsApp

## 📱 Como Usar

### Fluxo de Conversação

1. **Primeira Mensagem**: O cliente envia qualquer mensagem e recebe as boas-vindas com o menu principal

2. **Menu Principal**:
   ```
   Bem-vindo à JC Borracharia! 🛞
   
   Digite:
   1 - Pneus
   2 - Alinhamento
   3 - Remendo
   4 - Peças
   ```

3. **Opção Pneus (1)**:
   - Exibe submenu com opção para ver modelos disponíveis
   - Cliente pode escolher entre diferentes modelos
   - Cada modelo exibe foto, especificações e preço
   - Oferece opções de pagamento (PIX ou Cartão)

4. **Outras Opções (2, 3, 4)**:
   - Exibem informações específicas sobre cada serviço
   - Retornam ao menu principal automaticamente

### Comandos Disponíveis

O bot responde a:
- Números de **1 a 4** para navegar no menu principal
- **"pneu"** ou **"pneus"** para acessar o catálogo
- **"menu"**, **"olá"** ou **"bem-vindo"** para voltar ao início

## 🛠️ Estrutura do Projeto

```
bot-borracharia/
├── src/
│   ├── bot/
│   │   └── BotAdapter.ts          # Adaptador principal do Venom Bot
│   ├── services/
│   │   ├── MessageResponderService.ts  # Lógica de respostas
│   │   ├── types/
│   │   │   └── BotResponse.types.ts    # Tipos TypeScript
│   │   └── responses/
│   │       ├── welcomeResponses.ts     # Mensagens de boas-vindas
│   │       ├── tireResponses.ts        # Respostas sobre pneus
│   │       └── paymentResponses.ts     # Opções de pagamento
│   └── index.ts                   # Ponto de entrada da aplicação
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Personalização

### Adicionar Novos Serviços

Edite `src/services/MessageResponderService.ts` e adicione novos padrões de resposta:

```typescript
if (/novo-servico/i.test(content)) {
  return Promise.resolve({
    response: 'Informações sobre o novo serviço',
    options: ['Opção 1', 'Opção 2']
  });
}
```

### Modificar Modelos de Pneus

Edite `src/services/responses/tireResponses.ts` para adicionar ou modificar modelos:

```typescript
export const tireModels = [
  {
    name: 'Novo Modelo',
    specs: 'Especificações',
    price: 'R$ 000,00',
    imageUrl: 'URL_DA_IMAGEM'
  }
];
```

### Alterar Mensagens de Boas-vindas

Edite `src/services/responses/welcomeResponses.ts`:

```typescript
export function welcomeMessage(): BotResponse {
  return {
    response: 'Sua mensagem personalizada aqui!',
    options: ['Opção 1', 'Opção 2', 'Opção 3']
  };
}
```

## ⚙️ Configurações Avançadas

### Opções do Venom Bot

No arquivo `src/bot/BotAdapter.ts`, você pode ajustar:

```typescript
{
  headless: false,           // true para rodar sem interface gráfica
  devtools: false,           // true para abrir DevTools
  debug: false,              // true para logs detalhados
  logQR: true,               // Exibir QR code no console
  autoClose: 60000,          // Tempo para fechar automaticamente (ms)
  disableSpins: true,        // Desabilitar animações de loading
  disableWelcome: true       // Desabilitar mensagem de boas-vindas do Venom
}
```

### Modo Headless (Servidor)

Para rodar em servidor sem interface gráfica:

```typescript
headless: true,
browserArgs: [
  '--no-sandbox',
  '--disable-setuid-sandbox',
  '--disable-dev-shm-usage',
  '--disable-gpu'
]
```

## 🧪 Scripts Disponíveis

```bash
npm start          # Inicia o bot
npm run dev        # Inicia em modo desenvolvimento
npm run build      # Compila TypeScript para JavaScript
npm run typecheck  # Valida tipagem sem gerar arquivos
npm test           # Executa testes (se configurados)
```

## 🐛 Solução de Problemas

### QR Code não aparece
- Verifique se o Chrome está instalado corretamente
- Confirme o caminho do `browserPathExecutable`
- Tente com `headless: false`

### Bot não responde
- Verifique se o número é de um contato individual (não grupo)
- Confirme que a sessão do WhatsApp está ativa
- Veja os logs no console para erros

### Erro ao iniciar com `sharp`/`libvips`
- Execute `npm install --include=optional`
- No Linux, instale a biblioteca: `sudo apt-get install -y libvips`
- Tente iniciar novamente com `npm start`

### Erro ao enviar imagens
- Verifique se as URLs das imagens estão acessíveis
- Confirme que as URLs são públicas e válidas
- Teste as URLs diretamente no navegador

## 📝 Licença

Este projeto está sob a licença ISC.

## 👤 Autor

**João**

- GitHub: [@Joaoof](https://github.com/Joaoof)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abrir um Pull Request

## 📞 Suporte

Se você tiver dúvidas ou problemas:

- Abra uma [issue](https://github.com/Joaoof/bot-borracharia/issues)
- Consulte a documentação do [Venom Bot](https://github.com/orkestral/venom)

---

⭐ Se este projeto foi útil, considere dar uma estrela no repositório!
