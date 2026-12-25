# Games I.A

Games I.A é a central de trabalho para desenvolvimento de jogos, começando pelo Santa RP.

## Modelo de funcionamento

- Uma única inteligência central, o ChatGPT, coordena seis especializações: City Builder, Especialista 3D, Inspetor de qualidade, Gerente de projeto, Pesquisador e Relator.
- Os seis agentes são papéis especializados da mesma inteligência, não seis IAs independentes.
- O aplicativo Games I.A é a interface/protótipo. Ele ainda não executa alterações no repositório nem chama o ChatGPT diretamente.
- As tarefas são executadas pelo ChatGPT nesta conversa, usando as ferramentas disponíveis e confirmando o que foi realmente alterado.

## Regras

- Não usar Groq, chaves de API ou serviços pagos.
- Não colocar tokens ou senhas no aplicativo ou no repositório.
- Não afirmar que um agente executou algo sem evidência.
- Preservar os controles, joystick, câmera e HUD aprovados do Santa RP.
- Priorizar modelos 3D meio realistas, verificando licença, formato, materiais e desempenho antes da integração.
- Separar claramente planejado, implementado, compilado e testado no aparelho.

## Projeto inicial

Santa RP: jogo brasileiro de roleplay 3D para Android.

## Limites atuais

- O APK Games I.A é uma interface local e não é, por si só, o motor de IA.
- O workflow do GitHub faz verificações estáticas e compilações; não constrói a cidade nem executa os seis agentes como IAs independentes.
- O ChatGPT só pode trabalhar quando a conversa e as ferramentas necessárias estiverem disponíveis; não trabalha em segundo plano depois que o chat é fechado.
