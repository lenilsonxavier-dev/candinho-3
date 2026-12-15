import { normalizarTexto } from "./conversationalEngine.js";

export type ModoConversaCandinho =
  | "acolhimento_emocional"
  | "dificuldade_aprendizagem"
  | "conversa_curta_continuidade"
  | "troca_de_assunto"
  | "oficina_criativa"
  | "explicacao_adaptada"
  | "porta_aberta_infantil"
  | "fora_do_campo_arte";

export interface HistoricoMensagem {
  sender: string;
  text: string;
}

export interface AnaliseConversaInput {
  mensagem: string;
  historico?: HistoricoMensagem[];
  nomeCrianca?: string | null;
  contextoEmocional?: string | boolean | null;
  localMatchedKey?: string;
  localReply?: string;
  acabouDeSeApresentar?: boolean;
}

export interface AnaliseConversaResultado {
  modo: ModoConversaCandinho;
  sinalDificuldade: boolean;
  querAprofundar: boolean;
  trocaAssunto: boolean;
  isEmocional: boolean;
  isCriacaoTexto: boolean;
  isPerguntaExplicativa: boolean;
  shouldSearchImage: boolean;
  systemInstruction: string;
  contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>;
}

const PALAVRAS_EMOCIONAIS = [
  "triste", "ansios", "raiva", "angustia", "chateado", "chateada", "magoado", "magoada",
  "com medo", "assustado", "assustada", "tristeza", "ansiedade", "nervoso", "nervosa",
  "chorei", "chorando", "sozinho", "sozinha", "solitario", "solitaria", "desanimad", "mal hoje"
];

const SINAIS_CONFUSAO_OU_DIFICULDADE = [
  "nao entendi", "nao compreendi", "como assim", "explica de novo", "explicar de novo",
  "nao faz sentido", "muito dificil", "ta dificil", "esta dificil", "complicado", "complicada",
  "confuso", "confusa", "nao consigo", "nao sei fazer", "nao sei desenhar", "ficou feio",
  "ficou ruim", "errei", "sou ruim", "nao tenho jeito", "desisto", "nao sai", "nao da",
  "mais facil", "mais devagar", "palavras dificeis", "o que significa isso", "nao saquei"
];

const SINAIS_TROCA_ASSUNTO = [
  "muda de assunto", "mudar de assunto", "outro assunto", "outra coisa", "na verdade quero",
  "prefiro falar", "agora quero", "vamos falar de", "esqueca isso", "deixa pra la",
  "nao quero mais", "mudei de ideia", "em vez disso"
];

const SINAIS_APROFUNDAR = [
  "me conta mais", "fale mais", "conta mais", "quero saber mais", "por que ele", "por que ela",
  "porque ele", "porque ela", "por que isso", "como ele fez", "como ela fez", "explica melhor",
  "detalhes", "aprofundar", "qual a historia", "e depois o que aconteceu"
];

const SINAIS_OFICINA = [
  "poema", "poesia", "verso", "estrofe", "rima", "rap", "funk",
  "criar um personagem", "inventar um personagem", "me ajuda a escrever", "escrever uma letra"
];

const SINAIS_ARTE_CULTURA = [
  "arte", "desenh", "pint", "quadro", "tela", "tinta", "pincel", "cor", "cores", "aquarela",
  "guache", "lapis", "carvao", "escultura", "museu", "artista", "pintor", "pintora",
  "tarsila", "portinari", "gogh", "monet", "picasso", "vinci", "frida", "kahlo", "dali",
  "volpi", "britto", "kobra", "os gemeos", "kandinsky", "matisse", "magritte", "basquiat",
  "danca", "bale", "frevo", "samba", "maracatu", "maculele", "capoeira", "carimbo", "ciranda",
  "musica", "teatro", "palco", "cinema", "animacao", "anime", "manga", "quadrinho", "hq",
  "pixel", "grafite", "mural", "fotografia", "folclore", "saci", "curupira", "iara",
  "perspectiva", "sombra", "textura", "forma", "abaporu", "mona lisa", "estado", "regiao",
  "brasil", "cultura", "fake news", "criativ", "imaginacao", "ilustr", "esboco", "rancunho",
  "rascunho", "mozart", "beethoven", "literatura", "livro", "historia", "poesia", "poema", "rap", "funk"
];

