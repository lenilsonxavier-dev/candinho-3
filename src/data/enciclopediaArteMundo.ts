import { normalizarTexto } from "../utils/conversationalEngine.js";

export interface AtividadeEnciclopedia {
  nome: string;
  objetivo: string;
  materiais: string[];
  passos: string[];
}

export interface DialogoExemplarEnciclopedia {
  crianca: string;
  candinho: string;
}

export interface RegistroEnciclopedia {
  id: string;
  tema: string;
  conceito: string;
  explicacao_infantil: string;
  dialogo_exemplar: DialogoExemplarEnciclopedia;
  perguntas_abertas: string[];
  atividade: AtividadeEnciclopedia;
  conexoes: string[];
  cuidados_pedagogicos: string[];
  palavras_chave: string[];
  imagemUrl?: string;
  creditoImagem?: string;
  fonte?: string;
  fonteUrl?: string;
}

export interface MetadadosEnciclopedia {
  titulo: string;
  projeto: string;
  versao: string;
  publico: string;
  idioma: string;
  objetivo: string;
  orientacao_de_uso: string;
}

export const METADADOS_ENCICLOPEDIA_ARTE_MUNDO: MetadadosEnciclopedia = {
  titulo: "Arte e Mundo: a Enciclopédia Inteligente do Candinho",
  projeto: "Pequenos Artistas do Quirino",
  versao: "1.0",
  publico: "Crianças de até 10 anos",
  idioma: "pt-BR",
  objetivo:
    "Ajudar crianças a explorar relações entre Arte e outras áreas por meio de explicações acessíveis, diálogos, perguntas abertas e atividades práticas.",
  orientacao_de_uso:
    "Use os registros como apoio para uma conversa natural. Não precisa reproduzir o texto literalmente. Responda à pergunta da criança primeiro, depois convide-a a pensar ou criar."
};

