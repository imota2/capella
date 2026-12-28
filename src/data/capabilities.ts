export interface CapabilityCategory {
  code: string;
  title: string;
  cyrillic: string;
  items: string[];
  note?: string;
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    code: '01',
    title: 'Frontend',
    cyrillic: 'ИНТЕРФЕЙС',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite'],
  },
  {
    code: '02',
    title: 'Backend',
    cyrillic: 'СЕРВЕР',
    items: ['Node.js', 'Python', 'FastAPI', 'APIs REST', 'Autenticação'],
  },
  {
    code: '03',
    title: 'Mobile & Desktop',
    cyrillic: 'УСТРОЙСТВО',
    items: ['Android', 'Kotlin', 'Jetpack Compose', 'Flutter', 'Tauri'],
  },
  {
    code: '04',
    title: 'Linguagens',
    cyrillic: 'ЯЗЫК',
    items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Rust (em aprendizado)'],
  },
  {
    code: '05',
    title: 'Dados & Bancos',
    cyrillic: 'ДАННЫЕ',
    items: ['Supabase', 'PostgreSQL', 'SQLite', 'Firebase', 'JSON'],
  },
  {
    code: '06',
    title: 'Linux & Sistemas',
    cyrillic: 'СИСТЕМА',
    items: ['Linux', 'Shell scripting', 'Git', 'CLI / terminal'],
  },
  {
    code: '07',
    title: 'Ferramentas & Integrações',
    cyrillic: 'ИНСТРУМЕНТ',
    items: ['Baileys', 'qrcode', 'wa-sticker-formatter', 'Lucide Icons', 'Ollama'],
  },
  {
    code: '08',
    title: 'Infra & Ambiente',
    cyrillic: 'СРЕДА',
    items: ['VPS / SSH (básico)', 'CachyOS', 'Hyprland', 'Kitty', 'Zed'],
    note: 'Itens listados sem níveis de proficiência — apenas presença confirmada no ecossistema de trabalho.',
  },
];
