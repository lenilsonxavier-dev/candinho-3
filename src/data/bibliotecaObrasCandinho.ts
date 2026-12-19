export type ColecaoObra =
  | "Arte Brasileira"
  | "Arte Brasileira Contemporânea"
  | "Arte Universal";

export interface ObraBiblioteca {
  id: string;
  colecao: ColecaoObra;
  titulo: string;
  artista: string;
  ano: string;
  tecnica: string;
  palavrasChave: string[];
  buscaImagem: string;
  imagemUrl?: string;
  creditoImagem?: string;
  fonte?: string;
  fonteUrl?: string;
  fallbackArtistKey?: string;
  avisoAcervo?: string;
  observacaoInicial: string;
  oQueVemos: string;
  oQueConta: string;
  curiosidade: string;
  perguntaCandinho: string;
  atividade: string;
}

export const MISSAO_LEITURA_OBRAS =
  "Ajudar cada criança a perceber que a arte não é apenas algo para olhar. É também uma forma de conhecer histórias, fazer perguntas, imaginar outros mundos e compreender diferentes maneiras de viver.";

export const BIBLIOTECA_OBRAS_CANDINHO: ObraBiblioteca[] = [
  // =========================================================================
  // COLEÇÃO 1 | ARTE BRASILEIRA
  // =========================================================================
  {
    id: "br_abaporu",
    colecao: "Arte Brasileira",
    titulo: "Abaporu",
    artista: "Tarsila do Amaral",
    ano: "1928",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["abaporu", "abapuru", "tarsila abaporu"],
    buscaImagem: "Abaporu Tarsila do Amaral",
    imagemUrl: "https://i.imgur.com/y6dYEau.jpg",
    creditoImagem: "Tarsila do Amaral — Acervo MALBA",
    fonte: "MALBA (Museu de Arte Latino-Americana de Buenos Aires)",
    fallbackArtistKey: "tarsila",
    observacaoInicial: "Olha só o tamanho daquele pé e daquela mão perto da cabeça! O que chamou mais a sua atenção primeiro?",
    oQueVemos: "Uma pessoa sentada no chão verde com um pé e uma mão gigantes, uma cabecinha bem pequena, um cacto verdinho do lado e um sol amarelo brilhando no céu azul.",
    oQueConta: "Tarsila quis brincar com os tamanhos de propósito para mostrar que a arte do Brasil não precisava copiar as regras de outros países, e sim criar o seu próprio jeito livre e cheio de imaginação.",
    curiosidade: "O nome Abaporu vem de palavras indígenas que querem dizer 'pessoa que come gente' — uma brincadeira artística sobre misturar ideias do mundo todo e transformar em algo bem brasileiro!",
    perguntaCandinho: "Por que você acha que Tarsila pintou o pé tão grande e a cabeça tão pequenininha?",
    atividade: "Desenhe um personagem inventado por você deixando uma parte do corpo gigante de propósito! Que história divertida ele viveria?"
  },
  {
    id: "br_operarios",
    colecao: "Arte Brasileira",
    titulo: "Operários",
    artista: "Tarsila do Amaral",
    ano: "1933",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["operarios", "quadro operarios", "tarsila operarios"],
    buscaImagem: "Operários Tarsila do Amaral 1933",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/pt/1/16/Operarios.jpg",
    creditoImagem: "Tarsila do Amaral (1933) — Acervo Artístico-Cultural dos Palácios de SP",
    fonte: "Acervo Artístico-Cultural dos Palácios de SP / Wikimedia",
    observacaoInicial: "Quantos rostinhos juntos! Tente escolher um rosto que parece mais diferente dos outros para observar primeiro.",
    oQueVemos: "Um montão de pessoas bem juntinhas, uma do lado da outra, com rostos, idades, cabelos e cores de pele diferentes, com fábricas e chaminés lá atrás.",
    oQueConta: "A pintura mostra a força de muitos trabalhadores que vieram de vários lugares e ajudaram a construir as cidades grandes do Brasil.",
    curiosidade: "Tem mais de 50 rostos no quadro! Todos juntos parecem um quebra-cabeça humano em que cada pessoa é única, mas todas fazem parte do mesmo lugar.",
    perguntaCandinho: "Como seria uma cidade se todo mundo tivesse exatamente a mesma cara e pensasse igual?",
    atividade: "Desenhe vários rostos bem diferentes lado a lado, como um mural de amigos mostrando como cada pessoa tem seu jeitinho especial!"
  },
  {
    id: "br_retirantes",
    colecao: "Arte Brasileira",
    titulo: "Retirantes",
    artista: "Candido Portinari",
    ano: "1944",
    tecnica: "Tinta a óleo sobre tela (190 × 180 cm)",
    palavrasChave: ["retirantes", "os retirantes", "portinari retirantes"],
    buscaImagem: "Os Retirantes Candido Portinari 1944",
    imagemUrl: "/assets/aistudio/image_c53aa1af.png",
    creditoImagem: "Candido Portinari (1944) — Acervo do MASP",
    fonte: "Acervo do MASP (Museu de Arte de São Paulo)",
    fonteUrl: "https://masp.org.br/acervo/obra/retirantes",
    observacaoInicial: "Olhe para as cores da terra e para os rostos dessa família. Que sentimento essa pintura passa para você?",
    oQueVemos: "Uma família inteira caminhando por uma terra bem seca, com chão cor de barro, crianças com chapéu de palha e aves voando lá no alto.",
    oQueConta: "Portinari pintou famílias que precisavam andar muito longe procurando água, comida e uma vida melhor. Ele queria que todo mundo olhasse com carinho e respeito para essas pessoas.",
    curiosidade: "A tela verdadeira no MASP é enorme, quase do tamanho de uma porta bem larga (190 × 180 cm)! Portinari gostava muito de pintar gente trabalhadora para mostrar que todas as famílias merecem estar nos museus.",
    perguntaCandinho: "De que jeitos uma cidade ou os vizinhos podem ajudar famílias que estão passando por um momento difícil?",
    atividade: "Faça um desenho que mostre cuidado, amizade e pessoas ajudando umas às outras!"
  },
  {
    id: "br_a_boba",
    colecao: "Arte Brasileira",
    titulo: "A Boba",
    artista: "Anita Malfatti",
    ano: "1915–1916",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["a boba", "boba anita", "anita malfatti"],
    buscaImagem: "A Boba Anita Malfatti",
    imagemUrl: "/assets/aistudio/image_9a0b50f3.png",
    creditoImagem: "Anita Malfatti (1915–1916) — WikiArt / MAC USP",
    fonte: "WikiArt / Acervo MAC USP",
    fonteUrl: "https://www.wikiart.org/pt/anita-malfatti/a-boba-1916",
    observacaoInicial: "Repare nas cores fortes da camisa amarela, do rosto colorido e do fundo azul e verde! Essa pintura parece uma foto ou parece outra coisa?",
    oQueVemos: "Uma moça sentada de lado numa cadeira arredondada, pintada com amarelo vibrante, azul, verde e laranja, com pinceladas fortes e bem soltas.",
    oQueConta: "Anita mostrou no Brasil um jeito novo de pintar, usando cores vibrantes para mostrar sentimentos e personalidade, e não apenas copiar o mundo como uma câmera.",
    curiosidade: "Na época em que Anita mostrou seus quadros coloridos, muita gente estranhou porque só estava acostumada com pinturas bem certinhas — mas logo ela inspirou vários artistas brasileiros!",
    perguntaCandinho: "Você acha que uma pintura precisa parecer uma foto para ser bonita ou contar uma história legal?",
    atividade: "Faça um desenho do seu próprio rosto usando cores bem fortes que mostrem como você está se sentindo hoje!"
  },
  {
    id: "br_primeira_missa",
    colecao: "Arte Brasileira",
    titulo: "A Primeira Missa no Brasil",
    artista: "Victor Meirelles",
    ano: "1861",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["primeira missa", "primeira missa no brasil", "victor meirelles"],
    buscaImagem: "Primeira Missa no Brasil Victor Meirelles",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Meirelles-primeiramissa2.jpg/960px-Meirelles-primeiramissa2.jpg",
    creditoImagem: "Victor Meirelles (1861) — MNBA / Wikimedia Commons",
    fonte: "Museu Nacional de Belas Artes / Wikimedia Commons",
    observacaoInicial: "Quem está bem no meio recebendo toda a luz e quem está lá nas pontas ou nas árvores? Vamos investigar!",
    oQueVemos: "Muita gente reunida ao redor de uma grande cruz de madeira na praia, com padres, portugueses e povos indígenas observando da mata e das árvores.",
    oQueConta: "O quadro conta a história da primeira missa celebrada pelos portugueses quando chegaram ao Brasil, do jeito que os pintores daquela época imaginavam a cena.",
    curiosidade: "Uma pintura antiga nem sempre mostra todos os lados de uma história: aqui vemos o ponto de vista dos portugueses, mas os povos indígenas já viviam aqui e tinham suas próprias histórias e culturas!",
    perguntaCandinho: "Se um artista indígena daquela época tivesse pintado esse mesmo dia, o que você acha que mudaria no quadro?",
    atividade: "Escolha uma história conhecida e desenhe ela olhando pelo ponto de vista de outro personagem da cena!"
  },
  {
    id: "br_o_violeiro",
    colecao: "Arte Brasileira",
    titulo: "O Violeiro",
    artista: "Almeida Júnior",
    ano: "1899",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["o violeiro", "violeiro", "almeida junior violeiro"],
    buscaImagem: "O Violeiro Almeida Junior",
    imagemUrl: "https://i.imgur.com/S65idlX.jpeg",
    creditoImagem: "Almeida Júnior (1899) — Pinacoteca de São Paulo",
    fonte: "Pinacoteca de São Paulo",
    observacaoInicial: "Se essa pintura tivesse som, o que você estaria escutando agora?",
    oQueVemos: "Um homem tocando viola sentado perto da janela de uma casa simples no campo, enquanto uma mulher escuta pertinho dele.",
    oQueConta: "Almeida Júnior adorava pintar o dia a dia das pessoas do interior do Brasil, mostrando a música, o descanso e a beleza da vida simples.",
    curiosidade: "Olha a luz entrando pela janela: ela ilumina a viola e os rostos como se fosse um holofote natural de teatro!",
    perguntaCandinho: "Que música ou cantiga você imagina que o violeiro está tocando nessa cena?",
    atividade: "Desenhe alguém tocando um instrumento ou cantando uma música que você e sua família gostam!"
  },
  {
    id: "br_samba",
    colecao: "Arte Brasileira",
    titulo: "Samba",
    artista: "Di Cavalcanti",
    ano: "1925",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["samba di cavalcanti", "quadro samba", "di cavalcanti"],
    buscaImagem: "Samba Di Cavalcanti pintura",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/pt/6/6b/83-Di-Cavalcanti-%E2%80%93Samba---1.jpg",
    creditoImagem: "Di Cavalcanti (1925) — IEB-USP / Wikimedia",
    fonte: "IEB-USP / Wikimedia",
    observacaoInicial: "Olhe para as mãos, os pés e as cores quentes! Dá para sentir a música só de olhar?",
    oQueVemos: "Pessoas juntas em roda com cores alegres e quentes, corpos em movimento, gestos animados e clima de música popular brasileira.",
    oQueConta: "Di Cavalcanti quis mostrar a alegria das festas de rua, dos encontros entre amigos, da dança e da cultura popular do Brasil.",
    curiosidade: "Ele ajudou a organizar a famosa Semana de Arte Moderna de 1922, uma grande festa de ideias novas para a arte brasileira!",
    perguntaCandinho: "Como a gente consegue fazer um desenho parado parecer que está dançando?",
    atividade: "Desenhe uma cena de dança usando linhas bem onduladas e cores alegres que mostrem movimento!"
  },
  {
    id: "br_natureza_morta_estevao",
    colecao: "Arte Brasileira",
    titulo: "Natureza-morta",
    artista: "Estêvão Silva",
    ano: "Século XIX",
    tecnica: "Pintura a óleo",
    palavrasChave: ["estevao silva", "natureza morta estevao", "frutas estevao silva"],
    buscaImagem: "Estevao Silva natureza morta frutas",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Estev%C3%A3o_Silva_-_Still_Life_-_Google_Art_Project_%28648068%29.jpg/960px-Estev%C3%A3o_Silva_-_Still_Life_-_Google_Art_Project_%28648068%29.jpg",
    creditoImagem: "Estêvão Silva — Google Arts & Culture / Wikimedia Commons",
    fonte: "Google Arts & Culture / Wikimedia Commons",
    observacaoInicial: "Olhe bem de perto para as frutas! Alguma delas parece até que dá para pegar com a mão?",
    oQueVemos: "Frutas brasileiras como abacaxis, cajus, melancias ou flores arrumadas com cuidado sobre uma mesa, com brilho e sombra bem caprichados.",
    oQueConta: "Estêvão Silva observava os brilhos e as sombras com tanta atenção que as frutas simples do dia a dia pareciam joias preciosas na tela.",
    curiosidade: "Estêvão Silva foi um grande pintor negro brasileiro que venceu muitas dificuldades da sua época com seu talento incrível para pintar frutas e flores!",
    perguntaCandinho: "Como você acha que um pintor faz uma fruta desenhada parecer redondinha e suculenta?",
    atividade: "Coloque duas ou três frutas na mesa e tente desenhar observando onde bate a luz e onde fica a sombra!"
  },
  {
    id: "br_autorretrato_timotheo",
    colecao: "Arte Brasileira",
    titulo: "Autorretrato",
    artista: "Arthur Timótheo da Costa",
    ano: "1908",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["arthur timotheo", "timotheo da costa", "autorretrato arthur"],
    buscaImagem: "Arthur Timotheo da Costa Autorretrato",
    imagemUrl: "/assets/aistudio/image_23d6d82c.png",
    creditoImagem: "Arthur Timótheo da Costa (1908) — Pinacoteca de SP / Wikimedia Commons",
    fonte: "Wikimedia Commons / Pinacoteca de São Paulo",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Arthur_Tim%C3%B3teo_da_Costa_-_Self-Portrait_-_Google_Art_Project.jpg",
    observacaoInicial: "Repare no olhar tranquilo dele e nos pincéis na mão direita ali no cantinho! O que o rosto dele parece estar dizendo?",
    oQueVemos: "O próprio artista olhando firme e sereno para quem vê o quadro, usando colarinho branco, laço escuro e segurando sua paleta cheia de pincéis de pintura.",
    oQueConta: "Um autorretrato é quando o artista se olha no espelho para mostrar quem ele é, do que gosta e como quer ser lembrado.",
    curiosidade: "Arthur Timótheo da Costa foi um artista negro brasileiro muito talentoso que se destacou nas escolas de arte mesmo numa época cheia de injustiças.",
    perguntaCandinho: "Se você pintasse o seu rosto sem escrever nenhuma palavra, que objetos do seu dia a dia você seguraria na mão para contar quem você é?",
    atividade: "Faça um autorretrato seu segurando ou cercado por 3 coisas que você ama muito (um livro, uma bola, um pincel, um bichinho)!"
  },
  {
    id: "br_mulher_tobias",
    colecao: "Arte Brasileira",
    titulo: "Mulher",
    artista: "Benedito José Tobias",
    ano: "Entre 1934 e 1963",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["benedito jose tobias", "benedito tobias", "obra mulher benedito"],
    buscaImagem: "Benedito Jose Tobias pintura retrato",
    imagemUrl: "/assets/aistudio/image_7efb3a9f.png",
    creditoImagem: "Benedito José Tobias — Acervo do MASP",
    fonte: "Acervo do MASP (Museu de Arte de São Paulo)",
    fonteUrl: "https://masp.org.br/acervo/obra/mulher-1",
    observacaoInicial: "Olhe com calma para o olhar firme dessa mulher, para o turbante clarinho e para o brinco colorido! Que história você imagina para ela?",
    oQueVemos: "O retrato de uma mulher negra com turbante branco, blusa clarinha, brinco de argola com cores alegres e um olhar calmo e cheio de dignidade.",
    oQueConta: "Quando olhamos um retrato feito com tanto cuidado nas luzes, na pele e nas roupas, sentimos o respeito do artista pela pessoa retratada.",
    curiosidade: "Benedito José Tobias foi um pintor negro brasileiro muito importante cuja história e pinturas hoje estão no acervo de grandes museus como o MASP!",
    perguntaCandinho: "Que detalhes num retrato — como o olhar, o lenço ou o brinco — ajudam a gente a imaginar a personalidade de quem está ali?",
    atividade: "Invente o retrato de um personagem novo usando um adereço bem bonito (como um chapéu, lenço ou óculos coloridos) e conte a história dele!"
  },

  // =========================================================================
  // COLEÇÃO 2 | ARTE BRASILEIRA CONTEMPORÂNEA
  // =========================================================================
  {
    id: "brc_parede_memoria",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Parede da Memória",
    artista: "Rosana Paulino",
    ano: "1994–2015",
    tecnica: "Fotografia, impressão sobre tecido e costura",
    palavrasChave: ["parede da memoria", "rosana paulino"],
    buscaImagem: "Parede da Memoria Rosana Paulino",
    imagemUrl: "/assets/aistudio/image_474f258d.png",
    creditoImagem: "Rosana Paulino — Pinacoteca de São Paulo",
    fonte: "Pinacoteca de São Paulo (acervo.pinacoteca.org.br)",
    fonteUrl: "https://acervo.pinacoteca.org.br",
    observacaoInicial: "Olhe quantas almofadinhas pequenininhas com retratos costurados lado a lado! Parece um álbum de família gigante, né?",
    oQueVemos: "Dezenas de pequenos quadradinhos de tecido estampados com retratos antigos de família, todos bordados com linhas nas bordas e arrumados numa grande parede.",
    oQueConta: "Rosana Paulino usou fotos e costura para guardar memórias de famílias e homenagear a história das mulheres negras no Brasil.",
    curiosidade: "Na arte, linha e agulha não servem só para costurar roupa: também servem para 'costurar' lembranças e contar histórias!",
    perguntaCandinho: "Que lembranças importantes da sua família ou dos seus amigos você gostaria de guardar numa parede de memórias?",
    atividade: "Faça uma grade com 4 ou 6 quadradinhos no papel e desenhe em cada um uma lembrança especial sua!"
  },
  {
    id: "brc_liberata",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Liberata",
    artista: "Dalton Paula",
    ano: "2020",
    tecnica: "Tinta a óleo, lápis e folha de ouro sobre duas telas unidas",
    palavrasChave: ["liberata", "dalton paula"],
    buscaImagem: "Liberata Dalton Paula pintura",
    imagemUrl: "/assets/obras/liberata_dalton_paula.jpg",
    creditoImagem: "Dalton Paula (2020) — Acervo MoMA",
    fonte: "MoMA / Portfólio oficial de Dalton Paula",
    fonteUrl: "https://www.moma.org/collection/works/415342",
    observacaoInicial: "Olhe bem para os fios dourados brilhando nas tranças e para o olhar calmo e forte dela em frente a esse fundo verde-água!",
    oQueVemos: "Um retrato pintado sobre duas telas unidas bem no meio, mostrando Liberata com uma blusa clara listrada, tranças com brilhos de folha de ouro e expressão serena.",
    oQueConta: "Dalton Paula pinta retratos de pessoas negras reais da história do Brasil — como Liberata, que lutou pela sua liberdade — para que elas nunca sejam esquecidas.",
    curiosidade: "O artista usou folha de ouro de verdade nos detalhes do cabelo para mostrar o quanto a história dessas pessoas é preciosa!",
    perguntaCandinho: "Por que você acha que o pintor colocou brilhos dourados nas tranças de Liberata?",
    atividade: "Escolha uma pessoa importante da sua família, da sua escola ou da história do Brasil e faça um retrato bonito dela com detalhes dourados ou amarelos!"
  },
  {
    id: "brc_reantropofagia",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "ReAntropofagia",
    artista: "Denilson Baniwa",
    ano: "2019",
    tecnica: "Tinta acrílica sobre tela",
    palavrasChave: ["reantropofagia", "denilson baniwa", "baniwa"],
    buscaImagem: "ReAntropofagia Denilson Baniwa",
    imagemUrl: "/assets/aistudio/image_82ef2f79.png",
    creditoImagem: "Denilson Baniwa (2019) — Google Arts & Culture",
    fonte: "Google Arts & Culture / Denilson Baniwa",
    fonteUrl: "https://artsandculture.google.com/search?q=ReAntropofagia%20Denilson%20Baniwa",
    observacaoInicial: "Olha os óculos redondos, a cesta trançada, as folhas de mandioca e o livro escrito 'Macunaíma'! O que tudo isso está fazendo junto?",
    oQueVemos: "Uma pintura cheia de elementos brasileiros: uma cesta trançada com um rosto de óculos sorrindo ao lado do livro Macunaíma, raízes de mandioca, sementes de urucum e desenhos coloridos.",
    oQueConta: "Denilson Baniwa mostra que os povos indígenas têm voz própria, sabedoria e criatividade para contar sua própria história na arte brasileira de hoje.",
    curiosidade: "Muitos artistas indígenas de hoje misturam elementos tradicionais da floresta com pintura moderna, fotografia e arte digital!",
    perguntaCandinho: "Quem você acha que conta melhor a história de um lugar ou de um povo: quem vive nela ou quem só ouviu falar?",
    atividade: "Desenhe uma cesta cheia de coisas que representam a sua cultura e o lugar onde você mora (frutas, livros, brinquedos ou folhas)!"
  },
  {
    id: "brc_impedimento",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Impedimento",
    artista: "Jaime Lauriano",
    ano: "2014",
    tecnica: "Tinta acrílica, colagem e miniaturas sobre tela",
    palavrasChave: ["impedimento", "jaime lauriano"],
    buscaImagem: "Impedimento Jaime Lauriano",
    imagemUrl: "/assets/aistudio/image_4a636505.png",
    creditoImagem: "Jaime Lauriano (2014) — Google Arts & Culture",
    fonte: "Google Arts & Culture / Jaime Lauriano",
    fonteUrl: "https://artsandculture.google.com/search?q=Impedimento%20Jaime%20Lauriano",
    observacaoInicial: "Olha lá em cima da moldura tem até bonequinhos em pé! E o que está escrito na faixa branca que os jogadores de futebol estão segurando?",
    oQueVemos: "Uma tela bem vermelha com três jogadores de futebol segurando uma faixa escrita 'Ganhar ou perder, mas sempre com democracia', flores pintadas embaixo, a palavra 'Axé' e miniaturas em cima da moldura.",
    oQueConta: "Jaime Lauriano mistura futebol, flores e palavras para fazer a gente pensar sobre jogo limpo, respeito, justiça e convivência entre todas as pessoas.",
    curiosidade: "Na arte de hoje, até a parte de cima da moldura pode ganhar personagens pequenininhos para contar mais um pedaço da história!",
    perguntaCandinho: "O que quer dizer jogar ou brincar com respeito mesmo quando a gente ganha ou perde?",
    atividade: "Crie um cartaz colorido de futebol ou brincadeira com uma frase bem legal sobre respeito e amizade entre todo mundo!"
  },
  {
    id: "brc_canto_ogum",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Canto para Ogum",
    artista: "Sidney Amaral",
    ano: "c. 2013",
    tecnica: "Aquarela e grafite sobre papel",
    palavrasChave: ["canto para ogum", "sidney amaral"],
    buscaImagem: "Sidney Amaral Canto para Ogum",
    imagemUrl: "/assets/aistudio/image_d7bac57d.png",
    creditoImagem: "Sidney Amaral — Acervo artístico",
    fonte: "Acervo Sidney Amaral / Almeida & Dale",
    fonteUrl: "https://almeidaedale.com.br/artistas/sidney-amaral/",
    observacaoInicial: "Olhe para as folhas enormes de bananeira atrás dele que quase parecem asas, para a fogueira brilhante e para aquele planeta gigante no céu escuro!",
    oQueVemos: "Um desenho muito caprichado mostrando um homem de bermuda branca perto de uma fogueira luminosa, com folhas de bananeira, um cacto e um planeta redondo no céu noturno.",
    oQueConta: "Sidney Amaral uniu plantas do Brasil, céu estrelado e símbolos da cultura afro-brasileira para conversar com muito carinho sobre identidade, força e histórias de vida.",
    curiosidade: "Cada detalhe parece feito a lápis bem fininho misturado com tinta suave, deixando a fogueira e as folhas quase saltarem do papel!",
    perguntaCandinho: "Qual detalhe dessa cena — a fogueira, as folhas que parecem asas ou o planeta no céu — você acha mais mágico?",
    atividade: "Desenhe uma cena noturna ao redor de uma fogueira ou lanterna, colocando plantas que parecem asas ou formas mágicas!"
  },
  {
    id: "brc_o_magico",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "O Mágico",
    artista: "Beatriz Milhazes",
    ano: "2001",
    tecnica: "Tinta acrílica sobre tela",
    palavrasChave: ["o magico", "beatriz milhazes", "milhazes"],
    buscaImagem: "O Magico Beatriz Milhazes 2001",
    imagemUrl: "/assets/aistudio/image_4f0e2689.png",
    creditoImagem: "Beatriz Milhazes (2001) — Referência visual: Portal FUNDARTE",
    fonte: "Portal FUNDARTE / Beatriz Milhazes",
    fonteUrl: "https://www.fundarte.rs.gov.br",
    observacaoInicial: "Uau, que festa de círculos, flores e espirais num fundo laranja bem quentinho! Qual parte colorida pulou primeiro aos seus olhos?",
    oQueVemos: "Muitos círculos concêntricos vermelhos e brancos, flores azuis, amarelas e coloridas, pontinhos e curvas onduladas saindo de um vaso azul sobre um fundo laranja vibrante.",
    oQueConta: "Beatriz Milhazes adora combinar cores vibrantes e formas que lembram festas, rendas, jardins, flores e música em movimento!",
    curiosidade: "Ela costuma pintar os desenhos primeiro em plásticos transparentes e depois passar como adesivos para a tela, por isso tudo fica tão certinho e cheio de camadas!",
    perguntaCandinho: "O que acontece quando você coloca um círculo colorido bem em cima de outro na sua pintura?",
    atividade: "Use tampinhas ou moedas para contornar vários círculos no papel e pinte cada pedacinho com flores, listras e cores alegres!"
  },
  {
    id: "brc_azulejoes",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Azulejões (com volutas)",
    artista: "Adriana Varejão",
    ano: "2000",
    tecnica: "Óleo sobre tela e gesso",
    palavrasChave: ["azulejoes", "adriana varejao", "azulejos adriana"],
    buscaImagem: "Adriana Varejao Azulejoes",
    imagemUrl: "/assets/aistudio/image_4763502e.png",
    creditoImagem: "Adriana Varejão (2000) — Google Arts & Culture",
    fonte: "Google Arts & Culture / Adriana Varejão",
    fonteUrl: "https://artsandculture.google.com/search?q=Azulej%C3%B5es%20Adriana%20Varej%C3%A3o",
    observacaoInicial: "Uau, olha o tamanho dessa parede coberta de azulejos gigantes azuis e brancos cheios de ondas! Você já viu paredes decoradas assim?",
    oQueVemos: "Uma parede inteira de uma galeria coberta por dezenas de quadrados grandes pintados em azul e branco que parecem azulejos antigos cheios de curvas e ondas.",
    oQueConta: "Adriana Varejão olha para os azulejos que vieram de outras terras e chegaram ao Brasil há muito tempo para contar histórias escondidas nas paredes.",
    curiosidade: "Os azulejos viajaram por várias culturas — árabes, portuguesas e brasileiras — antes de aparecerem em tantas casas e prédios pelo Brasil!",
    perguntaCandinho: "Se a parede da sua escola ou da sua casa pudesse falar, que histórias ela contaria?",
    atividade: "Desenhe um quadrado grande no papel e invente o desenho de um azulejo azul e branco cheio de ondas e curvas!"
  },
  {
    id: "brc_projeto_cocacola",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Inserções em circuitos ideológicos: Projeto Coca-Cola",
    artista: "Cildo Meireles",
    ano: "1970",
    tecnica: "Impressão serigráfica sobre garrafas de vidro retornáveis",
    palavrasChave: ["cildo meireles", "projeto coca cola", "insercoes em circuitos"],
    buscaImagem: "Cildo Meireles Projeto Coca Cola",
    imagemUrl: "/assets/obras/projeto_cocacola_inhotim.jpg",
    creditoImagem: "Cildo Meireles (1970) — Instituto Inhotim / Google Arts & Culture",
    fonte: "Instituto Inhotim (Google Arts & Culture) / MACBA",
    fonteUrl: "https://artsandculture.google.com/asset/inser%C3%A7%C3%B5es-em-circuitos-ideol%C3%B3gicos-projeto-coca-cola/8QFtzKFoty9-Gw",
    observacaoInicial: "Sabia que até uma garrafinha de vidro retornável já virou obra de arte para levar recados escritos por toda a cidade?",
    oQueVemos: "Garrafas de vidro retornáveis enfileiradas numa vitrine com frases brancas gravadas no vidro pelo artista, que antes viajavam das lojas de volta para a fábrica.",
    oQueConta: "Cildo Meireles mostrou que uma obra de arte não precisa ficar parada na parede: uma boa ideia pode viajar de mão em mão por todo canto!",
    curiosidade: "Quando a garrafa estava vazia as letras quase sumiam no vidro transparente, mas quando enchiam de bebida escura os recados brancos apareciam direitinho!",
    perguntaCandinho: "Se você pudesse escrever uma mensagem positiva para viajar numa garrafa ou caixa reciclável, o que escreveria?",
    atividade: "Crie uma embalagem ou cartaz com um recado bem criativo sobre cuidar da natureza e dos animais!"
  },
  {
    id: "brc_marat_sebastiao",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Marat (Sebastião)",
    artista: "Vik Muniz",
    ano: "2008",
    tecnica: "Fotografia de montagem com materiais recicláveis",
    palavrasChave: ["vik muniz", "marat sebastiao", "lixo extraordinario"],
    buscaImagem: "Vik Muniz Marat Sebastiao Pictures of Garbage",
    imagemUrl: "/assets/aistudio/image_633211be.png",
    creditoImagem: "Vik Muniz (2008) — Série Imagens de Lixo",
    fonte: "Vik Muniz / Série Pictures of Garbage",
    fonteUrl: "https://artsandculture.google.com/search?q=Marat%20Sebasti%C3%A3o%20Vik%20Muniz",
    observacaoInicial: "De longe parece uma pintura antiga, mas olha bem de pertinho... Quantos tampinhas, pneus, cestos e objetos diferentes formam essa imagem?!",
    oQueVemos: "Um retrato gigante criado no chão usando objetos recicláveis variados, latinhas, tampas e tecidos para formar a figura de um trabalhador descansando.",
    oQueConta: "Vik Muniz trabalhou junto com catadores de materiais recicláveis no Rio de Janeiro para mostrar o valor imenso do trabalho deles e transformar sucata em arte.",
    curiosidade: "Depois que a foto gigante foi tirada lá de cima, todas as peças usadas voltaram direitinho para a reciclagem!",
    perguntaCandinho: "O que muda na nossa cabeça quando objetos que pareciam lixo formam uma obra de arte tão impressionante?",
    atividade: "Junte tampinhas, pedacinhos de papelão ou embalagens bem limpas e monte um rosto ou animal no chão ou numa folha!"
  },
  {
    id: "brc_leviathan_thot",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Leviathan Thot",
    artista: "Ernesto Neto",
    ano: "2006",
    tecnica: "Escultura gigante / instalação com tecido elástico",
    palavrasChave: ["ernesto neto", "leviathan thot"],
    buscaImagem: "Ernesto Neto Leviathan Thot",
    imagemUrl: "/assets/aistudio/image_ea289e66.png",
    creditoImagem: "Ernesto Neto (2006) — Instalação no Panthéon, Paris",
    fonte: "Ernesto Neto / Registro da instalação (Panthéon, Paris)",
    fonteUrl: "https://artsandculture.google.com/search?q=Leviathan%20Thot%20Ernesto%20Neto",
    observacaoInicial: "Olha as pessoinhas lá no cantinho esquerdo embaixo — dá para ver como essa escultura branca pendurada no teto é GIGANTE?!",
    oQueVemos: "Uma escultura enorme de tecido branco esticado descendo do teto altíssimo de um prédio histórico, formando grandes gotas e teias macias pelo espaço.",
    oQueConta: "Ernesto Neto cria esculturas gigantes para que as pessoas sintam a arte com o corpo inteiro, caminhando embaixo e olhando para cima maravilhadas.",
    curiosidade: "Muitas obras parecidas dele carregam dentro dessas 'gotas' de tecido temperos cheirosos e coloridos, como açafrão e cravo!",
    perguntaCandinho: "Como você se sentiria caminhando dentro ou embaixo de uma escultura gigante que parece uma nuvem ou cabana mágica?",
    atividade: "Com ajuda de um adulto, crie uma mini tenda ou escultura pendurada usando barbante, tecidos leves ou fitas de papel!"
  },
  {
    id: "brc_os_gemeos",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Murais dos Os Gêmeos",
    artista: "Otávio e Gustavo Pandolfo (Os Gêmeos)",
    ano: "Anos 1990–atualidade",
    tecnica: "Grafite e pintura em muros",
    palavrasChave: ["os gemeos", "murais os gemeos", "otavio e gustavo pandolfo"],
    buscaImagem: "Os Gemeos mural grafite",
    imagemUrl: "https://i.imgur.com/jDf8dcd.jpeg",
    creditoImagem: "Os Gêmeos — Acervo de Arte Urbana",
    fonte: "Acervo de Arte Urbana / Os Gêmeos",
    fallbackArtistKey: "os_gemeos",
    observacaoInicial: "Olha esses personagens amarelos enormes nos muros da cidade! O que o jeitão dos olhos deles faz você imaginar?",
    oQueVemos: "Personagens gigantes de pele amarela, roupas cheias de estampas coloridas e olhares sonhadores pintados em muros e prédios inteiros.",
    oQueConta: "Os irmãos gêmeos levam sonhos, música, humor e imaginação direto para as ruas, transformando paredes cinzentas em histórias gigantes.",
    curiosidade: "O grafite permite que todo mundo que passa pela rua — indo para a escola ou passeando — veja arte de graça sem nem entrar num museu!",
    perguntaCandinho: "Se você pudesse pintar um mural gigante no muro da sua escola, que personagem ou cena você colocaria lá?",
    atividade: "Desenhe uma parede de tijolos no papel e crie seu próprio grafite colorido para alegrar o bairro!"
  },
  {
    id: "brc_etnias",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Etnias",
    artista: "Eduardo Kobra",
    ano: "2016",
    tecnica: "Muralismo / spray e tinta acrílica",
    palavrasChave: ["etnias", "eduardo kobra", "mural etnias", "kobra"],
    buscaImagem: "Etnias Eduardo Kobra mural",
    imagemUrl: "/assets/aistudio/image_568c3f89.png",
    creditoImagem: "Eduardo Kobra (2016) — Boulevard Olímpico, RJ / Wikimedia Commons",
    fonte: "Wikimedia Commons (Boulevard Olímpico, Rio de Janeiro)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Mural_Etnias_-_Eduardo_Kobra.jpg",
    observacaoInicial: "Quantas cores vibrantes e listras geométricas formam esses rostos gigantes na rua inteira! O que eles parecem transmitir?",
    oQueVemos: "Rostos gigantes de pessoas de povos indígenas de diferentes continentes do mundo pintados num muro comprido de prédio, cheios de triângulos, quadrados e cores vibrantes.",
    oQueConta: "Kobra pintou esse mural para celebrar a união, o respeito e a amizade entre todos os povos diferentes da Terra.",
    curiosidade: "Esse mural no Rio de Janeiro é tão gigantesco que entrou para o livro dos recordes como um dos maiores grafites do mundo!",
    perguntaCandinho: "O que a gente aprende de bonito quando convive com pessoas de jeitos e culturas diferentes?",
    atividade: "Desenhe um rosto bem grande e pinte usando pedacinhos geométricos coloridos (triângulos, listras e quadradinhos) no estilo do Kobra!"
  },
  {
    id: "brc_mantos_tupinamba",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Mantos Tupinambá",
    artista: "Glicéria Tupinambá",
    ano: "Atualidade",
    tecnica: "Arte indígena contemporânea e tecelagem com penas e fibras",
    palavrasChave: ["mantos tupinamba", "manto tupinamba", "gliceria tupinamba"],
    buscaImagem: "Gliceria Tupinamba Manto Tupinamba",
    imagemUrl: "/assets/aistudio/image_736a2651.png",
    creditoImagem: "Glicéria Tupinambá — Registro cultural dos Mantos Tupinambá",
    fonte: "Registros culturais dos Mantos Tupinambá / Glicéria Tupinambá",
    fonteUrl: "https://artsandculture.google.com/search?q=Manto%20Tupinamb%C3%A1%20Glic%C3%A9ria",
    observacaoInicial: "Olha quantas penas naturais, cores de terra e uma rede trançada feita à mão nesse manto sagrado no meio das árvores!",
    oQueVemos: "Um manto grandioso recoberto de penas marrom-claras, pretas e douradas com uma rede trançada na parte da cabeça, sendo vestido ao ar livre.",
    oQueConta: "Os mantos guardam a memória, a força e a identidade do povo Tupinambá — mostrando que sua cultura segue viva e forte hoje.",
    curiosidade: "Durante muito tempo, mantos Tupinambá antigos foram levados para museus distantes fora do Brasil; por isso a luta de Glicéria Tupinambá para que esses saberes continuem vivos no território é tão especial!",
    perguntaCandinho: "Por que objetos feitos à mão por um povo ou por uma família são tão preciosos para guardar histórias?",
    atividade: "Crie uma estampa simples inspirada em coisas da natureza do lugar onde você mora (como folhas, sementes, rios ou estrelas)!"
  },
  {
    id: "brc_ave_preta_mistica",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Ave preta mística / Mystical Black Bird",
    artista: "Tadáskía",
    ano: "2022",
    tecnica: "Bordado e linhas sobre tecido cru",
    palavrasChave: ["ave preta mistica", "tadaskia", "mystical bird"],
    buscaImagem: "Tadaskia ave preta mistica",
    imagemUrl: "/assets/aistudio/image_fd17296c.png",
    creditoImagem: "Tadáskía (2022) — Studio Museum in Harlem",
    fonte: "Studio Museum in Harlem",
    fonteUrl: "https://www.studiomuseum.org",
    observacaoInicial: "Olhe bem de pertinho: cada pedacinho colorido dessa ave fantástica foi bordado com linhas pretas, verdes, azuis, vermelhas e amarelas no pano cru!",
    oQueVemos: "Uma ave cheia de curvas e movimento bordada sobre tecido claro, com asas pretas, faixas verde, azul e vermelha que lembram penas ou chamas e três bolinhas douradas no alto.",
    oQueConta: "Tadáskía mostra que com linha, agulha e imaginação a gente pode inventar criaturas mágicas cheias de cor, ritmo e liberdade.",
    curiosidade: "Como os pontos do bordado seguem direções diferentes em cada cor, a ave parece estar batendo as asas de verdade!",
    perguntaCandinho: "Se você pudesse inventar uma ave mágica usando apenas curvas coloridas, que poderes divertidos ela teria?",
    atividade: "Desenhe uma ave ou criatura fantástica usando traços curtos coloridos que imitam fios de linha e dê um nome mágico para ela!"
  },
  {
    id: "brc_uyra",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Fotoperformances e obras de Uýra",
    artista: "Uýra",
    ano: "Atualidade",
    tecnica: "Fotografia e arte com o corpo na natureza",
    palavrasChave: ["uyra", "uýra", "fotoperformance uyra"],
    buscaImagem: "Uyra Sodoma arte natureza amazonia",
    imagemUrl: "/assets/aistudio/image_9f50ca53.png",
    creditoImagem: "Uýra — Fotoperformance e arte na natureza",
    fonte: "Registros e portfólio de Uýra",
    fonteUrl: "https://artsandculture.google.com/search?q=Uyra%20arte",
    observacaoInicial: "Uau, olha o chapéu enorme feito de folhas verdes de palmeira, as flores cor-de-rosa e a pintura com pontinhos no rosto! Que parte da floresta Uýra parece ser?",
    oQueVemos: "Um retrato bem de perto em que Uýra usa folhas verdes de palmeira sobre a cabeça, flores rosadas, pintura verde, branca e vermelha no rosto e um colar feito de sementes vermelhas.",
    oQueConta: "A obra lembra que nós também somos parte da natureza e que proteger as árvores, os rios e todos os seres vivos é cuidar da nossa casa!",
    curiosidade: "Na arte chamada 'performance', o próprio corpo do artista vira a obra, como se ele estivesse encenando uma pintura viva no meio da floresta!",
    perguntaCandinho: "Se você pudesse criar uma fantasia usando apenas folhas caídas, flores e sementes do jardim, como ela seria?",
    atividade: "Invente uma pose inspirada numa árvore ou bicho da natureza e depois desenhe essa cena bem colorida!"
  },
  {
    id: "brc_sensacao_existencia",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Sensação de existência",
    artista: "Aislan Pankararu",
    ano: "2024",
    tecnica: "Tinta acrílica e argila sobre tela de linho cru",
    palavrasChave: ["aislan pankararu", "sensacao de existencia", "pankararu", "arte indigena pankararu"],
    buscaImagem: "Aislan Pankararu Sensacao de existencia",
    imagemUrl: "/assets/aistudio/image_5d350da3.png",
    creditoImagem: "Aislan Pankararu (2024) — Acervo do Estado de São Paulo",
    fonte: "Acervo do Estado de São Paulo (acervo.sp.gov.br)",
    fonteUrl: "https://www.acervo.sp.gov.br/ObrasAudioteca/AislanPankararu",
    observacaoInicial: "Olha quantos círculos grandes e pequenos juntos, cheios de pontinhos brancos e tons de terra! Parecem mandalas, sementes ou células vistas bem de pertinho, né?",
    oQueVemos: "Vários círculos de tamanhos diferentes se encontrando por toda a tela, desenhados com pontinhos, risquinhos e tramas em branco e tons claros de argila e marrom.",
    oQueConta: "Aislan Pankararu se inspirou nos desenhos tradicionais da pintura corporal do seu povo Pankararu e também nas células que formam o corpo humano, mostrando como tudo na vida está ligado.",
    curiosidade: "Sabia que o artista veio do sertão de Pernambuco e também se formou em medicina?! Além de tinta acrílica, ele usou argila natural sobre uma tela de linho cru.",
    perguntaCandinho: "Olhando bem de perto para esses círculos e pontinhos, eles te lembram mais estrelas, gotinhas ou cestos trançados?",
    atividade: "Usando lápis branco ou tinta clarinha num papel marrom ou pardo, crie um desenho cheio de círculos com pontinhos e traços repetidos!"
  },
  {
    id: "brc_ponte_impossivel",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "A Ponte impossível",
    artista: "Sandra Cinto",
    ano: "1998",
    tecnica: "Instalação em madeira, metal e fibra",
    palavrasChave: ["ponte impossivel", "a ponte impossivel", "sandra cinto"],
    buscaImagem: "Sandra Cinto Ponte impossivel",
    imagemUrl: "/assets/aistudio/image_e71f23c3.png",
    creditoImagem: "Sandra Cinto (1998) — Acervo MAM Rio",
    fonte: "MAM Rio (Museu de Arte Moderna do Rio de Janeiro)",
    fonteUrl: "https://mam.rio",
    observacaoInicial: "Olha lá no alto da parede! Tem uma ponte toda branquinha ligando duas montanhas que saem da parede! Para onde será que ela leva?",
    oQueVemos: "Uma instalação bem clara com uma passarela branca comprida e delicada esticada no alto, ligando dois picos esculpidos presos às paredes da sala.",
    oQueConta: "Uma ponte na arte pode significar encontro, viagem, travessia ou uma ligação mágica entre dois mundos diferentes!",
    curiosidade: "Quando entramos numa sala onde a obra está instalada lá no alto ou nos cantos das paredes, o próprio quarto inteiro vira parte da imaginação!",
    perguntaCandinho: "Se você construísse uma ponte mágica saindo do canto do seu quarto, para que lugar incrível ela levaria?",
    atividade: "Desenhe dois mundos bem diferentes (um de doces e outro de estrelas, por exemplo) ligados por uma ponte inventada!"
  },
  {
    id: "brc_casa_campo_belo",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Casa Campo Belo",
    artista: "Ana Elisa Egreja",
    ano: "2025",
    tecnica: "Óleo sobre tela",
    palavrasChave: ["casa campo belo", "ana elisa egreja"],
    buscaImagem: "Ana Elisa Egreja pintura casa",
    imagemUrl: "/assets/obras/casa_campo_belo_ana_elisa_egreja.jpg",
    creditoImagem: "Ana Elisa Egreja (2025) — Galeria Almeida & Dale",
    fonte: "Galeria Almeida & Dale",
    fonteUrl: "https://almeidaedale.com.br/artistas/ana-elisa-egreja/",
    observacaoInicial: "Gente! Um bando de garças brancas está voando e caminhando dentro da sala pela porta aberta?! Quantas aves você consegue contar na cena?",
    oQueVemos: "A entrada de uma casa com escada, piso de madeira geométrico e paredes amarelo-douradas pintadas com flores, por onde várias garças brancas grandes estão entrando e batendo asas!",
    oQueConta: "Ana Elisa Egreja mistura cenas bem reais de dentro de uma casa com surpresas fantásticas da natureza, fazendo a gente imaginar histórias mágicas no dia a dia.",
    curiosidade: "Olhe até no cantinho esquerdo embaixo: até no chão parece ter água espelhando uma garça! É como se a natureza e a casa tivessem virado amigas.",
    perguntaCandinho: "Se um animal da natureza aparecesse de visita dentro da sua sala hoje como nessa pintura, qual bicho seria e o que ele faria?",
    atividade: "Desenhe o seu cantinho favorito da casa colocando um animal bem inesperado visitando o lugar (como garças, borboletas ou um tucano)!"
  },
  {
    id: "brc_nina_pandolfo",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Pinturas de Nina Pandolfo",
    artista: "Nina Pandolfo",
    ano: "Atualidade",
    tecnica: "Pintura e arte urbana",
    palavrasChave: ["nina pandolfo", "pinturas de nina pandolfo"],
    buscaImagem: "Nina Pandolfo pintura mural",
    imagemUrl: "/assets/aistudio/image_00c13c0f.png",
    creditoImagem: "Nina Pandolfo — Acervo da artista",
    fonte: "Portfólio e registros de Nina Pandolfo",
    fonteUrl: "https://artsandculture.google.com/search?q=Nina%20Pandolfo",
    observacaoInicial: "Repara nesses olhos grandes e brilhantes e em quantas borboletas laranjas estão voando perto do cabelo dela! O que essa personagem está sonhando?",
    oQueVemos: "Uma menina de cabelos alaranjados cheios de fios desenhados, sardinhas no rosto e olhos enormes azul-violeta cercada por dezenas de borboletas laranjas sobre um fundo verde.",
    oQueConta: "Nina Pandolfo cria um universo encantado onde a infância, a imaginação e a delicadeza ganham espaço tanto em telas quanto nos muros da cidade.",
    curiosidade: "Criar um personagem que aparece em vários desenhos diferentes ajuda cada artista a deixar sua 'marca registrada'!",
    perguntaCandinho: "Se você tivesse um montão de borboletas voando ao redor dos seus pensamentos hoje, sobre que coisas legais elas estariam voando?",
    atividade: "Crie um personagem seu com olhos bem expressivos e desenhe vários bichinhos ou estrelas voando ao redor dele!"
  },
  {
    id: "brc_ona_irin",
    colecao: "Arte Brasileira Contemporânea",
    titulo: "Ònà Irin: caminho de ferro",
    artista: "Nádia Taquary",
    ano: "Atualidade",
    tecnica: "Escultura e instalação afro-brasileira",
    palavrasChave: ["ona irin", "ònà irin", "caminho de ferro", "nadia taquary"],
    buscaImagem: "Nadia Taquary Ona Irin escultura",
    imagemUrl: "/assets/aistudio/image_ce522298.png",
    creditoImagem: "Nádia Taquary — Exposição no MUNCAB",
    fonte: "MUNCAB (Museu Nacional da Cultura Afro-Brasileira) / Nádia Taquary",
    fonteUrl: "https://museuafrobrasileiro.com.br",
    observacaoInicial: "Olha quantos trilhos de ferro e pedrinhas no chão, e essas esculturas brilhantes com cabelos e enfeites dourados cheios de contas!",
    oQueVemos: "Uma instalação com vários trilhos de ferro paralelos entre pedras, onde esculturas escuras e brilhantes decoradas com miçangas claras e douradas parecem caminhar e se multiplicar nos espelhos.",
    oQueConta: "Nádia Taquary mostra como objetos, metais, contas e símbolos afro-brasileiros carregam sabedoria, memória dos antepassados e muita beleza.",
    curiosidade: "Na língua iorubá, 'Ònà Irin' quer dizer 'caminho de ferro' — e os espelhos da exposição fazem os caminhos parecerem infinitos!",
    perguntaCandinho: "Por que você acha que a artista escolheu colocar pedras e trilhos de trem no chão junto com esculturas tão brilhantes?",
    atividade: "Desenhe ou monte um caminho especial cheio de pedrinhas, trilhos ou estrelas que leve até um tesouro de lembranças da sua família!"
  },

  // =========================================================================
  // COLEÇÃO 3 | ARTE UNIVERSAL
  // =========================================================================
  {
    id: "uni_mona_lisa",
    colecao: "Arte Universal",
    titulo: "Mona Lisa",
    artista: "Leonardo da Vinci",
    ano: "1503–1517",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["mona lisa", "monalisa", "gioconda", "leonardo mona lisa"],
    buscaImagem: "Mona Lisa Leonardo da Vinci",
    imagemUrl: "https://i.imgur.com/4gNICnX.jpeg",
    creditoImagem: "Leonardo da Vinci",
    fallbackArtistKey: "leonardo_da_vinci",
    observacaoInicial: "Olhe bem para o rostinho dela! Você acha que ela está sorrindo feliz, meio séria ou guardando um segredo?",
    oQueVemos: "Uma mulher sentada com as mãos cruzadas com calma, um sorriso bem suave e misterioso, e uma paisagem de rios e montanhas lá atrás.",
    oQueConta: "Leonardo da Vinci observou a luz e as sombras tão de pertinho que conseguiu fazer a transição das cores parecer suave como fumaça!",
    curiosidade: "O sorriso da Mona Lisa parece mudar de verdade dependendo se você olha direto para a boca ou para os olhos dela!",
    perguntaCandinho: "Que segredo divertido você imagina que a Mona Lisa está guardando atrás desse sorriso?",
    atividade: "Desenhe um retrato de alguém com uma expressão misteriosa para seus amigos tentarem adivinhar o que a pessoa está sentindo!"
  },
  {
    id: "uni_noite_estrelada",
    colecao: "Arte Universal",
    titulo: "A Noite Estrelada",
    artista: "Vincent van Gogh",
    ano: "1889",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["noite estrelada", "a noite estrelada", "starry night", "van gogh noite"],
    buscaImagem: "The Starry Night Vincent van Gogh",
    imagemUrl: "https://i.imgur.com/V0qviLK.jpg",
    creditoImagem: "Vincent van Gogh",
    fallbackArtistKey: "vincent_van_gogh",
    observacaoInicial: "Olhe para esses redemoinhos no céu azul! Parece que o vento está girando de verdade lá em cima, né?",
    oQueVemos: "Um céu noturno cheio de ondas e espirais azuis, estrelas amarelas brilhando forte, uma lua enorme e uma vila calminha lá embaixo.",
    oQueConta: "Van Gogh usava pinceladas bem grossas e cheias de movimento para mostrar não só o que ele via pela janela, mas o que sentia no coração.",
    curiosidade: "Mesmo sendo uma pintura parada, o jeito que as linhas fazem voltas engana nossos olhos e faz o céu parecer dançando!",
    perguntaCandinho: "Se esse céu girando tivesse uma música, seria uma música calminha ou bem agitada?",
    atividade: "Pinte um céu noturno mágico usando bastante espirais, tracinhos curtos e pontinhos amarelos brilhantes!"
  },
  {
    id: "uni_o_beijo",
    colecao: "Arte Universal",
    titulo: "O Beijo",
    artista: "Gustav Klimt",
    ano: "1907–1908",
    tecnica: "Tinta a óleo e folha de ouro sobre tela",
    palavrasChave: ["o beijo", "klimt o beijo", "gustav klimt"],
    buscaImagem: "The Kiss Gustav Klimt",
    imagemUrl: "https://i.imgur.com/O4bN5yR.jpeg",
    creditoImagem: "Gustav Klimt",
    fallbackArtistKey: "gustav_klimt",
    observacaoInicial: "Quanta cor dourada brilhante! Repare nos desenhos diferentes nas roupas: de um lado quadradinhos, do outro círculos!",
    oQueVemos: "Duas figuras abraçadas com carinho, envolvidas por mantos dourados cheios de desenhos geométricos e florzinhas no chão.",
    oQueConta: "Klimt misturou pintura com pedacinhos de ouro verdadeiro para mostrar como o carinho, o abraço e o afeto são coisas preciosas.",
    curiosidade: "Olha o detalhe: uma roupa tem estampas de retângulos e a outra tem círculos e espirais — tudo combinando junto!",
    perguntaCandinho: "Que desenhos ou estampas você inventaria numa roupa para mostrar amizade e carinho?",
    atividade: "Desenhe duas pessoas se abraçando (pode ser sua família ou amigos!) e decore a roupa delas com formas geométricas douradas e coloridas!"
  },
  {
    id: "uni_persistencia_memoria",
    colecao: "Arte Universal",
    titulo: "A Persistência da Memória",
    artista: "Salvador Dalí",
    ano: "1931",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["persistencia da memoria", "relogios derretendo", "salvador dali relogios"],
    buscaImagem: "The Persistence of Memory Salvador Dali",
    imagemUrl: "https://i.imgur.com/9HjrQgD.jpeg",
    creditoImagem: "Salvador Dalí",
    fallbackArtistKey: "salvador_dali",
    observacaoInicial: "Relógios derretendo como se fossem queijo quente ou massinha mole?! O que está acontecendo nesse quadro?!",
    oQueVemos: "Vários relógios moles pendurados num galho seco, numa mesa e no chão de uma praia silenciosa ao pôr do sol.",
    oQueConta: "Dalí adorava pintar cenas que parecem sonhos malucos, onde coisas duras do dia a dia ficam moles e tudo vira fantasia!",
    curiosidade: "Esse estilo cheio de imaginação de sonho se chama Surrealismo — e você sabia que o quadro verdadeiro é pequenininho, quase do tamanho de uma folha de caderno?",
    perguntaCandinho: "Se os objetos do seu quarto começassem a derreter ou mudar de forma num sonho hoje à noite, o que aconteceria?",
    atividade: "Desenhe 3 objetos comuns (como uma colher, um tênis ou um livro) numa cena impossível de sonho!"
  },
  {
    id: "uni_o_grito",
    colecao: "Arte Universal",
    titulo: "O Grito",
    artista: "Edvard Munch",
    ano: "1893",
    tecnica: "Pintura e pastel",
    palavrasChave: ["o grito", "grito munch", "edvard munch"],
    buscaImagem: "The Scream Edvard Munch 1893",
    imagemUrl: "https://i.imgur.com/Rm1sgLg.jpeg",
    creditoImagem: "Edvard Munch",
    fallbackArtistKey: "o_grito",
    observacaoInicial: "Olha as mãos no rosto e aquele céu laranja todo ondulado! Que emoção você acha que essa pintura mostra?",
    oQueVemos: "Uma figura numa ponte levando as mãos ao rosto com boca bem aberta, enquanto linhas onduladas fortes atravessam o céu laranja e a água.",
    oQueConta: "Munch quis mostrar como a gente se sente por dentro quando leva um susto enorme ou está muito preocupado — até o céu parece tremer junto!",
    curiosidade: "O pintor reparou que quando colocava linhas onduladas e cores bem fortes, a pintura contava a emoção sem precisar escrever nenhuma palavra.",
    perguntaCandinho: "Se você desenhasse só linhas para mostrar alegria, calma ou susto, como cada linha ficaria?",
    atividade: "Divida uma folha em 3 partes e faça linhas e cores diferentes para mostrar: 1) alegria, 2) calma e 3) surpresa!"
  },
  {
    id: "uni_guernica",
    colecao: "Arte Universal",
    titulo: "Guernica",
    artista: "Pablo Picasso",
    ano: "1937",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["guernica", "picasso guernica"],
    buscaImagem: "Guernica Pablo Picasso 1937",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/en/7/74/PicassoGuernica.jpg",
    creditoImagem: "Pablo Picasso (1937)",
    observacaoInicial: "Repare que esse quadro gigante quase não tem cores — é todo em preto, branco e cinza! Por que será que Picasso escolheu essas cores?",
    oQueVemos: "Um painel gigante cheio de formas geométricas misturadas, animais e pessoas em preto, branco e cinza, com uma lâmpada brilhando lá no alto.",
    oQueConta: "Picasso pintou essa obra enorme para mostrar como a guerra deixa todo mundo assustado e como precisamos defender a paz e proteger as pessoas.",
    curiosidade: "Sem usar vermelho ou cores alegres, só com preto, branco e cinza, o quadro ficou tão impactante quanto uma página de jornal!",
    perguntaCandinho: "Como a arte e os desenhos podem ajudar as pessoas a lembrar da importância da paz e de cuidar umas das outras?",
    atividade: "Crie um desenho bem bonito que represente a paz, a amizade e todo mundo se ajudando!"
  },
  {
    id: "uni_duas_fridas",
    colecao: "Arte Universal",
    titulo: "As Duas Fridas",
    artista: "Frida Kahlo",
    ano: "1939",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["as duas fridas", "duas fridas", "frida kahlo duas fridas"],
    buscaImagem: "The Two Fridas Las dos Fridas Frida Kahlo",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/en/f/f9/The_Two_Fridas.jpg",
    creditoImagem: "Frida Kahlo (1939)",
    observacaoInicial: "Tem duas Fridas sentadas de mãos dadas! Olha para os vestidos diferentes e para a linha que liga as duas...",
    oQueVemos: "Duas versões da própria artista sentadas lado a lado de mãos dadas, cada uma com uma roupa diferente e os corações ligados como se fossem um só.",
    oQueConta: "Frida mostrou que dentro de uma mesma pessoa moram vários jeitos, lembranças e sentimentos diferentes que andam juntos.",
    curiosidade: "Ela se olhava muito no espelho para fazer autorretratos que contassem seus sonhos, suas raízes mexicanas e suas emoções!",
    perguntaCandinho: "Você também sente que tem vários lados legais dentro de você (por exemplo: um lado bagunceiro e outro calmo)?",
    atividade: "Divida uma folha ao meio e faça dois retratos seus de mãos dadas: um mostrando algo que você ama e outro mostrando outro talento seu!"
  },
  {
    id: "uni_a_danca",
    colecao: "Arte Universal",
    titulo: "A Dança",
    artista: "Henri Matisse",
    ano: "1909–1910",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["a danca", "danca matisse", "henri matisse a danca"],
    buscaImagem: "The Dance Henri Matisse 1910",
    imagemUrl: "https://i.imgur.com/HuQoofw.jpeg",
    creditoImagem: "Henri Matisse",
    fallbackArtistKey: "matisse",
    observacaoInicial: "Olha quantas poucas cores Matisse usou: só azul, verde e laranja! E mesmo assim parece uma roda bem animada, né?",
    oQueVemos: "Cinco pessoas de mãos dadas girando numa grande roda alegre sobre um morro verde e um céu azul bem vivo.",
    oQueConta: "Matisse deixou de lado detalhes pequenininhos para mostrar a energia pura de dançar junto em roda!",
    curiosidade: "Mesmo usando só três cores principais e desenhos bem simples, nossos olhos sentem o ritmo e o giro da roda na hora!",
    perguntaCandinho: "Se você entrasse nessa roda de mãos dadas, que passo de dança inventaria agora?",
    atividade: "Escolha só 3 cores de lápis ou tinta e desenhe pessoas brincando ou dançando em movimento!"
  },
  {
    id: "uni_traicao_imagens",
    colecao: "Arte Universal",
    titulo: "A Traição das Imagens",
    artista: "René Magritte",
    ano: "1928–1929",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["traicao das imagens", "isto nao e um cachimbo", "magritte cachimbo"],
    buscaImagem: "The Treachery of Images Rene Magritte",
    imagemUrl: "https://i.imgur.com/6k2E9xw.png",
    creditoImagem: "René Magritte",
    fallbackArtistKey: "magritte",
    observacaoInicial: "Esse quadro mostra o desenho de um cachimbo, mas está escrito embaixo: 'Isto não é um cachimbo'! Ué, por que será?!",
    oQueVemos: "Um cachimbo pintado bem certinho no meio da tela, com uma frase em francês escrita embaixo que diz que aquilo não é um cachimbo.",
    oQueConta: "Magritte fez uma charada super inteligente: o que está na tela NÃO é um cachimbo de verdade que dá para pegar na mão — é só a PINTURA de um cachimbo!",
    curiosidade: "É igual desenhar um sorvete no papel: parece gostoso, mas você não consegue lamber a folha!",
    perguntaCandinho: "Uma foto ou desenho de uma maçã mata a sua fome? Por quê?",
    atividade: "Desenhe uma comida deliciosa ou um brinquedo legal e escreva embaixo: 'Isto não é um(a) _____!' para desafiar sua família!"
  },
  {
    id: "uni_gotico_americano",
    colecao: "Arte Universal",
    titulo: "Gótico Americano",
    artista: "Grant Wood",
    ano: "1930",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["gotico americano", "american gothic", "grant wood"],
    buscaImagem: "American Gothic Grant Wood 1930",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Grant_Wood_-_American_Gothic_%281930%29.jpg/960px-Grant_Wood_-_American_Gothic_%281930%29.jpg",
    creditoImagem: "Grant Wood (1930)",
    observacaoInicial: "Olha para a cara séria desses dois na frente da casinha branca! O que será que eles estão pensando?",
    oQueVemos: "Um homem segurando um forcado de fazenda e uma mulher de avental lado a lado com o rosto bem sério em frente a uma casa de janela pontuda.",
    oQueConta: "O pintor mostrou a vida simples e trabalhadora das pessoas do campo nos Estados Unidos, mas com um jeitão tão marcante que virou famosa no mundo todo.",
    curiosidade: "Sabia que os modelos que posaram para o quadro eram o dentista e a irmã do pintor? E esse quadro já inspirou milhares de paródias com personagens de desenhos!",
    perguntaCandinho: "Se você pudesse inventar uma fala bem engraçada para esses dois personagens sérios, o que eles diriam?",
    atividade: "Desenhe duas pessoas lado a lado na frente da sua casa ou escola, mas com a expressão divertida que você escolher!"
  },
  {
    id: "uni_ponte_lirios",
    colecao: "Arte Universal",
    titulo: "Ponte sobre uma lagoa de lírios de água",
    artista: "Claude Monet",
    ano: "1899",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: [
      "ponte sobre uma lagoa",
      "lirios de agua",
      "ninfeias",
      "ponte japonesa monet",
      "a ponte sobre a lagoa dos nenufares",
      "lagoa dos nenufares"
    ],
    buscaImagem: "Bridge over a Pond of Water Lilies Claude Monet 1899",
    imagemUrl: "https://i.imgur.com/M2ox2Sa.jpeg",
    creditoImagem: "Claude Monet",
    fallbackArtistKey: "claude_monet",
    observacaoInicial: "Olhe para as pinceladas na água e nas flores! Você consegue saber onde termina a planta e onde começa o reflexo na água?",
    oQueVemos: "Uma ponte verde arqueada passando por cima de um lago cheio de folhas e flores coloridas flutuando na água brilhante.",
    oQueConta: "Monet cuidou pessoalmente desse jardim inteiro na casa dele só para poder observar como a luz do sol mudava as cores da água o dia todo!",
    curiosidade: "Ele pintava o mesmo lago em vários horários — de manhã, ao meio-dia e no fim da tarde — porque a luz mudava todas as cores!",
    perguntaCandinho: "Como você acha que mudam as cores da água de um lago ou piscina de manhãzinha e no pôr do sol?",
    atividade: "Desenhe a mesma árvore ou o mesmo lago duas vezes lado a lado: uma de dia bem ensolarado e outra no entardecer!"
  },
  {
    id: "uni_moca_brinco_perola",
    colecao: "Arte Universal",
    titulo: "Moça com Brinco de Pérola",
    artista: "Johannes Vermeer",
    ano: "Por volta de 1665",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["moca com brinco de perola", "brinco de perola", "vermeer"],
    buscaImagem: "Girl with a Pearl Earring Johannes Vermeer",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/960px-1665_Girl_with_a_Pearl_Earring.jpg",
    creditoImagem: "Johannes Vermeer (c. 1665)",
    observacaoInicial: "Olha como ela virou a cabeça bem na hora de olhar para nós! Qual detalhe brilha mais nessa pintura?",
    oQueVemos: "Uma jovem usando um pano azul e amarelo na cabeça olhando por cima do ombro com o fundo bem escuro, fazendo o rosto e um brinco claro brilharem.",
    oQueConta: "Vermeer era um mestre em pintar a luz: deixando tudo ao redor escurinho, nossos olhos correm direto para o rosto e para o brilho do brinco.",
    curiosidade: "Esse quadro ficou tão famoso pelo olhar misterioso que muita gente chama ele de 'A Mona Lisa do Norte'!",
    perguntaCandinho: "Para qual detalhe da pintura seu olho correu primeiro? Por que você acha que isso aconteceu?",
    atividade: "Faça um retrato sobre um papel ou fundo escuro destacando apenas UM detalhe bem brilhante (um chapéu, um óculos ou uma estrela)!"
  },
  {
    id: "uni_ultima_ceia",
    colecao: "Arte Universal",
    titulo: "A Última Ceia",
    artista: "Leonardo da Vinci",
    ano: "1495–1498",
    tecnica: "Pintura na parede",
    palavrasChave: ["ultima ceia", "a ultima ceia", "leonardo ultima ceia"],
    buscaImagem: "The Last Supper Leonardo da Vinci",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg/960px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg",
    creditoImagem: "Leonardo da Vinci (1495–1498)",
    observacaoInicial: "Todo mundo está conversando e fazendo gestos diferentes à mesa! Repare nas mãos de cada pessoa.",
    oQueVemos: "Jesus bem no centro de uma mesa comprida com doze amigos divididos em grupinhos, todos gesticulando e conversando com surpresa.",
    oQueConta: "Leonardo organizou todas as linhas das paredes e janelas para puxar o nosso olhar até o centro da cena, mostrando emoções pelas mãos e rostos.",
    curiosidade: "Esse quadro não é uma tela pendurada: foi pintado direto na parede gigante de um refeitório de mosteiro na Itália!",
    perguntaCandinho: "Sem nenhuma palavra escrita, como a gente descobre quem está surpreso ou conversando só olhando as mãos das pessoas?",
    atividade: "Desenhe uma mesa cheia de amigos ou bichinhos onde cada um está fazendo um gesto diferente!"
  },
  {
    id: "uni_nascimento_venus",
    colecao: "Arte Universal",
    titulo: "O Nascimento de Vênus",
    artista: "Sandro Botticelli",
    ano: "Por volta de 1482–1485",
    tecnica: "Tinta sobre tela",
    palavrasChave: ["nascimento de venus", "o nascimento de venus", "botticelli"],
    buscaImagem: "The Birth of Venus Sandro Botticelli",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/960px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
    creditoImagem: "Sandro Botticelli",
    observacaoInicial: "Uma concha gigante navegando no mar e flores voando pelo ar! Parece uma cena de história mágica, né?",
    oQueVemos: "Uma personagem de cabelos longos e dourados em cima de uma concha gigante no mar, com personagens soprando o vento suave de um lado e flores caindo.",
    oQueConta: "Botticelli ilustrou uma antiga história da mitologia grega sobre o nascimento de Vênus, usando muita fantasia, ondas e flores voando no vento.",
    curiosidade: "Olhe para as ondas do mar no quadro: elas parecem pequenos 'V' desenhados na água, quase como ilustrações de livro infantil!",
    perguntaCandinho: "Que detalhes da paisagem (como a concha, o vento e as flores) fazem essa cena parecer mágica?",
    atividade: "Invente um personagem fantástico da natureza (como o guardião da chuva ou das estrelas) e desenhe o lugar mágico onde ele aparece!"
  },
  {
    id: "uni_criacao_adao",
    colecao: "Arte Universal",
    titulo: "A Criação de Adão",
    artista: "Michelangelo",
    ano: "1508–1512",
    tecnica: "Pintura no teto (afresco)",
    palavrasChave: ["criacao de adao", "a criacao de adao", "michelangelo capela sistina"],
    buscaImagem: "The Creation of Adam Michelangelo Sistine Chapel",
    imagemUrl: "https://i.imgur.com/5pUkwMB.jpeg",
    creditoImagem: "Michelangelo Buonarroti",
    fallbackArtistKey: "michelangelo",
    observacaoInicial: "Olha bem para o meio da imagem: os dois dedos estão quase, quase se encostando! Dá até um suspense, né?",
    oQueVemos: "Duas figuras estendendo os braços uma para a outra no céu, deixando só um espacinho bem pequeno antes de as pontas dos dedos se tocarem.",
    oQueConta: "Michelangelo pintou essa cena famosa no teto altíssimo da Capela Sistina para representar, na tradição cristã, o momento da criação da vida.",
    curiosidade: "Aquele pequeno espaço vazio entre os dedos virou um dos detalhes mais famosos do mundo inteiro porque deixa a imagem cheia de expectativa!",
    perguntaCandinho: "Por que você acha que deixar os dedos quase se tocando cria tanta emoção na cena?",
    atividade: "Desenhe duas mãos quase se encostando (de amigos, de um humano e um robô ou de dois bichinhos) e conte o que acontece quando elas se tocarem!"
  },
  {
    id: "uni_as_meninas",
    colecao: "Arte Universal",
    titulo: "As Meninas",
    artista: "Diego Velázquez",
    ano: "1656",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["as meninas", "las meninas", "velazquez"],
    buscaImagem: "Las Meninas Diego Velazquez",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg/960px-Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg",
    creditoImagem: "Diego Velázquez (1656)",
    observacaoInicial: "Olha lá no canto esquerdo: o próprio pintor se colocou dentro do quadro segurando o pincel! E pra quem será que eles estão olhando?",
    oQueVemos: "Uma princesinha rodeada de damas, um cachorrinho cochilando no chão, o pintor com uma tela enorme à esquerda e um espelho brilhante lá no fundo.",
    oQueConta: "Velázquez fez um truque genial: parece que nós, que estamos olhando o quadro, estamos bem na frente deles enquanto o pintor nos retrata!",
    curiosidade: "Tem até um espelho pequenininho lá na parede do fundo refletindo os pais da princesa, como um segredo escondido na pintura!",
    perguntaCandinho: "Quem você imagina que está parado bem aqui na frente da tela olhando para essa turma toda?",
    atividade: "Faça um desenho onde você aparece lá dentro segurando o seu lápis enquanto desenha seus amigos ou sua família!"
  },
  {
    id: "uni_ronda_noturna",
    colecao: "Arte Universal",
    titulo: "A Ronda Noturna",
    artista: "Rembrandt",
    ano: "1642",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["a ronda noturna", "ronda noturna", "rembrandt"],
    buscaImagem: "The Night Watch Rembrandt",
    imagemUrl: "https://i.imgur.com/pvqxSJq.jpeg",
    creditoImagem: "Rembrandt van Rijn",
    fallbackArtistKey: "rembrandt",
    observacaoInicial: "Quanta gente se mexendo ao mesmo tempo! Repare onde a luz bate mais forte no meio de tanta sombra.",
    oQueVemos: "Um grande grupo de pessoas caminhando e se preparando junto, com áreas bem escuras e focos de luz iluminando alguns personagens em destaque.",
    oQueConta: "Em vez de pintar todo mundo paradinho em fila como foto de escola, Rembrandt pintou cada pessoa fazendo uma ação diferente, cheia de vida!",
    curiosidade: "Apesar do nome 'Ronda Noturna', a cena nem era de noite! Com os séculos a tinta escureceu e todo mundo apelidou ela assim.",
    perguntaCandinho: "Como a luz no quadro ajuda nossos olhos a escolher quem olhar primeiro num grupo grande?",
    atividade: "Desenhe uma turma junta (no recreio ou numa aventura) e faça uma lanterna ou raio de sol iluminando só um personagem!"
  },
  {
    id: "uni_tres_de_maio",
    colecao: "Arte Universal",
    titulo: "Os Fuzilamentos de Três de Maio",
    artista: "Francisco de Goya",
    ano: "1814",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["tres de maio", "fuzilamentos de tres de maio", "goya"],
    buscaImagem: "The Third of May 1808 Francisco Goya",
    imagemUrl: "https://i.imgur.com/8WlovoC.jpeg",
    creditoImagem: "Francisco de Goya",
    fallbackArtistKey: "goya",
    observacaoInicial: "Olha para a camisa branca super iluminada no meio da noite escura! Por que o pintor jogou tanta luz nesse personagem?",
    oQueVemos: "Uma cena histórica noturna com uma lanterna grande no chão iluminando pessoas comuns com coragem diante de um momento difícil de guerra.",
    oQueConta: "Goya quis mostrar ao mundo que a guerra traz muita tristeza para pessoas comuns e que devemos sempre valorizar a paz, a justiça e o cuidado com a vida.",
    curiosidade: "Diferente de quadros antigos que mostravam guerras como se fossem bonitas, Goya usou a pintura para pedir paz e proteção às pessoas.",
    perguntaCandinho: "Como um desenho ou pintura pode ajudar todo mundo a lembrar da importância da paz e do respeito?",
    atividade: "Crie uma imagem bem bonita mostrando paz, acolhimento e cuidado entre as pessoas!"
  },
  {
    id: "uni_girassois",
    colecao: "Arte Universal",
    titulo: "Doze Girassóis numa Jarra",
    artista: "Vincent van Gogh",
    ano: "1888",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["girassois", "doze girassois", "girassois van gogh", "serie girassois", "girassois de van gogh"],
    buscaImagem: "Sunflowers Vincent van Gogh 1888",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Willem_van_Gogh_127.jpg/960px-Vincent_Willem_van_Gogh_127.jpg",
    creditoImagem: "Vincent van Gogh (1888)",
    observacaoInicial: "Quantos tons de amarelo diferentes numa mesma pintura! Alguns girassóis estão bem abertos e outros estão descansando...",
    oQueVemos: "Um vaso simples cheio de girassóis em vários jeitos — uns bem amarelos e abertos, outros mais fechadinhos — sobre um fundo clarinho.",
    oQueConta: "Van Gogh amava a cor amarela porque ela lembrava sol, amizade e calor! Ele pintou girassóis para decorar o quarto e receber seu amigo artista.",
    curiosidade: "Ele pintou várias versões de vasos de girassóis para testar quantos tons de amarelo conseguia misturar sem deixar tudo igual!",
    perguntaCandinho: "Se você pintasse uma flor super alegre ou uma flor com sono, que cores escolheria para cada uma?",
    atividade: "Desenhe 3 flores iguais e pinte cada uma com cores diferentes para passar 3 sentimentos diferentes!"
  },
  {
    id: "uni_jardim_delicias",
    colecao: "Arte Universal",
    titulo: "O Jardim das Delícias Terrenas",
    artista: "Hieronymus Bosch",
    ano: "Por volta de 1500",
    tecnica: "Pintura em três painéis",
    palavrasChave: ["jardim das delicias", "bosch", "hieronymus bosch"],
    buscaImagem: "The Garden of Earthly Delights Hieronymus Bosch",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/The_Garden_of_earthly_delights.jpg/960px-The_Garden_of_earthly_delights.jpg",
    creditoImagem: "Hieronymus Bosch",
    observacaoInicial: "Uau, tem tanta coisa escondida nesse quadro que parece um jogo gigante de 'Onde Está?'! O que você achou mais curioso?",
    oQueVemos: "Três painéis enormes cheios de frutas gigantes, pássaros enormes, peixes voadores, fontes mágicas e centenas de personagens pequenininhos.",
    oQueConta: "Bosch inventou um jardim gigantesco cheio de imaginação e símbolos curiosos para fazer as pessoas pensarem sobre o mundo e suas escolhas.",
    curiosidade: "Você pode ficar horas olhando essa obra e sempre vai descobrir uma criatura ou frutinha diferente que não tinha visto antes!",
    perguntaCandinho: "Se você pudesse entrar nesse jardim cheio de frutas gigantes e bichos mágicos, o que procuraria primeiro?",
    atividade: "Invente um jardim maluco bem grandão com frutas gigantes, bichos reais e criaturas inventadas por você!"
  },
  {
    id: "uni_morte_marat",
    colecao: "Arte Universal",
    titulo: "A Morte de Marat",
    artista: "Jacques-Louis David",
    ano: "1793",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["morte de marat", "marat david", "jacques louis david"],
    buscaImagem: "The Death of Marat Jacques Louis David",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Death_of_Marat_by_David.jpg/960px-Death_of_Marat_by_David.jpg",
    creditoImagem: "Jacques-Louis David (1793)",
    observacaoInicial: "Repare como quase não tem bagunça na cena — só alguns objetos bem escolhidos, como a carta e a pena de escrever! Por que será?",
    oQueVemos: "Uma figura histórica descansando apoiada perto de uma mesa de madeira simples com uma carta na mão e um tinteiro, iluminada por uma luz suave.",
    oQueConta: "David mostrou que não precisa encher a tela de coisas para contar uma história forte da França antiga: poucos objetos bem iluminados já dizem muito!",
    curiosidade: "Os objetos que aparecem pertinho de alguém num quadro funcionam como pistas de um detetive contando o que aquela pessoa fazia!",
    perguntaCandinho: "Se uma pintura mostrasse apenas a sua mesa favorita com 3 objetos seus, que objetos contariam a sua história?",
    atividade: "Escolha 3 objetos (como um caderno, uma bola e uma fruta) e faça um desenho deles contando uma pequena história sem precisar desenhar pessoas!"
  },
  {
    id: "uni_composicao_5",
    colecao: "Arte Universal",
    titulo: "Composição nº 5",
    artista: "Jackson Pollock",
    ano: "1948",
    tecnica: "Tinta escorrida sobre painel",
    palavrasChave: ["composicao 5", "composicao nº 5", "jackson pollock", "pollock"],
    buscaImagem: "Jackson Pollock No 5 1948 painting",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/en/4/4a/No._5%2C_1948.jpg",
    creditoImagem: "Jackson Pollock (1948)",
    observacaoInicial: "Não tem casa, nem árvore, nem pessoa desenhada — só linhas, pingos e caminhos de tinta! O que esses pingos te lembram?",
    oQueVemos: "Camadas e mais camadas de respingos, fios e gotas de tinta amarela, marrom, preta e branca entrelaçadas como uma grande teia.",
    oQueConta: "Na arte abstrata, o pintor não precisa desenhar nada que a gente reconheça; o movimento do corpo, as cores e a energia já são a própria arte!",
    curiosidade: "Pollock não usava cavalete! Ele colocava a tela gigante no chão e ia andando, dançando e pingando tinta em volta dela toda!",
    perguntaCandinho: "Você acha que uma pintura sempre precisa mostrar algo que a gente consiga dar nome (tipo um carro ou cachorro), ou pode ser só cores e movimento?",
    atividade: "Faça um desenho abstrato super livre só com linhas, pontinhos e caminhos coloridos mostrando como seu braço se mexeu!"
  },
  // =========================================================================
  // AMPLIAÇÃO — GRANDES MESTRES DA ARTE MUNDIAL (28 NOVAS OBRAS)
  // =========================================================================
  {
    id: "uni_dama_arminho",
    colecao: "Arte Universal",
    titulo: "Dama com Arminho",
    artista: "Leonardo da Vinci",
    ano: "c. 1489–1491",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["dama com arminho", "dama e o arminho", "arminho leonardo"],
    buscaImagem: "Lady with an Ermine Leonardo da Vinci",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Lady_with_an_Ermine_-_Leonardo_da_Vinci_%28adjusted_levels%29.jpg/960px-Lady_with_an_Ermine_-_Leonardo_da_Vinci_%28adjusted_levels%29.jpg",
    creditoImagem: "Leonardo da Vinci",
    observacaoInicial: "Olha essa moça segurando um bichinho branquinho bem fofinho! Pra onde será que os dois estão olhando juntos?",
    oQueVemos: "Uma jovem segurando um arminho branco nos braços, com a cabeça virada de ladinho como se tivesse acabado de ouvir um barulho curioso.",
    oQueConta: "Leonardo observava com muita atenção como os bichinhos e as pessoas se mexem — até as patinhas e o pelo do animal parecem macios e vivos!",
    curiosidade: "O arminho é um parente pequeno e branquinho da doninha, e Leonardo desenhou até os musculozinhos da mão da moça acariciando o bicho!",
    perguntaCandinho: "O que você imagina que chamou a atenção da moça e do arminho fora do quadro?",
    atividade: "Desenhe você segurando seu bichinho de estimação (ou um bichinho inventado!) olhando juntos para alguma surpresa!"
  },
  {
    id: "uni_homem_vitruviano",
    colecao: "Arte Universal",
    titulo: "Homem Vitruviano",
    artista: "Leonardo da Vinci",
    ano: "c. 1490",
    tecnica: "Desenho com tinta sobre papel",
    palavrasChave: ["homem vitruviano", "vitruviano", "leonardo vitruviano"],
    buscaImagem: "Vitruvian Man Leonardo da Vinci",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/960px-Da_Vinci_Vitruve_Luc_Viatour.jpg",
    creditoImagem: "Leonardo da Vinci",
    observacaoInicial: "Ué, esse desenho parece mostrar um boneco mexendo os braços e as pernas bem rápido dentro de formas geométricas! Quantas formas você enxerga?",
    oQueVemos: "Um desenho bem caprichado em papel clarinho mostrando uma pessoa com os braços e pernas em duas posições ao mesmo tempo, dentro de um círculo e de um quadrado.",
    oQueConta: "Leonardo gostava de misturar arte e matemática para descobrir como as medidas do corpo humano combinam com figuras geométricas!",
    curiosidade: "Ele até escrevia anotações secretas em volta do desenho de trás para frente, como um código que só dava para ler usando um espelho!",
    perguntaCandinho: "Se você abrir bem os braços como uma estrela, consegue encostar as pontas dos dedos num círculo imaginário ao seu redor?",
    atividade: "Desenhe um círculo e um quadrado juntos no papel e crie um robô ou super-herói encaixado bem certinho dentro deles!"
  },
  {
    id: "uni_virgem_santa_ana",
    colecao: "Arte Universal",
    titulo: "A Virgem e o Menino com Santa Ana",
    artista: "Leonardo da Vinci",
    ano: "c. 1503–1519",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["virgem e o menino com santa ana", "santa ana leonardo", "menino com santa ana"],
    buscaImagem: "The Virgin and Child with Saint Anne Leonardo da Vinci",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Sainte_Anne_Leonard.jpg/960px-Sainte_Anne_Leonard.jpg",
    creditoImagem: "Leonardo da Vinci",
    observacaoInicial: "Olha os olhares e os abraços nessa cena em família! Todo mundo está pertinho e ligado pelo carinho.",
    oQueVemos: "Uma avó (Santa Ana), uma mãe (Maria) e o menino Jesus brincando com um cordeirinho branco fofo diante de montanhas azuladas lá longe.",
    oQueConta: "Leonardo organizou os três personagens como um grande triângulo cheio de gestos doces para mostrar o cuidado e o amor entre gerações de uma família.",
    curiosidade: "Repare lá atrás: as montanhas ficam cada vez mais azuladas e clarinhas conforme vão ficando distantes — um truque de pintura para mostrar que a paisagem é imensa!",
    perguntaCandinho: "Como os abraços e os olhares desse quadro ajudam a sentir o carinho entre eles sem precisar falar nada?",
    atividade: "Desenhe três pessoas queridas (ou amigos) brincando com um bichinho em frente a montanhas bem longe!"
  },
  {
    id: "uni_david_michelangelo",
    colecao: "Arte Universal",
    titulo: "David (mármore)",
    artista: "Michelangelo",
    ano: "1501–1504",
    tecnica: "Escultura em mármore",
    palavrasChave: ["david michelangelo", "david de michelangelo", "david do michelangelo", "davi michelangelo", "davi de michelangelo", "david marmore", "david de marmore", "estatua david"],
    buscaImagem: "David Michelangelo sculpture",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/%27David%27_by_Michelangelo_Fir_JBU004.jpg/960px-%27David%27_by_Michelangelo_Fir_JBU004.jpg",
    creditoImagem: "Michelangelo Buonarroti",
    observacaoInicial: "Olha o tamanho dessa estátua de pedra branca e o olhar super concentrado dele! O que você acha que ele está pensando?",
    oQueVemos: "Uma escultura enorme de mármore branco mostrando o jovem David em pé, olhando firme para o lado como quem vai tomar uma atitude corajosa.",
    oQueConta: "Michelangelo esculpiu um bloco gigante de pedra branca até tirar tudo o que sobrava e revelar um personagem cheio de foco, equilíbrio e coragem.",
    curiosidade: "A estátua é gigante de verdade: tem mais de 5 metros de altura — quase tão alta quanto uma girafa adulta!",
    perguntaCandinho: "Quais detalhes do rosto e das mãos mostram que David está bem concentrado antes do grande desafio dele?",
    atividade: "Com massinha ou argila, tente modelar um personagem em uma pose bem corajosa e equilibrada!"
  },
  {
    id: "uni_pieta_michelangelo",
    colecao: "Arte Universal",
    titulo: "Pietà",
    artista: "Michelangelo",
    ano: "c. 1498–1499",
    tecnica: "Escultura em mármore",
    palavrasChave: ["pieta", "pietà", "pieta michelangelo"],
    buscaImagem: "Pieta Michelangelo Vatican",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pieta_de_Michelangelo_-_Vaticano.jpg/960px-Pieta_de_Michelangelo_-_Vaticano.jpg",
    creditoImagem: "Michelangelo Buonarroti",
    observacaoInicial: "Olhe para as dobras da roupa nessa pedra branca... parece até tecido macio de verdade, não parece?",
    oQueVemos: "Uma escultura de mármore super polido em que Maria acolhe Jesus nos braços com muita doçura, cercada por dobras suaves de pano.",
    oQueConta: "Michelangelo mostrou que mesmo uma pedra fria e dura pode virar uma cena cheia de abraço, ternura, cuidado e sentimento.",
    curiosidade: "Ele tinha apenas cerca de 24 anos quando terminou essa escultura, e poliu tanto o mármore que ele chega a brilhar com a luz!",
    perguntaCandinho: "Como você acha que um escultor faz uma pedra bem dura parecer um lençol cheio de dobras macias?",
    atividade: "Coloque um pano amassado em cima da mesa e tente desenhar as sombras das dobras dele com lápis!"
  },
  {
    id: "uni_juizo_final_michelangelo",
    colecao: "Arte Universal",
    titulo: "O Juízo Final",
    artista: "Michelangelo",
    ano: "1536–1541",
    tecnica: "Pintura na parede (afresco)",
    palavrasChave: ["juizo final", "o juizo final", "michelangelo juizo final"],
    buscaImagem: "The Last Judgment Michelangelo Sistine Chapel",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Last_Judgement_%28Michelangelo%29.jpg/960px-Last_Judgement_%28Michelangelo%29.jpg",
    creditoImagem: "Michelangelo Buonarroti",
    observacaoInicial: "Uau, quantos personagens num paredão azul gigante! Como seus olhos escolhem por onde começar a passear pela pintura?",
    oQueVemos: "Centenas de figuras flutuando e se movimentando em grupos sobre um fundo azul intenso em uma parede enorme da Capela Sistina.",
    oQueConta: "Michelangelo organizou dezenas de personagens em poses diferentes como se toda a parede estivesse girando em movimento.",
    curiosidade: "Para pintar lugares tão altos por anos seguidos, Michelangelo subia em andaimes altíssimos e pintava com tintas preparadas direto no reboco úmido da parede!",
    perguntaCandinho: "Se você pintasse uma parede inteira da sua escola com muitos personagens, o que eles estariam fazendo juntos?",
    atividade: "Desenhe uma grande cena num papel azul cheio de personagens voadores ou flutuando entre nuvens!"
  },
  {
    id: "uni_moises_michelangelo",
    colecao: "Arte Universal",
    titulo: "Moisés",
    artista: "Michelangelo",
    ano: "c. 1513–1515",
    tecnica: "Escultura em mármore",
    palavrasChave: ["moises michelangelo", "moises de michelangelo", "moises do michelangelo", "estatua moises", "moises marmore"],
    buscaImagem: "Moses Michelangelo Rome",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Michelangelo%27s_Moses_%28Rome%29.jpg/960px-Michelangelo%27s_Moses_%28Rome%29.jpg",
    creditoImagem: "Michelangelo Buonarroti",
    observacaoInicial: "Repara na barba comprida, nas mãos e na postura desse personagem sentado! Parece que ele está prestes a levantar!",
    oQueVemos: "Uma escultura grandiosa em mármore de Moisés sentado com uma longa barba ondulada, segurando tábuas de pedra e olhando firme para o lado.",
    oQueConta: "Michelangelo trabalhava cada detalhe dos braços e das dobras do manto para dar a impressão de força, sabedoria e movimento até quando a estátua está sentada.",
    curiosidade: "Conta uma história antiga que, ao terminar o Moisés tão perfeito, o próprio Michelangelo bateu o martelo de leve no joelho da estátua e brincou: 'Por que você não fala?!'",
    perguntaCandinho: "Que parte dessa escultura faz ela parecer tão cheia de energia mesmo estando sentada?",
    atividade: "Sente-se numa cadeira fazendo uma pose de estátua sábia e peça para alguém tentar adivinhar o que seu personagem está pensando!"
  },
  {
    id: "uni_escola_atenas",
    colecao: "Arte Universal",
    titulo: "A Escola de Atenas",
    artista: "Rafael Sanzio",
    ano: "c. 1509–1511",
    tecnica: "Pintura na parede (afresco)",
    palavrasChave: ["escola de atenas", "a escola de atenas", "rafael escola de atenas"],
    buscaImagem: "The School of Athens Raphael",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/960px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    creditoImagem: "Rafael Sanzio",
    observacaoInicial: "Que palácio enorme cheio de arcos e gente estudando junto! Olhe bem lá no meio: tem duas pessoas conversando enquanto uma aponta para o alto e a outra para o chão!",
    oQueVemos: "Um grande salão cheio de filósofos, cientistas e artistas antigos conversando, lendo livros, desenhando e medindo o mundo em grupinhos.",
    oQueConta: "Rafael juntou pensadores famosos da Antiguidade numa grande reunião imaginária para celebrar a alegria de aprender, perguntar e descobrir ideias novas!",
    curiosidade: "Rafael até desenhou a si mesmo escondidinho lá na direita usando uma boina escura, espiando quem olha o quadro!",
    perguntaCandinho: "Se você pudesse montar uma reunião mágica na escola convidando 3 pessoas ou personagens super sábios para conversar, quem você chamaria?",
    atividade: "Desenhe um salão gigante com vários arcos e coloque seus amigos conversando, lendo, desenhando e inventando coisas juntos!"
  },
  {
    id: "uni_madona_sistina",
    colecao: "Arte Universal",
    titulo: "Madona Sistina",
    artista: "Rafael Sanzio",
    ano: "c. 1512–1513",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["madona sistina", "rafael madona sistina", "anjinhos rafael"],
    buscaImagem: "Sistine Madonna Raphael",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/RAFAEL_-_Madonna_Sixtina_%28Gem%C3%A4ldegalerie_Alter_Meister%2C_Dresden%2C_1513-14._%C3%93leo_sobre_lienzo%2C_265_x_196_cm%29.jpg/960px-RAFAEL_-_Madonna_Sixtina_%28Gem%C3%A4ldegalerie_Alter_Meister%2C_Dresden%2C_1513-14._%C3%93leo_sobre_lienzo%2C_265_x_196_cm%29.jpg",
    creditoImagem: "Rafael Sanzio",
    observacaoInicial: "Olha lá embaixo na pontinha do quadro! Dois anjinhos apoiaram o queixo na mão olhando para cima com cara de curiosos!",
    oQueVemos: "Cortinas verdes abertas dos dois lados como um palco de teatro revelando Maria com o menino Jesus nas nuvens, cercados por personagens e dois anjinhos lá embaixo.",
    oQueConta: "Rafael usou cortinas pintadas nos cantos para fazer quem olha o quadro sentir que acabou de abrir uma janela mágica para o céu.",
    curiosidade: "Os dois anjinhos pensativos lá de baixo ficaram tão populares que muita gente conhece eles em cadernos, cartões e camisetas até sem saber de onde vieram!",
    perguntaCandinho: "Qual pedacinho desse quadro chamou seu olhar primeiro: as cortinas, o centro ou os anjinhos lá embaixo?",
    atividade: "Desenhe duas cortinas abertas nas laterais do seu papel e coloque lá no meio a cena mais incrível que você imaginar!"
  },
  {
    id: "uni_madona_pintassilgo",
    colecao: "Arte Universal",
    titulo: "Madona do Pintassilgo",
    artista: "Rafael Sanzio",
    ano: "c. 1505–1506",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["madona do pintassilgo", "pintassilgo rafael", "madonna del cardellino"],
    buscaImagem: "Madonna del Cardellino Raphael",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Raffaello_Sanzio_-_Madonna_del_Cardellino_-_Google_Art_Project.jpg/960px-Raffaello_Sanzio_-_Madonna_del_Cardellino_-_Google_Art_Project.jpg",
    creditoImagem: "Rafael Sanzio",
    observacaoInicial: "Olhe bem para as mãos das crianças no meio da paisagem! Tem um passarinho bem pequenininho escondido ali!",
    oQueVemos: "Maria sentada num campo tranquilo lendo um livro, enquanto duas crianças brincam juntas segurando com delicadeza um pequeno passarinho pintassilgo.",
    oQueConta: "Rafael gostava de pintar cenas ao ar livre cheias de calma e harmonia, colocando pequenos animais e gestos suaves para ajudar a contar histórias.",
    curiosidade: "Antigamente essa pintura sofreu um acidente e quebrou em vários pedaços, mas restauradores cuidadosos colaram e recuperaram tudo como um quebra-cabeça gigante!",
    perguntaCandinho: "Como um bichinho bem pequeno num desenho consegue virar o segredo principal da cena?",
    atividade: "Faça um desenho de um passeio ao ar livre e esconda um passarinho ou joaninha bem fofinha no meio da cena para alguém procurar!"
  },
  {
    id: "uni_madona_prado",
    colecao: "Arte Universal",
    titulo: "Madona no Prado",
    artista: "Rafael Sanzio",
    ano: "c. 1505–1506",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["madona no prado", "madonna del prato", "madonna of the meadow"],
    buscaImagem: "Madonna of the Meadow Raphael",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Raphael_-_Madonna_in_the_Meadow_-_Google_Art_Project.jpg/960px-Raphael_-_Madonna_in_the_Meadow_-_Google_Art_Project.jpg",
    creditoImagem: "Rafael Sanzio",
    observacaoInicial: "Repara no manto vermelho e azul e no jeitinho calmo do campo atrás! Essa pintura passa uma sensação de paz, né?",
    oQueVemos: "Maria sentada sobre a grama verdinha observando duas crianças brincarem juntinhas, com um lago calmo e montanhas suaves ao fundo.",
    oQueConta: "Rafael organizou os três personagens formando um triângulo bem equilibrado, o que deixa a pintura super tranquila e gostosa de olhar.",
    curiosidade: "Pintores do Renascimento adoravam organizar cenas em forma de triângulo ou pirâmide porque nossos olhos acham essa forma muito estável e harmoniosa!",
    perguntaCandinho: "Quais cores e elementos da natureza nessa pintura fazem o lugar parecer bem calmo e tranquilo?",
    atividade: "Desenhe uma cena tranquila no parque ou campo organizando os personagens em forma de triângulo!"
  },
  {
    id: "uni_baldassare_castiglione",
    colecao: "Arte Universal",
    titulo: "Retrato de Baldassare Castiglione",
    artista: "Rafael Sanzio",
    ano: "c. 1514–1515",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["baldassare castiglione", "retrato castiglione", "castiglione rafael"],
    buscaImagem: "Portrait of Baldassare Castiglione Raphael",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Baldassare_Castiglione%2C_by_Raffaello_Sanzio%2C_from_C2RMF_retouched.jpg/960px-Baldassare_Castiglione%2C_by_Raffaello_Sanzio%2C_from_C2RMF_retouched.jpg",
    creditoImagem: "Rafael Sanzio",
    observacaoInicial: "Olha para os olhos claros e para o chapéu fofinho desse senhor! Parece que ele está prestes a conversar com a gente com educação, né?",
    oQueVemos: "Um retrato bem próximo de um homem vestindo casaco cinza macio e chapéu escuro, olhando diretamente com calma e simpatia para quem observa o quadro.",
    oQueConta: "Sem precisar de objetos ou castelos atrás, Rafael usou só o olhar tranquilo e os tons suaves da roupa para mostrar a personalidade gentil do amigo dele.",
    curiosidade: "Baldassare era muito amigo do pintor Rafael e escreveu um livro famoso contando histórias daquela época!",
    perguntaCandinho: "O que o jeitinho do olhar e o meio sorriso desse homem fazem você imaginar sobre como ele era?",
    atividade: "Faça um retrato de alguém que você admira usando cores suaves e mostrando pelo olhar como essa pessoa é gentil!"
  },
  {
    id: "uni_david_donatello",
    colecao: "Arte Universal",
    titulo: "David (bronze)",
    artista: "Donatello",
    ano: "c. 1440",
    tecnica: "Escultura em bronze",
    palavrasChave: ["david donatello", "david de donatello", "david do donatello", "davi donatello", "davi de donatello", "david bronze", "david de bronze", "donatello david"],
    buscaImagem: "David Donatello bronze sculpture",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Donatello%2C_David%2C_bronze%2C_1435-40%2C_Florence%2C_Bargello%2C_detail.jpg/960px-Donatello%2C_David%2C_bronze%2C_1435-40%2C_Florence%2C_Bargello%2C_detail.jpg",
    creditoImagem: "Donatello",
    observacaoInicial: "Olha esse chapéu de palha ou metal enfeitado com folhas em cima da cabeça dessa estátua de bronze brilhante!",
    oQueVemos: "Uma estátua de bronze escuro e brilhante do jovem pastor David usando um chapéu cheio de folhas e botinhas, apoiado tranquilo depois de vencer um gigante.",
    oQueConta: "Diferente do David de mármore que está se preparando antes da luta, Donatello esculpiu um David mais jovem e sereno depois que tudo já deu certo!",
    curiosidade: "Essa foi uma das primeiras grandes esculturas feitas em bronze para ficar em pé sozinha e poder ser admirada por todos os lados!",
    perguntaCandinho: "Como a pose tranquila de mão na cintura ajuda a mostrar que o personagem está confiante?",
    atividade: "Desenhe um chapéu bem estiloso e criativo para um personagem heroico inventado por você!"
  },
  {
    id: "uni_sao_jorge_donatello",
    colecao: "Arte Universal",
    titulo: "São Jorge",
    artista: "Donatello",
    ano: "c. 1415–1417",
    tecnica: "Escultura em mármore",
    palavrasChave: ["sao jorge donatello", "sao jorge de donatello", "sao jorge do donatello", "estatua sao jorge", "saint george donatello"],
    buscaImagem: "Saint George Donatello",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/St._Georg%2C_Donatello%2C_1416-17%2C_Bargello_Florenz-01.jpg/960px-St._Georg%2C_Donatello%2C_1416-17%2C_Bargello_Florenz-01.jpg",
    creditoImagem: "Donatello",
    observacaoInicial: "Repare no escudo grande na frente e nos olhos bem atentos desse cavaleiro de pedra! Parece até que ele vai dar um passo!",
    oQueVemos: "Uma estátua de mármore de São Jorge vestindo armadura, segurando um escudo grande apoiado no chão e olhando firme para a frente.",
    oQueConta: "Donatello quis fazer uma estátua que não parecesse durona feito boneco parado, e sim alerta como um guardião pronto para proteger os amigos.",
    curiosidade: "Na base embaixo da estátua, Donatello ainda esculpiu uma cena pequenininha em pedra contando a história famosa de São Jorge enfrentando um dragão!",
    perguntaCandinho: "O que faz essa estátua parada parecer que está alerta e pronta para se mexer?",
    atividade: "Desenhe um escudo super criativo decorado com símbolos que representem coragem, amizade e proteção!"
  },
  {
    id: "uni_gattamelata_donatello",
    colecao: "Arte Universal",
    titulo: "Monumento equestre a Gattamelata",
    artista: "Donatello",
    ano: "c. 1447–1453",
    tecnica: "Escultura em bronze",
    palavrasChave: ["gattamelata", "monumento equestre", "cavalo donatello"],
    buscaImagem: "Equestrian statue of Gattamelata Donatello",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Statue_of_Gattamelata_by_Donatello_-_Padua_2016_%282%29.jpg/960px-Statue_of_Gattamelata_by_Donatello_-_Padua_2016_%282%29.jpg",
    creditoImagem: "Donatello",
    observacaoInicial: "Olha essa estátua enorme de bronze bem no meio de uma praça aberta! Repare na pata do cavalo apoiada numa bolinha!",
    oQueVemos: "Uma grande escultura de bronze mostrando um comandante montado em um cavalo forte, com uma das patas dianteiras apoiada sobre uma esfera.",
    oQueConta: "Donatello criou essa escultura gigantesca para ficar ao ar livre numa praça da Itália, inspirada nas antigas estátuas romanas a cavalo.",
    curiosidade: "Sabe por que o cavalo tem uma bola debaixo da pata levantada? Ela ajuda a equilibrar o peso gigante do bronze para a estátua ficar bem firme!",
    perguntaCandinho: "O que muda quando a gente vê uma escultura gigante numa praça da cidade em vez de dentro de um museu?",
    atividade: "Desenhe uma estátua divertida que você gostaria de colocar no meio da praça do seu bairro!"
  },
  {
    id: "uni_madalena_donatello",
    colecao: "Arte Universal",
    titulo: "Madalena Penitente",
    artista: "Donatello",
    ano: "c. 1453–1455",
    tecnica: "Escultura em madeira",
    palavrasChave: ["madalena penitente", "donatello madalena", "penitent magdalene"],
    buscaImagem: "Penitent Magdalene Donatello",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Donatello%2C_maria_maddalena_02.JPG/960px-Donatello%2C_maria_maddalena_02.JPG",
    creditoImagem: "Donatello",
    observacaoInicial: "Essa escultura não é de mármore liso nem de bronze brilhante — ela foi talhada em madeira! Veja a textura cheia de linhas!",
    oQueVemos: "Uma escultura feita de madeira entalhada mostrando uma figura com cabelos muito compridos, textura marcada e expressão cheia de sentimento.",
    oQueConta: "Donatello mostrou que a arte não precisa deixar tudo lisinho e igual: usar madeira entalhada ajuda a passar verdade, humildade e emoção profunda.",
    curiosidade: "Quando a madeira recebe luz de lado, cada risquinho feito pelo cinzel cria sombras que deixam o rosto ainda mais expressivo!",
    perguntaCandinho: "Qual você acha mais legal: fazer uma obra bem lisinha ou cheia de texturas que parecem tronco de árvore?",
    atividade: "Pegue uma folha de papel, coloque por cima de uma folha de árvore ou madeira e passe o giz de cera deitado para capturar a textura!"
  },
  {
    id: "uni_banquete_herodes_donatello",
    colecao: "Arte Universal",
    titulo: "O Banquete de Herodes",
    artista: "Donatello",
    ano: "c. 1423–1427",
    tecnica: "Relevo em bronze",
    palavrasChave: ["banquete de herodes", "o banquete de herodes", "donatello relevo"],
    buscaImagem: "The Feast of Herod Donatello",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Baptismal_font_of_the_Siena_Baptistry_la-test_battista_presenta.jpg/960px-Baptismal_font_of_the_Siena_Baptistry_la-test_battista_presenta.jpg",
    creditoImagem: "Donatello",
    observacaoInicial: "Parece uma plaquinha de metal, mas olha quanta profundidade tem lá dentro — tem até salas lá atrás com gente tocando música!",
    oQueVemos: "Uma placa esculpida em relevo de bronze com vários arcos enfileirados que vão ficando menores lá no fundo, mostrando personagens na frente e músicos lá longe.",
    oQueConta: "Donatello inventou um jeito esperto de dar sensação de espaço longe dentro de um relevo bem rasinho no metal, como se a placa virasse um corredor fundo!",
    curiosidade: "Na frente os relevos saltam mais para fora da placa e lá atrás são quase risquinhos fininhos — assim o cérebro enxerga profundidade como numa pintura!",
    perguntaCandinho: "Como você consegue fazer uma coisa num desenho parecer bem pertinho e outra lá bem longe?",
    atividade: "Desenhe uma rua ou corredor de portas diminuindo de tamanho lá para o fundo, com alguém bem grande na frente e alguém pequenininho atrás!"
  },
  {
    id: "uni_impressao_nascer_sol",
    colecao: "Arte Universal",
    titulo: "Impressão, Nascer do Sol",
    artista: "Claude Monet",
    ano: "1872",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["impressao nascer do sol", "nascer do sol monet", "impression sunrise"],
    buscaImagem: "Impression Sunrise Claude Monet",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Monet_-_Impression%2C_Sunrise.jpg/960px-Monet_-_Impression%2C_Sunrise.jpg",
    creditoImagem: "Claude Monet (1872)",
    observacaoInicial: "Olha essa bolinha laranja brilhando no meio da névoa azulzinha da manhã! E repara nos tracinhos na água...",
    oQueVemos: "Um porto calmo de manhãzinha cheio de névoa azul-acinzentada, barquinhos escuros desenhados com poucos traços e um sol laranja refletido na água.",
    oQueConta: "Monet pintou rápido ao ar livre para guardar a sensação daquele minutinho mágico do amanhecer antes da luz mudar!",
    curiosidade: "Foi por causa do título desse quadro ('Impressão, Nascer do Sol') que esse jeito livre de pintar ganhou o nome famoso de Impressionismo!",
    perguntaCandinho: "Se você fechar os olhos e tentar lembrar do pôr do sol ou do amanhecer, que duas cores vêm mais rápido à sua cabeça?",
    atividade: "Pinte um amanhecer usando pinceladas curtinhas ou risquinhos de giz sem fazer contornos pretos!"
  },
  {
    id: "uni_nenufares_monet",
    colecao: "Arte Universal",
    titulo: "Nenúfares (série)",
    artista: "Claude Monet",
    ano: "1890–1920",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["nenufares monet", "nenufares de monet", "nenufares do monet", "serie nenufares", "water lilies monet"],
    buscaImagem: "Water Lilies Claude Monet",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/960px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
    creditoImagem: "Claude Monet",
    observacaoInicial: "Onde termina a água do lago e onde começa o reflexo das nuvens e das flores?! Parece um tapete mágico flutuante!",
    oQueVemos: "Um lago gigante cheio de folhas redondas e flores aquáticas coloridas misturadas com reflexos do céu, das nuvens e das árvores.",
    oQueConta: "Monet pintou dezenas de quadros enormes do jardim aquático dele para mostrar que até um pedacinho de lago pode ter um universo inteiro de cores.",
    curiosidade: "Algumas telas de Nenúfares são tão enormes que cobrem paredes inteiras curvadas em museus, para a gente se sentir mergulhado dentro do lago!",
    perguntaCandinho: "Que cores escondidas você já reparou dentro de uma poça d'água ou piscina quando bate sol e nuvem?",
    atividade: "Faça um desenho bem colorido só com flores flutuantes e manchas de reflexos de nuvens na água!"
  },
  {
    id: "uni_montes_feno_monet",
    colecao: "Arte Universal",
    titulo: "Montes de Feno (série)",
    artista: "Claude Monet",
    ano: "1890–1891",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["montes de feno", "montes de feno monet", "haystacks monet"],
    buscaImagem: "Haystacks Claude Monet",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg/960px-Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg",
    creditoImagem: "Claude Monet (Art Institute of Chicago)",
    observacaoInicial: "Sabia que Monet pintou o MESMO montinho de palha mais de vinte vezes?! Por que será que cada quadro ficou de uma cor totalmente diferente?",
    oQueVemos: "Grandes montes dourados e rosados de feno em um campo aberto, banhados por sombras azuladas e luz quente do sol.",
    oQueConta: "O pintor queria provar que nada tem uma cor só parada: de manhã o feno parecia dourado, à tarde ficava alaranjado e no frio ganhava tons de azul e roxo!",
    curiosidade: "Ele carregava vários quadros diferentes ao mesmo tempo para o campo e trocava de tela rápido toda vez que o sol andava no céu!",
    perguntaCandinho: "Você já reparou que a parede branca do seu quarto muda de cor quando acende a luz ou fecha a cortina?",
    atividade: "Escolha um brinquedo simples e desenhe ele duas vezes: uma vez com cores quentes de sol e outra com cores frias de noite!"
  },
  {
    id: "uni_catedral_rouen_monet",
    colecao: "Arte Universal",
    titulo: "Catedral de Rouen (série)",
    artista: "Claude Monet",
    ano: "1892–1894",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["catedral de rouen", "catedral monet", "rouen cathedral monet"],
    buscaImagem: "Rouen Cathedral Claude Monet",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/RouenCathedral_Monet_1894.jpg/960px-RouenCathedral_Monet_1894.jpg",
    creditoImagem: "Claude Monet (1894)",
    observacaoInicial: "A parede dessa igreja parece feita de algodão doce colorido ou pedrinhas brilhantes de tinta! O que a luz do dia fez na pedra?",
    oQueVemos: "A fachada altíssima e cheia de torres e janelas da Catedral de Rouen pintada com pinceladas grossas em tons de azul, amarelo, creme e sombra.",
    oQueConta: "Monet olhou para a mesma parede de pedra gigante de manhã, ao meio-dia e no pôr do sol para mostrar como a luz transforma até um prédio bem pesado!",
    curiosidade: "Ele pintou mais de 30 versões diferentes da mesma fachada da catedral da janela de um quartinho bem em frente!",
    perguntaCandinho: "Se você pintasse a frente da sua escola de manhã bem cedinho e depois no fim da tarde, qual cor usaria mais em cada hora?",
    atividade: "Desenhe a frente de uma casa ou escola bem grandona usando só pontinhos e risquinhos coloridos no lugar de linhas retas!"
  },
  {
    id: "uni_quarto_arles_vangogh",
    colecao: "Arte Universal",
    titulo: "O Quarto em Arles",
    artista: "Vincent van Gogh",
    ano: "1888",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["quarto em arles", "o quarto em arles", "quarto van gogh"],
    buscaImagem: "Bedroom in Arles Vincent van Gogh",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Vincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg/960px-Vincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg",
    creditoImagem: "Vincent van Gogh (1888)",
    observacaoInicial: "Olha esse quartinho bem colorido! Tem cama amarela, paredes azuis, cadeiras e quadros na parede... O que você acha mais aconchegante nele?",
    oQueVemos: "Um quarto simples visto de frente com cama de madeira amarela e cobertor vermelho vivo, paredes azul-claras, duas cadeiras, janela e quadrinhos pendurados.",
    oQueConta: "Van Gogh pintou seu próprio quarto na Casa Amarela usando cores fortes e alegres porque queria que o quadro passasse descanso e acolhimento.",
    curiosidade: "Ele gostou tanto dessa pintura que pintou três versões diferentes do mesmo quarto! E repare nas linhas da parede: elas parecem um pouquinho tortinhas de propósito!",
    perguntaCandinho: "Se você pintasse o seu quarto com cores bem fortes para mostrar como se sente nele, que cores escolheria?",
    atividade: "Desenhe o seu quarto (ou um quarto dos sonhos!) com as suas cores favoritas e dois quadros inventados na parede!"
  },
  {
    id: "uni_comedores_batatas_vangogh",
    colecao: "Arte Universal",
    titulo: "Os Comedores de Batatas",
    artista: "Vincent van Gogh",
    ano: "1885",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["comedores de batatas", "os comedores de batatas", "van gogh batatas"],
    buscaImagem: "The Potato Eaters Vincent van Gogh",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/De_aardappeleters_-_s0005V1962_-_Van_Gogh_Museum.jpg/960px-De_aardappeleters_-_s0005V1962_-_Van_Gogh_Museum.jpg",
    creditoImagem: "Vincent van Gogh (1885)",
    observacaoInicial: "Uau, esse quadro do Van Gogh quase não tem amarelo nem azul claro — é todo escurinho, iluminado só por uma lâmpada em cima da mesa!",
    oQueVemos: "Cinco pessoas de uma família trabalhadora sentadas bem juntinhas ao redor de uma mesa simples dividindo batatas quentes e café sob a luz de um lampião.",
    oQueConta: "Antes de fazer pinturas super coloridas, Van Gogh pintou com tons de terra para mostrar o valor de quem trabalha duro no campo e compartilha a comida em família.",
    curiosidade: "Ele fez dezenas de desenhos só das mãos e dos rostos antes de pintar o quadro final, porque queria mostrar carinho e respeito por cada trabalhador!",
    perguntaCandinho: "Onde está a luz mais forte dessa cena e o que ela ilumina bem no meio da família?",
    atividade: "Desenhe sua família ou amigos reunidos à mesa iluminados por uma única luminária bem quentinha no meio!"
  },
  {
    id: "uni_campo_trigo_corvos_vangogh",
    colecao: "Arte Universal",
    titulo: "Campo de Trigo com Corvos",
    artista: "Vincent van Gogh",
    ano: "1890",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["campo de trigo com corvos", "campo de trigo van gogh", "corvos van gogh"],
    buscaImagem: "Wheatfield with Crows Vincent van Gogh",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Korenveld_met_kraaien_-_s0149V1962_-_Van_Gogh_Museum.jpg/960px-Korenveld_met_kraaien_-_s0149V1962_-_Van_Gogh_Museum.jpg",
    creditoImagem: "Vincent van Gogh (1890)",
    observacaoInicial: "Olha esses três caminhos de terra atravessando o campo amarelo gigante e os passarinhos pretos voando sobre o azul forte!",
    oQueVemos: "Um mar de trigo amarelo balançando ao vento com três caminhos vermelhos e verdes que se separam, pássaros escuros voando e um céu azul bem fundo.",
    oQueConta: "As pinceladas curtas e cheias de energia fazem nossos olhos passearem rápido pelos caminhos e sentirem o vento passando pelo campo todo.",
    curiosidade: "Você pode ouvir o som do vento só de olhar? Cada tracinho de amarelo parece uma plantinha de trigo se mexendo junto!",
    perguntaCandinho: "Para qual dos três caminhos do quadro você iria caminhar primeiro e o que imagina encontrar depois da curva?",
    atividade: "Desenhe um campo bem grandão cheio de tracinhos coloridos balançando com o vento e passarinhos voando no céu!"
  },
  {
    id: "uni_demoiselles_avignon",
    colecao: "Arte Universal",
    titulo: "Les Demoiselles d’Avignon",
    artista: "Pablo Picasso",
    ano: "1907",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["demoiselles d avignon", "les demoiselles", "picasso avignon"],
    buscaImagem: "Les Demoiselles d Avignon Pablo Picasso",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/4/4c/Les_Demoiselles_d%27Avignon.jpg/960px-Les_Demoiselles_d%27Avignon.jpg",
    creditoImagem: "Pablo Picasso (1907)",
    observacaoInicial: "Olha os rostos e os ângulos bem pontudos! Parece que Picasso montou as pessoas usando pedacinhos geométricos e máscaras diferentes!",
    oQueVemos: "Cinco personagens desenhados com formas angulosas, triângulos, losangos e rostos estilizados inspirados em esculturas antigas e máscaras africanas.",
    oQueConta: "Picasso mostrou que uma pintura não precisa imitar uma fotografia certinha: podemos desmontar e remontar formas para criar um jeito novo de olhar!",
    curiosidade: "Essa obra mudou tanto a arte que ajudou a começar o Cubismo — e até hoje artistas e ilustradores de desenhos animados brincam com rostos geométricos assim!",
    perguntaCandinho: "Como seria desenhar um rosto mostrando os olhos de frente e o nariz de lado tudo ao mesmo tempo?",
    atividade: "Recorte pedaços de papel colorido em triângulos e quadrados e monte um rosto super divertido estilo quebra-cabeça!"
  },
  {
    id: "uni_velho_guitarrista",
    colecao: "Arte Universal",
    titulo: "O Velho Guitarrista",
    artista: "Pablo Picasso",
    ano: "1903–1904",
    tecnica: "Tinta a óleo sobre madeira",
    palavrasChave: ["velho guitarrista", "o velho guitarrista", "fase azul picasso"],
    buscaImagem: "The Old Guitarist Pablo Picasso",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/b/bc/Old_guitarist_chicago.jpg/960px-Old_guitarist_chicago.jpg",
    creditoImagem: "Pablo Picasso (1903–1904)",
    observacaoInicial: "Quase o quadro inteirinho é pintado de azul — menos o violão marronzinho bem no meio! Por que será que só o violão mudou de cor?",
    oQueVemos: "Um senhor magrinho e curvado tocando um violão marrom, enquanto suas roupas, pele e o fundo inteiro estão mergulhados em vários tons de azul.",
    oQueConta: "Picasso passou por um tempo em que usava muito a cor azul para criar quadros quietinhos e cheios de sentimento — era a famosa Fase Azul dele!",
    curiosidade: "Mesmo com tantos tons frios de azul ao redor, o violão marrom quentinho lembra que a música traz companhia e esperança!",
    perguntaCandinho: "Quando você quer desenhar um momento bem calminho ou silencioso, qual cor escolheria para pintar tudo?",
    atividade: "Escolha UMA única cor (azul, verde ou roxo) e tente desenhar um músico tocando um instrumento só usando tons clarinhos e escuros dessa cor!"
  },
  {
    id: "uni_menina_espelho",
    colecao: "Arte Universal",
    titulo: "Menina diante do Espelho",
    artista: "Pablo Picasso",
    ano: "1932",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["menina diante do espelho", "garota diante do espelho", "girl before a mirror"],
    buscaImagem: "Girl before a Mirror Pablo Picasso",
    imagemUrl: "https://upload.wikimedia.org/wikipedia/en/6/60/GirlBeforeAMirror.jpg",
    creditoImagem: "Pablo Picasso (1932)",
    observacaoInicial: "Olha para os dois lados dessa imagem: a menina olha no espelho, mas o reflexo do outro lado é todo diferente e cheio de cores!",
    oQueVemos: "Uma moça colorida observando a si mesma diante de um espelho oval, onde o reflexo aparece com formas curvas e cores novas em frente a um papel de parede estampado.",
    oQueConta: "Picasso brincou com a ideia de que quando nos olhamos no espelho não vemos só o rosto de fora — vemos também nossos sonhos, imaginação e sentimentos de dentro!",
    curiosidade: "Olhe bem para o rosto da menina: metade é clarinho de frente e a outra metade está de lado e toda colorida ao mesmo tempo!",
    perguntaCandinho: "Se um espelho mágico mostrasse como você está se sentindo por dentro hoje, que cores e formas apareceriam nele?",
    atividade: "Desenhe uma moldura de espelho no meio da folha: de um lado desenhe você e do outro desenhe um reflexo mágico cheio de cores e estrelas!"
  },
  {
    id: "uni_tres_musicos",
    colecao: "Arte Universal",
    titulo: "Três Músicos",
    artista: "Pablo Picasso",
    ano: "1921",
    tecnica: "Tinta a óleo sobre tela",
    palavrasChave: ["tres musicos", "três músicos", "three musicians picasso"],
    buscaImagem: "Three Musicians Pablo Picasso 1921",
    imagemUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d1/Picasso_three_musicians_moma_2006.jpg/960px-Picasso_three_musicians_moma_2006.jpg",
    creditoImagem: "Pablo Picasso (1921)",
    observacaoInicial: "Parece uma colagem de papel colorido gigante! Quantos instrumentos musicais e até um cachorrinho escondido você consegue achar?",
    oQueVemos: "Três músicos fantasiados (um com clarinete, outro com violão e outro segurando partituras musicais) montados como formas geométricas coloridas de quebra-cabeça, com um cachorrinho embaixo da mesa!",
    oQueConta: "Mesmo usando tinta a óleo, Picasso imitou pedaços de papel recortado para mostrar uma banda divertida cheia de ritmo e formas geométricas!",
    curiosidade: "Tem um cachorrinho escondido bem embaixo das pernas deles — quase ninguém percebe na primeira olhada! Você achou o rabo dele lá na esquerda?",
    perguntaCandinho: "Quais formas geométricas (triângulos, quadrados, retângulos) você achou nos chapéus e nas roupas dos músicos?",
    atividade: "Desenhe uma banda musical super animada montando os músicos e os instrumentos só com quadrados, triângulos e círculos!"
  }
];