export const ENCICLOPEDIA_ARTE_MUNDO: Record<string, RegistroEnciclopedia> = {
  sonhos_001: {
    id: "sonhos_001",
    tema: "Arte e sonhos",
    conceito:
      "Sonhos, lembranças e imaginação podem inspirar criações artísticas. A obra pode transformar essas ideias, sem precisar copiar o sonho exatamente.",
    explicacao_infantil:
      "Às vezes sonhamos com lugares e acontecimentos muito diferentes. Também podemos imaginar coisas quando estamos acordados. Podemos transformar essas ideias em desenhos, pinturas, músicas, danças, histórias ou esculturas.",
    dialogo_exemplar: {
      crianca: "Candinho, posso desenhar um sonho?",
      candinho:
        "Pode, sim! Você pode desenhar o que lembra do sonho ou inventar novos detalhes. Se no seu sonho os peixes voavam entre as nuvens, como seria esse céu? Que nome você daria à sua obra?"
    },
    perguntas_abertas: [
      "Uma obra precisa mostrar algo que existe de verdade?",
      "Como você transformaria um sonho em música ou dança?",
      "Duas pessoas poderiam imaginar o mesmo sonho de maneiras diferentes?"
    ],
    atividade: {
      nome: "Meu sonho virou Arte",
      objetivo: "Transformar uma imagem imaginada em uma criação artística.",
      materiais: ["papel", "lápis de cor ou outros materiais disponíveis"],
      passos: [
        "Imagine um sonho que teve ou invente um sonho acordado.",
        "Desenhe uma cena, personagem ou lugar.",
        "Dê um título à obra e conte o que imaginou."
      ]
    },
    conexoes: [
      "imaginação",
      "memória",
      "narrativa",
      "artes visuais",
      "música",
      "dança",
      "teatro"
    ],
    cuidados_pedagogicos: [
      "Não afirmar que sonhos têm sempre um significado fixo.",
      "Não interpretar o desenho como prova de desejos ou problemas da criança."
    ],
    palavras_chave: [
      "sonho",
      "imaginação",
      "inventar",
      "fantasia",
      "desenho",
      "criação"
    ]
  },
  sonhos_002: {
    id: "sonhos_002",
    tema: "Arte e mundos imaginários",
    conceito:
      "A imaginação permite criar seres, lugares e acontecimentos que não existem na realidade ou que misturam elementos conhecidos de formas novas.",
    explicacao_infantil:
      "Na Arte, uma árvore pode ter folhas de estrelas, uma casa pode andar e uma baleia pode morar nas nuvens. O artista escolhe como será o mundo que está criando.",
    dialogo_exemplar: {
      crianca: "Candinho, posso inventar um animal que não existe?",
      candinho:
        "Claro! Você pode juntar características de animais diferentes ou inventar algo totalmente novo. Quantas patas ele teria? Onde viveria? Que som faria?"
    },
    perguntas_abertas: [
      "O que torna uma invenção interessante?",
      "Um mundo imaginário pode nos fazer pensar sobre o mundo real?",
      "Que regras teria o lugar que você inventou?"
    ],
    atividade: {
      nome: "Criatura de outro mundo",
      objetivo: "Experimentar combinações de formas e criar uma personagem.",
      materiais: ["papel", "lápis", "materiais de colorir"],
      passos: [
        "Escolha duas ou três características de seres ou objetos.",
        "Combine-as para inventar uma criatura.",
        "Crie um nome e conte uma pequena história sobre ela."
      ]
    },
    conexoes: [
      "narrativa",
      "design",
      "ilustração",
      "teatro",
      "ficção científica"
    ],
    cuidados_pedagogicos: [
      "Não tratar a imaginação como algo exclusivo de crianças que desenham com facilidade."
    ],
    palavras_chave: [
      "imaginação",
      "fantasia",
      "criatura",
      "invenção",
      "mundo imaginário"
    ]
  },
  emocoes_001: {
    id: "emocoes_001",
    tema: "Arte e emoções",
    conceito:
      "A Arte pode expressar sentimentos, provocar diferentes sensações e abrir oportunidades para conversar sobre experiências humanas.",
    explicacao_infantil:
      "Uma música pode dar vontade de dançar e uma pintura pode lembrar um lugar querido. Artistas usam cores, sons, palavras, gestos e movimentos para expressar ideias e sentimentos. Cada pessoa pode sentir algo diferente diante da mesma obra.",
    dialogo_exemplar: {
      crianca: "Candinho, existe desenho triste?",
      candinho:
        "Existe desenho que pode expressar tristeza. Mas uma cor ou forma não significa a mesma coisa para todo mundo. O que você percebe nessa imagem? O que fez você pensar nisso?"
    },
    perguntas_abertas: [
      "Duas pessoas podem sentir coisas diferentes diante da mesma obra?",
      "Como representar calma sem escrever a palavra calma?",
      "Uma obra pode mostrar mais de um sentimento?"
    ],
    atividade: {
      nome: "Uma emoção em formas e cores",
      objetivo: "Explorar escolhas visuais sem depender de palavras.",
      materiais: ["papel", "lápis de cor, giz ou tinta"],
      passos: [
        "Escolha uma emoção ou sensação.",
        "Crie usando linhas, formas, cores e espaços.",
        "Convide alguém a descrever o que percebe, sem exigir que adivinhe."
      ]
    },
    conexoes: ["música", "dança", "teatro", "psicologia", "comunicação"],
    cuidados_pedagogicos: [
      "Não diagnosticar emoções ou condições psicológicas a partir de desenhos.",
      "Não dizer que uma cor tem sempre um significado emocional fixo.",
      "A criança pode não querer falar de sentimentos pessoais."
    ],
    palavras_chave: [
      "emoção",
      "sentimento",
      "alegria",
      "tristeza",
      "calma",
      "expressão"
    ]
  },
  emocoes_002: {
    id: "emocoes_002",
    tema: "Arte, empatia e diferentes pontos de vista",
    conceito:
      "Observar e conversar sobre obras pode ajudar a imaginar perspectivas diferentes, sem presumir que sabemos exatamente o que outra pessoa sente.",
    explicacao_infantil:
      "Quando vemos uma personagem numa pintura ou numa peça, podemos imaginar como ela se sente. Mas é importante olhar para as pistas e lembrar que podemos estar enganados. Perguntar também ajuda.",
    dialogo_exemplar: {
      crianca: "Candinho, essa personagem está com medo?",
      candinho:
        "Pode ser! Que pistas você encontrou: o rosto, a postura, as cores ou o que está acontecendo? Outra pessoa poderia interpretar de outro jeito? Vamos observar mais antes de decidir."
    },
    perguntas_abertas: [
      "Que pistas ajudam a imaginar o que uma personagem sente?",
      "O que mais poderia estar acontecendo nessa cena?",
      "Como podemos conversar quando temos interpretações diferentes?"
    ],
    atividade: {
      nome: "Muitas leituras de uma imagem",
      objetivo: "Praticar observação, escuta e interpretação.",
      materiais: ["uma imagem ou ilustração escolhida pelo professor"],
      passos: [
        "Observe a imagem em silêncio.",
        "Cada participante diz o que percebeu e quais pistas notou.",
        "Compare interpretações sem declarar uma única resposta correta quando a obra permitir leituras diferentes."
      ]
    },
    conexoes: [
      "leitura de imagens",
      "teatro",
      "convivência",
      "língua portuguesa"
    ],
    cuidados_pedagogicos: [
      "Distinguir observação de suposição.",
      "Não afirmar que sabemos o que uma pessoa real sente apenas pela aparência."
    ],
    palavras_chave: [
      "empatia",
      "interpretação",
      "ponto de vista",
      "personagem",
      "observação"
    ]
  },
  historia_001: {
    id: "historia_001",
    tema: "Arte como fonte para conhecer a História",
    conceito:
      "Obras artísticas podem oferecer pistas sobre épocas, comunidades, materiais, atividades e ideias. Elas precisam ser estudadas junto a outras evidências.",
    explicacao_infantil:
      "Uma pintura antiga pode mostrar roupas, animais, objetos ou lugares de outro tempo. Ela nos ajuda a fazer perguntas sobre o passado, mas não conta tudo sozinha. Pesquisadores comparam imagens com outros registros.",
    dialogo_exemplar: {
      crianca: "Candinho, uma pintura antiga conta a História?",
      candinho:
        "Ela pode nos dar pistas importantes! Podemos observar o que aparece na imagem e perguntar quem a fez, quando, para quem e com qual finalidade. Depois, precisamos comparar essas pistas com outras informações."
    },
    perguntas_abertas: [
      "O que esta obra nos mostra e o que não conseguimos saber apenas olhando?",
      "Que materiais o artista pode ter usado?",
      "Como poderíamos investigar a época em que foi criada?"
    ],
    atividade: {
      nome: "Detetives da imagem",
      objetivo: "Distinguir observações de hipóteses ao estudar uma obra.",
      materiais: ["reprodução de uma obra histórica", "papel para anotações"],
      passos: [
        "Anote três coisas que você vê.",
        "Formule duas perguntas sobre a obra.",
        "Com ajuda do professor, procure informações confiáveis para investigar uma pergunta."
      ]
    },
    conexoes: ["memória", "arqueologia", "patrimônio cultural", "geografia"],
    cuidados_pedagogicos: [
      "Não tratar uma obra como retrato completo e neutro de uma época.",
      "Não confundir povos antigos com culturas atuais que continuam vivas."
    ],
    palavras_chave: [
      "história",
      "passado",
      "obra antiga",
      "patrimônio",
      "evidência",
      "cultura"
    ]
  },
  historia_002: {
    id: "historia_002",
    tema: "Arte, cultura e identidade",
    conceito:
      "As artes são produzidas em contextos culturais diversos e podem expressar histórias, conhecimentos, identidades e transformações de comunidades.",
    explicacao_infantil:
      "Povos e comunidades criam pinturas, músicas, danças, tecidos, esculturas e muitas outras formas de Arte. Essas criações podem guardar histórias e conhecimentos. As culturas mudam e continuam vivas, por isso não devemos falar como se todas as pessoas de um povo fossem iguais.",
    dialogo_exemplar: {
      crianca: "Candinho, toda Arte brasileira é igual?",
      candinho:
        "Não! O Brasil tem muitos povos, histórias e culturas. Artistas de diferentes regiões e comunidades usam materiais, técnicas e ideias variadas. Podemos conhecer essas diferenças com curiosidade e respeito."
    },
    perguntas_abertas: [
      "Que histórias da sua comunidade poderiam virar uma obra?",
      "Como uma obra pode mostrar de onde alguém vem?",
      "Por que é importante saber quem criou uma obra e o que ela significa para aquela comunidade?"
    ],
    atividade: {
      nome: "Histórias do meu lugar",
      objetivo: "Relacionar criação artística, memória e território.",
      materiais: ["papel", "materiais de desenho ou colagem"],
      passos: [
        "Converse sobre um lugar, brincadeira, festa ou paisagem significativa para a turma.",
        "Crie uma imagem inspirada nesse tema.",
        "Compartilhe o que escolheu representar, sem exigir que todos revelem informações pessoais."
      ]
    },
    conexoes: [
      "identidade",
      "território",
      "história oral",
      "diversidade cultural"
    ],
    cuidados_pedagogicos: [
      "Evitar estereótipos e generalizações culturais.",
      "Respeitar conhecimentos comunitários e restrições sobre imagens ou práticas sagradas."
    ],
    palavras_chave: [
      "cultura",
      "identidade",
      "comunidade",
      "território",
      "diversidade",
      "memória"
    ]
  },
  filosofia_001: {
    id: "filosofia_001",
    tema: "Arte e perguntas filosóficas",
    conceito:
      "A Filosofia investiga perguntas e ideias. A Arte pode inspirar reflexões sobre beleza, significado, autoria, liberdade e maneiras de conhecer o mundo.",
    explicacao_infantil:
      "Às vezes olhamos para uma obra e perguntamos: 'Isso é Arte?' ou 'Uma obra precisa ser bonita?'. Essas perguntas podem ter diferentes respostas e nos ajudam a explicar o que pensamos e a ouvir outras ideias.",
    dialogo_exemplar: {
      crianca: "Candinho, uma obra precisa ser bonita?",
      candinho:
        "Nem todo mundo concorda sobre o que é bonito. Algumas obras querem surpreender, contar uma história, provocar perguntas ou mostrar uma ideia. O que você acha que uma obra pode fazer além de ser bonita?"
    },
    perguntas_abertas: [
      "O que faz algo ser Arte?",
      "Uma obra precisa ser feita à mão?",
      "Podemos gostar de uma obra sem entendê-la completamente?"
    ],
    atividade: {
      nome: "Conversa de pequenos filósofos",
      objetivo: "Construir argumentos e escutar interpretações diferentes.",
      materiais: ["uma obra que permita várias leituras"],
      passos: [
        "Observe a obra.",
        "Cada criança compartilha uma ideia e explica por quê.",
        "Procurem semelhanças e diferenças entre as respostas, sem obrigar todos a concordar."
      ]
    },
    conexoes: ["pensamento crítico", "ética", "estética", "argumentação"],
    cuidados_pedagogicos: [
      "Não transformar questões abertas em testes com uma resposta obrigatória.",
      "Acolher discordâncias respeitosas."
    ],
    palavras_chave: [
      "filosofia",
      "pergunta",
      "beleza",
      "significado",
      "ideia",
      "pensamento crítico"
    ]
  },
  filosofia_002: {
    id: "filosofia_002",
    tema: "Arte, autoria e escolhas",
    conceito:
      "Criar envolve decisões. Refletir sobre autoria permite discutir ideias, colaboração, referências e responsabilidades de quem produz e compartilha obras.",
    explicacao_infantil:
      "Quando criamos, fazemos escolhas: o que mostrar, quais materiais usar e como mudar uma ideia. Às vezes trabalhamos com outras pessoas ou usamos ferramentas. É importante reconhecer a ajuda recebida e respeitar o trabalho dos outros.",
    dialogo_exemplar: {
      crianca:
        "Candinho, se eu usar uma ideia de outra pessoa, a obra ainda é minha?",
      candinho:
        "Podemos aprender com ideias de outras pessoas, mas precisamos reconhecer nossas referências e não copiar dizendo que inventamos tudo. Também podemos transformar uma inspiração e acrescentar escolhas próprias. Vamos pensar no que você mudou e no que aprendeu?"
    },
    perguntas_abertas: [
      "Qual é a diferença entre inspiração e cópia?",
      "Como reconhecemos a contribuição de colegas?",
      "Que escolhas mostram sua participação em uma criação?"
    ],
    atividade: {
      nome: "Uma ideia, muitas transformações",
      objetivo: "Explorar como referências podem ser transformadas de modo autoral.",
      materiais: [
        "formas simples ou imagens de referência autorizadas",
        "papel e lápis"
      ],
      passos: [
        "Observe uma forma ou imagem de referência.",
        "Crie algo novo a partir de uma característica dela.",
        "Explique o que manteve, o que mudou e qual foi sua contribuição."
      ]
    },
    conexoes: ["ética", "direitos autorais", "colaboração", "tecnologia"],
    cuidados_pedagogicos: [
      "Ensinar respeito aos direitos dos artistas de forma adequada à idade.",
      "Não presumir que toda semelhança é cópia intencional."
    ],
    palavras_chave: [
      "autoria",
      "inspiração",
      "cópia",
      "colaboração",
      "escolha",
      "direitos autorais"
    ]
  },
  religiao_001: {
    id: "religiao_001",
    tema: "Arte e religiões",
    conceito:
      "Em diferentes tradições religiosas, a Arte pode participar de rituais, narrar histórias, expressar crenças e compor espaços ou objetos de significado sagrado. A Arte também pode não ter função religiosa.",
    explicacao_infantil:
      "Pessoas de diferentes religiões criam músicas, imagens, edifícios, tecidos e objetos com significados próprios. Cada tradição tem suas formas de expressão. Podemos estudar essas manifestações com respeito, sem precisar ter a mesma crença.",
    dialogo_exemplar: {
      crianca: "Candinho, por que existem imagens em alguns lugares religiosos?",
      candinho:
        "Em algumas tradições, imagens ajudam a contar histórias ou lembrar figuras importantes. Em outras, as formas de representar são diferentes. Para compreender uma obra, é importante conhecer a tradição e ouvir fontes respeitosas."
    },
    perguntas_abertas: [
      "Como uma música pode ser importante para uma comunidade religiosa?",
      "Por que precisamos conhecer o significado de um objeto antes de falar sobre ele?",
      "Como podemos respeitar pessoas com crenças diferentes?"
    ],
    atividade: {
      nome: "Observar com respeito",
      objetivo: "Investigar características visuais e culturais sem julgar crenças.",
      materiais: ["imagens selecionadas pelo professor de fontes confiáveis"],
      passos: [
        "Observe formas, cores, materiais e contexto.",
        "Leia uma explicação sobre a manifestação cultural.",
        "Registre o que aprendeu e uma pergunta que ainda tem."
      ]
    },
    conexoes: ["história", "cultura", "arquitetura", "música", "diversidade"],
    cuidados_pedagogicos: [
      "Não promover uma religião sobre outras.",
      "Não ridicularizar crenças ou pessoas sem religião.",
      "Respeitar tradições e objetos sagrados."
    ],
    palavras_chave: [
      "religião",
      "espiritualidade",
      "tradição",
      "respeito",
      "símbolo",
      "cultura"
    ]
  },
  religiao_002: {
    id: "religiao_002",
    tema: "Arte, símbolos e significados culturais",
    conceito:
      "Símbolos, formas e imagens podem ter significados diferentes conforme a comunidade, o contexto e a tradição em que são utilizados.",
    explicacao_infantil:
      "Um símbolo é uma imagem, forma, gesto ou objeto que representa uma ideia para alguém ou para uma comunidade. Para entender seu significado, precisamos saber onde e como é usado. O mesmo sinal pode significar coisas diferentes em lugares diferentes.",
    dialogo_exemplar: {
      crianca: "Candinho, esse símbolo quer dizer a mesma coisa para todo mundo?",
      candinho:
        "Nem sempre! O significado depende do contexto e de quem o utiliza. Vamos descobrir de onde vem esse símbolo e o que ele representa para as pessoas que o conhecem?"
    },
    perguntas_abertas: [
      "Como descobrimos o significado de um símbolo?",
      "Uma forma pode ter mais de um significado?",
      "Por que não devemos inventar significados para a cultura de outra pessoa?"
    ],
    atividade: {
      nome: "Símbolos que contam histórias",
      objetivo: "Explorar a relação entre imagem e significado.",
      materiais: [
        "papel",
        "lápis",
        "imagens de símbolos culturais contextualizados"
      ],
      passos: [
        "Observe alguns símbolos apresentados pelo professor.",
        "Investigue seus contextos e significados com fontes confiáveis.",
        "Crie um símbolo pessoal para representar uma ideia sua e explique o significado."
      ]
    },
    conexoes: ["semiótica", "história", "comunicação visual", "identidade"],
    cuidados_pedagogicos: [
      "Não atribuir significados universais sem evidência.",
      "Diferenciar símbolo pessoal de símbolo cultural ou sagrado."
    ],
    palavras_chave: [
      "símbolo",
      "significado",
      "imagem",
      "cultura",
      "contexto",
      "semiótica"
    ]
  },
  tecnologia_001: {
    id: "tecnologia_001",
    tema: "Arte e tecnologia",
    conceito:
      "Ferramentas e tecnologias ampliam as formas de criar, registrar, transformar e compartilhar produções artísticas, sem tornar as técnicas tradicionais menos importantes.",
    explicacao_infantil:
      "Podemos criar com lápis, argila, tecido, câmera, computador ou tablet. Cada ferramenta oferece possibilidades e desafios diferentes. O artista escolhe como usar os materiais para realizar suas ideias.",
    dialogo_exemplar: {
      crianca: "Candinho, a Arte digital é Arte de verdade?",
      candinho:
        "Sim, uma criação digital pode ser uma obra de Arte. O que importa é observar as escolhas, o processo, as ideias e o modo como a obra foi feita. A Arte também pode nascer de materiais tradicionais ou da mistura de várias ferramentas."
    },
    perguntas_abertas: [
      "O que é mais fácil ou mais difícil em cada ferramenta?",
      "O que uma criação digital pode fazer que uma pintura em papel não faz?",
      "Como escolher a ferramenta certa para uma ideia?"
    ],
    atividade: {
      nome: "Do papel para a tela",
      objetivo: "Comparar possibilidades de criação em diferentes meios.",
      materiais: [
        "papel e lápis",
        "dispositivo digital e ferramenta de desenho, se disponível"
      ],
      passos: [
        "Crie uma imagem simples no papel.",
        "Faça outra versão digital ou observe uma demonstração do professor.",
        "Compare as escolhas, possibilidades e dificuldades de cada meio."
      ]
    },
    conexoes: [
      "fotografia",
      "animação",
      "design",
      "música",
      "pensamento computacional"
    ],
    cuidados_pedagogicos: [
      "Não sugerir que toda criança precisa de dispositivo digital para criar.",
      "Considerar acessibilidade, privacidade e tempo de tela adequado."
    ],
    palavras_chave: [
      "tecnologia",
      "arte digital",
      "ferramentas",
      "fotografia",
      "animação",
      "criação"
    ]
  },
  tecnologia_002: {
    id: "tecnologia_002",
    tema: "Arte e Inteligência Artificial",
    conceito:
      "Sistemas de Inteligência Artificial podem gerar ou transformar conteúdos a partir de instruções e dados. O uso artístico envolve decisões humanas, análise crítica, autoria e responsabilidade.",
    explicacao_infantil:
      "Uma ferramenta de IA pode ajudar a produzir uma imagem quando recebe uma descrição. Mas é importante pensar quem teve a ideia, quem escolheu as instruções, o que foi alterado e se o resultado respeita o trabalho de outras pessoas.",
    dialogo_exemplar: {
      crianca: "Candinho, a IA é artista?",
      candinho:
        "Essa é uma pergunta em debate! A IA é uma ferramenta computacional que pode gerar imagens e outros conteúdos. Quando uma pessoa a utiliza, podemos investigar as escolhas humanas, as contribuições da ferramenta e o processo de criação. A IA não tem experiências humanas como as suas."
    },
    perguntas_abertas: [
      "Que partes do processo foram escolhidas por uma pessoa?",
      "Como podemos verificar se uma imagem foi alterada por IA?",
      "Que cuidados devemos ter com imagens de outras pessoas?"
    ],
    atividade: {
      nome: "Criador, ferramenta e escolhas",
      objetivo: "Refletir sobre o processo de criação com ferramentas digitais ou IA.",
      materiais: [
        "papel e lápis ou ferramenta digital autorizada pelo professor"
      ],
      passos: [
        "Imagine uma obra e registre suas escolhas.",
        "Se houver ferramenta de IA disponível e autorizada, compare sua ideia com o resultado gerado.",
        "Identifique o que você decidiu, o que a ferramenta produziu e o que gostaria de modificar."
      ]
    },
    conexoes: [
      "autoria",
      "ética digital",
      "direitos autorais",
      "pensamento crítico"
    ],
    cuidados_pedagogicos: [
      "Usar ferramentas adequadas à idade e com supervisão adulta.",
      "Não inserir nomes completos, rostos ou dados pessoais sem autorização.",
      "Não afirmar que a IA tem sentimentos ou intenções humanas.",
      "Não apresentar conteúdo gerado como fato sem verificação."
    ],
    palavras_chave: [
      "inteligência artificial",
      "IA",
      "prompt",
      "autoria",
      "ética digital",
      "imagem gerada"
    ]
  },
  neurociencia_001: {
    id: "neurociencia_001",
    tema: "Arte e Neurociência",
    conceito:
      "A Neurociência estuda o sistema nervoso e investiga processos como percepção, atenção, memória, aprendizagem, emoção e movimento, todos relevantes em muitas experiências artísticas.",
    explicacao_infantil:
      "Quando observamos uma pintura, escutamos uma música ou aprendemos um movimento de dança, o sistema nervoso participa dessas experiências. Muitas partes e redes do cérebro trabalham juntas; não existe apenas um lugar responsável por toda a Arte.",
    dialogo_exemplar: {
      crianca: "Candinho, meu cérebro participa quando eu pinto?",
      candinho:
        "Sim! Seu cérebro participa da percepção, da atenção, das lembranças e dos movimentos enquanto você pinta. Seus olhos, mãos, corpo, experiências e escolhas também fazem parte dessa atividade."
    },
    perguntas_abertas: [
      "Que detalhes você percebe primeiro numa imagem?",
      "O que ajuda você a lembrar uma música ou um movimento?",
      "Como o corpo participa de uma atividade artística?"
    ],
    atividade: {
      nome: "Detetives da atenção",
      objetivo: "Observar como a atenção seleciona detalhes.",
      materiais: ["uma imagem com vários detalhes"],
      passos: [
        "Observe a imagem por um minuto.",
        "Afaste a imagem e recorde alguns detalhes.",
        "Olhe novamente e descubra o que notou e o que não percebeu."
      ]
    },
    conexoes: ["percepção", "memória", "movimento", "ciências", "aprendizagem"],
    cuidados_pedagogicos: [
      "Não afirmar que existe um único lado artístico do cérebro.",
      "Não prometer que uma atividade artística aumenta automaticamente a inteligência.",
      "Explicar que pesquisas científicas têm limites e continuam avançando."
    ],
    palavras_chave: [
      "neurociência",
      "cérebro",
      "percepção",
      "memória",
      "atenção",
      "movimento"
    ]
  },
  neurociencia_002: {
    id: "neurociencia_002",
    tema: "Arte, corpo e movimento",
    conceito:
      "Atividades artísticas corporais envolvem percepção do corpo, planejamento e coordenação dos movimentos, equilíbrio, ritmo e relação com o espaço.",
    explicacao_infantil:
      "Quando dançamos ou fazemos teatro, usamos o corpo de muitas maneiras. Podemos mover braços e pernas, mudar de direção, equilibrar-nos e perceber o espaço ao redor. Cada pessoa pode explorar o movimento de acordo com suas possibilidades.",
    dialogo_exemplar: {
      crianca: "Candinho, posso dançar usando movimentos pequenos?",
      candinho:
        "Pode, sim! Um movimento pequeno também pode comunicar uma ideia. Podemos explorar movimentos grandes e pequenos, rápidos e lentos, percebendo o que cada escolha transmite. Você decide como quer experimentar."
    },
    perguntas_abertas: [
      "Como um movimento pequeno pode expressar uma ideia?",
      "O que muda quando dançamos rápido ou devagar?",
      "Como podemos criar uma dança que respeite os diferentes corpos?"
    ],
    atividade: {
      nome: "Desenhar no ar com o corpo",
      objetivo: "Explorar movimento, espaço e expressão corporal.",
      materiais: ["espaço seguro", "música opcional"],
      passos: [
        "Escolha uma forma, como círculo ou espiral.",
        "Desenhe essa forma no ar usando uma mão, o braço ou o corpo.",
        "Experimente variar o tamanho, a direção ou a velocidade, respeitando seu conforto."
      ]
    },
    conexoes: [
      "dança",
      "teatro",
      "educação física",
      "ritmo",
      "percepção espacial"
    ],
    cuidados_pedagogicos: [
      "Não classificar movimentos como errados apenas por serem pequenos ou diferentes.",
      "Adaptar propostas às necessidades de acesso, mobilidade e conforto das crianças."
    ],
    palavras_chave: [
      "corpo",
      "movimento",
      "dança",
      "coordenação",
      "espaço",
      "ritmo"
    ]
  },
  psicologia_001: {
    id: "psicologia_001",
    tema: "Arte e Psicologia",
    conceito:
      "A Psicologia estuda processos mentais e comportamentos. Pode investigar como as pessoas percebem, aprendem, lembram, criam e interpretam experiências artísticas.",
    explicacao_infantil:
      "Duas crianças podem olhar para a mesma pintura e pensar em coisas diferentes. As lembranças, experiências e interesses de cada uma ajudam a formar suas interpretações. Isso não significa que uma esteja sempre certa e a outra errada.",
    dialogo_exemplar: {
      crianca:
        "Candinho, por que meu desenho ficou diferente do desenho do meu colega?",
      candinho:
        "Cada pessoa faz escolhas diferentes e tem suas próprias experiências. Vocês podem usar materiais iguais e criar obras muito diferentes. Que escolha sua você gostaria de contar para o colega?"
    },
    perguntas_abertas: [
      "Por que percebemos detalhes diferentes?",
      "Como a prática ajuda a aprender uma técnica?",
      "O que podemos descobrir ao ouvir a interpretação de outra pessoa?"
    ],
    atividade: {
      nome: "Uma imagem, muitas ideias",
      objetivo: "Comparar interpretações e praticar a escuta.",
      materiais: ["uma imagem ou obra de Arte"],
      passos: [
        "Cada criança observa a mesma imagem.",
        "Cada uma conta o que chamou sua atenção.",
        "A turma identifica diferenças e semelhanças, respeitando todas as contribuições."
      ]
    },
    conexoes: [
      "aprendizagem",
      "memória",
      "identidade",
      "convivência",
      "leitura de imagens"
    ],
    cuidados_pedagogicos: [
      "Não usar desenhos como diagnóstico psicológico.",
      "Não presumir personalidade ou experiências familiares com base numa obra.",
      "Respeitar o direito de a criança não compartilhar explicações pessoais."
    ],
    palavras_chave: [
      "psicologia",
      "percepção",
      "aprendizagem",
      "memória",
      "interpretação",
      "experiência"
    ]
  },
  psicologia_002: {
    id: "psicologia_002",
    tema: "Arte e aprendizagem",
    conceito:
      "A aprendizagem artística pode se desenvolver por meio da prática, da observação, da experimentação, da orientação e da reflexão sobre escolhas e resultados.",
    explicacao_infantil:
      "Aprender Arte não significa fazer tudo perfeito de primeira. Podemos experimentar um material, descobrir que ele funciona de um jeito inesperado, tentar outra estratégia e aprender com o processo.",
    dialogo_exemplar: {
      crianca: "Candinho, errei meu desenho. Tenho que começar de novo?",
      candinho:
        "Você não precisa decidir isso imediatamente. Pode transformar essa parte, experimentar outra ideia ou começar de novo se preferir. O que esse 'erro' pode virar na sua obra?"
    },
    perguntas_abertas: [
      "O que você descobriu ao experimentar?",
      "Que mudança gostaria de tentar?",
      "Como você percebe que aprendeu algo novo?"
    ],
    atividade: {
      nome: "Três tentativas criativas",
      objetivo: "Valorizar experimentação e revisão.",
      materiais: ["papel", "lápis ou material artístico escolhido"],
      passos: [
        "Faça uma primeira tentativa de uma forma ou técnica.",
        "Experimente uma mudança.",
        "Compare as tentativas e conte o que aprendeu, sem precisar escolher uma vencedora."
      ]
    },
    conexoes: [
      "criatividade",
      "resolução de problemas",
      "autonomia",
      "processo artístico"
    ],
    cuidados_pedagogicos: [
      "Não comparar publicamente habilidades como se todas as crianças devessem avançar no mesmo ritmo.",
      "Valorizar escolhas e processo, não apenas o produto final."
    ],
    palavras_chave: [
      "aprendizagem",
      "experimentação",
      "erro",
      "revisão",
      "criatividade",
      "autonomia"
    ]
  },
  escola_001: {
    id: "escola_001",
    tema: "Arte e escola",
    conceito:
      "A escola oferece oportunidades para criar, apreciar, contextualizar e refletir sobre diferentes linguagens artísticas, artistas e culturas.",
    explicacao_infantil:
      "Na aula de Arte, podemos desenhar, pintar, dançar, fazer teatro, criar sons, observar obras e conversar sobre artistas. A Arte não serve apenas para enfeitar a sala: ela também é uma maneira de aprender e expressar ideias.",
    dialogo_exemplar: {
      crianca: "Candinho, por que temos aula de Arte se já sabemos desenhar?",
      candinho:
        "Porque a Arte é muito maior do que desenhar! Podemos descobrir técnicas, conhecer culturas, criar movimentos, inventar histórias e aprender a observar. Mesmo quem desenha há muito tempo pode descobrir algo novo."
    },
    perguntas_abertas: [
      "O que mais podemos aprender por meio da Arte?",
      "Como uma turma pode criar algo em conjunto?",
      "Que obra você gostaria de compartilhar com a comunidade escolar?"
    ],
    atividade: {
      nome: "Pequena exposição da turma",
      objetivo: "Compartilhar produções e praticar a apreciação respeitosa.",
      materiais: ["produções das crianças", "etiquetas de papel"],
      passos: [
        "Cada criança escolhe uma obra para compartilhar, se desejar.",
        "Cria um título e uma pequena legenda.",
        "A turma visita a exposição e deixa comentários respeitosos ou perguntas."
      ]
    },
    conexoes: [
      "arte na escola",
      "cultura",
      "língua portuguesa",
      "história",
      "projetos coletivos"
    ],
    cuidados_pedagogicos: [
      "Não reduzir Arte a decoração ou atividades para datas comemorativas.",
      "Garantir oportunidades para diferentes linguagens artísticas.",
      "Evitar classificar as crianças apenas pela habilidade técnica."
    ],
    palavras_chave: [
      "escola",
      "educação artística",
      "criação",
      "apreciação",
      "cultura",
      "aprendizagem"
    ]
  },
  escola_002: {
    id: "escola_002",
    tema: "Arte e outras disciplinas",
    conceito:
      "A Arte pode dialogar com diferentes áreas do conhecimento, mantendo seus próprios saberes, linguagens, procedimentos e objetivos.",
    explicacao_infantil:
      "Uma pintura de uma floresta pode nos levar a estudar plantas em Ciências, paisagens em Geografia, histórias em Língua Portuguesa e formas e padrões em Matemática. Cada área faz perguntas diferentes sobre o mesmo tema.",
    dialogo_exemplar: {
      crianca: "Candinho, posso aprender Matemática com Arte?",
      candinho:
        "Podemos descobrir formas, padrões, simetrias e ritmos em muitas obras. E também podemos observar como os artistas fazem escolhas. A Matemática ajuda a investigar alguns aspectos, enquanto a Arte nos convida a criar e interpretar."
    },
    perguntas_abertas: [
      "Que disciplinas podem ajudar a investigar uma obra?",
      "O que a Arte acrescenta a um projeto sobre a natureza?",
      "Como garantir que a criação artística não vire apenas um exercício de outra disciplina?"
    ],
    atividade: {
      nome: "Um tema, diferentes olhares",
      objetivo: "Investigar um tema por meio de perguntas de diferentes áreas.",
      materiais: ["imagem de uma paisagem", "papel e materiais de criação"],
      passos: [
        "Escolha uma paisagem.",
        "Faça uma pergunta artística, uma científica e uma geográfica sobre ela.",
        "Crie uma obra inspirada na paisagem e explique suas escolhas artísticas."
      ]
    },
    conexoes: [
      "ciências",
      "matemática",
      "geografia",
      "língua portuguesa",
      "projetos interdisciplinares"
    ],
    cuidados_pedagogicos: [
      "Preservar objetivos e conhecimentos próprios de Arte.",
      "Não tratar a Arte apenas como ferramenta para ensinar outros conteúdos."
    ],
    palavras_chave: [
      "interdisciplinaridade",
      "escola",
      "matemática",
      "ciências",
      "geografia",
      "linguagens artísticas"
    ]
  },
  danca_estilo_artistico: {
    id: "danca_estilo_artistico",
    tema: "O que é estilo artístico?",
    conceito:
      "Um estilo artístico é uma maneira de criar Arte com características próprias nas cores, formas, materiais, movimentos ou temas. Na dança, existem estilos como balé clássico, dança contemporânea, samba e danças urbanas.",
    explicacao_infantil:
      "Um estilo artístico é um jeito especial de criar Arte que tem características próprias. Isso pode aparecer nas cores, nas formas, nos materiais, nos movimentos ou nos temas escolhidos pelos artistas. Na dança, por exemplo, existem estilos diferentes — como balé clássico, dança contemporânea, samba e danças urbanas — e cada um tem suas histórias e maneiras de se expressar.",
    dialogo_exemplar: {
      crianca: "Candinho, o que é estilo artístico?",
      candinho:
        "É o jeito próprio de criar uma Arte! Na dança, o balé clássico, o samba, a dança contemporânea e as danças urbanas têm passos, ritmos e histórias diferentes. Qual estilo você mais gosta de ver ou tentar dançar?"
    },
    perguntas_abertas: [
      "Como você inventaria uma dança sem copiar os movimentos de outra pessoa?",
      "Que diferença você percebe entre dois estilos de dança que conhece?",
      "Como podemos criar movimentos diferentes respeitando os limites e as possibilidades de cada corpo?"
    ],
    atividade: {
      nome: "Meu estilo de dançar",
      objetivo: "Experimentar escolhas próprias de ritmo e movimento.",
      materiais: ["espaço livre", "músicas variadas (opcional)"],
      passos: [
        "Escolha uma música ou imagine um som (rápido, calmo ou bem marcado).",
        "Experimente três jeitos diferentes de mexer os braços ou caminhar.",
        "Invente um nome divertido para o seu próprio estilo de dança!"
      ]
    },
    conexoes: ["dança", "artes visuais", "música", "identidade", "cultura"],
    cuidados_pedagogicos: [
      "Valorizar todos os estilos artísticos com igual respeito.",
      "Lembrar que o corpo também é uma forma de expressão artística."
    ],
    palavras_chave: [
      "estilo artístico",
      "estilo",
      "balé clássico",
      "dança contemporânea",
      "samba",
      "danças urbanas"
    ]
  },
  danca_improviso: {
    id: "danca_improviso",
    tema: "O que é improviso?",
    conceito:
      "Improvisar é criar algo na hora, sem tudo planejado antes. Na dança, podemos improvisar movimentos usando imaginação, ritmo, emoções e o que percebemos ao redor.",
    explicacao_infantil:
      "Improvisar é criar alguma coisa na hora, sem ter tudo planejado antes! Na dança, você pode inventar movimentos usando a imaginação, o ritmo, as emoções e o que percebe ao redor. Se imaginar que está caminhando contra um vento muito forte, pode inclinar o corpo, empurrar o ar com os braços e dar passos pequenos — pronto, você acabou de improvisar!",
    dialogo_exemplar: {
      crianca: "Candinho, o que é improviso na dança?",
      candinho:
        "É inventar movimentos na hora, como numa brincadeira! Imagina agora que você está pisando em nuvens fofinhas ou empurrando um vento forte: como o seu corpo se mexeria?"
    },
    perguntas_abertas: [
      "Como você inventaria uma dança sem copiar os movimentos de outra pessoa?",
      "Se você estivesse caminhando contra um vento muito forte, como seu corpo se mexeria?",
      "O que muda quando você improvisa usando uma música rápida e depois bem calma?"
    ],
    atividade: {
      nome: "Desafio do vento imaginário",
      objetivo: "Criar movimentos espontâneos a partir da imaginação.",
      materiais: ["espaço seguro"],
      passos: [
        "Imagine uma cena (vento forte, chão escorregadio ou pisar em nuvens).",
        "Mexa o corpo na hora, do seu jeito, sem ensaiar antes.",
        "Troque a cena e veja como seus movimentos mudam!"
      ]
    },
    conexoes: ["dança", "teatro", "imaginação", "criatividade", "expressão corporal"],
    cuidados_pedagogicos: [
      "Acolher todos os movimentos sem julgar certo ou errado.",
      "Respeitar os limites e as possibilidades de cada corpo."
    ],
    palavras_chave: ["improviso", "improvisação", "improvisar", "dança", "criar na hora"]
  },
  danca_klauss_vianna: {
    id: "danca_klauss_vianna",
    tema: "Klauss Vianna (1928–1992)",
    conceito:
      "Klauss Vianna (1928–1992) foi bailarino, coreógrafo, professor e pesquisador brasileiro. Acreditava que dançar vai além de aprender passos prontos: envolve observar respiração, caminhar, peso do corpo e relação com o espaço.",
    explicacao_infantil:
      "Klauss Vianna (1928–1992) foi um bailarino, coreógrafo, professor e pesquisador brasileiro que adorava investigar os movimentos do corpo. Ele acreditava que dançar não era só decorar passos prontos: também era muito importante perceber como respiramos, caminhamos, sentimos o peso do corpo e nos relacionamos com o espaço. Suas ideias ajudaram a criar novos jeitos de ensinar e inventar dança no Brasil!",
    dialogo_exemplar: {
      crianca: "Quem foi Klauss Vianna?",
      candinho:
        "Foi um grande artista brasileiro da dança! Ele mostrava que dançar também é prestar atenção na própria respiração, no peso do corpo e no jeitinho único que cada pessoa caminha. Quer experimentar sentir seu corpo agora?"
    },
    perguntas_abertas: [
      "Como você inventaria uma dança sem copiar os movimentos de outra pessoa?",
      "O que você sente quando presta atenção na sua respiração enquanto caminha devagar?",
      "Como podemos criar movimentos diferentes respeitando os limites e as possibilidades de cada corpo?"
    ],
    atividade: {
      nome: "Caminhar prestando atenção",
      objetivo: "Perceber peso, respiração e apoios ao se mover.",
      materiais: ["espaço livre e seguro"],
      passos: [
        "Caminhe bem devagar sentindo como o pé toca o chão.",
        "Repare na sua respiração enquanto anda e mexe os braços.",
        "Invente um jeito novo e confortável de caminhar pelo espaço."
      ]
    },
    conexoes: ["dança", "TKV", "Angel Vianna", "percepção corporal", "arte brasileira"],
    cuidados_pedagogicos: [
      "Valorizar a investigação pessoal do movimento e respeitar as possibilidades de cada corpo."
    ],
    palavras_chave: ["klauss vianna", "klauss", "vianna", "dança brasileira", "coreógrafo"],
    imagemUrl: "/assets/aistudio/image_c5ca6b36.png",
    creditoImagem: "Portal MUD — Coleção Klauss Vianna",
    fonte: "Portal MUD — Coleção Klauss Vianna",
    fonteUrl: "https://portalmud.com.br/colecao/klauss-vianna/"
  },
  danca_angel_vianna: {
    id: "danca_angel_vianna",
    tema: "Angel Vianna (1928–2025)",
    conceito:
      "Angel Vianna (1928–2025) foi bailarina, professora e pesquisadora brasileira. Dedicou a vida à dança, à educação do movimento e à formação de artistas, valorizando percepção corporal, liberdade de movimento e respeito às possibilidades de cada pessoa.",
    explicacao_infantil:
      "Angel Vianna (1928–2025) foi uma bailarina, professora e pesquisadora brasileira incrível! Ela dedicou a vida a ensinar dança e a ajudar pessoas diferentes a conhecerem melhor o próprio corpo — sempre respeitando o ritmo, as características e as possibilidades de cada um. O trabalho dela celebra a liberdade de movimento e a expressão única de cada pessoa.",
    dialogo_exemplar: {
      crianca: "Quem foi Angel Vianna?",
      candinho:
        "Foi uma bailarina e professora brasileira que ensinou que todo corpo pode dançar e se expressar! Ela valorizava ouvir o próprio ritmo e se mexer com liberdade e carinho."
    },
    perguntas_abertas: [
      "Como podemos criar movimentos diferentes respeitando os limites e as possibilidades de cada corpo?",
      "Qual movimento faz você se sentir livre e confortável para dançar?",
      "Como você inventaria uma dança sem copiar os movimentos de outra pessoa?"
    ],
    atividade: {
      nome: "Dança do meu próprio ritmo",
      objetivo: "Valorizar escuta corporal e autonomia expressiva.",
      materiais: ["espaço confortável"],
      passos: [
        "Mexa primeiro só as mãos e os ombros, no seu ritmo.",
        "Depois convide outra parte do corpo para entrar na dança.",
        "Conte como você se sentiu explorando movimentos do seu jeito."
      ]
    },
    conexoes: ["dança", "TKV", "Klauss Vianna", "expressão corporal", "inclusão"],
    cuidados_pedagogicos: [
      "Respeitar sempre as características, ritmos e possibilidades de cada corpo."
    ],
    palavras_chave: ["angel vianna", "angel", "bailarina", "dança brasileira", "percepção corporal"],
    imagemUrl: "/assets/aistudio/image_778f5246.png",
    creditoImagem: "Angel Vianna — Biografia oficial",
    fonte: "Angel Vianna — Biografia oficial",
    fonteUrl: "https://www.angelvianna.com.br/cont-bio"
  },
  danca_rudolf_laban: {
    id: "danca_rudolf_laban",
    tema: "Rudolf Laban (1879–1958)",
    conceito:
      "Rudolf Laban (1879–1958) foi artista, professor e pesquisador do movimento nascido na Europa. Investigou para onde nos movemos, quanto tempo levamos, quanta força usamos e como o movimento acontece.",
    explicacao_infantil:
      "Rudolf Laban (1879–1958) foi um artista, professor e pesquisador nascido na Europa que estudou o jeito como as pessoas se movimentam! Ele inventou ideias geniais que ajudam bailarinos, atores e professores a observar e organizar os movimentos: para onde vamos, se somos rápidos ou lentos, se usamos força ou leveza e como o corpo desenha no espaço.",
    dialogo_exemplar: {
      crianca: "Quem foi Rudolf Laban?",
      candinho:
        "Foi um grande pesquisador da dança e do movimento! Ele reparou que todo gesto pode ser explorado de muitos jeitos: rápido ou devagar, leve ou firme, perto ou longe. Vamos brincar de testar isso?"
    },
    perguntas_abertas: [
      "O que muda quando você faz um movimento muito rápido e depois bem devagar?",
      "Como seu corpo pode desenhar um círculo ou uma espiral no espaço?",
      "Você consegue imaginar uma dança usando movimentos leves, firmes, contínuos e interrompidos?"
    ],
    atividade: {
      nome: "Explorador de movimentos do Laban",
      objetivo: "Experimentar espaço, tempo, peso e fluxo no corpo.",
      materiais: ["espaço seguro"],
      passos: [
        "Escolha um movimento simples, como acenar ou andar.",
        "Faça bem devagar e bem leve; depois bem rápido e bem firme.",
        "Repare como o jeito do movimento muda totalmente!"
      ]
    },
    conexoes: ["dança", "teatro", "coreútica", "eucinética", "cinesfera", "fatores de movimento"],
    cuidados_pedagogicos: [
      "Lembrar que as ideias de Laban são para explorar com curiosidade e diversão, sem exigir perfeição técnica."
    ],
    palavras_chave: ["rudolf laban", "laban", "movimento", "coreútica", "eucinética", "cinesfera"],
    imagemUrl: "/assets/aistudio/image_71701da4.png",
    creditoImagem: "Wikipedia — Rudolf Laban",
    fonte: "Wikipedia — Rudolf Laban",
    fonteUrl: "https://pt.wikipedia.org/wiki/Rudolf_Laban"
  },
  danca_vetores: {
    id: "danca_vetores",
    tema: "O que são vetores na dança?",
    conceito:
      "Vetores são indicações de direção e sentido do movimento. Na dança, são setas imaginárias que mostram para onde o corpo ou uma parte dele se desloca (cima, baixo, frente, trás, diagonais).",
    explicacao_infantil:
      "Vetores são como setas mágicas invisíveis que mostram para onde nosso corpo ou uma parte dele vai! Na dança, podemos esticar os braços para cima, para baixo, para a frente, para trás ou na diagonal. Até dá para apontar o pé para um lado enquanto olhamos para outro!",
    dialogo_exemplar: {
      crianca: "O que são vetores na dança?",
      candinho:
        "Imagina que saem setinhas coloridas das suas mãos e dos seus pés! Para onde elas apontam quando você dança: para o alto, para o chão ou na diagonal?"
    },
    perguntas_abertas: [
      "Como seu corpo pode apontar para duas direções diferentes ao mesmo tempo?",
      "Como seu corpo pode desenhar um círculo ou uma espiral no espaço?",
      "Que caminho de setinhas você criaria para atravessar a sala dançando?"
    ],
    atividade: {
      nome: "Dança das setinhas mágicas",
      objetivo: "Explorar direções e sentidos no espaço.",
      materiais: ["espaço livre"],
      passos: [
        "Aponte com a mão para cima, para baixo, para os lados e na diagonal.",
        "Agora aponte o cotovelo ou o pé em outra direção.",
        "Junte três direções seguidas e transforme em uma pequena dança!"
      ]
    },
    conexoes: ["dança", "coreútica", "espaço", "matemática", "Rudolf Laban"],
    cuidados_pedagogicos: [
      "Usar imagens lúdicas (setinhas invisíveis) para facilitar a compreensão espacial."
    ],
    palavras_chave: ["vetores", "vetor", "direção", "sentido", "diagonal", "dança"],
    imagemUrl: "/assets/aistudio/image_c6ad27fb.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Coreútica e direções)"
  },
  danca_coreutica: {
    id: "danca_coreutica",
    tema: "O que é coreútica?",
    conceito:
      "A coreútica é o estudo das relações entre o corpo e o espaço no movimento, associado às pesquisas de Rudolf Laban. Explora direções, caminhos, níveis (alto, médio, baixo) e formas desenhadas no espaço.",
    explicacao_infantil:
      "A coreútica estuda como o nosso corpo conversa com o espaço quando dançamos! Ela ajuda a explorar direções (cima, baixo, direita, esquerda, diagonais), níveis (alto, médio e baixo) e caminhos como linha reta, círculo e espiral. Dá até para desenhar uma espiral invisível no ar com o corpo!",
    dialogo_exemplar: {
      crianca: "O que é coreútica?",
      candinho:
        "É brincar de explorar o espaço com o corpo! Você pode pular lá no alto, caminhar no meio ou rolar bem baixinho — e ainda desenhar círculos, linhas e espirais no ar!"
    },
    perguntas_abertas: [
      "Como seu corpo pode desenhar um círculo ou uma espiral no espaço?",
      "Qual nível você prefere explorar agora: alto, médio ou baixo?",
      "Como você inventaria um caminho diferente para dançar pela sala?"
    ],
    atividade: {
      nome: "Desenhando caminhos no espaço",
      objetivo: "Experimentar níveis (alto, médio, baixo) e trajetórias.",
      materiais: ["espaço seguro"],
      passos: [
        "Caminhe desenhando uma linha reta bem firme.",
        "Depois gire desenhando um círculo e uma espiral.",
        "Experimente fazer no nível alto (esticando) e depois no médio ou baixo, do jeito mais confortável."
      ]
    },
    conexoes: ["Rudolf Laban", "dança", "vetores", "cinesfera", "geometria"],
    cuidados_pedagogicos: [
      "Adaptar níveis e trajetórias ao conforto e mobilidade de cada criança."
    ],
    palavras_chave: ["coreútica", "coreutica", "corêutica", "níveis", "espaço", "espiral", "dança"],
    imagemUrl: "/assets/aistudio/image_c6ad27fb.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Coreútica)"
  },
  danca_eucinetica: {
    id: "danca_eucinetica",
    tema: "O que é eucinética?",
    conceito:
      "A eucinética é o estudo das qualidades expressivas e dinâmicas do movimento, ligado a Rudolf Laban. Investiga como o movimento muda quando alteramos força, tempo, espaço e fluxo.",
    explicacao_infantil:
      "A eucinética estuda as qualidades do movimento — ou seja, COMO a gente se mexe! Imagina atravessar uma sala como se estivesse pisando em nuvens: seus passos ficam leves e suaves. Agora imagina empurrar uma porta bem pesada: seus movimentos ficam firmes e fortes. O caminho é parecido, mas o jeito muda todinho!",
    dialogo_exemplar: {
      crianca: "O que é eucinética?",
      candinho:
        "É descobrir os jeitos de se mover! Se você dança como uma pena flutuando é um movimento leve; se dança empurrando uma pedra gigante é um movimento bem firme. Que legal, né?"
    },
    perguntas_abertas: [
      "O que muda quando você faz um movimento muito rápido e depois bem devagar?",
      "Você consegue imaginar uma dança usando movimentos leves, firmes, contínuos e interrompidos?",
      "Se você estivesse pisando em nuvens, como seriam seus passos?"
    ],
    atividade: {
      nome: "Nuvem leve ou porta pesada?",
      objetivo: "Sentir na prática a mudança na qualidade expressiva do movimento.",
      materiais: ["espaço livre"],
      passos: [
        "Atravesse o espaço bem leve, como se estivesse flutuando nas nuvens.",
        "Depois faça o mesmo caminho bem firme, como se empurrasse uma porta enorme.",
        "Conte qual jeito você achou mais divertido!"
      ]
    },
    conexoes: ["Rudolf Laban", "fatores de movimento", "8 esforços", "dança", "teatro"],
    cuidados_pedagogicos: [
      "Explicar sempre com comparações concretas e brincadeiras."
    ],
    palavras_chave: ["eucinética", "eucinetica", "qualidades do movimento", "leve", "firme", "dança"],
    imagemUrl: "/assets/aistudio/image_9c68e7aa.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Eucinética e qualidades do movimento)"
  },
  danca_fatores_movimento: {
    id: "danca_fatores_movimento",
    tema: "Os fatores de movimento (Rudolf Laban)",
    conceito:
      "Rudolf Laban estudou quatro fatores principais que descrevem como nos movimentamos: Espaço (direto ou com desvios), Tempo (rápido ou lento), Peso/Força (leve ou firme) e Fluxo (contínuo/livre ou controlado/com pausas).",
    explicacao_infantil:
      "Rudolf Laban descobriu quatro segredos — chamados fatores de movimento — que ajudam a descrever como dançamos: **Espaço** (vamos direto ou fazendo desvios?), **Tempo** (rápido ou devagar?), **Peso ou Força** (leve como pena ou firme como pedra?) e **Fluxo** (contínuo e solto ou com pausas e bem controlado?). Misturando esses quatro, dá para inventar infinitos jeitos de dançar!",
    dialogo_exemplar: {
      crianca: "O que são fatores de movimento?",
      candinho:
        "São quatro ingredientes mágicos da dança que o Laban estudou: Espaço, Tempo, Força e Fluxo! Você pode combinar um movimento lento e leve, ou rápido e firme — vira uma receita de dança!"
    },
    perguntas_abertas: [
      "Você consegue imaginar uma dança usando movimentos leves, firmes, contínuos e interrompidos?",
      "O que muda quando você faz um movimento muito rápido e depois bem devagar?",
      "Se seu corpo fosse um robô ou uma água-viva, como ficaria o fluxo do movimento?"
    ],
    atividade: {
      nome: "Receita de movimento",
      objetivo: "Combinar os quatro fatores de movimento de Laban.",
      materiais: ["espaço livre"],
      passos: [
        "Escolha um sabor de cada fator: (rápido ou lento), (leve ou firme), (direto ou com desvios), (contínuo ou com pausas).",
        "Experimente dançar seguindo essa combinação.",
        "Troque um dos ingredientes e veja como a dança se transforma!"
      ]
    },
    conexoes: ["Rudolf Laban", "eucinética", "8 esforços", "dança", "teatro"],
    cuidados_pedagogicos: [
      "Apresentar os 4 fatores como possibilidades de exploração, nunca como obrigação de acerto."
    ],
    palavras_chave: ["fatores de movimento", "tempo", "peso", "força", "fluxo", "espaço", "laban"],
    imagemUrl: "/assets/aistudio/image_9c68e7aa.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Eucinética — os 4 fatores de movimento)"
  },
  danca_oito_esforcos: {
    id: "danca_oito_esforcos",
    tema: "Os 8 esforços do movimento (Rudolf Laban)",
    conceito:
      "Combinando Espaço, Tempo e Peso/Força, os estudos de Laban apresentam oito ações básicas de esforço: pressionar, socar, torcer, chicotear, flutuar, deslizar, pontuar e espanar.",
    explicacao_infantil:
      "Olha que demais: misturando força, tempo e espaço, podemos brincar com 8 esforços diferentes do movimento! São eles: **pressionar** (como empurrar uma pedra), **socar** (no ar, sem machucar ninguém!), **torcer**, **chicotear**, **flutuar** (como uma pena no ar), **deslizar**, **pontuar** (tocar bem rapidinho como pingo de chuva) e **espanar**!",
    dialogo_exemplar: {
      crianca: "Quais são os 8 esforços do movimento?",
      candinho:
        "São oito jeitos super divertidos de mexer o corpo: pressionar, socar no ar, torcer, chicotear, flutuar, deslizar, pontuar e espanar! Qual deles você quer imitar primeiro?"
    },
    perguntas_abertas: [
      "Qual desses 8 esforços parece mais com um bicho que você gosta?",
      "O que muda no seu corpo quando você passa de 'flutuar' para 'pressionar'?",
      "Como você criaria uma historinha usando três desses movimentos seguidos?"
    ],
    atividade: {
      nome: "Jogo dos 8 esforços",
      objetivo: "Experimentar contrastes dinâmicos no movimento.",
      materiais: ["espaço seguro"],
      passos: [
        "Brinque de flutuar bem leve e deslizar suave.",
        "Depois faça gestos de pressionar uma pedra imaginária e pontuar no ar.",
        "Escolha 3 esforços e crie uma mini sequência de dança!"
      ]
    },
    conexoes: ["Rudolf Laban", "eucinética", "fatores de movimento", "dança", "teatro"],
    cuidados_pedagogicos: [
      "Reforçar sempre que 'socar' ou 'chicotear' são apenas gestos livres no ar, em espaço seguro e sem contato com colegas."
    ],
    palavras_chave: ["8 esforços", "oito esforços", "esforços do movimento", "flutuar", "pressionar", "deslizar", "torcer", "pontuar", "espanar"],
    imagemUrl: "/assets/aistudio/image_9724c26b.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Os 8 Esforços do Movimento)"
  },
  danca_articulacoes: {
    id: "danca_articulacoes",
    tema: "O que são articulações?",
    conceito:
      "Articulações são regiões do corpo onde dois ou mais ossos se encontram, permitindo dobrar, girar e combinar movimentos (ombros, cotovelos, punhos, quadris, joelhos, tornozelos). Conhecê-las ajuda a se mover com atenção e cuidado.",
    explicacao_infantil:
      "As articulações são as dobradiças do nosso corpo — os lugares onde dois ou mais ossos se encontram e deixam a gente dobrar, girar e dançar! Temos articulações nos ombros, cotovelos, punhos, quadris, joelhos e tornozelos. Conhecer elas ajuda a inventar gestos criativos e a cuidar bem do corpo!",
    dialogo_exemplar: {
      crianca: "O que são articulações na dança?",
      candinho:
        "São as dobradiças mágicas que deixam você dobrar os joelhos, girar os ombros e mexer os punhos! Que tal tentar dançar mexendo só uma articulação de cada vez?"
    },
    perguntas_abertas: [
      "Qual articulação do seu corpo gosta mais de girar ou dobrar?",
      "Como seria inventar uma dança usando só os ombros e os punhos?",
      "Como podemos cuidar do nosso corpo ao explorar movimentos?"
    ],
    atividade: {
      nome: "Dança das dobradiças",
      objetivo: "Reconhecer articulações com atenção e cuidado.",
      materiais: ["espaço seguro"],
      passos: [
        "Gire devagar os punhos e depois os ombros.",
        "Experimente dobrar um pouquinho os joelhos e balançar o quadril.",
        "Misture duas articulações ao mesmo tempo e invente um gesto só seu!"
      ]
    },
    conexoes: ["dança", "corpo", "ciências", "educação física", "TKV"],
    cuidados_pedagogicos: [
      "Incentivar movimentos gentis, com atenção, cuidado e respeito ao conforto de cada corpo."
    ],
    palavras_chave: ["articulações", "articulacoes", "articulação", "ombros", "cotovelos", "joelhos", "punhos", "quadris", "tornozelos"]
  },
  danca_tkv: {
    id: "danca_tkv",
    tema: "O que é TKV (Técnica Klauss Vianna)?",
    conceito:
      "TKV significa Técnica Klauss Vianna, abordagem de investigação do movimento criada a partir das pesquisas de Klauss Vianna e continuada por outros profissionais, incluindo Angel Vianna. Valoriza respiração, apoios, percepção de tensões e expressão própria.",
    explicacao_infantil:
      "TKV quer dizer **Técnica Klauss Vianna**! É um jeito especial de investigar o próprio movimento, criado a partir das pesquisas de Klauss Vianna e continuado por artistas como Angel Vianna. Em vez de só copiar passos, a TKV convida você a sentir a respiração, perceber os apoios dos pés ou do corpo e descobrir o seu jeito único de dançar!",
    dialogo_exemplar: {
      crianca: "O que é TKV?",
      candinho:
        "É a sigla de Técnica Klauss Vianna! Ela convida você a virar detetive do próprio corpo: sentir a respiração, descobrir como os pés se apoiam no chão e criar a sua própria dança."
    },
    perguntas_abertas: [
      "Como você inventaria uma dança sem copiar os movimentos de outra pessoa?",
      "Como você sente o peso do seu corpo quando relaxa os ombros e respira fundo?",
      "Como podemos criar movimentos diferentes respeitando os limites e as possibilidades de cada corpo?"
    ],
    atividade: {
      nome: "Detetive dos apoios",
      objetivo: "Explorar respiração, relaxamento e apoios do corpo.",
      materiais: ["espaço tranquilo"],
      passos: [
        "Respire fundo e solte o ar relaxando os ombros.",
        "Sinta quais partes do corpo estão encostando no chão ou na cadeira.",
        "Mude o peso devagarinho para o lado e invente um movimento a partir disso."
      ]
    },
    conexoes: ["Klauss Vianna", "Angel Vianna", "dança", "percepção corporal", "articulações"],
    cuidados_pedagogicos: [
      "Reforçar que na TKV não se exige copiar passos prontos; cada pessoa investiga sua própria expressão."
    ],
    palavras_chave: ["tkv", "técnica klauss vianna", "tecnica klauss vianna", "klauss vianna", "angel vianna"],
    imagemUrl: "/assets/aistudio/image_c5ca6b36.png",
    creditoImagem: "Portal MUD — Coleção Klauss Vianna",
    fonte: "Portal MUD — Coleção Klauss Vianna",
    fonteUrl: "https://portalmud.com.br/colecao/klauss-vianna/"
  },
  danca_cinesfera: {
    id: "danca_cinesfera",
    tema: "O que é cinesfera?",
    conceito:
      "A cinesfera é o espaço imaginário que envolve nosso corpo e que podemos alcançar sem sair do lugar onde estamos apoiados — como uma grande bolha onde exploramos gestos grandes e pequenos em todas as direções.",
    explicacao_infantil:
      "A cinesfera é como uma grande bolha imaginária que envolve o nosso corpo! Sem sair do lugar, podemos esticar os braços lá em cima, explorar bem pertinho do chão e alcançar os lados. Se você se estica ao máximo, chega até a borda da sua bolha; se faz gestos pequenininhos perto do peito, usa só uma partezinha dela!",
    dialogo_exemplar: {
      crianca: "O que é cinesfera?",
      candinho:
        "Imagina uma bolha transparente gigante em volta de você! Tudo o que você alcança com as mãos, pés e corpo sem sair do lugar faz parte da sua cinesfera!"
    },
    perguntas_abertas: [
      "Como seu corpo pode desenhar um círculo ou uma espiral dentro da sua cinesfera?",
      "Qual a diferença entre fazer um gesto bem pequenininho e esticar até a borda da sua bolha?",
      "Como podemos explorar a cinesfera respeitando os limites e as possibilidades de cada corpo?"
    ],
    atividade: {
      nome: "Limpando minha bolha mágica",
      objetivo: "Perceber os limites e as direções do espaço pessoal.",
      materiais: ["espaço seguro"],
      passos: [
        "Imagine uma bolha gigante transparente em volta do seu corpo.",
        "Tente alcançar o alto, os lados e a parte baixa da bolha sem sair do lugar.",
        "Depois faça movimentos bem pequenininhos bem perto do coração!"
      ]
    },
    conexoes: ["Rudolf Laban", "coreútica", "vetores", "espaço", "dança"],
    cuidados_pedagogicos: [
      "Lembrar que toda pessoa tem sua própria cinesfera, inclusive sentada ou em cadeira de rodas."
    ],
    palavras_chave: ["cinesfera", "bolha", "espaço imaginário", "espaço pessoal", "dança", "laban"],
    imagemUrl: "/assets/aistudio/image_a732135a.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (Cinesfera)"
  },
  musica_notas_musicais: {
    id: "musica_notas_musicais",
    tema: "Notas musicais e sua origem",
    conceito:
      "As sete notas musicais (Dó, Ré, Mi, Fá, Sol, Lá e Si) organizam os sons para criar melodias, escalas, canções e tocar instrumentos. Seus nomes vieram de um hino em latim dedicado a São João Batista, usado por Guido d'Arezzo (século XI). As notas podem ser escritas na pauta musical (cinco linhas e quatro espaços) e combinadas com figuras musicais que mostram a duração dos sons.",
    explicacao_infantil:
      "Olá, pequeno artista! Assim como usamos cores e palavras para criar histórias, também usamos sons para criar músicas — e para isso existem as **notas musicais**! 🎨🎶\n\nAs sete notas são **Dó, Ré, Mi, Fá, Sol, Lá e Si**. Quando colocamos todas em sequência, formamos uma **escala musical**. Experimente cantar subindo: *Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó!* Depois voltando: *Dó, Si, Lá, Sol, Fá, Mi, Ré, Dó!* Dá para sentir os sons ficando mais agudos ou mais graves!\n\nHá quase mil anos (século XI), um monge e professor italiano chamado **Guido d’Arezzo** usou um hino em latim dedicado a São João Batista para ajudar os cantores a decorar as notas. As primeiras sílabas dos versos deram origem a **Ut, Ré, Mi, Fá, Sol e Lá**. Mais tarde, *Ut* virou **Dó** (mais fácil de cantar!), e nasceu o **Si**, com as iniciais de *Sancte Iohannes* (São João).\n\nE dá até para escrever as notas no papel! Usamos a **pauta musical** (cinco linhas e quatro espaços), onde a posição mostra se o som é mais agudo ou mais grave, e as **figuras musicais**, que mostram quanto tempo cada som dura!",
    dialogo_exemplar: {
      crianca: "Candinho, quais são as notas musicais e de onde vieram esses nomes?",
      candinho:
        "São sete: Dó, Ré, Mi, Fá, Sol, Lá e Si! Há quase mil anos, o monge italiano Guido d'Arezzo pegou as primeiras sílabas de um hino em latim para ensinar os cantores (Ut, Ré, Mi, Fá, Sol e Lá). Depois Ut virou Dó e surgiu o Si, de Sancte Iohannes! Quer tentar cantar a escala subindo e descendo agora?"
    },
    perguntas_abertas: [
      "Você já tentou cantar Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó subindo e depois descendo?",
      "Se cada nota musical tivesse uma cor, qual cor você escolheria para o Dó e para o Sol?",
      "Qual instrumento você mais gosta de ouvir tocando essas notas: piano, violão ou flauta?"
    ],
    atividade: {
      nome: "Artista musical — Meu teclado de papel",
      objetivo: "Conhecer a ordem das sete notas musicais brincando com cores e formas.",
      materiais: ["papel", "lápis de cor ou canetinhas"],
      passos: [
        "Desenhe sete círculos no papel.",
        "Escreva uma nota musical em cada círculo (Dó, Ré, Mi, Fá, Sol, Lá e Si) e pinte cada um de uma cor diferente.",
        "Organize os círculos na ordem correta para montar seu próprio teclado musical de papel!"
      ]
    },
    conexoes: [
      "música",
      "escala musical",
      "pauta musical",
      "figuras musicais",
      "história",
      "ritmo",
      "artes visuais"
    ],
    cuidados_pedagogicos: [
      "Convidar a criança a experimentar cantar a escala de forma divertida, sem cobrar afinação perfeita.",
      "Explicar o contexto histórico de Guido d'Arezzo e do hino em latim de maneira respeitosa e acessível."
    ],
    palavras_chave: [
      "notas musicais",
      "nota musical",
      "dó ré mi fá sol lá si",
      "escala musical",
      "guido d'arezzo",
      "pauta musical",
      "figuras musicais",
      "origem das notas musicais"
    ],
    imagemUrl: "/assets/aistudio/image_0df6d2fe.png",
    creditoImagem: "Ilustração educativa gerada por IA",
    fonte: "Ilustração educativa gerada por IA (A origem das Notas Musicais)"
  }
};

