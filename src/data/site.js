import { IMAGES } from "./images";

export const SITE = {
  name: "NEYMAR",
  subtitle: "THE JOURNEY",
  year: "2026",
  edition: "Edição 01",
  description:
    "Uma experiência cinematográfica sobre a trajetória de Neymar Jr. — do Santos ao mundo, e de volta para casa.",
};

export const NAV = [
  { id: "inicio", label: "Início", short: "00" },
  { id: "the-beginning", label: "The Beginning", short: "01" },
  { id: "the-world-stage", label: "The World Stage", short: "02" },
  { id: "the-superstar", label: "The Superstar", short: "03" },
  { id: "the-journey-continues", label: "The Journey", short: "04" },
  { id: "the-next-chapter", label: "The Next Chapter", short: "05" },
];

export const HERO = {
  eyebrow: "Santos · Barcelona · Paris · Riade · Santos",
  title: "NEYMAR",
  titleAccent: "JR.",
  subtitle: "THE JOURNEY",
  lead: "Sete capítulos. Uma vida no futebol. Do menino da Vila ao palco do mundo — e de volta para casa.",
  image: IMAGES.heroPortrait,
  index: [
    { year: "2009", label: "Estreia profissional" },
    { year: "2011", label: "Libertadores" },
    { year: "2015", label: "Champions League" },
    { year: "2026", label: "A história continua" },
  ],
};