function normalizarObra(texto: string): string {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function encontrarObraNaBiblioteca(
  mensagem: string,
  obraId?: string | null
): ObraBiblioteca | null {
  if (obraId) {
    const porId = BIBLIOTECA_OBRAS_CANDINHO.find((o) => o.id === obraId);
    if (porId) return porId;
  }

  const normMsg = normalizarObra(mensagem);
  if (!normMsg) return null;

  // Evita falsos positivos com frases muito curtas/genéricas como "mulher" ou "samba" sozinhas fora de contexto de obra
  const pediuLeituraOuObra = /\b(ler|leia|leitura|obra|quadro|pintura|mostra|mostre|explica|explique|detetive|analis\w*|colecao)\b/.test(normMsg);

  let melhorObra: ObraBiblioteca | null = null;
  let melhorPontuacao = 0;

  for (const obra of BIBLIOTECA_OBRAS_CANDINHO) {
    const normTitulo = normalizarObra(obra.titulo);
    const normTituloBase = normalizarObra(obra.titulo.replace(/\([^)]*\)/g, " "));
    const normArtista = normalizarObra(obra.artista);
    const sobrenomeArtista = normArtista.split(" ").filter((p) => p.length >= 4).slice(-1)[0] || "";

    // Correspondência direta pelo título completo (ex: "abaporu", "a noite estrelada", "parede da memoria")
    if (normTitulo.length >= 6 && normMsg.includes(normTitulo)) {
      const score = normTitulo.length + 30;
      if (score > melhorPontuacao) {
        melhorPontuacao = score;
        melhorObra = obra;
      }
      continue;
    }

    // Correspondência pelo título base (sem parênteses) + nome/sobrenome do artista (ex: "David de Michelangelo", "Nenúfares de Monet")
    if (
      normTituloBase.length >= 5 &&
      new RegExp(`(?:^|\\s)${normTituloBase}(?:$|\\s)`).test(normMsg) &&
      ((normArtista.length >= 5 && normMsg.includes(normArtista)) ||
        (sobrenomeArtista.length >= 5 && new RegExp(`(?:^|\\s)${sobrenomeArtista}(?:$|\\s)`).test(normMsg)))
    ) {
      const score = normTituloBase.length + 32;
      if (score > melhorPontuacao) {
        melhorPontuacao = score;
        melhorObra = obra;
      }
      continue;
    }

    // Correspondência por palavras-chave dedicadas
    for (const kw of obra.palavrasChave) {
      const nKw = normalizarObra(kw);
      if (!nKw) continue;
      // Palavras muito curtas ou ambíguas exigem contexto de obra ou match exato mais forte
      if ((nKw === "mulher" || nKw === "etnias" || nKw === "samba") && !pediuLeituraOuObra) {
        continue;
      }
      const regex = new RegExp(`(?:^|\\s)${nKw}(?:$|\\s)`);
      if (regex.test(normMsg) || (nKw.length >= 8 && normMsg.includes(nKw))) {
        const score = nKw.length + 20;
        if (score > melhorPontuacao) {
          melhorPontuacao = score;
          melhorObra = obra;
        }
      }
    }

    // Correspondência pelo nome do artista quando acompanhado de intenção de leitura de obra
    if (pediuLeituraOuObra && normArtista.length >= 6 && normMsg.includes(normArtista)) {
      const score = normArtista.length + 10;
      if (score > melhorPontuacao) {
        melhorPontuacao = score;
        melhorObra = obra;
      }
    }
  }

  return melhorObra;
}