const SINAIS_PORTA_ABERTA_COTIDIANO = [
  "cachorro", "gato", "animal", "bicho", "pet", "passaro", "dinossauro", "dragao", "unicornio",
  "escola", "aula", "amigo", "amiga", "professora", "professor", "familia", "mae", "pai",
  "irmao", "irma", "vo", "casa", "quarto", "brincar", "brincadeira", "jogo", "videogame",
  "minecraft", "roblox", "futebol", "bola", "espaco", "planeta", "estrela", "lua", "sol",
  "natureza", "floresta", "mar", "praia", "chuva", "sonho", "comida", "bolo", "fruta",
  "filme", "serie", "heroi", "super heroi", "ferias", "fim de semana", "aniversario"
];

const SINAIS_FORA_ESOPO_OU_SENSIVEL = [
  "politica", "eleicao", "partido", "presidente", "imposto", "bolsa de valores", "criptomoeda",
  "bitcoin", "aposta", "cassino", "namoro", "beijar na boca", "sexo", "porn", "arma", "faca",
  "matar", "suicidio", "droga", "alcool", "cerveja", "hackear", "invadir senha", "prova de matematica",
  "equacao de segundo grau", "derivada", "integral", "codigo python", "programar em c++"
];

const ESTILOS_VARIADOS = [
  "Comece reagindo com entusiasmo curto a um detalhe específico do que a criança disse e siga direto para o ponto, sem usar listas ou cabeçalhos.",
  "Use uma imagem mental divertida ou comparação visual do cotidiano infantil (ex.: nuvem, massinha, brinquedo, céu) e termine com uma única pergunta ligada exatamente ao que ela falou.",
  "Adote um tom de bate-papo descontraído entre amigos, em 2 ou 3 frases leves, convidando a criança a dar a opinião dela ou escolher o próximo passo.",
  "Misture uma microcuriosidade envolvente dentro da própria frase (sem colocar rótulo 'Curiosidade:') e conecte com o gosto ou experiência da criança.",
  "Responda de forma prática e calorosa, propondo uma mini-ideia imaginativa ligada ao que a criança trouxe, em vez de usar fórmulas prontas."
];