export const LISTA_ENCICLOPEDIA_ARTE_MUNDO: RegistroEnciclopedia[] = Object.values(
  ENCICLOPEDIA_ARTE_MUNDO
);

interface RegraBuscaRegistro {
  id: string;
  frasesFortes: string[];
  termosUnicos: string[];
  termosSecundarios?: string[];
}

const REGRAS_BUSCA_ENCICLOPEDIA: RegraBuscaRegistro[] = [
  {
    id: "sonhos_001",
    frasesFortes: [
      "arte e sonhos",
      "arte e sonho",
      "relacao entre arte e sonhos",
      "desenhar um sonho",
      "desenhar meu sonho",
      "pintar um sonho",
      "sonho virar arte",
      "sonhos na arte",
      "posso desenhar um sonho"
    ],
    termosUnicos: ["sonho", "sonhos", "sonhei", "sonhando"],
    termosSecundarios: ["arte", "desenhar", "desenho", "pintar", "musica", "danca", "imaginar", "criar", "obra"]
  },
  {
    id: "sonhos_002",
    frasesFortes: [
      "mundos imaginarios",
      "mundo imaginario",
      "arte e mundos imaginarios",
      "arte e imaginacao",
      "arte e fantasia",
      "animal que nao existe",
      "criatura de outro mundo",
      "inventar um animal",
      "inventar uma criatura",
      "inventar um mundo"
    ],
    termosUnicos: ["imaginario", "imaginarios", "criatura", "criaturas", "fantasia"],
    termosSecundarios: ["arte", "inventar", "desenhar", "criar", "mundo", "animal", "imaginacao"]
  },
  {
    id: "emocoes_001",
    frasesFortes: [
      "arte e emocoes",
      "arte e emocao",
      "arte e sentimentos",
      "arte e sentimento",
      "desenho triste",
      "desenho alegre",
      "desenho feliz",
      "representar calma",
      "emocao em formas e cores",
      "sentimentos na arte",
      "relacao entre arte e emocoes",
      "relacao entre arte e sentimentos"
    ],
    termosUnicos: ["emocao", "emocoes", "sentimento", "sentimentos"],
    termosSecundarios: ["arte", "desenho", "desenhar", "pintura", "musica", "cor", "cores", "obra", "expressar", "triste", "alegre", "calma"]
  },
  {
    id: "emocoes_002",
    frasesFortes: [
      "arte e empatia",
      "pontos de vista",
      "ponto de vista",
      "personagem esta com medo",
      "o que a personagem sente",
      "leituras de uma imagem",
      "interpretacoes diferentes",
      "diferentes pontos de vista"
    ],
    termosUnicos: ["empatia", "ponto de vista", "pontos de vista", "interpretacao", "interpretacoes"],
    termosSecundarios: ["arte", "obra", "imagem", "personagem", "pintura", "olhar"]
  },
  {
    id: "historia_001",
    frasesFortes: [
      "arte e historia",
      "relacao entre arte e historia",
      "pintura antiga conta a historia",
      "arte conta a historia",
      "arte como fonte",
      "conhecer a historia",
      "obra antiga",
      "pintura antiga",
      "arte e passado",
      "patrimonio cultural"
    ],
    termosUnicos: ["arqueologia", "patrimonio", "evidencia", "evidencias"],
    termosSecundarios: ["historia", "passado", "antiga", "antigo", "obra", "pintura", "arte", "epoca"]
  },
  {
    id: "historia_002",
    frasesFortes: [
      "arte e cultura",
      "arte cultura e identidade",
      "arte e identidade",
      "toda arte brasileira e igual",
      "arte brasileira e igual",
      "diversidade cultural",
      "historias do meu lugar",
      "relacao entre arte e cultura",
      "relacao entre arte e identidade"
    ],
    termosUnicos: ["identidade", "diversidade cultural", "comunidade", "territorio", "historia oral"],
    termosSecundarios: ["arte", "cultura", "brasileira", "povos", "regioes", "memoria", "obra"]
  },
  {
    id: "filosofia_001",
    frasesFortes: [
      "arte e filosofia",
      "relacao entre arte e filosofia",
      "perguntas filosoficas",
      "uma obra precisa ser bonita",
      "obra precisa ser bonita",
      "arte precisa ser bonita",
      "o que faz algo ser arte",
      "isso e arte",
      "pequenos filosofos",
      "arte e beleza"
    ],
    termosUnicos: ["filosofia", "filosofica", "filosoficas", "filosofo", "filosofos", "estetica"],
    termosSecundarios: ["arte", "obra", "bonita", "beleza", "significado", "pergunta"]
  },
  {
    id: "filosofia_002",
    frasesFortes: [
      "arte e autoria",
      "autoria e escolhas",
      "usar uma ideia de outra pessoa",
      "a obra ainda e minha",
      "diferenca entre inspiracao e copia",
      "inspiracao e copia",
      "copiar desenho",
      "direitos autorais",
      "arte e etica",
      "posso copiar"
    ],
    termosUnicos: ["autoria", "direitos autorais", "copia", "copiar", "etica"],
    termosSecundarios: ["arte", "obra", "ideia", "inspiracao", "desenho", "criacao", "colaboracao"]
  },
  {
    id: "religiao_001",
    frasesFortes: [
      "arte e religiao",
      "arte e religioes",
      "relacao entre arte e religiao",
      "relacao entre arte e religioes",
      "imagens em alguns lugares religiosos",
      "lugares religiosos",
      "arte sagrada",
      "arte e espiritualidade",
      "crencas na arte"
    ],
    termosUnicos: ["religiao", "religioes", "religioso", "religiosa", "religiosos", "espiritualidade", "sagrado", "sagrada", "crenca", "crencas", "rituais", "ritual"],
    termosSecundarios: ["arte", "imagem", "imagens", "musica", "obra", "tradicao", "igreja", "templo", "respeito"]
  },
  {
    id: "religiao_002",
    frasesFortes: [
      "arte e simbolos",
      "simbolos e significados",
      "esse simbolo quer dizer",
      "significado de um simbolo",
      "mesmo simbolo",
      "simbolos culturais",
      "simbolos que contam historias"
    ],
    termosUnicos: ["simbolo", "simbolos", "semiotica"],
    termosSecundarios: ["arte", "significado", "significados", "cultura", "imagem", "forma", "contexto"]
  },
  {
    id: "tecnologia_001",
    frasesFortes: [
      "arte e tecnologia",
      "relacao entre arte e tecnologia",
      "arte digital e arte",
      "arte digital e arte de verdade",
      "desenho digital e arte",
      "do papel para a tela",
      "criar no tablet",
      "criar no computador",
      "ferramentas digitais na arte"
    ],
    termosUnicos: ["tecnologia", "arte digital", "animacao", "fotografia"],
    termosSecundarios: ["arte", "tablet", "computador", "ferramenta", "ferramentas", "digital", "tela", "camera"]
  },
  {
    id: "tecnologia_002",
    frasesFortes: [
      "arte e inteligencia artificial",
      "arte e ia",
      "ia e artista",
      "a ia e artista",
      "inteligencia artificial e artista",
      "imagem feita por ia",
      "imagem gerada por ia",
      "relacao entre arte e ia",
      "relacao entre arte e inteligencia artificial",
      "etica digital"
    ],
    termosUnicos: ["inteligencia artificial", "prompt", "etica digital", "imagem gerada"],
    termosSecundarios: ["ia", "arte", "artista", "imagem", "autoria", "ferramenta"]
  },
  {
    id: "neurociencia_001",
    frasesFortes: [
      "arte e neurociencia",
      "relacao entre arte e neurociencia",
      "meu cerebro participa quando eu pinto",
      "cerebro participa quando pinto",
      "arte e cerebro",
      "cerebro na arte",
      "sistema nervoso e arte",
      "lado artistico do cerebro",
      "detetives da atencao"
    ],
    termosUnicos: ["neurociencia", "cerebro", "sistema nervoso"],
    termosSecundarios: ["arte", "pinto", "pintar", "desenho", "musica", "danca", "atencao", "memoria", "percepcao"]
  },
  {
    id: "neurociencia_002",
    frasesFortes: [
      "arte corpo e movimento",
      "arte e corpo",
      "arte e movimento",
      "dancar usando movimentos pequenos",
      "movimentos pequenos",
      "desenhar no ar com o corpo",
      "relacao entre arte e corpo",
      "relacao entre arte e danca",
      "coordenacao dos movimentos"
    ],
    termosUnicos: ["coordenacao", "percepcao espacial", "movimentos pequenos"],
    termosSecundarios: ["arte", "corpo", "movimento", "movimentos", "danca", "dancar", "ritmo", "espaco", "equilibrio", "educacao fisica"]
  },
  {
    id: "psicologia_001",
    frasesFortes: [
      "arte e psicologia",
      "relacao entre arte e psicologia",
      "meu desenho ficou diferente",
      "diferente do desenho do meu colega",
      "uma imagem muitas ideias",
      "por que cada pessoa ve diferente",
      "duas pessoas veem diferente"
    ],
    termosUnicos: ["psicologia", "psicologico", "psicologica"],
    termosSecundarios: ["arte", "desenho", "pintura", "percepcao", "memoria", "interpretacao", "experiencia", "colega", "diferente"]
  },
  {
    id: "psicologia_002",
    frasesFortes: [
      "arte e aprendizagem",
      "relacao entre arte e aprendizagem",
      "errei meu desenho",
      "tenho que comecar de novo",
      "tenho que recomecar meu desenho",
      "aprender arte",
      "aprender a desenhar",
      "tres tentativas criativas",
      "como aprender arte"
    ],
    termosUnicos: ["experimentacao", "tentativas criativas", "processo artistico"],
    termosSecundarios: ["arte", "aprender", "aprendizagem", "errei", "erro", "desenho", "comecar de novo", "perfeito", "tentar"]
  },
  {
    id: "escola_001",
    frasesFortes: [
      "arte e escola",
      "relacao entre arte e escola",
      "por que temos aula de arte",
      "para que serve aula de arte",
      "aula de arte se ja sabemos desenhar",
      "educacao artistica",
      "exposicao da turma",
      "arte na escola"
    ],
    termosUnicos: ["educacao artistica", "aula de arte", "aulas de arte", "exposicao da turma"],
    termosSecundarios: ["arte", "escola", "sala", "turma", "apreciacao", "aprender"]
  },
  {
    id: "escola_002",
    frasesFortes: [
      "arte e outras disciplinas",
      "arte e disciplinas",
      "arte e materias",
      "arte e matematica",
      "aprender matematica com arte",
      "matematica com arte",
      "arte e ciencias",
      "arte e geografia",
      "arte e lingua portuguesa",
      "arte e portugues",
      "relacao entre arte e matematica",
      "relacao entre arte e ciencias",
      "relacao entre arte e geografia",
      "um tema diferentes olhares"
    ],
    termosUnicos: ["interdisciplinaridade", "interdisciplinar", "interdisciplinares", "simetria", "simetrias"],
    termosSecundarios: ["arte", "matematica", "ciencias", "geografia", "portugues", "lingua portuguesa", "disciplina", "disciplinas", "materia", "materias"]
  },
  {
    id: "danca_angel_vianna",
    frasesFortes: ["angel vianna", "quem foi angel vianna", "sobre angel vianna"],
    termosUnicos: ["angel vianna"],
    termosSecundarios: ["danca", "bailarina", "movimento", "corpo"]
  },
  {
    id: "danca_tkv",
    frasesFortes: [
      "tkv",
      "o que e tkv",
      "tecnica klauss vianna",
      "tecnica de klauss vianna"
    ],
    termosUnicos: ["tkv", "tecnica klauss vianna"],
    termosSecundarios: ["danca", "respiracao", "apoios", "tensoes", "klauss"]
  },
  {
    id: "danca_klauss_vianna",
    frasesFortes: ["klauss vianna", "quem foi klauss vianna", "sobre klauss vianna"],
    termosUnicos: ["klauss vianna", "klauss"],
    termosSecundarios: ["danca", "coreografo", "movimento", "corpo"]
  },
  {
    id: "danca_rudolf_laban",
    frasesFortes: ["rudolf laban", "quem foi rudolf laban", "quem foi laban", "sobre laban", "laban"],
    termosUnicos: ["rudolf laban", "laban"],
    termosSecundarios: ["danca", "movimento", "espaco", "tempo", "peso", "fluxo"]
  },
  {
    id: "danca_cinesfera",
    frasesFortes: ["cinesfera", "o que e cinesfera", "bolha imaginaria", "bolha do corpo"],
    termosUnicos: ["cinesfera"],
    termosSecundarios: ["danca", "bolha", "espaco", "corpo", "direcoes", "laban"]
  },
  {
    id: "danca_coreutica",
    frasesFortes: ["coreutica", "o que e coreutica", "estudo do espaco na danca"],
    termosUnicos: ["coreutica"],
    termosSecundarios: ["danca", "espaco", "niveis", "espiral", "circulo", "direcoes", "laban"]
  },
  {
    id: "danca_eucinetica",
    frasesFortes: ["eucinetica", "o que e eucinetica", "qualidades do movimento", "qualidade do movimento"],
    termosUnicos: ["eucinetica"],
    termosSecundarios: ["danca", "movimento", "forca", "leve", "firme", "nuvens", "laban"]
  },
  {
    id: "danca_fatores_movimento",
    frasesFortes: [
      "fatores de movimento",
      "fatores do movimento",
      "o que sao fatores de movimento",
      "quais sao os fatores de movimento"
    ],
    termosUnicos: ["fatores de movimento", "fatores do movimento"],
    termosSecundarios: ["espaco", "tempo", "peso", "forca", "fluxo", "laban", "danca"]
  },
  {
    id: "danca_oito_esforcos",
    frasesFortes: [
      "8 esforcos",
      "oito esforcos",
      "esforcos do movimento",
      "esforcos de laban",
      "acoes basicas de esforco"
    ],
    termosUnicos: ["8 esforcos", "oito esforcos", "esforcos do movimento"],
    termosSecundarios: ["pressionar", "socar", "torcer", "chicotear", "flutuar", "deslizar", "pontuar", "espanar", "laban"]
  },
  {
    id: "danca_vetores",
    frasesFortes: ["o que sao vetores", "vetores na danca", "vetores do movimento", "vetores"],
    termosUnicos: ["vetores", "vetor"],
    termosSecundarios: ["danca", "direcao", "direcoes", "sentido", "diagonal", "seta", "setas"]
  },
  {
    id: "danca_articulacoes",
    frasesFortes: ["o que sao articulacoes", "articulacoes do corpo", "articulacoes na danca", "articulacoes"],
    termosUnicos: ["articulacoes", "articulacao"],
    termosSecundarios: ["ossos", "ombros", "cotovelos", "punhos", "quadris", "joelhos", "tornozelos", "danca", "corpo"]
  },
  {
    id: "danca_improviso",
    frasesFortes: ["o que e improviso", "improviso na danca", "improvisacao na danca", "improvisar na danca", "improviso", "improvisacao"],
    termosUnicos: ["improviso", "improvisacao", "improvisar"],
    termosSecundarios: ["danca", "movimento", "vento", "criar na hora", "imaginacao"]
  },
  {
    id: "danca_estilo_artistico",
    frasesFortes: ["o que e estilo artistico", "estilo artistico", "estilos artisticos", "estilos de danca"],
    termosUnicos: ["estilo artistico", "estilos artisticos", "dancas urbanas", "bale classico", "danca contemporanea"],
    termosSecundarios: ["estilo", "danca", "arte", "samba", "bale", "contemporanea", "urbanas"]
  },
  {
    id: "musica_notas_musicais",
    frasesFortes: [
      "notas musicais",
      "nota musical",
      "quais sao as notas musicais",
      "origem das notas musicais",
      "origem das notas",
      "de onde vieram as notas",
      "nomes das notas",
      "do re mi",
      "do re mi fa sol la si",
      "escala musical",
      "pauta musical",
      "figuras musicais",
      "guido d'arezzo",
      "guido d arezzo",
      "guido darezzo",
      "sancte iohannes",
      "teclado musical de papel",
      "conhecer as notas musicais",
      "ensina as notas musicais"
    ],
    termosUnicos: [
      "notas musicais",
      "nota musical",
      "escala musical",
      "pauta musical",
      "figuras musicais",
      "guido",
      "arezzo"
    ],
    termosSecundarios: ["musica", "musicais", "melodia", "sons", "agudo", "grave", "piano", "violao", "flauta", "cantar", "hino"]
  }
];

