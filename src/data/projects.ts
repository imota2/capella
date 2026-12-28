export interface ProjectRecord {
  id: string;
  name: string;
  codename?: string;
  description: string;
  features: string[];
  technologies: string[];
  status: string;
  origin: string;
  plate: string;
  repository?: string;
  demo?: string;
  layout: 'wide' | 'standard' | 'compact';
}

// Registros baseados em evidências locais e portfólios anteriores.
// Links de repositório/demo foram omitidos por não haver URL pública confirmada aqui;
// o proprietário pode preenchê-los depois.
export const PROJECTS: ProjectRecord[] = [
  {
    id: 'FILE_001',
    name: 'Asuka // SEELE Protocol',
    codename: 'NervBot',
    description:
      'Bot de WhatsApp com identidade Asuka//SEELE, voltado a comandos, moderação e interação com personalidade própria.',
    features: [
      'Comandos e moderação em grupos',
      'Criação/gestão de stickers',
      'Integração com IA para respostas e personalidade',
    ],
    technologies: [
      'Node.js',
      '@whiskeysockets/baileys',
      'Axios',
      'Pino',
      'qrcode',
      'wa-sticker-formatter',
      'yt-search',
    ],
    status: 'REGISTRO LOCAL / OPERACIONAL',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_001.svg',
    layout: 'wide',
  },
  {
    id: 'FILE_002',
    name: 'nervbot-painel',
    description:
      'Painel desktop para operar o bot: pareamento por QR, acompanhamento de logs ao vivo e gestão de funcionamento.',
    features: [
      'Pareamento por QR Code',
      'Logs ao vivo',
      'Gestão e controle do bot',
    ],
    technologies: ['Tauri 2', 'React 19', 'TypeScript', 'Vite 8', '@tauri-apps/api', 'qrcode'],
    status: 'EM DESENVOLVIMENTO',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_002.svg',
    layout: 'standard',
  },
  {
    id: 'FILE_003',
    name: 'SEITA — Central Pessoal Digital',
    description:
      'Aplicação web pessoal em construção para organizar áreas do dia a dia em um só lugar.',
    features: [
      'Notas, contatos, tarefas e eventos',
      'Arquivos e notificações',
      'Módulos com suporte de IA',
    ],
    technologies: ['React 19', 'Vite 8', 'Supabase', 'React Router', 'Lucide Icons'],
    status: 'EM DESENVOLVIMENTO',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_003.svg',
    layout: 'standard',
  },
  {
    id: 'FILE_004',
    name: 'ritual',
    description:
      'Navegador web minimalista, leve e modular, em fase inicial de desenvolvimento.',
    features: [
      'Base GTK3 / WebKit2GTK',
      'Persistência com SQLite',
      'Estrutura modular em Rust',
    ],
    technologies: ['Rust', 'GTK3', 'WebKit2GTK', 'rusqlite', 'Serde'],
    status: 'REGISTRO LOCAL / v0.1.0',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_004.svg',
    layout: 'compact',
  },
  {
    id: 'FILE_005',
    name: 'Akai Ito',
    description:
      'Site/experiência narrativa interativa de rolagem, construída em torno da metáfora do fio vermelho.',
    features: [
      'Narrativa guiada por rolagem',
      'Composição visual e tipográfica estática',
      'Experiência focada em atmosfera',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'REGISTRO LOCAL',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_005.svg',
    layout: 'compact',
  },
  {
    id: 'FILE_006',
    name: 'VEIL — Entre Nós',
    description:
      'Experiência web narrativa e visual organizada em capítulos, com foco em atmosfera e leitura.',
    features: [
      'Estrutura em capítulos',
      'Narrativa visual interativa',
      'Execução estática em HTML/CSS/JS',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'REGISTRO LOCAL',
    origin: 'Código-fonte local',
    plate: '/plates/FILE_006.svg',
    layout: 'compact',
  },
  {
    id: 'FILE_007',
    name: 'Server IA',
    description:
      'Serviço de IA local para integração de modelos e processamento de mensagens entre projetos.',
    features: [
      'Integração de modelos de IA',
      'Processamento de mensagens',
      'Apoio a outros projetos do ecossistema',
    ],
    technologies: ['Python', 'FastAPI', 'Groq', 'APIs'],
    status: 'ATIVO',
    origin: 'Portfólio anterior / código local',
    plate: '/plates/FILE_007.svg',
    layout: 'wide',
  },
];
