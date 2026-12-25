// Games I.A Engine 1.1 — motor local especializado em desenvolvimento de jogos.
// Offline e sem API. Interpreta pedidos por regras; não é um modelo generativo.
export const agents = [
  {id:"city",name:"City Builder",description:"Planejamento de mapas, cidades, ruas, bairros e ambientes.",keywords:["cidade","mapa","rua","bairro","spawn","estação","constru","ambiente","lobby","praça","avenida","terminal"]},
  {id:"model3d",name:"Avaliador 3D",description:"Avaliação de modelos, formatos, materiais, escala, desempenho e licença.",keywords:["modelo","3d","glb","gltf","obj","fbx","textura","material","sketchfab","malha","asset"]},
  {id:"qa",name:"Inspetor de qualidade",description:"Revisão de código, bugs, compatibilidade, desempenho e testes.",keywords:["erro","bug","test","corrigir","qualidade","desempenho","build","apk","código","script"]},
  {id:"updates",name:"Gerenciador de atualizações",description:"Registro claro do que foi adicionado, alterado ou removido.",keywords:["atualização","adicionado","removido","mudança","progresso","versão","histórico"]},
  {id:"research",name:"Pesquisador",description:"Organização de referências e critérios de pesquisa para jogos.",keywords:["pesquisar","referência","procurar","engine","godot","unity","babylon","tutorial","solução"]},
  {id:"reports",name:"Relatórios",description:"Relatórios de estado, pendências, riscos e próximas etapas.",keywords:["relatório","resumo","status","andamento","pendência","etapas"]}
];

const guides = {
 model3d: "CHECKLIST DE MODELO 3D\n1. Confirmar formato aceito pela engine.\n2. Conferir escala, orientação e ponto de origem.\n3. Avaliar malha, materiais e texturas.\n4. Verificar colisões e custo de renderização no celular.\n5. Confirmar licença e atribuição.\n\nPara avaliar um item específico, envie o link ou arquivo, a engine e o dispositivo-alvo.",
 qa: "ROTEIRO DE QUALIDADE\n1. Reproduzir o problema.\n2. Registrar dispositivo, versão e passos.\n3. Verificar console e logs.\n4. Isolar uma causa por vez.\n5. Repetir os testes principais.\n6. Marcar cada resultado como aprovado, falhou ou não testado.\n\nEnvie o erro, trecho de código ou log para uma análise direcionada.",
 updates: "REGISTRO DE ALTERAÇÕES\n• Adicionado: item e localização.\n• Alterado: antes → depois.\n• Removido: item e motivo.\n• Testes: resultado confirmado.\n• Pendente: próxima tarefa.\n\nNão marque algo como concluído sem evidência no projeto.",
 research: "PLANO DE PESQUISA\n1. Definir o que precisa ser encontrado.\n2. Filtrar por engine, formato, estilo visual e desempenho.\n3. Conferir licença e atribuição.\n4. Comparar qualidade e compatibilidade.\n5. Guardar fonte e decisão.\n\nEste modo local não navega na internet; ele prepara os critérios de pesquisa.",
 reports: "MODELO DE RELATÓRIO\n• Estado atual: confirmado / não confirmado.\n• Adicionado: itens comprovados.\n• Removido: itens comprovados.\n• Testes realizados: resultados.\n• Problemas conhecidos: lista.\n• Próximas etapas: tarefas.\n\nPosso organizar os dados que você fornecer, mas não leio o repositório automaticamente."
};