export const CHAPTERS = [
  {
    id: "the-beginning",
    number: "01",
    kicker: "Santos FC",
    period: "17 — 21 anos",
    years: "2009 — 2013",
    lines: ["THE", "BEGINNING"],
    accent: "volt",
    lead: "Antes do mundo, a Vila. Foi no Santos que o talento virou fenômeno — e o futebol brasileiro ganhou uma nova forma de ser jogado.",
    body: [
      "Neymar chegou ao Santos ainda menino e estreou no time profissional em 2009, aos 17 anos. A camisa 10, o drible curto e a ousadia de quem jogava como se a bola fosse parte do corpo transformaram o atacante no rosto de uma nova geração.",
      "Em 2010 veio a Copa do Brasil. Em 2011, a Copa Libertadores da América, conquistada pelo Santos depois de décadas. No mesmo ano, o gol contra o Flamengo rendeu o Prêmio Puskás da FIFA.",
      "Três Campeonatos Paulistas, uma Recopa Sul-Americana e o mundo inteiro olhando para a Vila Belmiro. O capítulo que parecia impossível de superar estava apenas começando.",
    ],
    stats: [
      {
        value: "2009",
        label: "Estreia profissional",
        note: "Aos 17 anos, com a camisa do Santos.",
      },
      {
        value: "2011",
        label: "Copa Libertadores",
        note: "O título continental que marcou a era.",
      },
      {
        value: "2011",
        label: "Prêmio Puskás",
        note: "Pelo gol contra o Flamengo.",
      },
      {
        value: "3",
        label: "Paulistões",
        note: "2010, 2011 e 2012.",
        animate: true,
      },
    ],
    milestones: [
      {
        year: "2009",
        title: "A estreia",
        text: "Neymar entra em campo pelo time principal do Santos e começa a escrever uma nova história na Vila.",
      },
      {
        year: "2010",
        title: "Copa do Brasil",
        text: "O primeiro título importante como profissional.",
      },
      {
        year: "2011",
        title: "A América é do Santos",
        text: "Neymar conquista a Libertadores e se firma como estrela continental.",
      },
      {
        year: "2012",
        title: "Recopa Sul-Americana",
        text: "Mais um título continental antes da transferência para o Barcelona.",
      },
    ],
    statement: "O talento não pediu licença. Chegou driblando.",
    media: {
      primary: IMAGES.santosCrowd,
      secondary: IMAGES.santosBw,
      tertiary: IMAGES.santosPortrait,
      detail: IMAGES.santosTraining,
    },
  },
  {
    id: "the-world-stage",
    number: "02",
    kicker: "Santos → Barcelona",
    period: "21 — 25 anos",
    years: "2013 — 2017",
    lines: ["THE WORLD", "STAGE"],
    accent: "azure",
    lead: "A Vila ficou pequena. Em 2013, Neymar atravessou o Atlântico para jogar ao lado de Messi e escrever seu nome na história do Barcelona.",
    body: [
      "A transferência para o Barcelona colocou o menino do Santos no centro do futebol mundial. A adaptação foi rápida: em pouco tempo, ele formava com Lionel Messi e Luis Suárez o trio MSN, uma das combinações mais letais que o esporte já viu.",
      "Em 2014–15, o Barcelona conquistou a tríplice coroa: La Liga, Copa do Rei e Champions League. Neymar marcou na final contra a Juventus e terminou entre os artilheiros da competição.",
      "Foram 186 jogos e 105 gols com a camisa blaugrana, além de dois títulos da La Liga, três Copas do Rei e o Mundial de Clubes de 2015. No mesmo período, ajudou o Brasil a conquistar o ouro olímpico no Rio, em 2016.",
      "O mundo já não era um palco novo. Era o lugar onde ele pertencia.",
    ],
    stats: [
      {
        value: "2015",
        label: "Champions League",
        note: "Título, gol na final e uma das artilharias.",
      },
      {
        value: "MSN",
        label: "Messi · Suárez · Neymar",
        note: "Um dos trios mais letais da história.",
      },
      {
        value: "105",
        label: "Gols pelo Barça",
        note: "Em 186 partidas oficiais.",
        animate: true,
      },
      {
        value: "2016",
        label: "Ouro olímpico",
        note: "Com a Seleção, no Rio de Janeiro.",
      },
    ],
    milestones: [
      {
        year: "2013",
        title: "A chegada",
        text: "Apresentado no Camp Nou, assume a camisa 11 do Barcelona.",
      },
      {
        year: "2014",
        title: "Adaptação",
        text: "Gols e o início da sociedade com Messi e Suárez.",
      },
      {
        year: "2015",
        title: "A tríplice coroa",
        text: "La Liga, Copa do Rei e Champions League na mesma temporada.",
      },
      {
        year: "2017",
        title: "O adeus",
        text: "O ciclo blaugrana termina com 105 gols e uma nova ambição.",
      },
    ],
    statement: "No Camp Nou, o drible virou linguagem universal.",
    msn: [
      {
        name: "MESSI",
        role: "O cérebro",
        note: "Visão de jogo, último passe e a capacidade de fazer o time inteiro jogar melhor.",
      },
      {
        name: "SUÁREZ",
        role: "O instinto",
        note: "Finalização, movimentação e uma fome de gol que transformava qualquer espaço em chance.",
      },
      {
        name: "NEYMAR",
        role: "A imaginação",
        note: "Drible, velocidade e criação. O jogador que transformava o imprevisível em plano de jogo.",
      },
    ],
    media: {
      primary: IMAGES.barcaAction,
      secondary: IMAGES.barcaPortrait,
      memory: IMAGES.messiNeymar,
      detail: IMAGES.barcaWarmup,
    },
  },
  {
    id: "the-superstar",
    number: "03",
    kicker: "Paris Saint-Germain",
    period: "25 — 31 anos",
    years: "2017 — 2023",
    lines: ["THE", "SUPERSTAR"],
    accent: "volt",
    lead: "Paris pagou o que nunca se havia pago. Neymar chegou como o jogador mais caro da história — e carregou o peso de ser o protagonista.",
    body: [
      "Em agosto de 2017, o Paris Saint-Germain pagou 222 milhões de euros por sua transferência — o maior valor já registrado no futebol. Era mais do que uma contratação: era a declaração de que Neymar seria o centro de um novo projeto.",
      "Na França, vieram cinco títulos da Ligue 1, três Copas da França e a liderança técnica de um time que buscava a Champions League. Em 2020, o PSG chegou à final da competição europeia pela primeira vez.",
      "Lesões interromperam o ritmo em momentos decisivos, mas não apagaram o impacto: gols, assistências e noites em que o Parc des Princes parecia pequeno para o que ele inventava.",
    ],
    stats: [
      {
        value: "€222M",
        label: "Transferência histórica",
        note: "O maior valor já pago por um jogador.",
        animate: true,
      },
      {
        value: "5",
        label: "Ligue 1",
        note: "Títulos franceses com o PSG.",
        animate: true,
      },
      {
        value: "2020",
        label: "Final da Champions",
        note: "A primeira final europeia da história do clube.",
      },
      {
        value: "3",
        label: "Copas da França",
        note: "2018, 2020 e 2021.",
        animate: true,
      },
    ],
    milestones: [
      {
        year: "2017",
        title: "O anúncio",
        text: "Apresentado no Parc des Princes após a transferência recorde.",
      },
      {
        year: "2018",
        title: "Primeiro título",
        text: "Ligue 1, Copa da França e Copa da Liga na mesma temporada.",
      },
      {
        year: "2020",
        title: "A final",
        text: "O PSG disputa sua primeira final de Champions League.",
      },
      {
        year: "2023",
        title: "O fim do ciclo",
        text: "Seis temporadas, títulos e uma despedida sem cerimônia.",
      },
    ],
    statement: "O preço era um número. O peso, outro.",
    media: {
      primary: IMAGES.psgPortrait,
      secondary: IMAGES.psgPress,
      detail: IMAGES.psgPresentation,
      wide: IMAGES.psgTrio,
    },
  },
  {
    id: "the-journey-continues",
    number: "04",
    kicker: "PSG · Al-Hilal · Santos",
    period: "31 — 33 anos",
    years: "2023 — 2025",
    lines: ["THE JOURNEY", "CONTINUES"],
    accent: "pitch",
    lead: "Nem toda história segue em linha reta. Entre Paris, Riade e a Vila Belmiro, Neymar aprendeu que voltar também é seguir em frente.",
    body: [
      "Os últimos anos em Paris foram de transição. Em 2023, Neymar deixou o clube rumo ao Al-Hilal, na Arábia Saudita, iniciando uma passagem breve e marcada por uma lesão grave no joelho sofrida em outubro daquele ano.",
      "O retorno aos gramados veio em 2024. Pouco depois, em janeiro de 2025, veio a decisão que poucos imaginavam: voltar ao Santos, o clube onde tudo começou.",
      "A camisa 10 na Vila Belmiro outra vez. O estádio que o viu nascer para o futebol voltou a ser o lugar onde cada toque na bola parecia um reencontro.",
    ],
    stats: [
      {
        value: "2023",
        label: "Al-Hilal",
        note: "A chegada ao futebol saudita.",
      },
      {
        value: "2025",
        label: "O retorno",
        note: "De volta ao Santos, doze anos depois.",
      },
      {
        value: "10",
        label: "A camisa",
        note: "O número que atravessa toda a história.",
        animate: true,
      },
      {
        value: "1",
        label: "Casa",
        note: "Vila Belmiro.",
        animate: true,
      },
    ],
    stops: [
      {
        year: "2022—23",
        club: "Paris Saint-Germain",
        title: "Os últimos anos",
        text: "O ciclo em Paris se encerra depois de seis temporadas e cinco títulos da Ligue 1.",
        image: IMAGES.psgTrio,
        accent: "azure",
      },
      {
        year: "2023—25",
        club: "Al-Hilal",
        title: "Uma passagem breve",
        text: "A chegada à Arábia Saudita foi interrompida por uma lesão no joelho em outubro de 2023. O retorno aos gramados aconteceu em 2024.",
        image: IMAGES.alHilal,
        accent: "pitch",
      },
      {
        year: "2025",
        club: "Santos FC",
        title: "O retorno",
        text: "Em janeiro de 2025, Neymar voltou ao clube que o revelou. A Vila Belmiro reabriu as portas para o seu maior ídolo.",
        image: IMAGES.santos2025,
        accent: "volt",
      },
    ],
    statement: "Voltar não é repetir. É recomeçar com outra história nas costas.",
  },
];