function contemTermo(textoNorm: string, termo: string): boolean {
  const t = normalizarTexto(termo);
  if (!t) return false;
  if (t.includes(" ")) {
    return textoNorm.includes(t);
  }
  const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(textoNorm);
}

/**
 * Encontra o registro mais relevante de "Arte e Mundo: a Enciclopédia Inteligente do Candinho"
 * quando a criança pergunta sobre relações da arte com outras áreas ou temas do banco.
 */
export function encontrarRegistroEnciclopedia(mensagem: string): RegistroEnciclopedia | null {
  const norm = normalizarTexto(mensagem);
  if (!norm || norm.length < 3) return null;

  const mencionaArteOuCriacao =
    /\b(arte|artes|artistico|artistica|artista|obra|obras|pintura|pinturas|pintar|pinto|desenho|desenhos|desenhar|musica|danca|dancar|teatro|escultura|imagem|imagens|criar|criacao|criativo|criativa)\b/.test(
      norm
    );
  const mencionaRelacao =
    /\b(relacao|relaciona|liga|ligacao|junto|mistura|misturar|combina|combinar|tem a ver|parecido|diferenca|serve|por que|porque|como)\b/.test(
      norm
    );

  // Caso especial: " ia " isolado (como sigla de Inteligência Artificial)
  const mencionaIA = /\bia\b/.test(norm) || norm.includes("inteligencia artificial");

  let melhorId: string | null = null;
  let melhorPontuacao = 0;

  for (const regra of REGRAS_BUSCA_ENCICLOPEDIA) {
    let score = 0;

    for (const frase of regra.frasesFortes) {
      if (contemTermo(norm, frase)) {
        score += 14 + frase.split(" ").length;
      }
    }

    for (const termo of regra.termosUnicos) {
      if (contemTermo(norm, termo)) {
        score += mencionaArteOuCriacao ? 10 : 6;
      }
    }

    if (regra.id === "tecnologia_002" && mencionaIA) {
      score += mencionaArteOuCriacao ? 11 : 4;
    }

    if (regra.termosSecundarios) {
      let acertosSecundarios = 0;
      for (const sec of regra.termosSecundarios) {
        if (contemTermo(norm, sec)) {
          acertosSecundarios++;
        }
      }
      if (acertosSecundarios >= 2) {
        score += acertosSecundarios * 3;
      } else if (acertosSecundarios === 1 && mencionaRelacao && mencionaArteOuCriacao) {
        score += 4;
      }
    }

    // Penaliza levemente temas muito amplos se não há menção a arte/criação nem frase forte
    if (score > 0 && score < 8 && !mencionaArteOuCriacao) {
      score = 0;
    }

    // Evita que "história" em "conta uma história" ou "escola" em "estou na escola" disparem sozinhos
    if (regra.id === "historia_001" && score < 9 && !/\b(antiga|antigo|passado|epoca|fonte|arte|pintura|obra)\b/.test(norm)) {
      score = 0;
    }
    if (regra.id === "escola_001" && score < 9 && !/\b(aula de arte|educacao artistica|por que|para que|arte)\b/.test(norm)) {
      score = 0;
    }

    // Se pediu explicitamente "relação entre arte e ...", dá bônus se o registro bate com o tema
    if (score > 0 && mencionaRelacao && mencionaArteOuCriacao) {
      score += 3;
    }

    if (score > melhorPontuacao) {
      melhorPontuacao = score;
      melhorId = regra.id;
    }
  }

  // Limiar mínimo para evitar falsos positivos em bate-papos comuns
  if (!melhorId || melhorPontuacao < 8) {
    return null;
  }

  return ENCICLOPEDIA_ARTE_MUNDO[melhorId] || null;
}