function extractSize(text) {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*(?:x|×|por)\s*(\d+(?:[.,]\d+)?)\s*(m|metros?)?/i);
  return m ? m[1].replace(",",".") + " × " + m[2].replace(",",".") + (m[3] ? " m" : " (unidade não informada)") : null;
}
function cityPlan(message) {
  const t = message.toLocaleLowerCase("pt-BR");
  const size = extractSize(message);
  const areas = [
    ["estação","Estação Santa RP"],
    ["spawn","área de spawn"],
    ["bairro","bairro"],
    ["hospital","hospital"],
    ["delegacia","delegacia"],
    ["praça","praça central"],
    ["terminal","terminal de ônibus"],
    ["aeroporto","aeroporto"],
    ["cidade","área urbana da cidade"]
  ];
  const found = areas.find(([key]) => t.includes(key));
  const area = found ? found[1] : "área solicitada";
  const style = t.includes("meio realista") || t.includes("semi-realista") || t.includes("realista")
    ? "meio realista, com proporções urbanas brasileiras, materiais PBR moderados e detalhes sem excesso de polígonos"
    : "coerente e otimizado para o estilo visual definido no projeto";
  const features = ["ruas e acessos", "calçadas e travessias", "iluminação pública", "sinalização e mobiliário urbano"];
  const featureTerms = [["ônibus","pontos de ônibus"],["prédio","edificações"],["casa","casas"],["árvore","vegetação"],["loja","comércio"],["estacionamento","estacionamento"]];
  for (const [key,label] of featureTerms) if (t.includes(key)) features.push(label);
  const lines = [
    "PLANO PERSONALIZADO — " + area.toUpperCase(),
    "Objetivo: criar " + area + " como uma área navegável e fácil de reconhecer no Santa RP.",
    "Dimensão informada: " + (size || "a definir; confirme largura e comprimento para fechar a implantação."),
    "Estilo: " + style + ".",
    "",
    "1. ORGANIZAÇÃO DO ESPAÇO",
    "• Definir uma entrada principal e uma saída clara.",
    "• Reservar uma área central para o ponto de referência da região.",
    "• Separar circulação de pedestres, veículos e áreas de permanência.",
    "2. RUAS E CIRCULAÇÃO",
    "• Criar via de acesso conectada à malha viária existente.",
    "• Prever calçadas contínuas, travessias e espaço para manobras.",
    "• Evitar becos sem saída desnecessários e cruzamentos confusos.",
    "3. PONTOS DE INTERESSE",
    ...features.map(x => "• " + x + "."),
    "4. ASSETS 3D NECESSÁRIOS",
    "• Módulos de rua, calçada, meio-fio e faixa de pedestres.",
    "• Postes, placas, bancos, lixeiras e abrigos de ônibus quando aplicável.",
    "• Edificações e vegetação com escala consistente.",
    "• Colisores simples para chão, paredes e objetos grandes.",
    "5. INTEGRAÇÃO NO SANTA RP",
    "• Montar primeiro o terreno e as vias; depois edifícios e detalhes.",
    "• Usar modelos GLB/glTF otimizados e testar no Poco X4 Pro.",
    "• Conferir escala do personagem, colisões, orientação e desempenho.",
    "• Integrar em uma cópia/branch de teste, preservando controles e áreas já aprovadas.",
    "",
    "PRÓXIMO PASSO",
    size ? "A dimensão foi identificada. A próxima decisão é definir onde essa área se conecta ao mapa atual." : "Informe a largura × comprimento em metros para ajustar o layout.",
    "Se quiser, descreva também a ligação com a rua ou área que já existe."
  ];
  return lines.join("\n");
}

export function routeTask(message) {
  const normalized = message.toLocaleLowerCase("pt-BR");
  const ranked = agents.map(agent => ({
    agent,
    score: agent.keywords.reduce((sum, word) => sum + (normalized.includes(word) ? 1 : 0), 0)
  })).sort((a,b) => b.score-a.score);
  const selected = ranked[0].score > 0 ? ranked[0].agent : agents[2];
  const intro = "Agente selecionado: " + selected.name;
  const response = selected.id === "city" ? cityPlan(message) : guides[selected.id];
  return intro + "\n\n" + selected.description + "\n\n" + response +
    "\n\nLimite desta versão: o motor interpreta pedidos por regras locais. Não gera modelos 3D, não altera arquivos do jogo e não executa tarefas sozinho.";
}
