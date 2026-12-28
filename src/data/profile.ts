export interface ProfileContact {
  id: string;
  label: string;
  value: string;
  href: string;
}

export interface ProfileDocumentMeta {
  archive: string;
  classification: string;
  coordinates: string;
  seal: string;
}

export interface ProfileFormationItem {
  title: string;
  detail?: string;
}

export interface Profile {
  fullName: string;
  publicName: string;
  mark: string;
  handle: string;
  role: string;
  focus: string[];
  location: string;
  languages: string;
  status: string;
  manifesto: string;
  bio: string;
  formation: ProfileFormationItem[];
  trajectory: string[];
  interests: string[];
  photo: null;
  contacts: ProfileContact[];
  documentMeta: ProfileDocumentMeta;
}

export const profile: Profile = {
  fullName: 'Miguel Mota',
  publicName: 'Miguel Mota',
  mark: 'MOTA',
  handle: 'rmotkka',
  role: 'Desenvolvedor e criador',
  focus: ['Web', 'Android', 'Automação', 'IA'],
  location: 'Brasil · LATAM',
  languages: 'PT-BR · EN',
  status: 'BUILDING',
  manifesto:
    'Não quero apenas escrever código. Quero construir coisas que tenham significado.',
  bio: 'Curioso por Linux, automação e projetos com identidade própria. Construo e estudo no ritmo de quem aprende fazendo: testando ideias, errando, refazendo e tentando deixar cada experimento mais útil e mais honesto. Meu interesse passa por web, Android e IA, sempre com vontade de entender como as coisas funcionam por dentro.',
  formation: [
    {
      title: 'Ensino médio concluído',
    },
    {
      title: 'Técnico em logística concluído',
    },
    {
      title: 'TCC: armazenamento de cargas perigosas',
    },
    {
      title: 'Estudos acadêmicos: FMEA, HAZOP, NR-20, NR-13, ISO 31010',
    },
  ],
  trajectory: [
    'Primeiros scripts, automações e HTML',
    'Bots de WhatsApp em Node.js',
    'Integração com IA: APIs, memória e personalidade',
    'Backend em Python/FastAPI',
    'Android em Kotlin/Jetpack Compose',
    'Web em React/Vite/Supabase',
    'Projetos próprios em andamento',
  ],
  interests: [
    'Linux',
    'CachyOS',
    'Hyprland',
    'Kitty',
    'Zed',
    'Flutter',
    'Android SDK',
    'Ollama',
    'Atalhos',
    'Shells',
    'Interfaces',
    'Automações',
  ],
  photo: null,
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'rmotkka@gmail.com',
      href: 'mailto:rmotkka@gmail.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: '@imota2',
      href: 'https://github.com/imota2',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      value: '@Yopuy',
      href: 'https://t.me/Yopuy',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '@rmotkka',
      href: 'https://instagram.com/rmotkka',
    },
    {
      id: 'discord',
      label: 'Discord',
      value: 'its.mota',
      href: 'https://discord.com/users/its.mota',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+55 13 99195-6321',
      href: 'https://wa.me/5513991956321',
    },
  ],
  documentMeta: {
    archive: 'CAPELLA — THE LOST ARCHIVE',
    classification: 'REGISTRO PESSOAL / PÚBLICO',
    // Coordenadas decorativas (motivo visual/arquivo), não representam localização precisa.
    coordinates: '23°33′S 46°38′W',
    seal: 'АРХИВ',
  },
};