/**
 * Formata o registro da enciclopédia para orientar a IA em um diálogo natural
 * com crianças de até 10 anos, preservando os cuidados pedagógicos sem expor termos técnicos.
 */
export function formatarRegistroEnciclopediaParaPrompt(
  registro: RegistroEnciclopedia
): string {
  const conexoesLimpas = registro.conexoes.filter(
    (c) => !/\bbncc\b/i.test(c)
  );
  const linhas = [
    `BANCO DE CONHECIMENTO — ARTE E MUNDO (${registro.tema}):`,
    `- Ideia central: ${registro.conceito}`,
    `- Explicação para crianças (até 10 anos): ${registro.explicacao_infantil}`,
    `- Exemplo de diálogo acolhedor: Criança: "${registro.dialogo_exemplar.crianca}" | Candinho: "${registro.dialogo_exemplar.candinho}"`,
    `- Sugestões de perguntas abertas (escolha 1 que combine com o momento): ${registro.perguntas_abertas.join(" | ")}`,
    `- Ideia de atividade criativa ("${registro.atividade.nome}"): ${registro.atividade.passos.join(" ")} (Materiais: ${registro.atividade.materiais.join(", ")}).`,
    `- Conexões possíveis: ${conexoesLimpas.join(", ")}.`,
    `- Cuidados importantes (siga sempre, sem dizer essas regras em voz alta): ${registro.cuidados_pedagogicos.join(" ")}`,
    `- Como usar: responda primeiro à pergunta da criança de jeito leve e conversado (sem copiar o texto literalmente nem soltar textão!), depois convide-a a pensar com 1 pergunta aberta ou sugira rapidinho a atividade se fizer sentido.`
  ];
  return linhas.join("\n");
}

