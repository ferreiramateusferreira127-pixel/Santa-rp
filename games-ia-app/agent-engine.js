// Games I.A Engine 1.0 — motor local especializado em desenvolvimento de jogos.
// Funciona sem API, conta externa ou cobrança. Não é um modelo generativo: usa regras e conhecimento estruturado.
export const agents = [
  {id:"city",name:"City Builder",description:"Planejamento de mapas, cidades, ruas, bairros e ambientes.",keywords:["cidade","mapa","rua","bairro","spawn","estação","constru","ambiente","lobby"]},
  {id:"model3d",name:"Avaliador 3D",description:"Avaliação de modelos, formatos, materiais, escala, desempenho e licença.",keywords:["modelo","3d","glb","gltf","obj","fbx","textura","material","sketchfab","malha"]},
  {id:"qa",name:"Inspetor de qualidade",description:"Revisão de código, bugs, compatibilidade, desempenho e testes.",keywords:["erro","bug","test","corrigir","qualidade","desempenho","build","apk","código","script"]},
  {id:"updates",name:"Gerenciador de atualizações",description:"Registro claro do que foi adicionado, alterado ou removido.",keywords:["atualização","adicionado","removido","mudança","progresso","versão","histórico"]},
  {id:"research",name:"Pesquisador",description:"Organização de referências e critérios de pesquisa para jogos.",keywords:["pesquisar","referência","procurar","engine","godot","unity","babylon","tutorial","solução"]},
  {id:"reports",name:"Relatórios",description:"Relatórios de estado, pendências, riscos e próximas etapas.",keywords:["relatório","resumo","status","andamento","pendência","etapas"]}
];

const guides = {
 city: "PLANO DE CIDADE\n1. Definir a função da área.\n2. Desenhar ruas, acessos e circulação.\n3. Separar pontos de interesse e espaços públicos.\n4. Escolher assets 3D de escala e estilo compatíveis.\n5. Integrar por etapas e testar orientação, colisões e desempenho.\n\nPara detalhar, informe qual área do jogo será construída e o tamanho aproximado.",
 model3d: "CHECKLIST DE MODELO 3D\n• Formato compatível com a engine (por exemplo, GLB/glTF quando suportado).\n• Escala e orientação corretas.\n• Malha, materiais e texturas em bom estado.\n• Quantidade de polígonos adequada ao dispositivo.\n• Origem, colisões e nível de detalhe revisados.\n• Licença permite o uso pretendido.\n\nEnvie o arquivo ou link do modelo e diga qual engine será usada para uma avaliação concreta.",
 qa: "ROTEIRO DE QUALIDADE\n1. Reproduzir o problema.\n2. Registrar dispositivo, versão e passos.\n3. Verificar console e logs.\n4. Corrigir uma causa por vez.\n5. Repetir os testes principais.\n6. Registrar resultado: aprovado, falhou ou não testado.\n\nEnvie o erro, trecho de código ou log para uma análise específica.",
 updates: "REGISTRO DE ALTERAÇÕES\n• Adicionado: [item e localização]\n• Alterado: [antes → depois]\n• Removido: [item e motivo]\n• Testes: [resultado confirmado]\n• Pendente: [próxima tarefa]\n\nSó marque algo como concluído quando houver evidência no projeto.",
 research: "PLANO DE PESQUISA\n1. Definir o que precisa ser encontrado.\n2. Filtrar por engine, formato, estilo visual e desempenho.\n3. Conferir licença e atribuição exigida.\n4. Comparar qualidade e compatibilidade.\n5. Guardar fonte e decisão.\n\nEste modo local não navega na internet. Para pesquisar opções atuais, será necessária uma ferramenta de pesquisa conectada.",
 reports: "MODELO DE RELATÓRIO\n• Estado atual: [confirmado]\n• O que foi adicionado: [itens]\n• O que foi removido: [itens]\n• Testes realizados: [resultados]\n• Problemas conhecidos: [itens]\n• Próximas etapas: [tarefas]\n\nPosso organizar as informações que você fornecer; não consigo ler o repositório automaticamente nesta versão."
};

export function routeTask(message) {
  const normalized = message.toLocaleLowerCase("pt-BR");
  const ranked = agents.map(agent => ({
    agent,
    score: agent.keywords.reduce((sum, word) => sum + (normalized.includes(word) ? 1 : 0), 0)
  })).sort((a,b) => b.score-a.score);
  const selected = ranked[0].score > 0 ? ranked[0].agent : agents[2];
  const intro = ranked[0].score > 0
    ? "Agente selecionado: " + selected.name
    : "Não identifiquei uma área específica; encaminhei ao Inspetor para organizar o pedido.";
  return intro + "\n\n" + selected.description + "\n\n" + guides[selected.id] +
    "\n\nLimite desta versão: o motor usa regras locais. Ele não gera modelos 3D, não altera arquivos do jogo e não executa tarefas sozinho.";
}
