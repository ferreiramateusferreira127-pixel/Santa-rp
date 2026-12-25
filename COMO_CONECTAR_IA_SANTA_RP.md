# Conectar a IA Groq ao Santa RP

A integração do Santa RP está preparada para o endpoint de Chat Completions da Groq:

- Endpoint: https://api.groq.com/openai/v1/chat/completions
- Modelo inicial: openai/gpt-oss-20b
- Plano: começar pelo nível gratuito, respeitando os limites mostrados no painel da conta.

A documentação oficial confirma a compatibilidade da API Groq com o formato OpenAI e publica os limites por modelo. Esses limites podem mudar e os valores exatos da conta devem ser conferidos no painel oficial.

## Configuração da chave

Como o usuário do projeto é menor de idade, um responsável adulto deve verificar os termos, a idade mínima, a privacidade e as condições atuais do serviço e, se for permitido, cuidar da criação/configuração da conta e da chave.

1. O responsável acessa o console oficial da Groq: https://console.groq.com/
2. Confere os termos e o plano gratuito disponível.
3. Se decidir prosseguir, cria uma API key no painel.
4. No repositório Santa-rp, abre Settings → Secrets and variables → Actions.
5. Em Repository secrets, cria um segredo com o nome exato SANTA_RP_AI_API_KEY e cola a chave diretamente no campo do GitHub.
6. Não envie a chave no ChatGPT, não coloque em arquivos do repositório e não compartilhe em prints.

Não é necessário criar variáveis de endpoint ou modelo: o workflow já usa os valores Groq acima.

## Executar

Depois que o responsável configurar o segredo, abra Actions → Santa RP - Agentes automáticos → Run workflow. A execução manual chama os seis agentes e publica o relatório como artefato.

A execução diária continua desativada por padrão. Só deve ser ativada se o responsável revisar limites, privacidade e custos e decidir habilitá-la.

## Segurança e limites

- A chave fica apenas em GitHub Actions Secrets.
- O agente externo só roda em execução manual ou agendada explicitamente habilitada.
- Os seis papéis usam o mesmo modelo; não são seis serviços de IA separados.
- Esta primeira versão é somente leitura: a IA produz análises e recomendações, mas não altera o jogo, baixa modelos ou faz merge.
- O Pesquisador não tem navegação web nesta versão.
- O Avaliador não consegue confirmar qualidade visual de um GLB sem renderização/imagem.
- Um build bem-sucedido não substitui teste real no celular.
- O plano gratuito tem limites e disponibilidade que podem mudar; não é garantido como serviço ilimitado ou permanente.

## Fontes oficiais

- Groq OpenAI Compatibility: https://console.groq.com/docs/openai
- Groq Rate Limits: https://console.groq.com/docs/rate-limits
- Groq Quickstart: https://console.groq.com/docs/quickstart
