/**
 * ARQUIVO PRINCIPAL DE PERSONALIZAÇÃO DO LIVRO
 * ---------------------------------------------------------------------------
 * Edite apenas este arquivo para colocar os nomes, datas, história de vocês,
 * legendas das polaroides, cartinhas e caminhos das fotos (`public/fotos/`).
 *
 * Dica: enquanto `src` estiver vazio (""), o livro exibe automaticamente um
 * espaço elegante com a sugestão do arquivo para você preencher depois.
 */

export interface PhotoSlotData {
  src: string;
  label: string;
  hint: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface StoryChapter {
  id: string;
  roman: string;
  chapterLabel: string;
  title: string;
  dateLabel: string;
  photo: PhotoSlotData;
  paragraphs: string[];
  noteLabel: string;
  noteText: string;
}

export interface PolaroidItem {
  id: string;
  src: string;
  hint: string;
  date: string;
  title: string;
  location: string;
  backNote: string;
  rotation: number;
  tapeColor: string;
}

export interface ConstellationStar {
  x: number;
  y: number;
  r?: number;
}

export interface ConstellationItem {
  id: string;
  name: string;
  date: string;
  story: string;
  stars: ConstellationStar[];
  edges: [number, number][];
}

export interface OpenWhenItem {
  id: string;
  tag: string;
  prompt: string;
  message: string;
}

export interface ScratchCardItem {
  id: string;
  label: string;
  prizeTitle: string;
  prizeDetail: string;
}

export interface TocEntry {
  roman: string;
  title: string;
  pagesLabel: string;
  sheetIndex: number;
}

export const albumData = {
  couple: {
    giverName: 'Dario',
    receiverName: 'Leonara',
    title: '2 Anos de Nós',
    subtitle: 'O livro da nossa história',
    introHeadlinePart1: 'Dois anos de nós,',
    introHeadlinePart2: 'e cada dia é o meu favorito.',
    // Formato ISO: YYYY-MM-DDTHH:mm:ss
    startDateISO: '2024-12-07T00:00:00',
    dedication:
      'Para você, que transformou dias comuns nos capítulos mais bonitos da minha vida. Guardei neste livro a nossa história até aqui — página por página.',
    closingMessage:
      'Dois anos parecem muito quando olhamos para tudo o que já vivemos, e parecem pouco quando penso em tudo o que ainda vamos escrever juntos. Obrigado por ser meu lar.',
    music: {
      src: '/audio/chuva-de-arroz.mp3',
      title: 'Chuva de Arroz',
      artist: 'Luan Santana',
    },
  },

  coverPhoto: {
    src: '/fotos/capa-medalhao.jpg',
    label: 'Foto da Capa',
    hint: 'public/fotos/capa.jpg',
  } satisfies PhotoSlotData,

  dedicationPhoto: {
    src: '/fotos/leonara-medalhao.jpg',
    label: 'Foto da Leonara',
    hint: 'public/fotos/foto-leonara.jpg',
  } satisfies PhotoSlotData,

  closingPhoto: {
    src: '',
    label: 'Nosso Futuro',
    hint: 'public/fotos/final.jpg',
  } satisfies PhotoSlotData,

  timeline: [
    {
      id: 't1',
      date: '07 Dez 2024',
      title: 'O dia em que tudo começou',
      description: 'O primeiro passo da nossa história oficial.',
    },
    {
      id: 't2',
      date: 'Fev 2025',
      title: 'Primeira viagem a dois',
      description: 'Mala pronta, música no caminho e risadas sem fim.',
    },
    {
      id: 't3',
      date: 'Jun 2025',
      title: 'Nosso primeiro Dia dos Namorados',
      description: 'Um jantar especial que ficou guardado na memória.',
    },
    {
      id: 't4',
      date: '07 Dez 2025',
      title: '1 Ano de Nós',
      description: 'A primeira volta completa ao redor do sol juntos.',
    },
    {
      id: 't5',
      date: '07 Dez 2026',
      title: '2 Anos de História',
      description: 'Mais cúmplices, mais planos e o mesmo frio na barriga.',
    },
  ] satisfies TimelineItem[],

  storyChapters: [
    {
      id: 'cap-1',
      roman: 'I',
      chapterLabel: 'Capítulo I',
      title: 'Como a gente se conheceu',
      dateLabel: 'O primeiro encontro',
      photo: {
        src: '',
        label: 'Nosso começo',
        hint: 'public/fotos/historia-1.jpg',
      },
      paragraphs: [
        'Tudo começou de um jeito que nenhum dos dois imaginava. Entre olhares tímidos e uma conversa que parecia não querer acabar, alguma coisa ali já dizia que aquele dia não seria apenas mais um.',
        'Lembro até hoje dos detalhes: do seu jeito de sorrir, da leveza do papo e da sensação curiosa de que eu já te conhecia há muito mais tempo.',
      ],
      noteLabel: 'Lembrança',
      noteText: '“Foi aqui que a minha história favorita começou.”',
    },
    {
      id: 'cap-2',
      roman: 'II',
      chapterLabel: 'Capítulo II',
      title: 'Os primeiros encontros',
      dateLabel: 'Descobrindo nós dois',
      photo: {
        src: '',
        label: 'Primeiros encontros',
        hint: 'public/fotos/historia-2.jpg',
      },
      paragraphs: [
        'Logo vieram os convites despretensiosos, as mensagens de bom dia e aquela vontade enorme de esticar cada encontro por mais cinco minutinhos.',
        'A gente foi descobrindo manias, gostos parecidos, piadas internas e o conforto raro de poder ser exatamente quem somos quando estávamos juntos.',
      ],
      noteLabel: 'Nota de margem',
      noteText: 'Cada despedida já deixava vontade de te ver no dia seguinte.',
    },
    {
      id: 'cap-3',
      roman: 'III',
      chapterLabel: 'Capítulo III',
      title: 'Quando virou lar',
      dateLabel: 'Nosso porto seguro',
      photo: {
        src: '',
        label: 'Nosso cantinho',
        hint: 'public/fotos/historia-3.jpg',
      },
      paragraphs: [
        'Em algum momento entre uma rotina corrida e um domingo preguiçoso, você deixou de ser apenas alguém especial e virou o meu lugar favorito no mundo.',
        'Nos dias bons, é com você que eu quero comemorar primeiro. Nos dias difíceis, é no seu abraço que tudo volta para o lugar.',
      ],
      noteLabel: 'Carimbo',
      noteText: 'Lugar favorito: qualquer um com você.',
    },
    {
      id: 'cap-4',
      roman: 'IV',
      chapterLabel: 'Capítulo IV',
      title: 'Chegando aos 2 anos',
      dateLabel: '730 dias de história',
      photo: {
        src: '',
        label: 'Nossos 2 anos',
        hint: 'public/fotos/historia-4.jpg',
      },
      paragraphs: [
        'Olhar para trás e ver esses dois anos dá um orgulho bonito. Crescemos, aprendemos um com o outro e colecionamos memórias que caberiam em muitos outros livros.',
        'Se o começo já foi inesquecível, eu mal posso esperar pelos próximos capítulos que ainda vamos escrever de mãos dadas.',
      ],
      noteLabel: 'Marco',
      noteText: '2 Anos · Edição Especial',
    },
  ] satisfies StoryChapter[],

  constellations: [
    {
      id: 'c1',
      name: 'Primeiro Olhar',
      date: 'O início',
      story: 'A estrela mais brilhante marca o instante em que nossos caminhos se cruzaram.',
      stars: [
        { x: 95, y: 115, r: 3.5 },
        { x: 145, y: 80, r: 2.5 },
        { x: 205, y: 98, r: 3 },
        { x: 185, y: 155, r: 2.5 },
        { x: 125, y: 162, r: 2.5 },
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
    },
    {
      id: 'c2',
      name: 'Coroa da Cúmplice',
      date: 'Madrugadas',
      story: 'Para as noites em que perdemos a hora conversando sobre a vida e sonhos.',
      stars: [
        { x: 295, y: 72, r: 2.8 },
        { x: 340, y: 45, r: 3.6 },
        { x: 385, y: 75, r: 2.8 },
        { x: 365, y: 120, r: 2.5 },
        { x: 315, y: 120, r: 2.5 },
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
    },
    {
      id: 'c3',
      name: 'Bússola de Viagem',
      date: 'Horizontes',
      story: 'Viajar com você sempre transforma qualquer trajeto na melhor parte do passeio.',
      stars: [
        { x: 475, y: 95, r: 3.4 },
        { x: 525, y: 65, r: 2.6 },
        { x: 555, y: 115, r: 3.2 },
        { x: 505, y: 145, r: 2.5 },
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [0, 2],
      ],
    },
    {
      id: 'c4',
      name: 'Abrigo',
      date: 'Nosso Porto',
      story: 'Quando o mundo lá fora ficou pesado, o seu abraço foi o meu lugar seguro.',
      stars: [
        { x: 185, y: 245, r: 3.2 },
        { x: 245, y: 225, r: 2.8 },
        { x: 280, y: 265, r: 3.5 },
        { x: 230, y: 300, r: 2.6 },
        { x: 170, y: 285, r: 2.4 },
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
    },
    {
      id: 'c5',
      name: 'Infinito Particular',
      date: '2 Anos',
      story: 'Cada estrela aqui é um plano futuro que ainda vamos realizar juntos.',
      stars: [
        { x: 390, y: 235, r: 3.5 },
        { x: 435, y: 205, r: 2.6 },
        { x: 475, y: 235, r: 3.2 },
        { x: 520, y: 205, r: 2.6 },
        { x: 560, y: 240, r: 3.5 },
        { x: 520, y: 275, r: 2.6 },
        { x: 475, y: 235, r: 3.2 },
        { x: 435, y: 275, r: 2.6 },
      ],
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 0],
      ],
    },
  ] satisfies ConstellationItem[],

  polaroids: [
    {
      id: 'p1',
      src: '',
      hint: 'public/fotos/polaroid-1.jpg',
      date: 'Dez · 2024',
      title: 'Primeiro encontro',
      location: 'Aquele lugar',
      backNote: 'Ainda lembro exatamente do seu sorriso quando nos vimos.',
      rotation: -2.5,
      tapeColor: 'bg-[#E8C67D]/55',
    },
    {
      id: 'p2',
      src: '',
      hint: 'public/fotos/polaroid-2.jpg',
      date: 'Fev · 2025',
      title: 'Pôr do sol a dois',
      location: 'Nossa viagem',
      backNote: 'A luz estava linda, mas eu só conseguia olhar para você.',
      rotation: 2.2,
      tapeColor: 'bg-[#E6A8B8]/55',
    },
    {
      id: 'p3',
      src: '',
      hint: 'public/fotos/polaroid-3.jpg',
      date: 'Abr · 2025',
      title: 'Café & risadas',
      location: 'Nosso cantinho',
      backNote: 'Você falando sem parar e eu me apaixonando mais um pouco.',
      rotation: 1.8,
      tapeColor: 'bg-[#E8C67D]/55',
    },
    {
      id: 'p4',
      src: '',
      hint: 'public/fotos/polaroid-4.jpg',
      date: 'Jun · 2025',
      title: 'Dia dos Namorados',
      location: 'Noite especial',
      backNote: 'O primeiro de muitos que ainda vamos comemorar juntos.',
      rotation: -2.0,
      tapeColor: 'bg-[#9CB4D8]/55',
    },
    {
      id: 'p5',
      src: '',
      hint: 'public/fotos/polaroid-5.jpg',
      date: 'Ago · 2025',
      title: 'Foto espontânea',
      location: 'Sem filtro',
      backNote: 'Minha foto favorita porque mostra exatamente quem somos.',
      rotation: -1.8,
      tapeColor: 'bg-[#E6A8B8]/55',
    },
    {
      id: 'p6',
      src: '',
      hint: 'public/fotos/polaroid-6.jpg',
      date: 'Out · 2025',
      title: 'Domingo preguiçoso',
      location: 'Em casa',
      backNote: 'Até não fazer nada vira o melhor programa com você.',
      rotation: 2.5,
      tapeColor: 'bg-[#E8C67D]/55',
    },
    {
      id: 'p7',
      src: '',
      hint: 'public/fotos/polaroid-7.jpg',
      date: 'Dez · 2025',
      title: '1 Ano juntos',
      location: 'Comemoração',
      backNote: 'Brindando aos nossos primeiros 365 dias lado a lado.',
      rotation: 1.5,
      tapeColor: 'bg-[#9CB4D8]/55',
    },
    {
      id: 'p8',
      src: '',
      hint: 'public/fotos/polaroid-8.jpg',
      date: 'Dez · 2026',
      title: '2 Anos de Nós',
      location: 'Aqui e agora',
      backNote: 'Dois anos incríveis — e a história está só começando.',
      rotation: -2.2,
      tapeColor: 'bg-[#E8C67D]/55',
    },
  ] satisfies PolaroidItem[],

  letter: {
    title: 'Uma carta para você',
    dateLabel: 'Nossos 2 Anos',
    paragraphs: [
      'Meu amor,',
      'Parei um momento para tentar colocar em palavras o que significam esses dois anos ao seu lado. Às vezes a rotina corre rápido demais, e a gente nem percebe o quanto cresceu junto.',
      'Obrigado por cada conversa até tarde, por cada abraço que acalma qualquer tempestade e por fazer até os planos mais simples parecerem especiais quando estamos juntos.',
      'Que este seja apenas o segundo capítulo de muitos outros que ainda vamos escrever. Eu te escolheria de novo em qualquer versão da vida.',
    ],
    signature: 'Com todo o meu amor,',
  },

  openWhenLetters: [
    {
      id: 'ow1',
      tag: 'Saudade',
      prompt: 'Abra quando estiver com saudade',
      message:
        'Feche os olhos por cinco segundos e lembre do nosso último abraço. Mesmo quando estamos longe por algumas horas, estou pensando em você.',
    },
    {
      id: 'ow2',
      tag: 'Cansaço',
      prompt: 'Abra quando o dia for pesado',
      message:
        'Você não precisa dar conta de tudo sozinha hoje. Respira fundo, descansa e deixa eu cuidar um pouquinho de você.',
    },
    {
      id: 'ow3',
      tag: 'Alegria',
      prompt: 'Abra quando algo bom acontecer',
      message:
        'Já estou comemorando com você daqui! Nada me deixa mais feliz do que ver você conquistando tudo o que merece.',
    },
    {
      id: 'ow4',
      tag: 'Insônia',
      prompt: 'Abra quando não conseguir dormir',
      message:
        'Se o sono não vier, me manda uma mensagem. Saiba que tem alguém aqui que te ama muito e torce por cada sonho seu.',
    },
    {
      id: 'ow5',
      tag: 'Carinho',
      prompt: 'Abra para lembrar o quanto é incrível',
      message:
        'Você é uma das pessoas mais especiais deste mundo. Nunca duvide do seu brilho e do bem que você faz para mim.',
    },
    {
      id: 'ow6',
      tag: 'Futuro',
      prompt: 'Abra quando sonhar com a gente',
      message:
        'Ainda temos muitas viagens, jantares improvisados e domingos preguiçosos pela frente. Mal posso esperar por cada um.',
    },
  ] satisfies OpenWhenItem[],

  reasons: [
    'Pelo jeito como o seu sorriso ilumina qualquer lugar assim que você chega.',
    'Pela sua paciência e carinho nos momentos em que eu mais preciso.',
    'Pelas piadas internas que só nós dois entendemos e nos fazem rir do nada.',
    'Por transformar programas simples nos melhores momentos da semana.',
    'Pelo seu abraço, que parece resolver metade dos problemas do mundo.',
    'Pela forma como você lembra de pequenos detalhes que eu falei.',
    'Porque com você eu posso ser 100% eu mesmo, sem pressa nem máscaras.',
    'Porque mesmo depois de 2 anos, eu ainda sinto frio na barriga quando te vejo.',
  ],

  scratchCards: [
    {
      id: 'sc1',
      label: 'Vale #1',
      prizeTitle: 'Jantar à Luz de Velas',
      prizeDetail: 'Você escolhe o lugar (ou o cardápio em casa) e eu cuido de tudo.',
    },
    {
      id: 'sc2',
      label: 'Vale #2',
      prizeTitle: 'Massagem & Filme',
      prizeDetail: 'Sessão de massagem relaxante + filme da sua escolha sem reclamações.',
    },
    {
      id: 'sc3',
      label: 'Vale #3',
      prizeTitle: 'Passeio Surpresa',
      prizeDetail: 'Um dia inteiro planejado só para nós dois no próximo fim de semana.',
    },
  ] satisfies ScratchCardItem[],

  dateRoulette: [
    'Jantar romântico em um lugar novo',
    'Noite de vinhos, queijos e música',
    'Cinema + sorvete depois',
    'Piquenique no parque ao pôr do sol',
    'Cozinhar uma receita juntos',
    'Maratona de filmes com pipoca',
    'Café da manhã especial na cama',
    'Passeio surpresa no fim de semana',
  ],
};

export const BOOK_TOC: TocEntry[] = [
  { roman: 'I', title: 'Dedicatória', pagesLabel: 'p. 1', sheetIndex: 1 },
  { roman: 'II', title: 'Nossa Linha do Tempo', pagesLabel: 'p. 3', sheetIndex: 2 },
  { roman: 'III', title: 'Como a Gente Se Conheceu', pagesLabel: 'p. 4–5', sheetIndex: 2 },
  { roman: 'IV', title: 'Quando Virou Lar & 2 Anos', pagesLabel: 'p. 6–7', sheetIndex: 3 },
  { roman: 'V', title: 'O Céu da Nossa História', pagesLabel: 'p. 8', sheetIndex: 4 },
  { roman: 'VI', title: 'Álbum de Polaroides', pagesLabel: 'p. 9–12', sheetIndex: 5 },
  { roman: 'VII', title: 'Carta de Amor & Abra Quando', pagesLabel: 'p. 13–14', sheetIndex: 7 },
  { roman: 'VIII', title: 'Motivos & Surpresas', pagesLabel: 'p. 15–16', sheetIndex: 8 },
  { roman: 'IX', title: 'Para Sempre Nós', pagesLabel: 'p. 17–18', sheetIndex: 9 },
];
