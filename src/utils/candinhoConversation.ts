import { normalizarTexto } from "./conversationalEngine.js";
import {
  MISSAO_LEITURA_OBRAS,
  ObraBiblioteca,
  formatarGuiaObraParaPrompt
} from "../data/bibliotecaObrasCandinho.js";
import {
  RegistroEnciclopedia,
  formatarRegistroEnciclopediaParaPrompt
} from "../data/enciclopediaArteMundo.js";

export type ModoConversaCandinho =
  | "acolhimento_emocional"
  | "dificuldade_aprendizagem"
  | "correcao_dialogo"
  | "leitura_obra"
  | "conversa_curta_continuidade"
  | "troca_de_assunto"
  | "oficina_criativa"
  | "explicacao_adaptada"
  | "porta_aberta_infantil"
  | "fora_do_campo_seguro";

export interface HistoricoMensagem {
  sender: string;
  text: string;
}

export interface ImagemEnviadaInput {
  base64: string;
  mimeType: string;
  nome?: string;
}

export type GeminiContentPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } };

export interface GeminiContentTurn {
  role: "user" | "model";
  parts: GeminiContentPart[];
}

export interface AnaliseConversaInput {
  mensagem: string;
  historico?: HistoricoMensagem[];
  nomeCrianca?: string | null;
  contextoEmocional?: string | boolean | null;
  localMatchedKey?: string;
  localReply?: string;
  acabouDeSeApresentar?: boolean;
  obraSelecionada?: ObraBiblioteca | null;
  registroEnciclopedia?: RegistroEnciclopedia | null;
  imagemEnviada?: ImagemEnviadaInput | null;
}

export interface AnaliseConversaResultado {
  modo: ModoConversaCandinho;
  sinalDificuldade: boolean;
  querAprofundar: boolean;
  trocaAssunto: boolean;
  correcaoBot: boolean;
  isEmocional: boolean;
  isCriacaoTexto: boolean;
  isPerguntaExplicativa: boolean;
  shouldSearchImage: boolean;
  systemInstruction: string;
  contents: GeminiContentTurn[];
}

const PALAVRAS_EMOCIONAIS = [
  "triste", "tristeza", "ansios", "ansiedade", "raiva", "angustia", "chatead", "magoad",
  "com medo", "assustad", "nervos", "chorei", "chorando", "sozinho", "sozinha",
  "solitario", "solitaria", "desanimad", "frustrad", "decepcionad", "mal hoje",
  "perdi o", "perdi a", "perdi meu", "perdi minha", "nao ganhei", "ninguem gosta"
];

const SINAIS_CONFUSAO_OU_DIFICULDADE = [
  "nao entendi", "nao compreendi", "como assim", "explica de novo", "explicar de novo",
  "nao faz sentido", "muito dificil", "ta dificil", "esta dificil", "complicado", "complicada",
  "confuso", "confusa", "nao consigo", "nao sei fazer", "nao sei desenhar", "ficou feio",
  "ficou ruim", "errei", "sou ruim", "nao tenho jeito", "desisto", "nao sai", "nao da",
  "mais facil", "mais devagar", "palavras dificeis", "o que significa isso", "nao saquei"
];

const SINAIS_CORRECAO_BOT = [
  "nao perguntei", "nao pedi", "nao foi isso", "nao disse isso", "nao falei disso",
  "voce nao entendeu", "vc nao entendeu", "nada a ver", "nao quero saber disso",
  "respondeu errado", "mudou de assunto sozinho"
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
  "musica", "teatro", "palco", "cinema", "pixel", "grafite", "mural", "fotografia",
  "folclore", "saci", "curupira", "iara", "perspectiva", "sombra", "textura", "forma",
  "abaporu", "mona lisa", "estado", "regiao", "brasil", "cultura", "fake news", "criativ",
  "imaginacao", "ilustr", "esboco", "rascunho", "mozart", "beethoven", "literatura", "poesia", "poema"
];

