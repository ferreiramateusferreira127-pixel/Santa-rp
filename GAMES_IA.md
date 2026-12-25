# Games I.A

Games I.A é o assistente de inteligência artificial planejado para apoiar o desenvolvimento de jogos, começando pelo Santa RP.

## Identidade

- Nome: Games I.A
- Missão: ajudar a planejar, construir, revisar e documentar jogos.
- Primeiro projeto atendido: Santa RP.
- Idioma inicial: português do Brasil.

## O que a primeira versão fará

1. Receber tarefas e perguntas sobre o projeto.
2. Ler arquivos selecionados do repositório para entender o contexto.
3. Dividir o trabalho em seis funções especializadas:
   - Construtor: propõe e planeja melhorias para a cidade e os sistemas do jogo.
   - Avaliador 3D: verifica metadados dos modelos e registra o que ainda exige inspeção visual e de licença.
   - Inspetor: analisa código e resultados de build, sem confundir build com teste no celular.
   - Atualizações: resume mudanças confirmadas no repositório.
   - Pesquisador: prepara pesquisas e critérios; só afirma que pesquisou fontes externas quando houver ferramenta de navegação disponível.
   - Relatórios: reúne resultados, pendências e próximos passos.
4. Produzir relatórios em português.

## Arquitetura inicial

A primeira implementação reutiliza a integração Groq já preparada em `scripts/agents/santa-agents.mjs`. Os seis papéis são executados pelo mesmo modelo de IA com instruções diferentes; não são seis modelos independentes.

A chave da API deve existir somente como segredo do GitHub Actions (`SANTA_RP_AI_API_KEY`). Nunca salvar chaves no código, em commits, issues ou relatórios.

## Limites da primeira versão

- A IA gera análises e recomendações; não modifica automaticamente o jogo.
- Não baixa nem importa modelos 3D automaticamente.
- Não faz merge nem publica versões por conta própria.
- Não afirma qualidade visual de modelos GLB sem imagens/renderizações.
- Não afirma que o jogo foi testado num aparelho sem evidência de teste real.
- A execução externa é manual por padrão; automações recorrentes exigem revisão de limites, privacidade e custos.

## Etapas de evolução

1. Fundação: identidade, regras de segurança e integração existente.
2. Painel: interface simples para enviar tarefas e ler relatórios.
3. Contexto: seleção segura dos arquivos do projeto que a IA pode consultar.
4. Ferramentas controladas: propor alterações em branches separadas e apresentar diffs para revisão humana.
5. Expansão: permitir que Games I.A apoie outros projetos de jogos além do Santa RP.

## Critério de conclusão

Games I.A só deve ser descrita como funcional quando uma execução real for confirmada, os resultados forem inspecionados e as limitações forem comunicadas. Criar esta documentação não significa que uma IA independente ou um painel já estejam prontos.
