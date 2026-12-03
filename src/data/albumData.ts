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
  /** Opcional: foto original em alta resolução aberta ao clicar para ampliar (lightbox). */
  fullSrc?: string;
  label: string;
  hint: string;
  objectPosition?: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  era: 'before' | 'dating';
  highlight?: boolean;
  chapterSheetIndex?: number;
  chapterPageNumber?: number;
}

export interface StoryChapter {
  id: string;
  roman: string;
  chapterLabel: string;
  title: string;
  dateLabel: string;
  photo: PhotoSlotData;
  /** Opcional: quando preenchido com 2+ fotos, exibe 2 polaroides lado a lado (e carrossel se 3+). */
  photos?: PhotoSlotData[];
  paragraphs: string[];
  noteLabel: string;
  noteText: string;
  highlight?: boolean;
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
  objectPosition?: string;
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
  mobilePage: number;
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
    firstMetDateLabel: '17 de dezembro de 2023',
    dedication:
      'Para você, que transformou dias comuns nos capítulos mais bonitos da minha vida. Guardei neste livro a nossa história até aqui — página por página.',
    closingMessage:
      'Do primeiro olhar em Cândido Mota até estes dois anos de história, cada risada, abraço e luta vencida provou que fomos feitos para caminhar juntos. Que venham as próximas fases — em 2027, meu primeiro emprego na área e a sua faculdade — e, lá na frente, no momento perfeito que Deus preparar, o nosso casamento, os nossos filhos e uma vida inteira lado a lado. Deus abençoe por tudo, meu amor.',
    music: {
      src: '/audio/chuva-de-arroz.mp3',
      title: 'Chuva de Arroz',
      artist: 'Luan Santana',
    },
    readingMusic: {
      src: '/audio/perfect.mpeg',
      title: 'Perfect',
      artist: 'Ed Sheeran',
    },
    readingPlaylist: [
      {
        src: '/audio/perfect.mpeg',
        title: 'Perfect',
        artist: 'Ed Sheeran',
      },
      {
        src: '/audio/die-with-smile.mp3',
        title: 'Die With A Smile',
        artist: 'Lady Gaga & Bruno Mars',
      },
      {
        src: '/audio/chuva-de-arroz.mp3',
        title: 'Chuva de Arroz',
        artist: 'Luan Santana',
      },
    ],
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
    src: '/fotos/futuro.jpeg',
    label: 'Nosso Futuro',
    hint: 'public/fotos/futuro.jpeg',
    objectPosition: 'center 35%',
  } satisfies PhotoSlotData,

  timeline: [
    // Parte I: Antes do "Sim" (Dez 2023 – Nov 2024)
    {
      id: 't1',
      era: 'before',
      date: '17 Dez 2023',
      title: 'O primeiro olhar',
      description: 'Nos conhecemos pela primeira vez em uma chácara em Cândido Mota (SP).',
      chapterSheetIndex: 3,
      chapterPageNumber: 5,
    },
    {
      id: 't2',
      era: 'before',
      date: '19 Dez 2023',
      title: 'A primeira mensagem',
      description: 'Você mandou mensagem no Instagram e viramos o ano conversando sem parar.',
      chapterSheetIndex: 3,
      chapterPageNumber: 5,
    },
    {
      id: 't3',
      era: 'before',
      date: '15 Mar 2024',
      title: 'O reencontro & bests',
      description: 'Depois do afastamento em fevereiro, seu parabéns no WhatsApp nos uniu de novo.',
      chapterSheetIndex: 3,
      chapterPageNumber: 6,
    },
    {
      id: 't4',
      era: 'before',
      date: '13 Abr 2024',
      title: 'Primeira visita à sua casa',
      description: 'Conheci sua família, me apaixonei pelo seu cuidado e tiramos nossas primeiras fotos.',
      chapterSheetIndex: 4,
      chapterPageNumber: 7,
    },
    {
      id: 't5',
      era: 'before',
      date: '31 Mai 2024',
      title: 'Declaração & primeiro beijo',
      description: 'Depois de nos declararmos em maio, nosso primeiro beijo aconteceu na casa da sua avó.',
      chapterSheetIndex: 4,
      chapterPageNumber: 8,
    },
    {
      id: 't6',
      era: 'before',
      date: '28 Jul 2024',
      title: 'A bolsinha branca & a volta',
      description: 'No seu aniversário, a bolsinha branca e o nosso amor nos trouxeram de volta mais decididos.',
      chapterSheetIndex: 5,
      chapterPageNumber: 9,
    },
    {
      id: 't7',
      era: 'before',
      date: 'Nov 2024',
      title: 'Alianças & perdão',
      description: 'Comprei nossas alianças, conversei com seus pais e o perdão nos fez seguir mais fortes.',
      chapterSheetIndex: 5,
      chapterPageNumber: 10,
    },

    // Parte II: Nosso Namoro (07 Dez 2024 – 07 Dez 2026)
    {
      id: 't8',
      era: 'dating',
      highlight: true,
      date: '07 Dez 2024',
      title: 'O Pedido de Namoro',
      description: 'Com uma cestinha especial na sua casa, começou oficialmente o nosso namoro!',
      chapterSheetIndex: 5,
      chapterPageNumber: 10,
    },
    {
      id: 't9',
      era: 'dating',
      date: 'Fev – Mar 2025',
      title: 'Bauru, São Paulo & Assis',
      description: 'Trilha e cinema em Bauru, 1ª viagem a SP (Brás/Água Rasa) e pizzaria no meu aniversário.',
      chapterSheetIndex: 6,
      chapterPageNumber: 11,
    },
    {
      id: 't10',
      era: 'dating',
      date: 'Abr – Jun 2025',
      title: 'Stand-up em SP & flores na escola',
      description: 'Show do Jonathan Nemer (+ Marcelinho Carioca) e flores no 1º Dia dos Namorados.',
      chapterSheetIndex: 6,
      chapterPageNumber: 12,
    },
    {
      id: 't11',
      era: 'dating',
      date: '28 Jul 2025',
      title: 'Seus 17 anos juntos',
      description: 'O primeiro aniversário seu comemorado oficialmente ao seu lado como seu namorado.',
      chapterSheetIndex: 7,
      chapterPageNumber: 13,
    },
    {
      id: 't12',
      era: 'dating',
      highlight: true,
      date: '07 Dez 2025',
      title: '1 Ano de Namoro',
      description: 'Surpresa especial e a música linda que você fez para mim — inesquecível.',
      chapterSheetIndex: 7,
      chapterPageNumber: 13,
    },
    {
      id: 't13',
      era: 'dating',
      date: 'Dez 25 – Jan 26',
      title: 'Moletom de casal & virada na chácara',
      description: 'Nosso primeiro fim de ano juntos, churrasco, vôlei na água e até susto à noite!',
      chapterSheetIndex: 7,
      chapterPageNumber: 14,
    },
    {
      id: 't14',
      era: 'dating',
      date: 'Fev – Mar 2026',
      title: 'Cachoeira, tirolesa & surpresa',
      description: 'Trilha, rede e tirolesa com seu irmão + você aparecendo nos últimos segundos no meu niver.',
      chapterSheetIndex: 8,
      chapterPageNumber: 15,
    },
    {
      id: 't15',
      era: 'dating',
      date: 'Jun – Jul 2026',
      title: 'Vasinho de flores, Projeto Férias & Copa',
      description: 'Flores na escola, semana congregando em Cândido Mota e nossa 1ª Copa juntos.',
      chapterSheetIndex: 8,
      chapterPageNumber: 16,
    },
    {
      id: 't16',
      era: 'dating',
      date: '28 Jul 2026',
      title: 'Seus 18 anos',
      description: 'Depois da saudade das férias no Sul, você completou 18 anos — uma mulher espetacular.',
      chapterSheetIndex: 9,
      chapterPageNumber: 17,
    },
    {
      id: 't17',
      era: 'dating',
      date: 'Set – Nov 2026',
      title: 'Date no Toy & parque de diversões',
      description: 'Nosso 1º date a sós no Toy (27/09) e parque + “4 é par” com o Gustavo em novembro.',
      chapterSheetIndex: 9,
      chapterPageNumber: 18,
    },
    {
      id: 't18',
      era: 'dating',
      highlight: true,
      date: '07 Dez 2026',
      title: '2 Anos de Namoro',
      description: 'Superamos todas as lutas de 2026 com fé e amor — que venha 2027 e o nosso futuro!',
      chapterSheetIndex: 10,
      chapterPageNumber: 19,
    },
  ] satisfies TimelineItem[],

  storyChapters: [
    {
      id: 'cap-1',
      roman: 'I',
      chapterLabel: 'Capítulo I',
      title: 'O primeiro olhar',
      dateLabel: '17 – 19 Dez 2023',
      photo: {
        src: '/fotos/primeira-conversa-card.png',
        label: 'Primeira conversa · 19/12/2023',
        hint: 'public/fotos/primeira-conversa.png',
      },
      paragraphs: [
        'Nossa história começou em 17 de dezembro de 2023, em uma chácara em Cândido Mota. Foi a primeira vez que nossos olhares se cruzaram — sem ainda saber tudo o que Deus estava preparando para nós dois.',
        'Dois dias depois, em 19 de dezembro, você mandou a primeira mensagem no Instagram. A partir dali, as conversas fluíram fácil e atravessaram o Natal e a virada para 2024.',
      ],
      noteLabel: 'Cândido Mota · SP',
      noteText: '“17/12/2023: o dia em que tudo começou.”',
    },
    {
      id: 'cap-2',
      roman: 'II',
      chapterLabel: 'Capítulo II',
      title: 'O reencontro',
      dateLabel: '15 Mar 2024',
      photo: {
        src: '/fotos/reencontro-01-card.png',
        label: 'Melhores amigos do ano',
        hint: 'public/fotos/reencontro-01.png',
      },
      photos: [
        {
          src: '/fotos/reencontro-01-card.png',
          label: 'Bests do ano',
          hint: 'public/fotos/reencontro-01.png',
        },
        {
          src: '/fotos/reencontro-02.jpeg',
          label: 'De mãos dadas',
          hint: 'public/fotos/reencontro-02.jpeg',
          objectPosition: 'center 75%',
        },
      ],
      paragraphs: [
        'Em fevereiro, por erros meus, acabamos nos afastando e ficamos mais de um mês sem conversar. Eu confesso que já não esperava receber uma mensagem sua tão cedo.',
        'Até que chegou o meu aniversário, em 15 de março, e você apareceu no WhatsApp me desejando parabéns. Pedi desculpas por tudo, voltamos a nos falar todos os dias e viramos verdadeiros melhores amigos — os famosos “bests”.',
      ],
      noteLabel: 'O melhor presente',
      noteText: 'Uma mensagem de aniversário que mudou o rumo da nossa história.',
    },
    {
      id: 'cap-3',
      roman: 'III',
      chapterLabel: 'Capítulo III',
      title: 'O dia em que eu me apaixonei',
      dateLabel: '13 Abr 2024',
      photo: {
        src: '/fotos/primeiras-fotos-01.jpg',
        label: 'Nossas primeiras fotos',
        hint: 'public/fotos/primeiras-fotos-01.jpg',
        objectPosition: 'center 42%',
      },
      photos: [
        {
          src: '/fotos/primeiras-fotos-01.jpg',
          label: 'Primeira foto juntos',
          hint: 'public/fotos/primeiras-fotos-01.jpg',
          objectPosition: 'center 42%',
        },
        {
          src: '/fotos/primeiras-fotos-02.jpg',
          label: 'Na sua casa',
          hint: 'public/fotos/primeiras-fotos-02.jpg',
          objectPosition: 'center 42%',
        },
        {
          src: '/fotos/primeiras-fotos-03.jpg',
          label: 'Notas combinando',
          hint: 'public/fotos/primeiras-fotos-03.jpg',
          objectPosition: 'center',
        },
      ],
      paragraphs: [
        'Cumpri minha promessa e, em 13 de abril de 2024, fui até a sua cidade e à sua casa pela primeira vez para conhecer seus pais e sua família.',
        'Você e sua família me receberam de um jeito tão acolhedor — e você preparou coisas tão gostosas com tanto carinho — que naquele dia eu me apaixonei de verdade por você, pela sua beleza e pelo seu cuidado. Foi ali também que tiramos nossas primeiras fotos juntos.',
      ],
      noteLabel: '13 de Abril',
      noteText: 'O dia em que descobri que você era única no mundo.',
    },
    {
      id: 'cap-4',
      roman: 'IV',
      chapterLabel: 'Capítulo IV',
      title: 'O primeiro beijo',
      dateLabel: 'Maio · 31 Mai 2024',
      photo: {
        src: '/fotos/nosso-primeiro-beijo-01.jpg',
        label: 'Nosso primeiro beijo',
        hint: 'public/fotos/nosso-primeiro-beijo-01.jpg',
        objectPosition: 'center 78%',
      },
      photos: [
        {
          src: '/fotos/nosso-primeiro-beijo-01.jpg',
          label: 'Nosso primeiro beijo',
          hint: 'public/fotos/nosso-primeiro-beijo-01.jpg',
          objectPosition: 'center 78%',
        },
        {
          src: '/fotos/nosso-primeiro-beijo-02.jpg',
          label: 'Sorriso depois',
          hint: 'public/fotos/nosso-primeiro-beijo-02.jpg',
          objectPosition: 'center 52%',
        },
      ],
      paragraphs: [
        'Em maio, tomei coragem, liguei para você, me declarei e disse que te amava — pedindo para começarmos o nosso rolinho e tentar construir algo nosso. Você aceitou, e começamos a viver esse sentimento guardadinho, ainda em segredo de todos.',
        'No final daquele mês, você veio para Cândido Mota e, em 31 de maio de 2024, na casa da sua avó, aconteceu o nosso primeiro beijo.',
      ],
      noteLabel: '31/05/2024',
      noteText: 'Nosso segredo favorito virou realidade naquele beijo.',
    },
    {
      id: 'cap-5',
      roman: 'V',
      chapterLabel: 'Capítulo V',
      title: 'Fim e recomeço',
      dateLabel: '28 Jul 2024',
      photo: {
        src: '/fotos/bolsinha-branca.jpeg',
        label: 'A bolsinha branca',
        hint: 'public/fotos/bolsinha-branca.jpeg',
        objectPosition: 'center 32%',
      },
      paragraphs: [
        'Entre junho e julho passamos por um momento difícil: você ficou confusa e acabou terminando o nosso rolinho. Durante suas férias lá no Sul, quase sem nos falar, cheguei a achar que tinha te perdido para sempre.',
        'Mas no seu aniversário, em 28 de julho, quis te mostrar o quanto te amava e te presenteei com aquela bolsinha branca que você ama até hoje. Depois da minha declaração, você veio até mim, nos perdoamos e voltamos juntos — muito mais certos do que queríamos.',
      ],
      noteLabel: '28/07/2024',
      noteText: 'Quando o amor falou mais alto que o medo.',
    },
    {
      id: 'cap-6',
      roman: 'VI',
      chapterLabel: 'Capítulo VI',
      title: 'O pedido',
      dateLabel: '07 Dez 2024',
      highlight: true,
      photo: {
        src: '/fotos/foto-pedido-namoro-02.png',
        label: 'O pedido de namoro',
        hint: 'public/fotos/foto-pedido-namoro-02.png',
        objectPosition: 'center 45%',
      },
      photos: [
        {
          src: '/fotos/foto-pedido-namoro-01.jpeg',
          label: 'Nossas alianças',
          hint: 'public/fotos/foto-pedido-namoro-01.jpeg',
          objectPosition: 'center 52%',
        },
        {
          src: '/fotos/foto-pedido-namoro-02.png',
          label: 'O momento do pedido',
          hint: 'public/fotos/foto-pedido-namoro-02.png',
          objectPosition: 'center 45%',
        },
        {
          src: '/fotos/foto-pedido-namoro-03.jpg',
          label: 'Oficialmente namorados',
          hint: 'public/fotos/foto-pedido-namoro-03.jpg',
          objectPosition: 'center 38%',
        },
        {
          src: '/fotos/foto-pedido-namoro-04.jpeg',
          label: 'Alianças na mão',
          hint: 'public/fotos/foto-pedido-namoro-04.jpeg',
          objectPosition: 'center 48%',
        },
      ],
      paragraphs: [
        'Em novembro de 2024 eu já tinha certeza: comprei nossas alianças e deixei tudo acertado com os seus pais. Ainda passamos por um último susto no fim do mês por erros meus, mas seu perdão no dia seguinte provou o tamanho do que estávamos construindo.',
        'E então chegou 7 de dezembro de 2024: preparei uma cestinha linda na sua casa e fiz o pedido oficial. O dia em que você disse sim e a nossa história ganhou alianças.',
      ],
      noteLabel: '★ 07/12/2024 ★',
      noteText: 'Oficialmente namorados — o começo dos nossos 2 anos.',
    },
    {
      id: 'cap-7',
      roman: 'VII',
      chapterLabel: 'Capítulo VII',
      title: 'Trilha, Cinema e São Paulo',
      dateLabel: 'Fev – Mar 2025',
      photo: {
        src: '/fotos/foto-trilha-01.jpg',
        label: 'Trilha em Bauru',
        hint: 'public/fotos/foto-trilha-01.jpg',
        objectPosition: 'center 35%',
      },
      photos: [
        {
          src: '/fotos/foto-trilha-01.jpg',
          label: 'Trilha em Bauru',
          hint: 'public/fotos/foto-trilha-01.jpg',
          objectPosition: 'center 35%',
        },
        {
          src: '/fotos/foto-trilha-02.jpeg',
          label: 'Coração na trilha',
          hint: 'public/fotos/foto-trilha-02.jpeg',
          objectPosition: 'center 8%',
        },
        {
          src: '/fotos/sao-paulo-01.jpg',
          label: 'Noite em São Paulo',
          hint: 'public/fotos/sao-paulo-01.jpg',
          objectPosition: 'center 42%',
        },
        {
          src: '/fotos/sao-paulo-02.jpg',
          label: '1ª viagem a SP',
          hint: 'public/fotos/sao-paulo-02.jpg',
          objectPosition: 'center 45%',
        },
        {
          src: '/fotos/sao-paulo-03.jpg',
          label: 'Congregando no Brás',
          hint: 'public/fotos/sao-paulo-03.jpg',
          objectPosition: 'center 45%',
        },
        {
          src: '/fotos/pizzaria-01.jpeg',
          label: 'Parabéns em Assis',
          hint: 'public/fotos/pizzaria-01.jpeg',
          objectPosition: 'center 42%',
        },
      ],
      paragraphs: [
        'Em 8 de fevereiro de 2025 fomos para Bauru no nosso primeiro “4 é par” com seu irmão e a Pamela — primeira trilha juntos, shopping e cinema, tudo pela primeira vez em um dia incrível.',
        'Em 1º de março, fizemos nossa primeira viagem a São Paulo (no apê do seu irmão, congregando pela primeira vez no Brás e na Água Rasa). E em 15 de março comemoramos meu primeiro aniversário como namorados numa pizzaria em Assis.',
      ],
      noteLabel: 'Primeiras vezes',
      noteText: 'Trilha, cinema, SP e pizza — colecionando estreias ao seu lado.',
    },
    {
      id: 'cap-8',
      roman: 'VIII',
      chapterLabel: 'Capítulo VIII',
      title: 'Show e 1º Dia dos Namorados',
      dateLabel: 'Abr – Jun 2025',
      photo: {
        src: '/fotos/show.jpeg',
        label: 'Show do Jonathan Nemer',
        hint: 'public/fotos/show.jpeg',
        objectPosition: 'center 45%',
      },
      photos: [
        {
          src: '/fotos/show.jpeg',
          label: 'Show do Jonathan Nemer',
          hint: 'public/fotos/show.jpeg',
          objectPosition: 'center 45%',
        },
        {
          src: '/fotos/dia-dos-namorados-01.jpeg',
          label: 'Flores na escola',
          hint: 'public/fotos/dia-dos-namorados-01.jpeg',
          objectPosition: 'center 56%',
        },
        {
          src: '/fotos/dia-dos-namorados-03.png',
          label: 'Cartinha e buquê',
          hint: 'public/fotos/dia-dos-namorados-03.png',
          objectPosition: 'center 50%',
        },
        {
          src: '/fotos/dia-dos-namorados-02.jpeg',
          label: 'Rosas guardadas no quadro',
          hint: 'public/fotos/dia-dos-namorados-02.jpeg',
          objectPosition: 'center 52%',
        },
      ],
      paragraphs: [
        'Em abril voltamos para São Paulo para o nosso primeiro show juntos: o stand-up do Jonathan Nemer! Rimos demais e ainda tiramos fotos com ele e com o Marcelinho Carioca, que também estava assistindo.',
        'Já em 12 de junho de 2025, no nosso primeiro Dia dos Namorados, não pudemos estar juntos pessoalmente — mas fiz questão de mandar flores para você na escola, e ver o quanto você amou fez meu dia.',
      ],
      noteLabel: 'Abril & Junho · 2025',
      noteText: 'De boas risadas em SP a flores surpresa no Dia dos Namorados.',
    },
    {
      id: 'cap-9',
      roman: 'IX',
      chapterLabel: 'Capítulo IX',
      title: 'Nosso Primeiro Ano e a Sua Música',
      dateLabel: 'Jul – Dez 2025',
      highlight: true,
      photo: {
        src: '/fotos/aniversario-17-anos.jpeg',
        label: 'Seus 17 anos',
        hint: 'public/fotos/aniversario-17-anos.jpeg',
        objectPosition: 'center 32%',
      },
      photos: [
        {
          src: '/fotos/aniversario-17-anos.jpeg',
          label: 'Seus 17 anos',
          hint: 'public/fotos/aniversario-17-anos.jpeg',
          objectPosition: 'center 32%',
        },
        {
          src: '/fotos/aniversario-17-anos-02.png',
          label: 'Presente dos 17 anos',
          hint: 'public/fotos/aniversario-17-anos-02.png',
          objectPosition: 'center 62%',
        },
        {
          src: '/fotos/aniversario-01-ano-namoro.png',
          label: 'Surpresa de 1 ano',
          hint: 'public/fotos/aniversario-01-ano-namoro.png',
          objectPosition: 'center 82%',
        },
        {
          src: '/fotos/aniversario-01-namoro-01.png',
          label: 'Ela e o ursão',
          hint: 'public/fotos/aniversario-01-namoro-01.png',
          objectPosition: 'center 35%',
        },
        {
          src: '/fotos/aniversario-01-namoro-02.png',
          label: 'Sob o céu estrelado',
          hint: 'public/fotos/aniversario-01-namoro-02.png',
          objectPosition: 'center 38%',
        },
        {
          src: '/fotos/aniversario-01-namoro-03.png',
          label: 'Nosso 1º ano juntos',
          hint: 'public/fotos/aniversario-01-namoro-03.png',
          objectPosition: 'center 35%',
        },
      ],
      paragraphs: [
        'Em 28 de julho de 2025 celebramos seus 17 anos — o primeiro aniversário seu que passamos juntos oficialmente namorando, comemorando cada detalhe da pessoa incrível que você é.',
        'E quando fechou o ano, em 7 de dezembro de 2025, chegou nosso primeiro aniversário de namoro: preparei uma surpresa especial para você, e você me emocionou fazendo uma música para mim. Foi simplesmente inesquecível.',
      ],
      noteLabel: '★ 1 Ano · 07/12/2025 ★',
      noteText: 'Uma surpresa, uma música feita por você e 365 dias inesquecíveis.',
    },
    {
      id: 'cap-10',
      roman: 'X',
      chapterLabel: 'Capítulo X',
      title: 'Moletom de casal e virada do ano',
      dateLabel: 'Dez 2025 – Jan 2026',
      photo: {
        src: '/fotos/moletom-casal-01.jpeg',
        label: 'Moletom de casal',
        hint: 'public/fotos/moletom-casal-01.jpeg',
        objectPosition: 'center 42%',
      },
      photos: [
        {
          src: '/fotos/moletom-casal-01.jpeg',
          label: 'Moletom de casal',
          hint: 'public/fotos/moletom-casal-01.jpeg',
          objectPosition: 'center 42%',
        },
        {
          src: '/fotos/moletom-casal-02.jpeg',
          label: 'Combinando juntos',
          hint: 'public/fotos/moletom-casal-02.jpeg',
          objectPosition: 'center 52%',
        },
        {
          src: '/fotos/fim-de-ano-01.png',
          label: 'Luzes de fim de ano',
          hint: 'public/fotos/fim-de-ano-01.png',
          objectPosition: 'center 48%',
        },
        {
          src: '/fotos/fim-de-ano-02.png',
          label: 'De mãos dadas',
          hint: 'public/fotos/fim-de-ano-02.png',
          objectPosition: 'center 55%',
        },
        {
          src: '/fotos/ano-novo-01.jpeg',
          label: 'Feliz Ano Novo 2026',
          hint: 'public/fotos/ano-novo-01.jpeg',
          objectPosition: 'center 32%',
        },
        {
          src: '/fotos/ano-novo-02.jpeg',
          label: 'Virada juntos',
          hint: 'public/fotos/ano-novo-02.jpeg',
          objectPosition: 'center 32%',
        },
        {
          src: '/fotos/chacara-01.png',
          label: 'Piscina na chácara',
          hint: 'public/fotos/chacara-01.png',
          objectPosition: 'center 52%',
        },
        {
          src: '/fotos/chacara-02.png',
          label: 'Sol e vôlei na chácara',
          hint: 'public/fotos/chacara-02.png',
          objectPosition: 'center 48%',
        },
      ],
      paragraphs: [
        'No fim de 2025 passamos nosso primeiro fim de ano juntos e estreamos nosso primeiro moletom de casal — foi maravilhoso! Na virada, ficamos pela primeira vez juntos em uma chácara, com churrasquinho e vôlei na água inesquecível.',
        'Gostamos tanto que em janeiro voltamos lá mais algumas vezes: teve ainda mais vôlei na piscina e até história de espírito à noite — misericórdia, kkkkkk!',
      ],
      noteLabel: 'Virada 2025 → 2026',
      noteText: 'Moletom combinando, churrasco, vôlei na água e boas risadas.',
    },
    {
      id: 'cap-11',
      roman: 'XI',
      chapterLabel: 'Capítulo XI',
      title: 'Aventuras e Aniversário',
      dateLabel: 'Fev – Mar 2026',
      photo: {
        src: '/fotos/tirolesa-01.jpeg',
        label: 'Dia de aventura',
        hint: 'public/fotos/tirolesa-01.jpeg',
        objectPosition: 'center 35%',
      },
      photos: [
        {
          src: '/fotos/tirolesa-01.jpeg',
          label: 'Dia de aventura',
          hint: 'public/fotos/tirolesa-01.jpeg',
          objectPosition: 'center 35%',
        },
        {
          src: '/fotos/tirolesa.jpg',
          label: 'Beijo no passeio',
          hint: 'public/fotos/tirolesa.jpg',
          objectPosition: 'center 38%',
        },
        {
          src: '/fotos/tirolesa-02.jpg',
          label: 'Descanso na rede',
          hint: 'public/fotos/tirolesa-02.jpg',
          objectPosition: 'center 65%',
        },
        {
          src: '/fotos/tirolesa-03.jpg',
          label: 'Carinho no passeio',
          hint: 'public/fotos/tirolesa-03.jpg',
          objectPosition: 'center 45%',
        },
      ],
      paragraphs: [
        'Em fevereiro de 2026 fomos com seu irmão e a Pamela para aquele lugarzinho sensacional: comemos bem, fizemos trilha, vimos cachoeira, descansamos na rede, conhecemos as casinhas e descemos na tirolesa!',
        'Depois veio o meu segundo aniversário juntos (15/03): eu já achava que você não conseguiria vir, mas você apareceu nos últimos segundos e transformou o meu dia em algo maravilhoso.',
      ],
      noteLabel: 'Fev & Mar · 2026',
      noteText: 'Aventura na tirolesa e a melhor aparição surpresa no meu aniversário.',
    },
    {
      id: 'cap-12',
      roman: 'XII',
      chapterLabel: 'Capítulo XII',
      title: 'Flores, Projeto Férias e Copa do Mundo',
      dateLabel: 'Jun – Jul 2026',
      photo: {
        src: '/fotos/projeto-ferias-01.jpeg',
        label: 'Flores na escola',
        hint: 'public/fotos/projeto-ferias-01.jpeg',
        objectPosition: 'center 38%',
      },
      photos: [
        {
          src: '/fotos/projeto-ferias-01.jpeg',
          label: 'Flores na escola',
          hint: 'public/fotos/projeto-ferias-01.jpeg',
          objectPosition: 'center 38%',
        },
        {
          src: '/fotos/projeto-ferias-02.jpeg',
          label: '2º Dia dos Namorados',
          hint: 'public/fotos/projeto-ferias-02.jpeg',
          objectPosition: 'center 32%',
        },
        {
          src: '/fotos/projeto-ferias-03.jpeg',
          label: 'Vasinho de flores',
          hint: 'public/fotos/projeto-ferias-03.jpeg',
          objectPosition: 'center 52%',
        },
        {
          src: '/fotos/projeto-ferias-04.jpeg',
          label: 'Projeto Férias juntos',
          hint: 'public/fotos/projeto-ferias-04.jpeg',
          objectPosition: 'center 38%',
        },
      ],
      paragraphs: [
        'Em 12 de junho de 2026, nosso segundo Dia dos Namorados, mandei flores de novo na escola — dessa vez com um vasinho que você amou com força. No começo de julho participamos juntos do Projeto Férias em Cândido Mota: uma semana congregando lado a lado que renovou minhas forças e fortaleceu nossa união com Deus.',
        'Ainda em julho assistimos juntos nossa primeira Copa do Mundo — uma montanha-russa de emoções torcendo pelo Brasilzão (mesmo com a derrota no fim!).',
      ],
      noteLabel: 'Fé & Emoção',
      noteText: 'Uma semana abençoada no Projeto Férias e nossa 1ª Copa juntos.',
    },
    {
      id: 'cap-13',
      roman: 'XIII',
      chapterLabel: 'Capítulo XIII',
      title: 'Férias de julho e seus 18 anos',
      dateLabel: '28 Jul 2026',
      photo: {
        src: '/fotos/aniversario-18-anos-card.jpg',
        fullSrc: '/fotos/aniversario-18-anos.jpeg',
        label: 'Seus 18 anos',
        hint: 'public/fotos/aniversario-18-anos.jpeg',
      },
      photos: [
        {
          src: '/fotos/aniversario-18-anos-card.jpg',
          fullSrc: '/fotos/aniversario-18-anos.jpeg',
          label: 'Seus 18 anos',
          hint: 'public/fotos/aniversario-18-anos.jpeg',
        },
        {
          src: '/fotos/aniversario-18-anos-02-card.jpg',
          fullSrc: '/fotos/aniversario-18-anos-02.jpeg',
          label: 'Olhar apaixonado',
          hint: 'public/fotos/aniversario-18-anos-02.jpeg',
        },
        {
          src: '/fotos/aniversario-18-anos-03-card.jpg',
          fullSrc: '/fotos/aniversario-18-anos-03.jpeg',
          label: 'Beijo de parabéns',
          hint: 'public/fotos/aniversario-18-anos-03.jpeg',
        },
      ],
      paragraphs: [
        'Nas férias de julho você precisou viajar para o Sul sem mim, já que eu não tive férias. Foi muito triste ficar longe quando tudo o que mais queríamos era passar aquelas semanas juntos.',
        'Mas logo chegou 28 de julho: o seu aniversário de 18 anos! Ver você virando uma adulta, uma mulher tão incrível, forte e espetacular, me encheu de orgulho e gratidão por caminhar ao seu lado.',
      ],
      noteLabel: '28/07/2026 · 18 Anos',
      noteText: 'Você se tornou uma mulher espetacular — e eu te admiro cada dia mais.',
    },
    {
      id: 'cap-14',
      roman: 'XIV',
      chapterLabel: 'Capítulo XIV',
      title: 'Primeiro Date e Parque de diversões',
      dateLabel: 'Set – Nov 2026',
      photo: {
        src: '/fotos/toy-04.jpeg',
        label: 'Nosso date no Toy',
        hint: 'public/fotos/toy-04.jpeg',
        objectPosition: 'center 8%',
      },
      photos: [
        {
          src: '/fotos/toy-04.jpeg',
          label: 'Nosso date no Toy',
          hint: 'public/fotos/toy-04.jpeg',
          objectPosition: 'center 8%',
        },
        {
          src: '/fotos/toy-01.jpeg',
          label: 'De mãos dadas',
          hint: 'public/fotos/toy-01.jpeg',
          objectPosition: 'center 62%',
        },
        {
          src: '/fotos/toy-02.jpeg',
          label: 'Alianças na mesa',
          hint: 'public/fotos/toy-02.jpeg',
          objectPosition: 'center 52%',
        },
        {
          src: '/fotos/toy-03.jpeg',
          label: 'Almoço só nós dois',
          hint: 'public/fotos/toy-03.jpeg',
          objectPosition: 'center 55%',
        },
        {
          src: '/fotos/toy-05-card.jpg',
          label: 'Na janela do Toy',
          hint: 'public/fotos/toy-05.jpeg',
          objectPosition: 'center 62%',
        },
      ],
      paragraphs: [
        'Em 27 de setembro de 2026 tivemos o nosso primeiro date totalmente a sós, lá no Toy. Só nós dois curtindo sem nenhuma preocupação — foi simplesmente espetacular e inesquecível!',
        'E para fechar o ano, em novembro, fomos pela primeira vez ao parque de diversões e depois saímos em um “4 é par” com o Gustavo e a namorada dele. Nos divertimos demais — e mesmo sem termos tirado fotos naquele dia, cada risada ficou gravada na memória.',
      ],
      noteLabel: 'Set & Nov · 2026',
      noteText: 'Date inesquecível no Toy e diversão sem fim no parque.',
    },
    {
      id: 'cap-15',
      roman: 'XV',
      chapterLabel: 'Capítulo XV',
      title: 'Lutas, fé e nossos dois anos',
      dateLabel: '07 Dez 2026',
      highlight: true,
      photo: {
        src: '/fotos/dois-anos-01.jpeg',
        label: '2 Anos de Nós',
        hint: 'public/fotos/dois-anos-01.jpeg',
        objectPosition: 'center 26%',
      },
      photos: [
        {
          src: '/fotos/dois-anos-01.jpeg',
          label: '2 Anos de Nós',
          hint: 'public/fotos/dois-anos-01.jpeg',
          objectPosition: 'center 26%',
        },
        {
          src: '/fotos/dois-anos-02.jpeg',
          label: 'Meu porto seguro',
          hint: 'public/fotos/dois-anos-02.jpeg',
          objectPosition: 'center 35%',
        },
        {
          src: '/fotos/dois-anos-03.jpeg',
          label: 'Orgulho de você',
          hint: 'public/fotos/dois-anos-03.jpeg',
          objectPosition: 'center 42%',
        },
      ],
      paragraphs: [
        '2026 foi um ano pesado e cheio de provas: distância, falta de tempo, minha faculdade, seus vestibulares e minhas lutas na congregação — onde quase parei, mas você foi minha força e minha estrutura para não desistir.',
        'Vencemos tudo juntos graças a Deus! Que venha 2027 com meu primeiro emprego na área, sua faculdade, nossa fé firme e, no tempo de Deus, nosso casamento e nossos filhos.',
      ],
      noteLabel: '★ 07/12/2026 · 2 Anos ★',
      noteText: 'Se chegamos até aqui, foi porque lutamos juntos e com Deus.',
    },
  ] satisfies StoryChapter[],

  constellations: [
    {
      id: 'c1',
      name: 'Primeiro Olhar',
      date: '17 Dez 2023',
      story: 'A estrela mais brilhante marca a chácara em Cândido Mota onde nossos caminhos se cruzaram.',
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
      name: 'O Pedido',
      date: '07 Dez 2024',
      story: 'As alianças, a cestinha na sua casa e o “sim” mais bonito da minha vida.',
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
      name: 'Projeto Férias',
      date: 'Jul 2026',
      story: 'Uma semana congregando juntos em Cândido Mota que renovou minha fé e nos uniu ainda mais.',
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
      name: 'Noite no Toy',
      date: '27 Set 2026',
      story: 'Nosso primeiro date totalmente a sós — sem preocupações, só nós dois.',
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
      name: 'Nosso Futuro',
      date: '2027 & Sempre',
      story: 'Emprego, faculdade, casamento, filhos e todos os planos entregues nas mãos de Deus.',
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
    // Página 21 — Nossas Polaroides (Encontros & momentos especiais)
    {
      id: 'p1',
      src: '/fotos/album/album-01.jpg',
      hint: 'public/fotos/album/album-01.jpg',
      date: 'Nossos encontros',
      title: 'Olhar de carinho',
      location: 'Mesa para dois',
      backNote: 'Aquele seu jeito de apoiar o queixo na mão e me olhar com carinho derrete meu coração.',
      rotation: -1.3,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 45%',
    },
    {
      id: 'p2',
      src: '/fotos/album/album-05.jpg',
      hint: 'public/fotos/album/album-05.jpg',
      date: 'Nossa história',
      title: 'Beijo no espelho',
      location: 'Clima retrô',
      backNote: 'Um registro clássico de nós dois: aliança no dedo, abraço apertado e muito amor.',
      rotation: 1.1,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 38%',
    },
    {
      id: 'p3',
      src: '/fotos/album/9.jpg',
      hint: 'public/fotos/album/9.jpg',
      date: 'Pôr do sol',
      title: 'Luz dourada',
      location: 'No carro',
      backNote: 'O sol batendo no seu rosto nesse fim de tarde deixou tudo ainda mais lindo.',
      rotation: -1.0,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 38%',
    },
    {
      id: 'p4',
      src: '/fotos/album/album-06.jpg',
      hint: 'public/fotos/album/album-06.jpg',
      date: '25 Mai 2025',
      title: 'Rosto colado',
      location: 'Só nós dois',
      backNote: 'Bochecha colada, sorriso bobo e a certeza de que eu não trocaria esse momento por nada.',
      rotation: 1.1,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 45%',
    },
    {
      id: 'p5',
      src: '/fotos/album/10.jpg',
      hint: 'public/fotos/album/10.jpg',
      date: 'Dia de sol',
      title: 'Abraço sob o céu',
      location: 'Combinando de preto',
      backNote: 'Quando você me abraça assim, o mundo inteiro fica em paz.',
      rotation: -1.2,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 48%',
    },
    {
      id: 'p6',
      src: '/fotos/album/foto-pedido-namoro-02.png',
      hint: 'public/fotos/album/foto-pedido-namoro-02.png',
      date: '07 Dez 2024',
      title: 'O pedido de namoro',
      location: 'Alianças & cestinha',
      backNote: 'O dia em que tudo ficou oficial — o meu sim favorito na vida.',
      rotation: 1.2,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 35%',
    },

    // Página 22 — Mais Lembranças (Espelhos, passeios & rotina)
    {
      id: 'p7',
      src: '/fotos/album/album-02.jpg',
      hint: 'public/fotos/album/album-02.jpg',
      date: 'Rotina juntos',
      title: 'Parceria no treino',
      location: 'Academia',
      backNote: 'Até nos treinos combinando de preto a gente se diverte e dá força um pro outro.',
      rotation: 1.0,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 32%',
    },
    {
      id: 'p8',
      src: '/fotos/album/album-03.jpg',
      hint: 'public/fotos/album/album-03.jpg',
      date: 'Em casa',
      title: 'Sorriso no espelho',
      location: 'Nosso jeitinho',
      backNote: 'Qualquer espelho vira motivo pra gente guardar mais uma lembrança juntos.',
      rotation: -1.2,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 34%',
    },
    {
      id: 'p9',
      src: '/fotos/album/album-04.jpg',
      hint: 'public/fotos/album/album-04.jpg',
      date: 'Em casa',
      title: 'Biquinho mais lindo',
      location: 'Espontânea',
      backNote: 'Seu biquinho fofo enquanto eu te abraço — impossível não sorrir olhando essa foto.',
      rotation: 1.1,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 34%',
    },
    {
      id: 'p10',
      src: '/fotos/album/album-07.jpg',
      hint: 'public/fotos/album/album-07.jpg',
      date: 'Fim de tarde',
      title: 'Abraço por trás',
      location: 'Juntinhos',
      backNote: 'Meu lugar favorito no mundo é te abraçando assim, bem pertinho.',
      rotation: -1.1,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 48%',
    },
    {
      id: 'p11',
      src: '/fotos/album/8-card.jpg',
      hint: 'public/fotos/album/8.jpg',
      date: 'No espelho',
      title: 'Cliquinho nosso',
      location: 'Sorriso largo',
      backNote: 'Eu todo bobo sorrindo na foto só por ter você do meu lado.',
      rotation: 1.2,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 40%',
    },
    {
      id: 'p12',
      src: '/fotos/album/15.jpg',
      hint: 'public/fotos/album/15.jpg',
      date: 'Dezembro',
      title: 'Passeio & chocolates',
      location: 'Comprando juntos',
      backNote: 'Até dar uma voltinha na loja vira um date especial quando é com você.',
      rotation: -1.0,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 30%',
    },

    // Página 23 — Momentos Espontâneos (Carinho, preguiça & risadas)
    {
      id: 'p13',
      src: '/fotos/album/11.jpg',
      hint: 'public/fotos/album/11.jpg',
      date: 'Passeio',
      title: 'Beijo na bochecha',
      location: 'Carinho',
      backNote: 'Não resisto a dar um beijo nessa bochecha e ver essa carinha linda.',
      rotation: -1.2,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 38%',
    },
    {
      id: 'p14',
      src: '/fotos/album/12.jpg',
      hint: 'public/fotos/album/12.jpg',
      date: 'Aconchego',
      title: 'Noite de pijama',
      location: 'Em casa',
      backNote: 'Os momentos mais simples de pijama são os que mais aquecem meu coração.',
      rotation: 1.0,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 48%',
    },
    {
      id: 'p15',
      src: '/fotos/album/13.jpg',
      hint: 'public/fotos/album/13.jpg',
      date: 'Tarde leve',
      title: 'Preguiça no sofá',
      location: 'Risadas',
      backNote: 'Deitadinhos no sofá, sem pressa nenhuma — a paz de estar com quem a gente ama.',
      rotation: -1.1,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 46%',
    },
    {
      id: 'p16',
      src: '/fotos/album/20.jpg',
      hint: 'public/fotos/album/20.jpg',
      date: 'Descanso',
      title: 'Coladinhos na rede',
      location: 'Carinho',
      backNote: 'Cabeça encostada, biquinho seu e meu sorriso de quem tem tudo o que precisa.',
      rotation: 1.2,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 48%',
    },
    {
      id: 'p17',
      src: '/fotos/album/18.jpg',
      hint: 'public/fotos/album/18.jpg',
      date: 'Só nós dois',
      title: 'Chamego bom',
      location: 'Aconchego',
      backNote: 'O carinho no rosto e a paz no seu abraço que recarregam todas as minhas forças.',
      rotation: -1.0,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 46%',
    },
    {
      id: 'p18',
      src: '/fotos/album/21.jpg',
      hint: 'public/fotos/album/21.jpg',
      date: 'Sorriso sincero',
      title: 'Rosto no rosto',
      location: 'Juntinhos',
      backNote: 'Olhar essa foto me lembra o quanto sou abençoado por ter você comigo.',
      rotation: 1.1,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 45%',
    },

    // Página 24 — Rumo aos 2 Anos (Noites, celebrações & 2 anos)
    {
      id: 'p19',
      src: '/fotos/album/17.jpg',
      hint: 'public/fotos/album/17.jpg',
      date: 'À noite',
      title: 'De volta pra casa',
      location: 'No carro',
      backNote: 'Até no banco do carro à noite a gente consegue transformar tudo em lembrança boa.',
      rotation: 1.0,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 46%',
    },
    {
      id: 'p20',
      src: '/fotos/album/19.jpg',
      hint: 'public/fotos/album/19.jpg',
      date: 'Saída juntos',
      title: 'Noite especial',
      location: 'Sorrisos',
      backNote: 'Você linda de vermelho e nós dois aproveitando mais uma noite inesquecível.',
      rotation: -1.1,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 52%',
    },
    {
      id: 'p21',
      src: '/fotos/album/22.jpg',
      hint: 'public/fotos/album/22.jpg',
      date: 'Dia leve',
      title: 'Brilho no olhar',
      location: 'Nós dois',
      backNote: 'Cada fase ao seu lado me faz te admirar e te amar ainda mais.',
      rotation: 1.2,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 50%',
    },
    {
      id: 'p22',
      src: '/fotos/album/23-card.jpg',
      hint: 'public/fotos/album/23.jpg',
      date: 'Todo mês',
      title: 'Nosso dia 07',
      location: 'Testa colada',
      backNote: 'Cada dia 07 é um lembrete da bênção que Deus colocou na minha vida: você.',
      rotation: -1.2,
      tapeColor: 'bg-[#E6A8B8]/55',
      objectPosition: 'center 40%',
    },
    {
      id: 'p23',
      src: '/fotos/album/ano-novo-01.jpeg',
      hint: 'public/fotos/album/ano-novo-01.jpeg',
      date: 'Dez 2025',
      title: 'Virada juntos',
      location: 'Ano Novo',
      backNote: 'Começar um ano novo ao seu lado foi a realização de um sonho.',
      rotation: 1.1,
      tapeColor: 'bg-[#9CB4D8]/55',
      objectPosition: 'center 38%',
    },
    {
      id: 'p24',
      src: '/fotos/album/dois-anos-01.jpeg',
      hint: 'public/fotos/album/dois-anos-01.jpeg',
      date: '07 Dez 2026',
      title: '2 Anos de Nós',
      location: 'Rumo ao futuro',
      backNote: 'Dois anos de amor, fé e superação — e a nossa história está só começando.',
      rotation: -1.1,
      tapeColor: 'bg-[#E8C67D]/55',
      objectPosition: 'center 35%',
    },
  ] satisfies PolaroidItem[],

  letter: {
    title: 'Uma carta para você',
    dateLabel: '07 de Dezembro · 2 Anos de Nós',
    paragraphs: [
      'Meu amor, minha princesa,',
      'Hoje completamos dois anos de namoro — dois anos desde o dia em que colocamos nossas alianças e oficializamos aquilo que o meu coração já sabia muito antes. E, olhando para trás, para aquele 17 de dezembro de 2023 em Cândido Mota, eu sinceramente não consigo mais imaginar como seria a minha vida se o seu caminho nunca tivesse cruzado com o meu. Ela seria certamente mais cinza, mais lenta, mais vazia. Você chegou e trouxe cor para cantos da minha existência que eu nem sabia que precisavam de luz.',
      'Eu queria conseguir colocar em palavras o tamanho exato do que eu sinto por você, mas a verdade é que nenhuma frase dá conta, e nenhum idioma inteiro guarda palavras suficientes para traduzir o que você significa para mim. Ainda assim, deixei o meu coração falar neste livro — porque o que nós vivemos merece ser lembrado, honrado e celebrado.',
      'Obrigado por existir, Leonara. Obrigado por, entre tantas possibilidades e tantas pessoas neste mundo imenso, ter escolhido caminhar comigo e ter escolhido ficar. Obrigado por cada mensagem de bom dia que muda o rumo da minha manhã, por cada ligação no meio do dia só para dividir como foram as horas, por cada risada sincera — até das minhas piadas sem tanta graça. Obrigado por segurar a minha mão nos dias nublados, por chorar comigo quando o peso apertou e por vibrar comigo em cada pequena conquista como se fosse sua também.',
      'Você é, sem sombra de dúvida, a pessoa mais incrível que eu já conheci. Eu me apaixono todos os dias pela sua força — essa capacidade rara de enfrentar qualquer desafio sem jamais perder a doçura. Me encanto com a sua inteligência, com a sensibilidade com que você enxerga o mundo, com a sua generosidade genuína e com o dom único que você tem de fazer quem está ao seu redor se sentir amado e especial. Eu sou prova viva disso todos os dias. Você carrega uma energia incomparável, daquelas que eu peço a Deus para ter ao meu lado até o meu último dia nesta terra.',
      'Você brilha como estrela em noite clara — dessas que fazem a gente parar tudo e levantar os olhos para o céu só para admirar. Ilumina os meus dias como o sol ilumina a manhã, sem precisar de esforço algum, apenas por existir. E é rara e valiosa como um diamante: lapidada pela vida, firme nas provações e dona de um brilho que nada nem ninguém neste mundo consegue apagar. Que privilégio imenso o meu poder chamar você de meu amor.',
      'E eu não poderia escrever esta carta sem olhar com gratidão para tudo o que vencemos em 2026. Foi um ano duro, cheio de provas silenciosas: a distância que tantas vezes apertou o peito, a falta de tempo, o cansaço da minha faculdade, a correria e a pressão dos seus vestibulares, e as lutas difíceis que enfrentei na congregação. Em vários momentos eu quase parei, quase deixei o desânimo vencer — mas foi Deus usando você, a sua fé, a sua paciência e o seu abraço que me deram a estrutura necessária para permanecer de pé. Se chegamos até aqui, foi porque lutamos juntos e nunca soltamos a mão um do outro.',
      'Me perdoe por não ter condições agora de te dar um grande presente material à altura de tudo o que você merece. Mas eu construí cada página deste livro com a alma inteira, guardando nossas memórias, nossas fotos e os nossos sonhos, para que você nunca se esqueça do quanto é amada e do quanto o nosso relacionamento é o bem mais precioso que eu carrego.',
      'Porque você merece ser celebrada não apenas no dia 7 de dezembro, mas em todos os dias comuns do calendário. Você merece flores sem motivo, palavras sinceras de carinho, proteção, respeito, fidelidade e alguém que olhe para você e a escolha de novo, todos os dias — nos dias fáceis e, principalmente, nos dias difíceis. É esse homem que eu me esforço para ser para você: hoje, amanhã e em todos os anos que ainda virão.',
      'Que venha 2027 com fé renovada, para continuarmos lutando lado a lado pelas nossas conquistas mais próximas: o meu primeiro emprego na área e o início da sua tão sonhada faculdade. E que, lá na frente, no momento perfeito que Deus já desenhou para nós, possamos ver essa distância virar apenas lembrança antiga — celebrando o nosso casamento diante de Deus, construindo o nosso lar cheio de paz e recebendo os nossos filhos para contar a eles como começou a história mais bonita das nossas vidas.',
      'Feliz dois anos de nós, minha princesa. Você é o melhor presente que Deus e a vida já colocaram nas minhas mãos. Eu te amo mais do que cabem em todas as páginas deste livro — eu te amo mil milhões, de todo o meu coração, hoje, amanhã e para sempre.',
    ],
    signature: 'Com todo o meu amor, hoje e sempre,',
  },

  openWhenLetters: [
    {
      id: 'ow1',
      tag: 'Saudade',
      prompt: 'Abra quando estiver com saudade',
      message:
        'Se você abriu esta cartinha agora, provavelmente o coração apertou por causa da distância — e eu quero que você saiba que eu também sinto esse aperto quase todos os dias. A gente já provou o quanto dói ficar longe, como naquelas férias de julho em que você foi para o Sul ou nas semanas corridas em que o tempo parecia nunca sobrar.\n\nMas sabe o que me consola? A saudade só dói desse tamanho porque o que a gente vive junto é verdadeiro demais. Quando ela bater forte, fecha os olhos por alguns segundos e lembra do nosso último abraço apertado, da testa encostada, da paz que só existe quando estamos no mesmo lugar.\n\nMesmo longe dos seus olhos agora, você nunca sai dos meus pensamentos nem das minhas orações. Já estou contando os minutos para te puxar para perto de novo e matar essa saudade do jeito que a gente merece.',
    },
    {
      id: 'ow2',
      tag: 'Cansaço',
      prompt: 'Abra quando o dia for pesado',
      message:
        'Amor, eu sei que têm dias em que o mundo parece pesado demais para os seus ombros — dias em que a cabeça não para, a pressão aperta, o cansaço vence e dá vontade de só silenciar tudo. Eu vi de perto o quanto você se cobra e o quanto lutou nos vestibulares e em cada responsabilidade dessa nova fase.\n\nQuero te lembrar de uma coisa muito importante: comigo você não precisa fingir que está tudo bem, nem precisa ser forte o tempo inteiro. Você pode baixar a guarda, chorar se precisar, falar tudo o que está entalado ou só ficar quietinha no meu abraço.\n\nRespira fundo, solta o peso de hoje e lembra que você nunca carrega nada sozinha. Enquanto eu estiver aqui, o meu ombro, o meu colo e a minha paciência vão ser sempre o seu lugar seguro para descansar.',
    },
    {
      id: 'ow3',
      tag: 'Alegria',
      prompt: 'Abra quando algo bom acontecer',
      message:
        'Antes de qualquer coisa: que alegria imensa saber que hoje o seu coração está leve e sorrindo! Eu amo ver o brilho diferente que aparece nos seus olhos quando você me conta uma novidade boa — é uma das cenas mais bonitas da minha vida.\n\nGuarda esse momento com carinho, comemora de verdade e não diminui nenhuma conquista sua, por menor que pareça. Eu acompanho a sua caminhada desde os seus 15 anos e sei exatamente o quanto você se esforça, ora e merece cada porta que Deus abre para você.\n\nPode me ligar ou me mandar mensagem agora mesmo contando cada detalhe, porque não existe nada neste mundo que me dê mais orgulho do que celebrar a sua vida e vibrar com cada vitória sua ao seu lado.',
    },
    {
      id: 'ow4',
      tag: 'Fé',
      prompt: 'Abra quando precisar de força',
      message:
        'Se hoje a caminhada parecer difícil e a dúvida tentar falar mais alto, para um instante e olha para trás comigo. Lembra de tudo o que enfrentamos em 2026: as lutas, a falta de tempo, o cansaço e os momentos em que eu mesmo quase parei — e Deus usou você para ser minha estrutura e me manter de pé.\n\nLembra também daquela semana abençoada no Projeto Férias em Cândido Mota, da paz que sentimos congregando juntos e de quantas vezes a mão de Deus nos sustentou exatamente quando parecia não haver saída. Ele nunca nos trouxe até aqui para nos deixar no meio do caminho.\n\nQuando as suas forças faltarem, apoia em mim e entrega tudo em oração. Eu estou dobrando os joelhos por você, pedindo a Deus que renove o seu ânimo, guarde o seu coração e te dê a certeza de que essa tempestade também vai passar.',
    },
    {
      id: 'ow5',
      tag: 'Carinho',
      prompt: 'Abra para lembrar o quanto é incrível',
      message:
        'Eu queria que, pelo menos por cinco minutos, você conseguisse se enxergar pelos meus olhos. Se você se visse do jeito que eu te vejo, nunca mais duvidaria do seu valor, da sua beleza ou da luz que você carrega.\n\nDesde aquele primeiro olhar na chácara em Cândido Mota, lá em dezembro de 2023, você transformou a minha vida de um jeito que eu nem sabia ser possível. Eu te admiro pela mulher espetacular que você se tornou aos 18 anos: doce, forte, fiel, carinhosa e dona de um coração que acolhe e levanta quem está por perto.\n\nNunca se esqueça de que você é amada nos detalhes — não só nos dias bonitos e arrumados, mas no seu jeitinho espontâneo, no seu riso, no seu cuidado e em tudo o que faz você ser exatamente a Leonara que eu escolheria mil vezes de novo.',
    },
    {
      id: 'ow6',
      tag: 'Futuro',
      prompt: 'Abra quando sonhar com a gente',
      message:
        'Toda vez que eu paro para imaginar o nosso futuro, o meu coração se enche de paz. Penso em tudo o que ainda vamos viver a partir de 2027: eu conquistando meu primeiro emprego na área, você realizando o sonho da sua faculdade, nós dois comemorando cada degrau vencido depois de tanta luta.\n\nSonho com o dia em que a saudade não vai mais precisar dizer tchau no fim do encontro — com a nossa casa cheia de risada, de fé e de cuidado, com o dia do nosso casamento diante de Deus e com os nossos filhos correndo pela sala, ouvindo a história de como o papai e a mamãe se conheceram em Cândido Mota.\n\nTudo o que estamos plantando hoje com paciência, renúncia e oração vai florescer no tempo perfeito de Deus. O melhor da nossa história ainda está na frente — e eu mal posso esperar para viver cada capítulo dela de mãos dadas com você.',
    },
  ] satisfies OpenWhenItem[],

  reasons: [
    // 1–18: Beleza, aparência e presença
    'Pelo jeito como o seu sorriso ilumina qualquer lugar assim que você chega.',
    'Pelo brilho dos seus olhos quando você fala de algo que ama.',
    'Porque você é a mulher mais linda que eu já vi — por fora e ainda mais por dentro.',
    'Pelo seu jeitinho delicado que me desarma em qualquer momento.',
    'Pela sua voz, que acalma meu coração mesmo quando estamos longe.',
    'Pelo seu cheiro, que fica na minha roupa e na minha memória depois de cada abraço.',
    'Pelo seu abraço apertado, que faz qualquer cansaço desaparecer na hora.',
    'Pela forma como o seu rosto se ilumina quando você dá risada de verdade.',
    'Pelas suas mãos pequenas que encaixam perfeitamente nas minhas.',
    'Porque você fica maravilhosa tanto toda arrumada quanto nos dias mais simples.',
    'Pelo jeito como você me olha e faz eu me sentir o cara mais sortudo do mundo.',
    'Pela elegância natural que você carrega em cada gesto.',
    'Pelo seu sorriso espontâneo nas nossas fotos, que é o meu detalhe favorito.',
    'Pelo jeito como você fica ainda mais linda quando está feliz com uma surpresa.',
    'Pela paz que só de olhar para você já traz para o meu dia.',
    'Pelo jeito fofo como você reage quando recebe flores ou um mimo inesperado.',
    'Porque o tempo passa e você só fica ainda mais linda a cada ano.',
    'Pela postura e beleza da mulher espetacular em que você se tornou aos 18 anos.',

    // 19–40: Personalidade, coração e jeito de ser
    'Pelo seu cuidado comigo desde a primeira vez em que fui à sua casa.',
    'Pela doçura do seu coração e pela forma carinhosa como você trata quem ama.',
    'Pela sua sinceridade e por nunca esconder o que sente de verdade.',
    'Pela sua inteligência e pela dedicação que você coloca nos seus estudos.',
    'Pela coragem com que você corre atrás dos seus vestibulares e dos seus sonhos.',
    'Pelo seu senso de humor que faz a gente rir até perder o fôlego.',
    'Pela sua lealdade — você nunca soltou a minha mão quando a fase ficou difícil.',
    'Pelo jeito como você demonstra amor nos pequenos detalhes do dia a dia.',
    'Pela sua educação e pelo carinho lindo que você tem com a sua família.',
    'Pela sua paciência comigo, mesmo quando eu erro e preciso aprender a ser melhor.',
    'Pela sua capacidade de perdoar com um coração limpo e verdadeiro.',
    'Porque você me faz querer ser um homem mais maduro, responsável e melhor.',
    'Pelo seu lado sensível, que valoriza gestos feitos de coração muito mais do que preço.',
    'Pela sua força silenciosa para encarar dias pesados sem perder a ternura.',
    'Por ser minha melhor amiga — minha “best” — além de ser o amor da minha vida.',
    'Porque conversar com você é sempre a melhor parte do meu dia.',
    'Pelo jeito como você me escuta de verdade quando preciso desabafar.',
    'Pela leveza que você traz até nos momentos mais corridos da semana.',
    'Pelo seu jeito determinado quando decide que vai fazer algo dar certo.',
    'Pela sua humildade e pureza, que tornam impossível não te admirar.',
    'Porque você me entende até nos silêncios e nos olhares.',
    'Por você ser exatamente quem você é — sem precisar mudar nada para ser perfeita para mim.',

    // 41–60: Fé, apoio e parceria nas lutas
    'Por ter sido minha força e minha estrutura em 2026 quando eu quase parei de congregar.',
    'Pela sua fé firme em Deus, que me inspira e me puxa para cima.',
    'Por orar por nós, pelo nosso namoro e pelos nossos planos futuros.',
    'Porque ao seu lado eu entendi o que significa caminhar juntos com Deus no centro.',
    'Por ter segurado firme comigo nas provas e dificuldades de 2026.',
    'Por me apoiar nos dias mais pesados da minha faculdade sem nunca reclamar.',
    'Por não desistir de nós mesmo quando a distância e a falta de tempo apertaram.',
    'Por me lembrar de quem eu sou e do propósito que Deus tem para a nossa vida.',
    'Pelo jeito como você me acalma quando a ansiedade sobre o futuro bate forte.',
    'Porque nos momentos em que quase desmoronei, o seu apoio me manteve de pé.',
    'Por torcer pelas minhas conquistas como se fossem suas.',
    'Por me deixar torcer e vibrar com cada passo seu rumo à faculdade.',
    'Porque aprendemos a resolver nossas diferenças com diálogo, humildade e perdão.',
    'Por ter me ensinado que amor de verdade não é ausência de luta, mas escolher ficar.',
    'Pela paz que sentimos toda vez que congregamos lado a lado.',
    'Porque você me aproxima de Deus só pelo exemplo de quem você é.',
    'Por nunca cobrar presentes caros e valorizar o que é feito com amor de verdade.',
    'Por acreditar no meu potencial mesmo nos dias em que eu duvido de mim.',
    'Porque eu tenho certeza de que não teríamos chegado até aqui se não fosse juntos.',
    'Por transformar cada obstáculo que enfrentamos em mais um motivo para ficarmos unidos.',

    // 61–85: Memórias reais da nossa história (2023–2026)
    'Por aquele primeiro olhar na chácara em Cândido Mota, em 17 de dezembro de 2023.',
    'Por ter mandado a primeira mensagem no Instagram em 19/12 e mudado a minha vida.',
    'Pelas nossas conversas sem fim na virada de 2023 para 2024.',
    'Por ter mandado parabéns no meu aniversário de 2024 depois de mais de um mês sem nos falar.',
    'Por ter aceitado minhas desculpas em março e virado a minha melhor amiga.',
    'Por ter me recebido tão bem na sua casa em 13 de abril e preparado coisas deliciosas para mim.',
    'Pelas nossas primeiras fotos juntos naquele dia em que eu me apaixonei de vez por você.',
    'Por ter dito sim para o nosso rolinho em maio, mesmo com a gente vivendo tudo em segredo.',
    'Pelo nosso primeiro beijo em 31 de maio de 2024, na casa da sua avó.',
    'Por amar até hoje a bolsinha branca que eu te dei no seu aniversário de 2024.',
    'Por ter voltado para mim em julho de 2024 ainda mais decidida a viver o nosso amor.',
    'Pelo “sim” mais bonito da minha vida no pedido de namoro com a cestinha em 07/12/2024.',
    'Pela nossa primeira trilha, shopping e cinema em Bauru no nosso primeiro “4 é par”.',
    'Pela nossa primeira viagem juntos a São Paulo e por congregarmos no Brás e na Água Rasa.',
    'Pelo meu primeiro aniversário como namorados comemorado naquela pizzaria em Assis.',
    'Pelas risadas no stand-up do Jonathan Nemer e pelas fotos com ele e o Marcelinho Carioca.',
    'Pela sua alegria linda quando recebeu as flores na escola no nosso 1º Dia dos Namorados.',
    'Por ter passado seus 17 anos comigo como minha namorada oficial.',
    'Pela música inesquecível que você fez para mim no nosso 1º ano de namoro.',
    'Por estrearmos nosso primeiro moletom de casal juntos no fim de 2025.',
    'Pela nossa virada de ano na chácara com churrasco, vôlei na água e até história de espírito à noite.',
    'Pelo passeio sensacional de trilha, cachoeira, rede e tirolesa em fevereiro de 2026.',
    'Por ter aparecido nos últimos segundos no meu aniversário de 2026 quando eu achei que não daria.',
    'Por ter amado com força as flores com vasinho na escola no nosso 2º Dia dos Namorados.',
    'Pela semana abençoada do Projeto Férias, pela nossa 1ª Copa juntos, pelo date no Toy e pelo parque de diversões.',

    // 86–100: Amor, futuro e 2027+
    'Porque até quando a saudade doeu nas suas férias no Sul, ela só provou o tamanho do meu amor.',
    'Porque mesmo nos dias em que esquecemos de tirar foto, cada risada ao seu lado fica para sempre.',
    'Por me fazer sentir em casa em qualquer lugar, desde que você esteja comigo.',
    'Porque com você qualquer programa simples vira uma memória inesquecível.',
    'Por me dar vontade de planejar cada detalhe do nosso amanhã.',
    'Pelo sonho lindo que compartilhamos de conquistar meu primeiro emprego na área e sua faculdade em 2027.',
    'Porque eu consigo enxergar com clareza o dia do nosso casamento no tempo de Deus.',
    'Porque quando penso em formar uma família e ter nossos filhos, só consigo imaginar você ao meu lado.',
    'Pela certeza de que a nossa história está só começando no volume I.',
    'Porque dois anos ao seu lado passaram voando e eu ainda quero a vida inteira com você.',
    'Por ser a resposta de oração mais bonita que Deus já colocou no meu caminho.',
    'Porque você transforma meus dias comuns nos capítulos mais bonitos da minha vida.',
    'Porque amar você é a decisão mais certa que eu tomo todos os dias.',
    'Porque mesmo depois de todas as provas, eu te escolheria de novo mil vezes.',
    'Simplesmente por você ser a minha Leonara — meu amor, minha parceira e o meu para sempre.',
  ],

  scratchCards: [
    {
      id: 'sc1',
      label: 'Vale #1',
      prizeTitle: 'Vale Dorama',
      prizeDetail: 'Vou assistir com você um dorama da sua escolha do começo ao fim, sem reclamar e com muito carinho!',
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
      prizeTitle: 'Vale Tirar Espinhas',
      prizeDetail: 'Acesso livre e sem reclamações para você tirar quantas espinhas quiser em mim!',
    },
  ] satisfies ScratchCardItem[],

  dateRoulette: [
    'Voltar no Toy',
    'Cinema',
    'Parque de diversões',
    'Pizzaria Oliveira',
    'Voltar no Toy',
    'Cinema',
    'Parque de diversões',
    'Pizzaria Oliveira',
  ],
};

