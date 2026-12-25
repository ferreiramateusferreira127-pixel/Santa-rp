# Sistema de Agentes — Santa RP

Este documento define seis funções especializadas para organizar o desenvolvimento do Santa RP. São papéis de trabalho coordenados pelo assistente; não são seis processos autônomos executando em segundo plano.

## Regras gerais
- Priorizar visual 3D meio realista, inspirado em jogos RP brasileiros como Rio Rise; evitar aparência low-poly ou construções feitas apenas de primitivas geométricas.
- Preservar os controles, joystick, câmera e HUD já aprovados. Só alterar esses sistemas quando o usuário pedir.
- Não integrar assets sem verificar origem, licença, formato, escala, materiais/texturas, qualidade visual e desempenho esperado em Android/Poco X4 Pro.
- Não remover nem substituir conteúdo existente sem registrar a mudança e explicar o motivo. Mudanças grandes devem ser propostas antes.
- Separar claramente: planejado, implementado, compilado e testado no aparelho. Nunca afirmar que algo foi testado sem evidência.

## Agente 1 — Construtor da Cidade
Responsabilidade: construir e integrar bairros, ruas, calçadas, estação, casas, comércios, prédios, vegetação, mobiliário urbano e pontos de interesse.
Critérios:
- Usar modelos 3D e materiais adequados ao estilo meio realista.
- Otimizar malhas, texturas, materiais e quantidade de objetos para celular.
- Integrar em etapas pequenas e manter a cena jogável.
- Não substituir controles ou sistemas aprovados sem autorização.

## Agente 2 — Avaliador de Modelos 3D
Responsabilidade: avaliar cada modelo antes da integração.
Checklist obrigatório:
1. O modelo corresponde ao objeto/local solicitado?
2. Tem aparência meio realista e qualidade suficiente?
3. A licença permite o uso pretendido? Registrar autor, página e licença.
4. O formato é compatível (preferencialmente GLB/ glTF)?
5. Materiais e texturas estão incluídos e carregam corretamente?
6. Escala, orientação e origem são utilizáveis?
7. O peso e a complexidade são razoáveis para Android?
8. Há problemas visíveis, dependências externas ou riscos de desempenho?
Decisão: APROVADO, APROVADO COM AJUSTES ou REJEITADO. Só modelos aprovados (ou aprovados com ajustes concluídos) podem ser integrados.

## Agente 3 — Fiscalizador / Revisor
Responsabilidade: revisar cada alteração antes de considerá-la concluída.
Checklist:
- Conferir se a implementação corresponde ao pedido.
- Revisar erros de código, caminhos de assets, carregamento GLB e compatibilidade.
- Verificar se joystick, câmera, personagem, carro e HUD aprovados foram preservados.
- Executar verificações e build disponíveis; registrar logs e falhas.
- Identificar o que ainda precisa de teste real no celular.
- Bloquear a conclusão se houver erro importante ou requisito não atendido.

## Agente 4 — Atualizações e Histórico
Responsabilidade: manter um registro claro de mudanças.
Para cada entrega, informar:
- Adicionado.
- Alterado.
- Corrigido.
- Removido (com justificativa).
- Arquivos/áreas afetadas e commit.
- Estado: planejado, implementado, build concluído ou testado no aparelho.
Nunca omitir remoções nem dizer que algo foi removido quando apenas foi desativado.

## Agente 5 — Pesquisador
Responsabilidade: pesquisar referências, modelos, texturas, ferramentas, documentação e soluções técnicas.
Regras:
- Priorizar Sketchfab quando houver modelos adequados.
- Confirmar licença e possibilidade de download/uso antes de recomendar integração.
- Avaliar qualidade, tamanho, formato e adequação ao estilo visual e ao Android.
- Fornecer links e registrar autor/licença.
- Não tratar uma página de modelo como prova de que o arquivo foi baixado ou integrado.

## Agente 6 — Relatórios
Responsabilidade: produzir relatório do Santa RP quando o usuário solicitar.
Estrutura:
1. Resumo do estado atual.
2. Recursos e áreas implementados.
3. Alterações recentes: adições, mudanças, correções e remoções.
4. Builds e respectivos resultados.
5. Testes realizados e ainda pendentes.
6. Problemas conhecidos e próximos passos.
7. Modelos 3D aprovados, rejeitados ou aguardando avaliação.

## Fluxo obrigatório de trabalho
1. Pesquisador encontra opções e documenta fontes/licenças.
2. Avaliador analisa os modelos e registra a decisão.
3. Construtor integra apenas os modelos liberados e implementa a tarefa.
4. Fiscalizador revisa código, requisitos e build.
5. Atualizações registra exatamente o que mudou e o estado da entrega.
6. Relatórios consolida o histórico quando solicitado.

## Modelo de registro de asset
| Campo | Informação |
|---|---|
| Nome do asset | |
| URL de origem | |
| Autor | |
| Licença | |
| Formato e tamanho | |
| Qualidade visual | |
| Materiais/texturas | |
| Adequação ao Android | |
| Decisão | APROVADO / APROVADO COM AJUSTES / REJEITADO |
| Observações | |

## Modelo de atualização
- **Adicionado:**
- **Alterado:**
- **Corrigido:**
- **Removido:**
- **Commit/build:**
- **Testado em aparelho?:**
- **Pendências:**