export const INTERLUDE = {
  kicker: "A camisa amarela",
  title: "BRASIL",
  lead: "Antes de ser ídolo de clube, Neymar é o maior artilheiro da história da Seleção Brasileira. O ouro olímpico de 2016 e a Copa das Confederações de 2013 estão entre os capítulos mais luminosos.",
  body: "Com a amarelinha, o drible ganhou outra dimensão: a de representar um país inteiro. Em 2013, Neymar levou o Brasil ao título da Copa das Confederações e foi eleito o melhor jogador do torneio. Em 2016, no Rio, veio o ouro olímpico — o primeiro do futebol masculino brasileiro.",
  stats: [
    {
      value: "2013",
      label: "Copa das Confederações",
      note: "Título e melhor jogador do torneio.",
    },
    {
      value: "2016",
      label: "Ouro olímpico",
      note: "O primeiro ouro do futebol masculino brasileiro.",
    },
    {
      value: "1º",
      label: "Artilheiro da Seleção",
      note: "Maior goleador da história do Brasil.",
    },
  ],
  statement: "A camisa amarela não é um clube. É um país inteiro.",
  images: {
    primary: IMAGES.brazil2018,
    secondary: IMAGES.brazilCelebration,
  },
  marquee: "BRASIL · OURO 2016 · CONFEDERAÇÕES 2013 · MAIOR ARTILHEIRO · ",
};

