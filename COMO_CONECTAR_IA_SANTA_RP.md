# Conectar a IA ao Santa RP

O sistema de seis agentes foi preparado para usar qualquer serviço que ofereça uma API compatível com OpenAI Chat Completions. Nenhuma chave é armazenada no código.

## Configuração necessária

Um responsável adulto deve escolher um provedor cujos termos permitam o uso pretendido, verificar idade mínima, privacidade e cobrança, e então configurar no GitHub:

1. Abra Settings → Secrets and variables → Actions do repositório.
2. Em Variables, crie:
   - SANTA_RP_AI_API_URL: URL completa do endpoint de chat completions do provedor.
   - SANTA_RP_AI_MODEL: identificador exato do modelo permitido pelo provedor.
   - SANTA_RP_AI_SCHEDULE_ENABLED: use true somente se o responsável tiver verificado os limites/custos e quiser permitir execução agendada.
3. Em Secrets, crie:
   - SANTA_RP_AI_API_KEY: chave privada da API.
4. Nunca coloque a chave em arquivos do repositório, mensagens, prints ou código-fonte.

A URL e o nome do modelo dependem do provedor escolhido. Não copie exemplos de outro serviço sem confirmar a documentação atual dele.

## Como executar

- A execução manual do workflow Santa RP - Agentes automáticos chama os seis agentes quando as três configurações obrigatórias estão presentes.
- A execução agendada só chama a IA se SANTA_RP_AI_SCHEDULE_ENABLED estiver definido como true.
- Push e pull request continuam fazendo as verificações e o build, sem chamar a API de IA automaticamente.
- O relatório é publicado no artifact Santa-RP-relatorio-agentes.

## O que esta primeira versão faz

- Seis chamadas especializadas ao modelo, uma para cada função definida em AGENTES_SANTA_RP.md.
- Lê o inventário do projeto e metadados estruturais dos arquivos GLB.
- Produz recomendações, triagem técnica, fiscalização e relatório consolidado.
- Não altera código, não baixa modelos e não faz merge. Isso evita que uma resposta incorreta da IA modifique o jogo sem revisão.

## Limitações importantes

- O agente Pesquisador não tem navegação web nesta versão; ele informa o que precisa ser pesquisado e verificado.
- O Avaliador lê cabeçalho e metadados GLB, mas não consegue aprovar aparência visual sem imagens/renderizações.
- Build aprovado não significa que o jogo foi testado no celular.
- O modelo pode errar. Toda alteração futura deve passar por revisão e build antes de ser integrada.