export function formatarGuiaObraParaPrompt(obra: ObraBiblioteca): string {
  const linhas = [
    `OBRA SELECIONADA PARA LEITURA COM A CRIANÇA:`,
    `- Título: ${obra.titulo}`,
    `- Artista: ${obra.artista} (${obra.ano}) — Coleção: ${obra.colecao}`,
    `- Técnica / Linguagem: ${obra.tecnica}`,
    `- Convite inicial: ${obra.observacaoInicial}`,
    `- O que vemos na cena: ${obra.oQueVemos}`,
    `- O que a obra conta: ${obra.oQueConta}`,
    `- Curiosidade legal: ${obra.curiosidade}`,
    `- Pergunta para conversar: ${obra.perguntaCandinho}`,
    `- Ideia de atividade criativa: ${obra.atividade}`
  ];
  if (obra.avisoAcervo) {
    linhas.push(`- Cuidado importante de veracidade: ${obra.avisoAcervo}`);
  }
  return linhas.join("\n");
}

const ABERTURAS_LEITURA_OBRA: Array<(titulo: string, artista: string, ano: string) => string> = [
  (t, a, n) => `Observe comigo **${t}**, de **${a}** (${n})! 👀🎨`,
  (t, a, n) => `Observe com atenção **${t}**, de **${a}** (${n})! 🔍✨`,
  (t, a, n) => `Vamos decifrar os segredos de **${t}**, de **${a}** (${n})! 🧩🎨`,
  (t, a, n) => `Que demais! Vamos explorar **${t}**, de **${a}** (${n})! 🎨🔍`,
  (t, a, n) => `Vejamos o que **${a}** criou em **${t}** (${n})! 🌟🖼️`,
  (t, a, n) => `Vamos pensar sobre a obra **${t}**, de **${a}** (${n})! 💭🎨`,
  (t, a, n) => `Descubra comigo **${t}**, de **${a}** (${n})! ✨🔎`,
  (t, a, n) => `Aprecie essa leitura de **${t}**, de **${a}** (${n})! 📖🎨`,
  (t, a, n) => `O que **${t}**, de **${a}** (${n}), nos conta? 🗣️🖼️`,
  (t, a, n) => `Que viagem! Chegamos diante de **${t}**, de **${a}** (${n})! 🚀🎨`,
  (t, a, n) => `Prepare a lupa de detetive para **${t}**, de **${a}** (${n})! 🕵️✨`,
  (t, a, n) => `Repare nos detalhes de **${t}**, de **${a}** (${n})! 🔎🌈`,
  (t, a, n) => `Olha só que achado: **${t}**, de **${a}** (${n})! 🤩🖼️`,
  (t, a, n) => `Que tal mergulhar em **${t}**, de **${a}** (${n})? 🌊🎨`,
  (t, a, n) => `Vamos espiar de pertinho **${t}**, de **${a}** (${n})! 👀✨`,
  (t, a, n) => `Hora de abrir a imaginação com **${t}**, de **${a}** (${n})! 🪄🎨`,
  (t, a, n) => `Convido seus olhos para passear por **${t}**, de **${a}** (${n})! 🖼️🌿`,
  (t, a, n) => `Cada detalhe guarda uma pista em **${t}**, de **${a}** (${n})! 🧭🎨`,
  (t, a, n) => `Vamos desvendar a história por trás de **${t}**, de **${a}** (${n})! 📜✨`,
  (t, a, n) => `Dê uma boa olhada em **${t}**, de **${a}** (${n})! 🌟👀`,
  (t, a, n) => `Que obra curiosa! Conheça **${t}**, de **${a}** (${n})! 🎭🔎`,
  (t, a, n) => `Entre comigo no universo de **${t}**, de **${a}** (${n})! 🚪🌈`,
  (t, a, n) => `Vamos escutar o que **${t}**, de **${a}** (${n}), tem a dizer! 🎧🎨`,
  (t, a, n) => `Que encontro especial! Aqui está **${t}**, de **${a}** (${n})! 💛🖼️`,
  (t, a, n) => `Vamos brincar de ler imagens com **${t}**, de **${a}** (${n})! 🎲🎨`,
  (t, a, n) => `Aproxime o olhar de **${t}**, obra de **${a}** (${n})! 🔭✨`,
  (t, a, n) => `Olhe sem pressa para **${t}**, de **${a}** (${n})! ⏳🖼️`,
  (t, a, n) => `O que chama mais sua atenção em **${t}**, de **${a}** (${n})? 🤔🎨`,
  (t, a, n) => `Vamos conversar com **${t}**, de **${a}** (${n})! 💬🖼️`,
  (t, a, n) => `Uma janela para outro mundo: **${t}**, de **${a}** (${n})! 🪟✨`
];