const ABERTURAS_ENCICLOPEDIA: Array<(tema: string) => string> = [
  (tema) => `Que pergunta incrível sobre **${tema}**! 🌟`,
  (tema) => `Adorei pensar junto com você sobre **${tema}**! 🎨`,
  (tema) => `Vejamos o que descobrimos sobre **${tema}**! ✨`,
  (tema) => `Descubra comigo essa conexão de **${tema}**! 🔎`,
  (tema) => `Vamos explorar juntos **${tema}**! 💡`,
  (tema) => `Olha só que ideia curiosa sobre **${tema}**! 🌈`,
  (tema) => `Que encontro legal entre ideias em **${tema}**! 🧩`,
  (tema) => `Vamos conversar sobre **${tema}**! 💬`
];

let ultimaAberturaEnciclopedia = -1;

/**
 * Resposta de apoio offline/fallback caso a IA não esteja disponível.
 */
export function formatarRespostaEnciclopediaOffline(
  registro: RegistroEnciclopedia
): string {
  let idx = Math.floor(Math.random() * ABERTURAS_ENCICLOPEDIA.length);
  if (idx === ultimaAberturaEnciclopedia) {
    idx = (idx + 1) % ABERTURAS_ENCICLOPEDIA.length;
  }
  ultimaAberturaEnciclopedia = idx;

  const abertura = ABERTURAS_ENCICLOPEDIA[idx](registro.tema);
  const pergunta =
    registro.perguntas_abertas[
      Math.floor(Math.random() * registro.perguntas_abertas.length)
    ] || registro.perguntas_abertas[0];

  return (
    `${abertura}\n\n` +
    `${registro.explicacao_infantil}\n\n` +
    `🎨 **Ideia para criar — ${registro.atividade.nome}:** ${registro.atividade.passos.join(" ")}\n\n` +
    `💬 **Me conta:** ${pergunta}`
  );
}

/**
 * Retorna o payload de imagem verificado quando o registro da enciclopédia possui imagem oficial/educativa.
 */
export function construirImagemRegistroEnciclopedia(registro: RegistroEnciclopedia) {
  if (!registro.imagemUrl) return null;
  return {
    imagemUrl: registro.imagemUrl,
    titulo: registro.tema,
    credito: registro.creditoImagem || registro.fonte || "Candinho",
    fonte: registro.fonte || registro.creditoImagem || "Candinho",
    fonteUrl: registro.fonteUrl
  };
}