export const NEXT = {
  number: "05",
  label: "The Next Chapter",
  eyebrow: "Santos FC · Seleção Brasileira · 2026",
  lines: ["THE NEXT", "CHAPTER"],
  age: "34+",
  lead: "A história não termina. Ela vira página.",
  body: "O capítulo seguinte ainda está sendo escrito — dentro de campo, na Vila Belmiro, com a camisa 10 e o mundo inteiro olhando.",
  image: IMAGES.heroWide,
  cta: "Voltar ao início",
};

export const PHOTO_CREDITS = [
  {
    name: "Jimmy Baikovicius",
    license: "CC BY-SA 2.0",
    works: "Santos, 2011",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_-_Copa_Libertadores_de_America_2011_-_Pe%C3%B1arol_-_Santos_-_110616-6925-jikatu.jpg",
  },
  {
    name: "Christopher Johnson",
    license: "CC BY-SA 2.0",
    works: "Mundial de Clubes, 2011",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_2011_FIFA_Club_World_Cup_Final.jpg",
  },
  {
    name: "jikatu",
    license: "CC BY-SA 2.0",
    works: "Santos, 2011",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_vs_Pe%C3%B1arol.jpg",
  },
  {
    name: "Ronnie Macdonald",
    license: "CC BY 2.0",
    works: "Seleção Brasileira, 2011",
    source: "https://commons.wikimedia.org/wiki/File:Neymar_dance.jpg",
  },
  {
    name: "Alex Fau",
    license: "CC BY 2.0",
    works: "Barcelona, 2015",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_(16245492137).jpg",
  },
  {
    name: "Basc catala",
    license: "CC BY-SA 3.0",
    works: "Barcelona, 2013",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_Barcelona_presentation_2.jpg",
  },
  {
    name: "Antoine Dellenbach",
    license: "CC BY-SA 2.0",
    works: "PSG, 2017",
    source: "https://commons.wikimedia.org/wiki/File:Neymar_PSG.jpg",
  },
  {
    name: "Liondartois",
    license: "CC BY-SA 4.0",
    works: "PSG, 2022",
    source:
      "https://commons.wikimedia.org/wiki/File:Messi_Neymar_Mbapp%C3%A9_PSG_2022.jpg",
  },
  {
    name: "Meghdad Madadi",
    license: "CC BY 4.0",
    works: "Al-Hilal, 2023",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_Jr._with_Al_Hilal,_3_October_2023_-_05.jpg",
  },
  {
    name: "JoãoDaCunhaNeto",
    license: "CC0",
    works: "Santos, 2025",
    source:
      "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_Doutor_Jorge_Ismael_de_Biasi_2025_Novorizontino_x_Santos_10_(Neymar).jpg",
  },
  {
    name: "Granada",
    license: "CC BY-SA 4.0",
    works: "Seleção Brasileira, 2018",
    source:
      "https://commons.wikimedia.org/wiki/File:20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Neymar_850_1705.jpg",
  },
  {
    name: "Bryan Berlin",
    license: "CC BY-SA 4.0",
    works: "Copa do Mundo, 2026",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg",
  },
  {
    name: "YantsImages",
    license: "CC BY-SA 4.0",
    works: "Copa do Mundo, 2026",
    source:
      "https://commons.wikimedia.org/wiki/File:Neymar_at_2026_FIFA_World_Cup_by_YantsImages.jpg",
  },
];