const ROTULOS_LEITURA_OBRA = [
  { vemos: "👀 **O que vemos:**", conta: "✨ **O que ela conta:**", curiosidade: "💡 **Curiosidade:**", pergunta: "💬 **Me conta:**" },
  { vemos: "🔎 **Olhando de perto:**", conta: "📖 **A história escondida:**", curiosidade: "🌟 **Sabia dessa?**", pergunta: "🤔 **Agora me diz:**" },
  { vemos: "🖼️ **Na cena aparece:**", conta: "💛 **O que essa arte diz:**", curiosidade: "🧩 **Segredinho da obra:**", pergunta: "🎨 **Sua vez de observar:**" },
  { vemos: "👁️ **Dando uma espiadinha:**", conta: "🌈 **Por trás da criação:**", curiosidade: "✨ **Detalhe legal:**", pergunta: "💭 **Quero saber de você:**" },
  { vemos: "🧭 **Primeiras pistas:**", conta: "🗣️ **O recado da obra:**", curiosidade: "🎈 **Fato curioso:**", pergunta: "✨ **E você, o que acha?**" },
  { vemos: "🎨 **Cores, formas e detalhes:**", conta: "🌍 **Para imaginar juntos:**", curiosidade: "🔍 **Vale descobrir:**", pergunta: "🗣️ **Conta pra mim:**" }
];