export const BOOK_TOC: TocEntry[] = [
  { roman: 'I', title: 'Dedicatória', pagesLabel: 'p. 1', sheetIndex: 1, mobilePage: 1 },
  { roman: 'II', title: 'Nossa Linha do Tempo', pagesLabel: 'p. 3–4', sheetIndex: 2, mobilePage: 3 },
  { roman: 'III', title: 'Antes do “Sim” (2023–2024)', pagesLabel: 'p. 5–9', sheetIndex: 3, mobilePage: 5 },
  { roman: 'IV', title: 'O Pedido de Namoro ★', pagesLabel: 'p. 10', sheetIndex: 5, mobilePage: 10 },
  { roman: 'V', title: 'Nosso Primeiro Ano (2025)', pagesLabel: 'p. 11–13', sheetIndex: 6, mobilePage: 11 },
  { roman: 'VI', title: 'Nosso Segundo Ano (2026)', pagesLabel: 'p. 14–19', sheetIndex: 7, mobilePage: 14 },
  { roman: 'VII', title: 'O Céu da Nossa História', pagesLabel: 'p. 20', sheetIndex: 10, mobilePage: 20 },
  { roman: 'VIII', title: 'Álbum de Polaroides', pagesLabel: 'p. 21–24', sheetIndex: 11, mobilePage: 21 },
  { roman: 'IX', title: 'Carta de Amor & Abra Quando', pagesLabel: 'p. 25–26', sheetIndex: 13, mobilePage: 25 },
  { roman: 'X', title: 'Motivos, Surpresas & Futuro', pagesLabel: 'p. 27–30', sheetIndex: 14, mobilePage: 27 },
];