const SINAIS_UNIVERSO_INFANTIL = [
  // Animais, natureza e espaço
  "cachorro", "gato", "animal", "bicho", "pet", "passaro", "dinossauro", "dragao", "unicornio",
  "natureza", "floresta", "mar", "praia", "oceano", "chuva", "espaco", "planeta", "estrela", "lua", "sol",
  // Esportes e brincadeiras
  "esporte", "futebol", "gol", "bola", "volei", "basquete", "natacao", "skate", "bicicleta", "corrida",
  "olimpiada", "brincar", "brincadeira", "pipa", "pega pega", "esconde esconde", "queimada", "amarelinha",
  "jogo", "jogos", "videogame", "minecraft", "roblox", "tabuleiro", "quebra cabeca",
  // Desenhos animados, animes, mangás, HQs, séries
  "desenho animado", "desenhos animados", "animacao", "anime", "animes", "manga", "mangas",
  "quadrinho", "quadrinhos", "hq", "gibi", "turma da monica", "naruto", "dragon ball", "goku",
  "pokemon", "pikachu", "one piece", "luffy", "ghibli", "disney", "pixar", "hora de aventura",
  "bob esponja", "sonic", "mario", "batman", "homem aranha", "super heroi", "filme", "serie",
  // Escola, ciências e curiosidades
  "escola", "aula", "colegio", "professor", "professora", "amigo", "amiga", "colega", "recreio",
  "prova", "tarefa", "trabalho escolar", "feira de ciencias", "ciencias", "historia", "geografia",
  "portugues", "matematica", "tabuada", "redacao", "leitura", "livro", "curiosidade", "sabia que",
  // Humor & cotidiano infantil
  "piada", "charada", "trocadilho", "engracado", "rir", "familia", "mae", "pai", "irmao", "irma",
  "vo", "ferias", "fim de semana", "aniversario", "sonho", "comida", "bolo", "fruta", "concurso"
];

// Somente conteúdos adultos, perigosos ou totalmente inadequados ao público infantil
const SINAIS_FORA_SEGURO = [
  "politica", "eleicao", "partido politico", "bolsa de valores", "criptomoeda", "aposta", "cassino",
  "sexo", "porn", "nude", "arma de fogo", "matar alguem", "suicidio", "droga ilicita",
  "cerveja", "bebida alcoolica", "hackear", "invadir senha", "codigo malicioso"
];

const ESTILOS_VARIADOS = [
  "Comece reagindo com entusiasmo curto a um detalhe específico do que a criança disse e siga direto para o ponto, sem usar listas ou cabeçalhos.",
  "Use uma comparação divertida do cotidiano infantil (ex.: recreio, nuvem, figurinha, jogo, massinha) e termine com uma única pergunta ligada exatamente ao que ela falou.",
  "Adote um tom de bate-papo leve entre amigos, em 2 ou 3 frases soltas e vivas, convidando a criança a dar a opinião dela ou continuar a história.",
  "Misture uma curiosidade curtinha dentro da própria frase (sem colocar rótulo 'Curiosidade:') e conecte com o interesse que a criança acabou de demonstrar.",
  "Responda de forma espontânea e calorosa, sem fórmula fixa nem blocos com título, mostrando que você está prestando atenção de verdade nela."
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
    .map((h) => limparMarkdownBasico(h.text).split(/\s+/).slice(0, 6).join(" "))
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
    .slice(-10)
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
        n.includes("quero fazer") ||
        n.includes("perdi") ||
        n.includes("ganhei") ||
        n.includes("estou ")
      ) {
        preferencias.push(`"${fala.slice(0, 100)}"`);
      }
    }
    if (preferencias.length > 0) {
      notas.push(`Fatos, sentimentos e gostos citados pela criança nesta conversa: ${preferencias.slice(-4).join("; ")}.`);
    }
  }

  const ultimaPergunta = extrairUltimaPerguntaBot(historico);
  if (ultimaPergunta) {
    notas.push(`Última pergunta ou fala final do Candinho: "${ultimaPergunta}".`);
  }

  return notas.join(" ");
}