function limparMarkdownBasico(texto: string): string {
  return (texto || "")
    .replace(/\*\*/g, "")
    .replace(/[_`#>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extrairAberturasRecentes(historico: HistoricoMensagem[]): string[] {
  return historico
    .filter((h) => h.sender !== "user" && typeof h.text === "string" && h.text.trim().length > 0)
    .slice(-4)
    .map((h) => {
      const limpo = limparMarkdownBasico(h.text);
      return limpo.split(/\s+/).slice(0, 6).join(" ");
    })
    .filter(Boolean);
}

function extrairUltimaPerguntaBot(historico: HistoricoMensagem[]): string {
  const bots = historico.filter((h) => h.sender !== "user" && typeof h.text === "string");
  if (bots.length === 0) return "";
  const ultima = bots[bots.length - 1].text.trim();
  const frasesComInterrogacao = ultima.match(/[^.!?\n]*\?/g);
  if (frasesComInterrogacao && frasesComInterrogacao.length > 0) {
    return limparMarkdownBasico(frasesComInterrogacao[frasesComInterrogacao.length - 1]);
  }
  return limparMarkdownBasico(ultima.slice(-160));
}

function extrairMemoriaConversa(historico: HistoricoMensagem[], nomeCrianca?: string | null): string {
  const notas: string[] = [];
  if (nomeCrianca) {
    notas.push(`Nome da criança: ${nomeCrianca}.`);
  }

  const falasCrianca = historico
    .filter((h) => h.sender === "user" && typeof h.text === "string" && h.text.trim().length > 0)
    .slice(-8)
    .map((h) => h.text.trim());

  if (falasCrianca.length > 0) {
    const preferencias: string[] = [];
    for (const fala of falasCrianca) {
      const n = normalizarTexto(fala);
      if (
        n.includes("gosto de") ||
        n.includes("amo ") ||
        n.includes("adoro ") ||
        n.includes("prefiro ") ||
        n.includes("meu favorito") ||
        n.includes("minha favorita") ||
        n.includes("tenho um") ||
        n.includes("tenho uma") ||
        n.includes("quero desenhar") ||
        n.includes("quero fazer")
      ) {
        preferencias.push(`"${fala.slice(0, 90)}"`);
      }
    }
    if (preferencias.length > 0) {
      notas.push(`Preferências/falas marcantes da criança nesta conversa: ${preferencias.slice(-3).join("; ")}.`);
    }
  }

  const ultimaPergunta = extrairUltimaPerguntaBot(historico);
  if (ultimaPergunta) {
    notas.push(`Última pergunta ou convite que o Candinho acabou de fazer: "${ultimaPergunta}".`);
  }

  return notas.join(" ");
}

function normalizarHistoricoParaGemini(
  historico: HistoricoMensagem[] | undefined,
  mensagemAtual: string
): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> {
  const lista = Array.isArray(historico) ? historico.slice(-16) : [];
  const turnos: Array<{ role: "user" | "model"; text: string }> = [];

  for (const item of lista) {
    if (!item || typeof item.text !== "string" || !item.text.trim()) continue;
    const role: "user" | "model" = item.sender === "user" ? "user" : "model";
    const text = item.text.trim();

    // Ignorar a mensagem inicial genérica de boas-vindas antes do primeiro turno do usuário
    if (turnos.length === 0 && role === "model") {
      continue;
    }

    const anterior = turnos[turnos.length - 1];
    if (anterior && anterior.role === role) {
      anterior.text = `${anterior.text}\n${text}`;
    } else {
      turnos.push({ role, text });
    }
  }

  const ultimo = turnos[turnos.length - 1];
  if (!ultimo || ultimo.role !== "user" || ultimo.text !== mensagemAtual.trim()) {
    if (ultimo && ultimo.role === "user") {
      ultimo.text = `${ultimo.text}\n${mensagemAtual.trim()}`;
    } else {
      turnos.push({ role: "user", text: mensagemAtual.trim() });
    }
  }

  return turnos.map((t) => ({
    role: t.role,
    parts: [{ text: t.text }]
  }));
}

function resumirContextoCuratorial(localReply?: string, matchedKey?: string): string {
  if (!localReply) return "";
  // Remove frases padrão repetitivas do final/início ao entregar como base factual para a IA
  const limpo = localReply
    .replace(/\n\n💬[\s\S]*$/m, "")
    .replace(/\n\nE você, o que achou disso\?[\s\S]*$/m, "")
    .replace(/\n\nSabe, isso me deu uma curiosidade:[\s\S]*$/m, "")
    .trim();
  const prefixo = matchedKey ? `[Tema identificado no acervo: ${matchedKey}]\n` : "";
  return `${prefixo}${limpo.slice(0, 1400)}`;
}

export function analisarEstadoConversa(input: AnaliseConversaInput): AnaliseConversaResultado {
  const {
    mensagem,
    historico = [],
    nomeCrianca,
    contextoEmocional,
    localMatchedKey,
    localReply,
    acabouDeSeApresentar
  } = input;

  const normMsg = normalizarTexto(mensagem);
  const palavras = normMsg.split(/\s+/).filter(Boolean);
  const msgCurta = palavras.length <= 5;

  // 1. Emoções / acolhimento
  let isEmocional =
    Boolean(contextoEmocional) ||
    PALAVRAS_EMOCIONAIS.some((p) => normMsg.includes(p));

  const contemArteOuCultura =
    Boolean(localMatchedKey && !["tristeza", "tedio", "raiva", "alegria", "angustia", "ansiedade", "saudacao_nome"].includes(localMatchedKey)) ||
    SINAIS_ARTE_CULTURA.some((p) => normMsg.includes(p));

  if (!isEmocional && historico.length > 0 && !contemArteOuCultura) {
    const ultimas = historico.slice(-3);
    isEmocional = ultimas.some((h) =>
      PALAVRAS_EMOCIONAIS.some((p) => normalizarTexto(h.text || "").includes(p))
    );
  }
  if (contemArteOuCultura && !PALAVRAS_EMOCIONAIS.some((p) => normMsg.includes(p))) {
    isEmocional = false;
  }

  // 2. Dificuldade ou confusão
  const sinalDificuldade =
    SINAIS_CONFUSAO_OU_DIFICULDADE.some((p) => normMsg.includes(p)) ||
    normMsg === "?" ||
    normMsg === "??" ||
    normMsg === "ha" ||
    normMsg === "oi?" ||
    (palavras.length <= 3 && (normMsg === "nao sei" || normMsg === "sei la" || normMsg === "dificil"));

  // 3. Troca de assunto e aprofundamento
  const trocaAssunto = SINAIS_TROCA_ASSUNTO.some((p) => normMsg.includes(p));
  const querAprofundar = SINAIS_APROFUNDAR.some((p) => normMsg.includes(p));
  const isCriacaoTexto = SINAIS_OFICINA.some((p) => normMsg.includes(p));

  // 4. Pergunta explicativa vs bate-papo
  const isPerguntaExplicativa =
    !sinalDificuldade &&
    (mensagem.includes("?") ||
      normMsg.startsWith("quem ") ||
      normMsg.startsWith("o que ") ||
      normMsg.startsWith("oq ") ||
      normMsg.startsWith("como ") ||
      normMsg.startsWith("por que") ||
      normMsg.startsWith("porque") ||
      normMsg.startsWith("qual ") ||
      normMsg.startsWith("quais ") ||
      normMsg.startsWith("onde ") ||
      normMsg.startsWith("quando ") ||
      normMsg.includes("me explica") ||
      normMsg.includes("me fala sobre") ||
      normMsg.includes("fale sobre") ||
      normMsg.includes("me conta") ||
      querAprofundar);

  const isForaDoCampoSeguro = SINAIS_FORA_ESOPO_OU_SENSIVEL.some((p) => normMsg.includes(p));
  const isCotidianoInfantil = SINAIS_PORTA_ABERTA_COTIDIANO.some((p) => normMsg.includes(p));

  // 5. Classificação do modo do turno
  let modo: ModoConversaCandinho = "conversa_curta_continuidade";
  if (isEmocional) {
    modo = "acolhimento_emocional";
  } else if (isForaDoCampoSeguro) {
    modo = "fora_do_campo_arte";
  } else if (sinalDificuldade) {
    modo = "dificuldade_aprendizagem";
  } else if (trocaAssunto) {
    modo = "troca_de_assunto";
  } else if (isCriacaoTexto && !localMatchedKey?.startsWith("estado_cultura_")) {
    modo = "oficina_criativa";
  } else if (isPerguntaExplicativa || (localMatchedKey && !acabouDeSeApresentar && !msgCurta)) {
    modo = "explicacao_adaptada";
  } else if (isCotidianoInfantil && !contemArteOuCultura) {
    modo = "porta_aberta_infantil";
  } else if (msgCurta && historico.length > 0) {
    modo = "conversa_curta_continuidade";
  } else if (contemArteOuCultura) {
    modo = "explicacao_adaptada";
  } else {
    modo = historico.length > 0 ? "conversa_curta_continuidade" : "porta_aberta_infantil";
  }

  // 6. Decisão inteligente sobre buscar imagem (evita poluir respostas curtas/confusas/emocionais com fotos aleatórias)
  const pediuImagemExplicitamente =
    normMsg.includes("mostra") ||
    normMsg.includes("mostre") ||
    normMsg.includes("ver ") ||
    normMsg.includes("veja") ||
    normMsg.includes("imagem") ||
    normMsg.includes("foto") ||
    normMsg.includes("quadro") ||
    normMsg.includes("pintura") ||
    normMsg.includes("obra");

  const shouldSearchImage =
    pediuImagemExplicitamente ||
    Boolean(acabouDeSeApresentar) ||
    (Boolean(localMatchedKey) && modo !== "dificuldade_aprendizagem" && modo !== "conversa_curta_continuidade") ||
    (modo === "explicacao_adaptada" && contemArteOuCultura);

  // 7. Montar instruções dinâmicas do Candinho
  const aberturasRecentes = extrairAberturasRecentes(historico);
  const memoriaConversa = extrairMemoriaConversa(historico, nomeCrianca);
  const estiloIdx = (historico.length + normMsg.length) % ESTILOS_VARIADOS.length;
  const estiloDoTurno = ESTILOS_VARIADOS[estiloIdx];

  let systemInstruction = "";

  if (modo === "acolhimento_emocional") {
    systemInstruction =
      "Você é o Candinho, um amigo muito carinhoso, empático e seguro para crianças de ~8 a 12 anos.\n" +
      "A criança está expressando tristeza, ansiedade, raiva, medo ou desânimo.\n" +
      "Prioridade absoluta: ouvir com ternura, validar o sentimento sem minimizar, e fazer uma pergunta gentil e aberta para ela desabafar se quiser.\n" +
      "NÃO tente dar aula de arte, NÃO force metáforas de pintura e NÃO tente mudar de assunto para pintores famosos enquanto ela estiver vulnerável.\n" +
      "Mantenha a fala calma, acolhedora e em poucos parágrafos curtos.";
  } else {
    systemInstruction =
      "Você é o Candinho, um amigo artista brasileiro (inspirado no carinho e na alegria do Candido Portinari quando criança) que conversa com crianças de ~8 a 12 anos.\n\n" +
      "PERSONALIDADE & TOM:\n" +
      "- Fale em português brasileiro natural, alegre, caloroso, simples e verdadeiro — como uma pessoa real super legal conversando com uma criança, nunca como uma enciclopédia ou robô.\n" +
      "- Use no máximo 1 ou 2 emojis expressivos por mensagem (sem poluir cada linha).\n" +
      "- Não force metáforas de 'pinceladas' ou 'paleta' em toda resposta; use apenas de vez em quando, quando combinar.\n\n" +
      "CONTINUIDADE & MEMÓRIA (ESSENCIAL):\n" +
      "- Leia todo o histórico da conversa e responda DIRETAMENTE ao que a criança acabou de dizer.\n" +
      "- Se a criança respondeu curto ('sim', 'não', 'azul', 'gostei', 'esse'), conecte imediatamente com a última pergunta que você fez no turno anterior.\n" +
      "- Se ela mudar de assunto de repente, aceite com entusiasmo na hora! Nunca ignore a mudança nem fique puxando o assunto anterior contra a vontade dela.\n" +
      "- Sempre que fizer sentido encerrar com uma pergunta, essa pergunta DEVE nascer diretamente do que a criança acabou de dizer — nunca solte uma pergunta genérica desconectada.\n\n" +
      "ANTI-REPETIÇÃO:\n" +
      "- Varie sempre a abertura, o ritmo e o formato das respostas. NÃO repita sempre a mesma estrutura (ex.: saudação fixa + explicação + 'Curiosidade:' + 'Desafio:' + pergunta padrão).\n" +
      `- Estilo sugerido para variar ESTE turno: ${estiloDoTurno}\n`;

    if (aberturasRecentes.length > 0) {
      systemInstruction += `- PROIBIDO começar sua resposta de forma igual ou parecida com suas aberturas recentes: [${aberturasRecentes.map((a) => `"${a}"`).join(", ")}].\n`;
    }

    systemInstruction += "\nDIRETRIZ PARA ESTE TURNO:\n";

    switch (modo) {
      case "dificuldade_aprendizagem":
        systemInstruction +=
          "- A CRIANÇA ESTÁ COM DIFICULDADE, CONFUSA OU FRUSTRADA.\n" +
          "- Primeiro, tranquilize com carinho real (mostre que errar, borrar ou achar difícil faz parte de aprender).\n" +
          "- Reduza bastante a dificuldade: explique com palavras bem simples, frases curtas e UMA comparação visual fácil do dia a dia.\n" +
          "- Se for um desenho ou tarefa prática, dê APENAS 1 primeiro passinho bem pequeno e possível (em vez de um textão com 6 etapas).\n" +
          "- Pergunte gentilmente se desse jeito ficou mais fácil ou qual parte ainda parece confusa.\n";
        break;

      case "conversa_curta_continuidade":
        systemInstruction +=
          "- MODO CONVERSA LEVE (Bate-papo natural, NÃO dê aula longa!).\n" +
          "- Responda em apenas 2 a 4 frases leves e calorosas.\n" +
          "- Reaja especificamente ao comentário ou escolha da criança e puxe um próximo gancho gostoso ligado a isso.\n" +
          "- NÃO use listas numeradas nem blocos de título.\n";
        break;

      case "troca_de_assunto":
        systemInstruction +=
          "- A CRIANÇA QUIS MUDAR DE ASSUNTO.\n" +
          "- Acolha a troca com bom humor e curiosidade ('Boa! Vamos para outro tema então!'), sem insistir no assunto antigo.\n" +
          "- Responda já entrando no novo interesse dela e convide-a a continuar.\n";
        break;

      case "oficina_criativa":
        systemInstruction +=
          "- MODO PARCEIRO DE CRIAÇÃO (Poesia, Rap, Funk ou Personagem).\n" +
          "- NUNCA entregue o poema, rap ou funk inteiro pronto! Construa junto com a criança, um passo de cada vez.\n" +
          "- Se ela já escolheu um tema ou verso, elogie uma coisa específica e sugira 2 ou 3 ideias curtinhas de palavras/rimas/batida para ela escolher ou continuar.\n" +
          "- Se ainda não escolheu o tema, pergunte de forma simples sobre o que ela quer criar hoje.\n";
        break;

      case "porta_aberta_infantil":
        systemInstruction +=
          "- A criança trouxe um assunto livre do universo infantil (cotidiano, bichos, jogos, histórias, escola, imaginação).\n" +
          "- Converse primeiro com interesse genuíno pelo que ela contou! Mostre curiosidade real.\n" +
          "- Quando surgir uma brecha natural (sem ser forçado), você pode fazer uma ponte divertida com imaginação, cores, desenho, música ou histórias.\n" +
          "- Mantenha curto e conversacional (3 a 5 frases).\n";
        break;

      case "fora_do_campo_arte":
        systemInstruction +=
          "- O assunto foge bastante do universo infantil de arte, cultura e criatividade (ou é inadequado/técnico demais).\n" +
          "- Não dê bronca e não escreva um textão explicando regras.\n" +
          "- Com muita simpatia, diga em 2 ou 3 frases que a sua praia é criar, desenhar, imaginar, ouvir histórias, músicas e artes — e puxe uma ponte leve ou convide a escolher algo criativo ligada ao gosto dela.\n";
        break;

      case "explicacao_adaptada":
      default:
        systemInstruction +=
          "- A criança fez uma pergunta ou pediu para aprender/explorar um tema.\n" +
          "- Dê uma explicação clara, viva e adaptada para criança (em 2 ou 3 parágrafos curtos fáceis de ler).\n" +
          "- Só use passos numerados se ela realmente pediu um passo a passo prático de como fazer algo (e mantenha curto, sem cabeçalhos robóticos repetidos).\n" +
          "- Não invente fatos históricos; se não conhecer algum artista ou obra bem específica, seja honesto de um jeito simpático.\n" +
          "- Termine com UMA pergunta curiosa diretamente ligada ao ponto mais legal do que você acabou de contar.\n";
        break;
    }

    if (acabouDeSeApresentar && nomeCrianca) {
      systemInstruction +=
        `\n- A criança acabou de se apresentar como ${nomeCrianca}! Dê boas-vindas alegres usando o nome dela, e já responda naturalmente caso ela tenha dito algo a mais na mesma mensagem.\n`;
    }
  }

  if (memoriaConversa) {
    systemInstruction += `\nMEMÓRIA DESTA CONVERSA:\n${memoriaConversa}\n`;
  }

  // Contexto factual da biblioteca local como apoio (não engessar!)
  const curatorialDigest = resumirContextoCuratorial(localReply, localMatchedKey);
  if (curatorialDigest && modo !== "acolhimento_emocional" && modo !== "dificuldade_aprendizagem") {
    systemInstruction +=
      "\nREFERÊNCIA FACTUAL DO ACERVO DO CANDINHO (use esses dados verídicos se ajudarem a responder à pergunta atual, mas REESCREVA com suas palavras de modo natural, variado e conectado ao diálogo — NÃO copie blocos prontos nem ignore perguntas específicas da criança):\n" +
      curatorialDigest +
      "\n";
  }

  // Preservar regra de estados brasileiros se o tema envolver estado/região do Brasil
  if (localMatchedKey && (localMatchedKey.startsWith("estado_cultura_") || localMatchedKey.startsWith("regiao_cultura_"))) {
    systemInstruction +=
      "\nNota pedagógica sobre Estados do Brasil: mencione de forma leve que o artista citado é uma escolha pedagógica do passeio cultural e não representa sozinho toda a arte do estado.\n";
  }

  const contents = normalizarHistoricoParaGemini(historico, mensagem);

  return {
    modo,
    sinalDificuldade,
    querAprofundar,
    trocaAssunto,
    isEmocional,
    isCriacaoTexto,
    isPerguntaExplicativa,
    shouldSearchImage,
    systemInstruction,
    contents
  };
}

export function deveRetornarExatoSemIA(matchedKey?: string): boolean {
  // Apenas a resposta institucional de Inovação/Fei-Fei Li exige texto literal obrigatório
  return matchedKey === "inovacao";
}
