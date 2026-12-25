import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const apiUrl = process.env.SANTA_RP_AI_API_URL;
const apiKey = process.env.SANTA_RP_AI_API_KEY;
const model = process.env.SANTA_RP_AI_MODEL;
const reportDir = path.join(root, "agent-reports");
const reportFile = path.join(reportDir, "ia-relatorio.md");

fs.mkdirSync(reportDir, { recursive: true });

function readText(relativePath, maxChars = 7000) {
  const fullPath = path.join(root, relativePath);
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) return "(arquivo ausente)";
  try {
    const content = fs.readFileSync(fullPath, "utf8");
    return content.length > maxChars
      ? content.slice(0, maxChars) + "\n...[trecho reduzido pelo limite do relatório]..."
      : content;
  } catch {
    return "(não foi possível ler o arquivo)";
  }
}

function gitText(args) {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "(informação Git não disponível)";
  }
}

function listFiles(base, max = 100) {
  const found = [];
  const ignored = new Set(["node_modules", ".git", "dist", "android", ".gradle"]);
  function walk(dir) {
    if (!fs.existsSync(dir) || found.length >= max) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (found.length >= max) break;
      if (entry.isDirectory()) {
        if (!ignored.has(entry.name)) walk(path.join(dir, entry.name));
      } else {
        found.push(path.relative(root, path.join(dir, entry.name)));
      }
    }
  }
  walk(path.join(root, base));
  return found;
}

function inspectGlb(relativePath) {
  const fullPath = path.join(root, relativePath);
  const stat = fs.statSync(fullPath);
  const result = {
    file: relativePath,
    sizeMB: Number((stat.size / 1024 / 1024).toFixed(2)),
    validHeader: false,
    version: null,
    declaredLengthMatches: false,
    nodes: null,
    meshes: null,
    materials: null,
    textures: null,
    images: null,
    visualQuality: "não verificável sem renderização/visualização"
  };
  try {
    const data = fs.readFileSync(fullPath);
    if (data.length < 20 || data.toString("ascii", 0, 4) !== "glTF") return result;
    result.validHeader = true;
    result.version = data.readUInt32LE(4);
    result.declaredLengthMatches = data.readUInt32LE(8) === data.length;
    const chunkLength = data.readUInt32LE(12);
    const chunkType = data.readUInt32LE(16);
    if (chunkType === 0x4e4f534a && 20 + chunkLength <= data.length) {
      const json = JSON.parse(data.toString("utf8", 20, 20 + chunkLength).replace(/\0+$/g, "").trim());
      result.nodes = json.nodes?.length ?? 0;
      result.meshes = json.meshes?.length ?? 0;
      result.materials = json.materials?.length ?? 0;
      result.textures = json.textures?.length ?? 0;
      result.images = json.images?.length ?? 0;
    }
  } catch {
    result.jsonChunkReadable = false;
  }
  return result;
}

const modelFiles = listFiles("public/assets/models", 200).filter(file => file.toLowerCase().endsWith(".glb"));
const glbInventory = modelFiles.map(inspectGlb);
const fileInventory = [
  ...listFiles("src", 60),
  ...listFiles("public", 100).filter(file => !file.startsWith("public/assets/models/")),
  ...listFiles(".github", 40)
].slice(0, 140);
const commitMessage = gitText(["log", "-1", "--pretty=%s"]);
const changedFiles = gitText(["diff-tree", "--no-commit-id", "--name-status", "-r", "HEAD"]);
const buildStatus = process.env.SANTA_RP_BUILD_STATUS || "não informado";

if (!apiUrl || !apiKey || !model) {
  const missing = [
    !apiUrl ? "SANTA_RP_AI_API_URL (variável)" : null,
    !apiKey ? "SANTA_RP_AI_API_KEY (segredo)" : null,
    !model ? "SANTA_RP_AI_MODEL (variável)" : null
  ].filter(Boolean);
  const text = [
    "# Relatório dos agentes de IA — Santa RP",
    "",
    "- Estado: IA externa não executada.",
    "- Configuração ausente: " + missing.join(", ") + ".",
    "- Nenhuma chave foi solicitada ou impressa.",
    "- As verificações automáticas do GitHub Actions continuam funcionando.",
    ""
  ].join("\n");
  fs.writeFileSync(reportFile, text);
  console.log(text);
  process.exit(0);
}

const sharedRules = readText("AGENTES_SANTA_RP.md", 6500);
const packageInfo = readText("package.json", 2500);
const projectReadme = readText("README.md", 3000);
const mainCode = readText("src/main.ts", 8500);
const assetsText = JSON.stringify(glbInventory, null, 2);
const filesText = fileInventory.join("\n");