const ultimasAberturasUsadas: number[] = [];
let ultimoRotuloUsado = -1;

function hashTextoSimples(texto: string): number {
  let hash = 0;
  for (let i = 0; i < texto.length; i++) {
    hash = (hash * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function escolherIndiceVariado(total: number, semente: string, recentes: number[]): number {
  const base = (hashTextoSimples(semente) + Math.floor(Math.random() * total)) % total;
  let indice = base;
  for (let tentativa = 0; tentativa < total; tentativa++) {
    const candidato = (base + tentativa) % total;
    if (!recentes.includes(candidato)) {
      indice = candidato;
      break;
    }
  }
  recentes.push(indice);
  const limiteHistorico = Math.min(8, total - 1);
  while (recentes.length > limiteHistorico) {
    recentes.shift();
  }
  return indice;
}

export function formatarRespostaLeituraObraOffline(obra: ObraBiblioteca): string {
  const indiceAbertura = escolherIndiceVariado(
    ABERTURAS_LEITURA_OBRA.length,
    obra.id,
    ultimasAberturasUsadas
  );
  let indiceRotulo = (hashTextoSimples(obra.id) + Math.floor(Math.random() * ROTULOS_LEITURA_OBRA.length)) % ROTULOS_LEITURA_OBRA.length;
  if (indiceRotulo === ultimoRotuloUsado) {
    indiceRotulo = (indiceRotulo + 1) % ROTULOS_LEITURA_OBRA.length;
  }
  ultimoRotuloUsado = indiceRotulo;

  const abertura = ABERTURAS_LEITURA_OBRA[indiceAbertura](obra.titulo, obra.artista, obra.ano);
  const rotulos = ROTULOS_LEITURA_OBRA[indiceRotulo];

  return (
    `${abertura}\n\n` +
    `${obra.observacaoInicial}\n\n` +
    `${rotulos.vemos} ${obra.oQueVemos}\n\n` +
    `${rotulos.conta} ${obra.oQueConta}\n\n` +
    `${rotulos.curiosidade} ${obra.curiosidade}\n\n` +
    `${rotulos.pergunta} ${obra.perguntaCandinho}`
  );
}