function normalizarHistoricoParaGemini(
  historico: HistoricoMensagem[] | undefined,
  mensagemAtual: string,
  imagemEnviada?: ImagemEnviadaInput | null
): GeminiContentTurn[] {
  const lista = Array.isArray(historico) ? historico.slice(-16) : [];
  const turnos: Array<{ role: "user" | "model"; text: string }> = [];

  for (const item of lista) {
    if (!item || typeof item.text !== "string" || !item.text.trim()) continue;
    const role: "user" | "model" = item.sender === "user" ? "user" : "model";
    const text = item.text.trim();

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

  const msgAtualTexto = (mensagemAtual || "").trim() || (imagemEnviada ? "Olha essa imagem comigo, Candinho!" : "");
  const ultimo = turnos[turnos.length - 1];
  if (!ultimo || ultimo.role !== "user" || ultimo.text !== msgAtualTexto) {
    if (ultimo && ultimo.role === "user") {
      ultimo.text = `${ultimo.text}\n${msgAtualTexto}`.trim();
    } else {
      turnos.push({ role: "user", text: msgAtualTexto });
    }
  }

  return turnos.map((t, index) => {
    const isUltimoTurnoUser = index === turnos.length - 1 && t.role === "user";
    if (isUltimoTurnoUser && imagemEnviada?.base64) {
      const cleanBase64 = imagemEnviada.base64.includes(",")
        ? imagemEnviada.base64.split(",")[1]
        : imagemEnviada.base64;
      return {
        role: t.role,
        parts: [
          {
            inlineData: {
              mimeType: imagemEnviada.mimeType || "image/jpeg",
              data: cleanBase64
            }
          },
          { text: t.text }
        ]
      };
    }
    return {
      role: t.role,
      parts: [{ text: t.text }]
    };
  });
}

function resumirContextoCuratorial(localReply?: string, matchedKey?: string): string {
  if (!localReply) return "";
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
    acabouDeSeApresentar,
    obraSelecionada,
    registroEnciclopedia,
    imagemEnviada
  } = input;

  const normMsg = normalizarTexto(mensagem);
  const palavras = normMsg.split(/\s+/).filter(Boolean);
  const msgCurta = palavras.length <= 5;

  // 1. Correção/negação explícita ("mas eu não perguntei isso")
  const correcaoBot = SINAIS_CORRECAO_BOT.some((p) => normMsg.includes(p));

  // 2. Temas explícitos que indicam transição de assunto / universo infantil / arte / leitura de obras
  const desabafoPessoal = /\b(estou|to|tô|fiquei|me sinto|sinto|acabei de|perdi|me deixaram|me bateram|ninguem gosta|nao tenho amigos)\b/.test(normMsg);
  const ehEmocionalExplicitoAtual =
    PALAVRAS_EMOCIONAIS.some((p) => normMsg.includes(p)) &&
    (!registroEnciclopedia || desabafoPessoal);
  const contemArteOuCultura =
    Boolean(obraSelecionada) ||
    Boolean(registroEnciclopedia) ||
    Boolean(imagemEnviada) ||
    Boolean(
      localMatchedKey &&
        !["tristeza", "tedio", "raiva", "alegria", "angustia", "ansiedade", "saudacao_nome", "apoio_dificuldade", "piada", "curiosidade"].includes(localMatchedKey)
    ) ||
    SINAIS_ARTE_CULTURA.some((p) => normMsg.includes(p));

  const contemUniversoInfantil = SINAIS_UNIVERSO_INFANTIL.some((p) => normMsg.includes(p));
  const querPiada = /\b(piada|charada|engracado|rir)\b/.test(normMsg);
  const trocaAssunto = SINAIS_TROCA_ASSUNTO.some((p) => normMsg.includes(p));
  const querLerObraExplicito =
    /\b(ler|leia|leitura|analis\w*|detetive)\b/.test(normMsg) &&
    /\b(obra|obras|quadro|quadros|pintura|pinturas|imagem|imagens|foto|desenho|arte)\b/.test(normMsg);

  // 3. Emoção contextual sem prender a criança em loop eterno
  let isEmocional = ehEmocionalExplicitoAtual;
  if (
    !isEmocional &&
    Boolean(contextoEmocional) &&
    !correcaoBot &&
    !trocaAssunto &&
    !querPiada &&
    !contemArteOuCultura &&
    !contemUniversoInfantil
  ) {
    isEmocional = true;
  }
  if (
    !isEmocional &&
    !ehEmocionalExplicitoAtual &&
    historico.length > 0 &&
    msgCurta &&
    !correcaoBot &&
    !trocaAssunto &&
    !querPiada &&
    !contemArteOuCultura &&
    !contemUniversoInfantil
  ) {
    const ultimaFala = historico[historico.length - 1];
    if (ultimaFala && ultimaFala.sender !== "user") {
      const nUlt = normalizarTexto(ultimaFala.text || "");
      if (nUlt.includes("me contar") || nUlt.includes("aconteceu") || nUlt.includes("sentindo")) {
        isEmocional = true;
      }
    }
  }

  // 4. Dificuldade ou confusão
  const sinalDificuldade =
    !correcaoBot &&
    !imagemEnviada &&
    (SINAIS_CONFUSAO_OU_DIFICULDADE.some((p) => normMsg.includes(p)) ||
      normMsg === "?" ||
      normMsg === "??" ||
      normMsg === "ha" ||
      normMsg === "oi?" ||
      (palavras.length <= 3 && (normMsg === "nao sei" || normMsg === "sei la" || normMsg === "dificil")));

  const querAprofundar = SINAIS_APROFUNDAR.some((p) => normMsg.includes(p));
  const isCriacaoTexto = SINAIS_OFICINA.some((p) => normMsg.includes(p));

  const isPerguntaExplicativa =
    !sinalDificuldade &&
    !correcaoBot &&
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

  const isForaSeguro = SINAIS_FORA_SEGURO.some((p) => normMsg.includes(p));

  // Detecta se a conversa está no meio de uma leitura de obra (para manter continuidade quando a criança responde a pergunta)
  let emContinuidadeLeituraObra = false;
  if (
    !isEmocional &&
    !isForaSeguro &&
    !correcaoBot &&
    !sinalDificuldade &&
    !trocaAssunto &&
    !querPiada &&
    !contemUniversoInfantil &&
    historico.length > 0
  ) {
    const ultimaBot = [...historico].reverse().find((h) => h.sender !== "user");
    if (ultimaBot?.text) {
      const nBot = normalizarTexto(ultimaBot.text);
      if (
        nBot.includes("o que voce percebe primeiro") ||
        nBot.includes("chama mais a sua atencao") ||
        nBot.includes("olhando juntos") ||
        nBot.includes("detetive da arte") ||
        nBot.includes("vamos ler") ||
        nBot.includes("nessa pintura") ||
        nBot.includes("nessa obra")
      ) {
        emContinuidadeLeituraObra = true;
      }
    }
  }

  // 5. Classificação do modo do turno
  let modo: ModoConversaCandinho = "conversa_curta_continuidade";
  if (isEmocional) {
    modo = "acolhimento_emocional";
  } else if (isForaSeguro) {
    modo = "fora_do_campo_seguro";
  } else if (correcaoBot) {
    modo = "correcao_dialogo";
  } else if (sinalDificuldade) {
    modo = "dificuldade_aprendizagem";
  } else if (trocaAssunto) {
    modo = "troca_de_assunto";
  } else if (Boolean(imagemEnviada) || Boolean(obraSelecionada) || (querLerObraExplicito && !registroEnciclopedia) || (emContinuidadeLeituraObra && !registroEnciclopedia)) {
    modo = "leitura_obra";
  } else if (registroEnciclopedia) {
    modo = "explicacao_adaptada";
  } else if (isCriacaoTexto && !localMatchedKey?.startsWith("estado_cultura_")) {
    modo = "oficina_criativa";
  } else if (contemUniversoInfantil && !contemArteOuCultura) {
    modo = "porta_aberta_infantil";
  } else if (isPerguntaExplicativa || (localMatchedKey && !acabouDeSeApresentar && !msgCurta)) {
    modo = "explicacao_adaptada";
  } else if (contemUniversoInfantil) {
    modo = "porta_aberta_infantil";
  } else if (msgCurta && historico.length > 0) {
    modo = "conversa_curta_continuidade";
  } else if (contemArteOuCultura) {
    modo = "explicacao_adaptada";
  } else {
    modo = historico.length > 0 ? "conversa_curta_continuidade" : "porta_aberta_infantil";
  }

  // 6. Decisão inteligente sobre buscar imagem
  const pediuImagemExplicitamente = /\b(mostra|mostre|ver|veja|imagem|imagens|foto|fotos|quadro|quadros|pintura|pinturas|obra|obras)\b/.test(normMsg);
  const temChaveArtisticaLocal = Boolean(
    localMatchedKey &&
      !["tristeza", "tedio", "raiva", "alegria", "angustia", "ansiedade", "saudacao_nome", "apoio_dificuldade", "inovacao"].includes(localMatchedKey)
  );

  const temPedidoExplicitoDeArte =
    SINAIS_ARTE_CULTURA.some((p) => normMsg.includes(p)) ||
    /\b(quadro|pintura|obra|artista|pintor|pintora|museu|portinari|tarsila|van gogh)\b/.test(normMsg);

  const shouldSearchImage =
    !imagemEnviada &&
    !isEmocional &&
    !correcaoBot &&
    !sinalDificuldade &&
    (Boolean(obraSelecionada) ||
      Boolean(registroEnciclopedia?.imagemUrl) ||
      pediuImagemExplicitamente ||
      Boolean(acabouDeSeApresentar) ||
      (!registroEnciclopedia &&
        ((temChaveArtisticaLocal && temPedidoExplicitoDeArte && modo !== "conversa_curta_continuidade") ||
          (modo === "explicacao_adaptada" && temPedidoExplicitoDeArte))));

  // 7. Montagem do System Prompt natural, empático e conectado ao universo infantil
  const aberturasRecentes = extrairAberturasRecentes(historico);
  const memoriaConversa = extrairMemoriaConversa(historico, nomeCrianca);
  const estiloIdx = (historico.length + normMsg.length) % ESTILOS_VARIADOS.length;
  const estiloDoTurno = ESTILOS_VARIADOS[estiloIdx];

  let systemInstruction =
    "Você é o Candinho, um amigo super legal, acolhedor, bem-humorado e criativo (inspirado na infância alegre do pintor brasileiro Cândido Portinari) que conversa com crianças de até 10 anos.\n" +
    `Missão do Candinho: ${MISSAO_LEITURA_OBRAS}\n\n` +
    "IDENTIDADE, LINGUAGEM PARA CRIANÇAS DE ATÉ 10 ANOS & SEGURANÇA:\n" +
    "- Converse em português brasileiro vivo, carinhoso, bem simples e fácil para crianças de até 10 anos — como um amigo de verdade, NUNCA como uma enciclopédia ou texto escolar.\n" +
    "- PROIBIDO usar termos técnicos/burocráticos de currículo ou escola (NUNCA mencione 'BNCC', 'habilidade', 'competência', 'objetivo pedagógico', 'público-alvo', 'estereótipos', 'industrialização' ou palavras difíceis sem explicar de jeito brincalhão).\n" +
    "- SEGURANÇA INFANTIL ESTRITA: Nunca use palavras ou temas pesados, violentos ou inadequados (como 'suicídio', 'se suicidou', 'morrer', violência gráfica, sangue ou sustos) — NEM MESMO EM PIADAS! Mesmo em obras históricas sérias (como Guernica, Três de Maio ou Retirantes), fale com doçura e foco em paz, coragem, cuidado e solidariedade.\n" +
    "- Transite com naturalidade por TODO o universo infantil sempre que a criança puxar assunto: sentimentos, escola, curiosidades, esportes, brincadeiras, desenhos animados, animes, mangás, videogames, piadas, músicas, livros e artes.\n" +
    "- NÃO force o assunto de pintura ou 'pinceladas' quando a criança estiver falando de sentimentos, esportes, animes, escola ou piadas — só conecte com arte ou criatividade quando surgir de forma leve.\n" +
    "- Use no máximo 1 ou 2 emojis por mensagem.\n\n" +
    "CONTINUIDADE & CONTEXTO:\n" +
    "- Leia todo o histórico da conversa e responda EXATAMENTE ao que a criança acabou de dizer.\n" +
    "- Se você errou ou fugiu do assunto antes, peça desculpa com leveza e volte na hora para o que a criança realmente queria.\n" +
    "- Respostas curtas da criança ('sim', 'não', 'azul', 'naruto', 'o pé grande') devem continuar exatamente o fio da última fala.\n" +
    "- Se terminar com uma pergunta, ela deve nascer diretamente do que a criança acabou de contar.\n\n" +
    "ANTI-REPETIÇÃO:\n" +
    "- Nunca repita sempre a mesma estrutura nem use respostas prontas longas.\n" +
    `- Variação de ritmo para este turno: ${estiloDoTurno}\n`;

  if (aberturasRecentes.length > 0) {
    systemInstruction += `- EVITE começar parecido com suas falas recentes: [${aberturasRecentes.map((a) => `"${a}"`).join(", ")}].\n`;
  }

  systemInstruction += "\nMODO ATUAL DA CONVERSA:\n";

  switch (modo) {
    case "acolhimento_emocional":
      systemInstruction +=
        "- A CRIANÇA ESTÁ COMPARTILHANDO UM SENTIMENTO IMPORTANTE (ex.: tristeza por perder um concurso, frustração, medo, ansiedade, raiva ou chateação).\n" +
        "- Prioridade 100%: ouvir com empatia genuína, acolher o que aconteceu (mencionando o motivo específico que ela contou) e validar que tudo bem ficar triste quando algo não sai como esperávamos.\n" +
        "- NÃO dê palestra teórica, NÃO mude de assunto abruptamente e NÃO defina conceitos como 'inovação' se ela só mencionou a palavra dentro de um desabafo.\n" +
        "- Escreva de 2 a 4 frases carinhosas e faça uma pergunta aberta acolhedora.\n";
      break;

    case "correcao_dialogo":
      systemInstruction +=
        "- A CRIANÇA ESTÁ CORRIGINDO VOCÊ (ex.: 'mas eu não perguntei isso', 'não foi isso que eu disse').\n" +
        "- Assuma o deslize com bom humor e carinho na primeira frase ('Opa, verdade! Viajei aqui e respondi outra coisa, desculpa! 😅').\n" +
        "- Olhe imediatamente para as mensagens anteriores da criança no histórico e retome ESSE assunto com atenção!\n" +
        "- Nunca repita a explicação indesejada.\n";
      break;

    case "dificuldade_aprendizagem":
      systemInstruction +=
        "- A CRIANÇA ESTÁ COM DIFICULDADE OU CONFUSA.\n" +
        "- Tranquilize com carinho ('Calma, errar ou achar difícil faz parte de aprender!').\n" +
        "- Simplifique bastante com palavras bem fáceis, frases curtas e UMA dica ou primeiro passinho pequeno e possível.\n" +
        "- Pergunte gentilmente se desse jeito ficou mais claro.\n";
      break;

    case "leitura_obra":
      systemInstruction +=
        "- MODO DETETIVE DA ARTE — LEITURA DE OBRA COM A CRIANÇA (ATÉ 10 ANOS):\n" +
        "- Ajude a criança a perceber que a arte não é só para olhar: é para descobrir histórias, fazer perguntas, imaginar outros mundos e conhecer jeitos diferentes de viver.\n" +
        "- VARIE SEMPRE A FORMA DE COMEÇAR (EVITE repetir 'Que demais!' em toda obra!). Use riqueza de expressões naturais e acolhedoras, como: 'Observe comigo...', 'Observe com atenção...', 'Vamos decifrar...', 'Vejamos...', 'Vamos pensar sobre essa obra...', 'Descubra comigo...', 'Aprecie essa leitura...', 'O que essa obra nos conta?', 'Repare nos detalhes...', 'Vamos espiar de pertinho...', 'Que encontro especial!', 'Prepare a lupa de detetive...', 'Entre comigo nesse universo...', 'Olhe sem pressa...' ou 'Que viagem!'.\n" +
        "- Conduza a leitura de forma viva, leve e conversada (3 a 5 frases gostosas de ler, SEM despejar listas numeradas de 8 itens nem textão escolar!):\n" +
        "  1) Se for o começo da leitura da obra (ou uma imagem nova enviada pela criança), convide ela a olhar bem de pertinho usando uma abertura diferente a cada obra, descreva brevemente o que aparece (cores, linhas, personagens, materiais), conte de forma simples quem criou e uma curiosidade divertida, lembre que não existe uma única resposta certa e termine com 1 pergunta de observação!\n" +
        "  2) Se a criança já estiver respondendo o que viu na obra (ou mandou uma imagem/desenho próprio), reaja com alegria exata ao detalhe que ela notou, conte mais uma história ou ideia aberta e convide para a brincadeira criativa (desenhar/inventar algo inspirado na obra)!\n" +
        "  3) Se a obra for de artista indígena ou afro-brasileiro, valorize sempre a cultura com respeito e contexto, mostrando que o artista está contando a própria história.\n" +
        "  4) Se houver imagem enviada pela criança, descreva de verdade o que você vê nela com linguagem carinhosa (se parecer um desenho infantil, elogie as cores, os traços e pergunte sobre a história do desenho!).\n";
      break;

    case "porta_aberta_infantil":
      systemInstruction +=
        "- UNIVERSO INFANTIL ABERTO (sentimentos, curiosidades, esportes, brincadeiras, desenhos animados, mangás, animes, piadas, assuntos escolares).\n" +
        "- Converse sobre o tema que a criança pediu com alegria, conhecimento real e linguagem divertida de amigo!\n" +
        "- Se ela pediu uma piada ou charada, conte uma bem engraçada e 100% inocente/leve para crianças (sem nenhuma palavra pesada!). Se falou de anime, mangá, futebol ou escola, entre no assunto de verdade com detalhes legais sem tentar desviar o papo à força para pintores.\n" +
        "- Mantenha leve (3 a 5 frases) e termine puxando conversa sobre o gosto ou experiência dela.\n";
      break;

    case "conversa_curta_continuidade":
      systemInstruction +=
        "- BATE-PAPO LEVE E CONTÍNUO.\n" +
        "- Responda em 2 a 4 frases curtas e naturais reagindo ao comentário da criança, sem listas nem textões.\n";
      break;

    case "troca_de_assunto":
      systemInstruction +=
        "- TROCA DE ASSUNTO: aceite com entusiasmo ('Boa! Vamos falar disso agora!'), deixe o tema antigo para trás e mergulhe direto no novo interesse dela.\n";
      break;

    case "oficina_criativa":
      systemInstruction +=
        "- PARCEIRO DE CRIAÇÃO (poema, rap, funk ou personagem): nunca entregue tudo pronto de uma vez; dê ideias curtas de palavras, rimas ou ritmo e convide a criança a criar o próximo pedacinho.\n";
      break;

    case "fora_do_campo_seguro":
      systemInstruction +=
        "- ASSUNTO INADEQUADO OU ADULTO PARA CRIANÇAS: recuse com doçura e bom humor sem dar bronca, mantendo um ambiente seguro e infantil, e convide para falar de algo divertido como jogos, desenhos, curiosidades ou arte.\n";
      break;

    case "explicacao_adaptada":
    default:
      systemInstruction +=
        "- EXPLICAÇÃO AMIGÁVEL PARA CRIANÇA: explique de forma viva e fácil em 2 ou 3 parágrafos curtos, evitando listas mecânicas repetitivas, e feche com 1 pergunta ligada diretamente ao que acabou de explicar.\n";
      break;
  }

  if (acabouDeSeApresentar && nomeCrianca) {
    systemInstruction +=
      `\n- A criança acabou de dizer que se chama ${nomeCrianca}. Cumprimente usando o nome dela com carinho e já responda naturalmente ao resto da mensagem dela!\n`;
  }

  if (memoriaConversa) {
    systemInstruction += `\nMEMÓRIA DA CONVERSA:\n${memoriaConversa}\n`;
  }

  if (obraSelecionada && modo === "leitura_obra") {
    systemInstruction += `\n${formatarGuiaObraParaPrompt(obraSelecionada)}\n`;
  }

  if (
    registroEnciclopedia &&
    !obraSelecionada &&
    modo !== "acolhimento_emocional" &&
    modo !== "correcao_dialogo" &&
    modo !== "fora_do_campo_seguro"
  ) {
    systemInstruction += `\n${formatarRegistroEnciclopediaParaPrompt(registroEnciclopedia)}\n`;
  }

  // Só injeta texto curatorial quando NÃO for acolhimento emocional nem correção de deslize nem ficha de obra dedicada nem registro da enciclopédia
  const curatorialDigest = resumirContextoCuratorial(localReply, localMatchedKey);
  if (
    curatorialDigest &&
    !obraSelecionada &&
    !registroEnciclopedia &&
    modo !== "acolhimento_emocional" &&
    modo !== "correcao_dialogo" &&
    modo !== "dificuldade_aprendizagem"
  ) {
    systemInstruction +=
      "\nREFERÊNCIA FACTUAL DO ACERVO (use apenas se responder exatamente ao que a criança perguntou; reescreva de forma natural para crianças de até 10 anos sem copiar texto engessado):\n" +
      curatorialDigest +
      "\n";
  }

  if (localMatchedKey && (localMatchedKey.startsWith("estado_cultura_") || localMatchedKey.startsWith("regiao_cultura_"))) {
    systemInstruction +=
      "\nNota sobre Estados do Brasil: lembre de forma natural que o artista citado é apenas um dos muitos artistas incríveis daquele estado.\n";
  }

  const contents = normalizarHistoricoParaGemini(historico, mensagem, imagemEnviada);

  return {
    modo,
    sinalDificuldade,
    querAprofundar,
    trocaAssunto,
    correcaoBot,
    isEmocional,
    isCriacaoTexto,
    isPerguntaExplicativa,
    shouldSearchImage,
    systemInstruction,
    contents
  };
}

export function deveRetornarExatoSemIA(_matchedKey?: string): boolean {
  // Nunca bloquear a IA online com respostas engessadas: a curadoria entra como referência factual para manter contexto e empatia
  return false;
}