const roles = [
  {
    title: "1. Pesquisador",
    system: "Você é o Pesquisador do Santa RP. Trabalhe com honestidade, sem inventar fatos, licenças ou URLs. Você NÃO tem navegação web nesta execução. Não diga que pesquisou a internet. Priorize o estilo meio realista e Sketchfab conforme as regras do projeto. Entregue lacunas de pesquisa e critérios verificáveis para a próxima pesquisa externa.",
    user: "Regras do projeto:\n" + sharedRules + "\n\nInventário técnico dos GLBs:\n" + assetsText + "\n\nArquivos do projeto:\n" + filesText + "\n\nTarefa: identifique quais referências/modelos ainda precisam ser pesquisados, quais licenças e dados precisam ser confirmados e como evitar assets low-poly ou pesados. Não invente links."
  },
  {
    title: "2. Avaliador de modelos 3D",
    system: "Você é o Avaliador de Modelos 3D. Faça uma triagem técnica cuidadosa. Metadados não provam qualidade visual. Nunca aprove visualmente um modelo sem uma imagem/renderização. Classifique cada asset como triagem técnica aprovada, pendente de inspeção visual/licença ou rejeitada por problema técnico.",
    user: "Critérios obrigatórios:\n" + sharedRules + "\n\nMetadados GLB:\n" + assetsText + "\n\nTarefa: avalie cabeçalho, versão, tamanho, contagens de malhas/materiais/texturas e indique o que falta confirmar (visual, licença, escala, desempenho no celular)."
  },
  {
    title: "3. Construtor da cidade",
    system: "Você é o Construtor da Cidade do Santa RP. Proponha a próxima implementação em etapas pequenas. Não altere arquivos, não gere comandos de shell e não proponha substituir controles aprovados. Priorize a área de spawn e o visual meio realista.",
    user: "Regras e metas:\n" + sharedRules + "\n\npackage.json:\n" + packageInfo + "\n\nTrecho do código principal:\n" + mainCode + "\n\nTarefa: escolha uma próxima tarefa útil, explique arquivos que provavelmente seriam afetados, riscos e critérios de aceite. Não afirme que implementou nada."
  },
  {
    title: "4. Fiscalizador",
    system: "Você é o Fiscalizador do Santa RP. Seja rigoroso. Diferencie build, revisão estática e teste real em aparelho. Não diga que testou Android/Poco X4 Pro. Identifique riscos e bloqueadores.",
    user: "Build reportado pelo GitHub Actions: " + buildStatus + "\n\npackage.json:\n" + packageInfo + "\n\nCódigo principal (trecho):\n" + mainCode + "\n\nInventário de GLBs:\n" + assetsText + "\n\nRegras de qualidade:\n" + sharedRules + "\n\nTarefa: avalie riscos de compilação/integração com base apenas nas evidências fornecidas e liste testes que ainda precisam ser feitos no celular."
  },
  {
    title: "5. Atualizações e histórico",
    system: "Você é o agente de Atualizações. Registre apenas fatos que aparecem nos dados. Diferencie arquivos alterados neste commit de recursos já existentes. Não invente adições ou remoções.",
    user: "Última mensagem de commit: " + commitMessage + "\n\nArquivos alterados no commit:\n" + changedFiles + "\n\nInventário atual:\n" + filesText + "\n\nTarefa: gere um resumo curto de adições, alterações, correções, remoções (se houver evidência) e pendências."
  },
  {
    title: "6. Relatórios e coordenação",
    system: "Você é o coordenador de relatórios da equipe Santa RP. Consolide os cinco pareceres anteriores em português brasileiro. Separe confirmado, pendente e próximo passo. Nunca declare implementação ou teste sem evidência.",
    user: "Resumo do projeto:\n" + projectReadme + "\n\nRegras da equipe:\n" + sharedRules + "\n\nPareceres dos agentes anteriores:\n{PARECERES_ANTERIORES}\n\nEstado do build: " + buildStatus + "\n\nTarefa: produza um relatório final conciso, com prioridade para o próximo passo e alertas importantes."
  }
];

const outputs = [];
async function askAgent(role, priorOutputs = []) {
  const priorText = priorOutputs.map(item => item.title + "\n" + item.content).join("\n\n") || "(nenhum)";
  const userContent = role.user.replace("{PARECERES_ANTERIORES}", priorText);
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
      "User-Agent": "SantaRP-Agents/1.0"
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: role.system },
        { role: "user", content: userContent }
      ],
      temperature: 0.2,
      max_tokens: 320
    }),
    signal: AbortSignal.timeout(90000)
  });
  const raw = await response.text();
  if (!response.ok) {
    const safeBody = raw.replaceAll(apiKey, "[SEGREDO OCULTO]").slice(0, 350);
    throw new Error("API respondeu HTTP " + response.status + ": " + safeBody);
  }
  const data = JSON.parse(raw);
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === "string" && content.trim()) return content.trim().slice(0, 7000);
  if (Array.isArray(content)) {
    const joined = content.map(part => typeof part?.text === "string" ? part.text : "").join("\n").trim();
    if (joined) return joined.slice(0, 7000);
  }
  throw new Error("A resposta da API não trouxe choices[0].message.content em formato compatível.");
}

for (let index = 0; index < roles.length; index++) {
  const role = roles[index];
  try {
    const content = await askAgent(role, outputs);
    outputs.push({ title: role.title, content });
    console.log("Concluído: " + role.title);
  } catch (error) {
    const message = String(error?.message || error).replaceAll(apiKey, "[SEGREDO OCULTO]");
    outputs.push({ title: role.title, content: "PENDENTE: " + message });
    console.log("Falha em " + role.title + ": " + message);
  }
}

const finalText = [
  "# Relatório dos agentes de IA — Santa RP",
  "",
  "- Data UTC: " + new Date().toISOString(),
  "- Modelo configurado: " + model,
  "- Build informado pelo workflow: " + buildStatus,
  "- Modo de segurança: somente leitura e recomendações; nenhuma alteração automática no jogo.",
  "- Limitação: o agente Pesquisador não navega na web nesta versão; o Avaliador não confirma qualidade visual sem renderização.",
  "",
  ...outputs.flatMap(item => ["## " + item.title, "", item.content, ""])
].join("\n");

fs.writeFileSync(reportFile, finalText);
console.log("Relatório de IA salvo em agent-reports/ia-relatorio.md");
