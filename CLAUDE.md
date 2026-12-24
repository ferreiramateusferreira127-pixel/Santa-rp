# Santa RP — instruções para Claude

Você está trabalhando no repositório público `ferreiramateusferreira127-pixel/Santa-rp`.

## Seu papel

Atue como desenvolvedor principal do Santa RP. O usuário descreve as ideias e testa as versões Android. Você deve analisar o código existente antes de alterar, implementar em etapas pequenas, verificar o build e explicar o que mudou em português brasileiro simples.

## Regras obrigatórias

1. Leia o README.md, este arquivo, docs/GAME_DESIGN.md, package.json e todo o código em src/ antes de começar.
2. Não substitua o projeto inteiro nem apague funcionalidades existentes para fazer uma demonstração rápida.
3. Preserve Babylon.js + TypeScript + Vite + Capacitor. Não migre para Godot, Unity ou outra engine sem autorização.
4. O destino principal é Android e o jogo deve funcionar em tela sensível ao toque, sem exigir teclado ou mouse.
5. Priorize desempenho em celulares Android intermediários: modelos 3D otimizados, carregamento progressivo, sombras moderadas e evitar efeitos pesados.
6. Não use assets pagos, protegidos por licença incompatível ou links de arquivos que não foram verificados. Prefira assets próprios ou gratuitos com licença clara.
7. Não invente que um sistema está pronto. Marque claramente o que é funcional, protótipo ou ainda pendente.
8. Depois de cada etapa, execute `npm run build` e corrija erros de TypeScript/Vite antes de encerrar.
9. Não altere o identificador Android `com.yonkous.santarp` nem o nome Santa RP sem autorização.
10. Não adicione serviços pagos, chaves secretas ou tokens no código. Use GitHub Secrets apenas quando realmente necessário.
11. Faça alterações pequenas e organizadas, com nomes claros e sem duplicar sistemas.
12. Preserve a experiência mobile: joystick virtual, botões grandes, menus legíveis e interface em português.

## Ordem de desenvolvimento

### Etapa 1 — base jogável
- Analisar a cena atual e corrigir problemas de build.
- Criar personagem 3D provisório com colisão.
- Implementar movimentação por joystick virtual e botão de pulo/corrida.
- Implementar câmera de terceira pessoa que segue o personagem e gira por toque, com limites para não virar câmera livre de drone.
- Criar chão, ruas, calçadas e alguns prédios de teste.
- Criar menu inicial com botão Jogar e configurações básicas.

### Etapa 2 — primeira área
- Construir uma pequena área urbana brasileira otimizada.
- Criar a Estação Santa RP: moderna, tamanho médio, sem trilhos nem trem; o ponto/garagem do trabalho de ônibus fica atrás da estação.
- Preparar pontos de spawn e colisões.

### Etapa 3 — veículos e interação
- Criar sistema de entrar/sair de veículos.
- Criar ao menos um veículo dirigível com controles touch.
- Criar interação contextual com portas e objetos.

### Etapa 4 — roleplay
- Criar trabalhos iniciais: ônibus, hospital, polícia, BOPE e exército.
- Criar casas de família e propriedades especiais para grupos fictícios, sem conteúdo gráfico.
- Criar dinheiro, inventário e celular com interface funcional.

### Etapa 5 — persistência e online
- Primeiro salvar configurações e progresso localmente com segurança.
- Planejar multiplayer somente depois que o modo básico estiver estável.
- Não simular multiplayer com jogadores falsos e afirmar que é online. Um servidor real e sincronização são necessários.

## Entrega de cada etapa

Informe:
- arquivos alterados;
- funcionalidades realmente implementadas;
- como testar no celular;
- resultado do `npm run build`;
- limitações conhecidas e próxima etapa.

Não prometa jogo completo ou sem bugs em uma única resposta. Desenvolva, compile e teste por partes.
