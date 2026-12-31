export interface CapabilityCategory {
  title: string;
  cyrillic: string;
  items: string[];
  note?: string;
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    title: 'Frontend',
    cyrillic: 'ИНТЕРФЕЙС',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite'],
  },
  {
    title: 'Backend',
    cyrillic: 'СЕРВЕР',
    items: ['Node.js', 'Python', 'FastAPI', 'APIs REST', 'Autenticação'],
  },
  {
    title: 'Mobile & Desktop',
    cyrillic: 'УСТРОЙСТВО',
    items: ['Android', 'Kotlin', 'Jetpack Compose', 'Flutter', 'Tauri'],
  },
  {
    title: 'Linguagens',
    cyrillic: 'ЯЗЫК',
    items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Rust (em aprendizado)'],
  },
  {
    title: 'Dados & Bancos',
    cyrillic: 'ДАННЫЕ',
    items: ['Supabase', 'PostgreSQL', 'SQLite', 'Firebase', 'JSON'],
  },
  {
    title: 'Linux & Sistemas',
    cyrillic: 'СИСТЕМА',
    items: ['Linux', 'Shell scripting', 'Git', 'CLI / terminal'],
  },
  {
    title: 'Ferramentas & Integrações',
    cyrillic: 'ИНСТРУМЕНТ',
    items: ['Baileys', 'qrcode', 'wa-sticker-formatter', 'Lucide Icons', 'Ollama'],
  },
  {
    title: 'Infra & Ambiente',
    cyrillic: 'СРЕДА',
    items: ['VPS / SSH (básico)', 'CachyOS', 'Hyprland', 'Kitty', 'Zed'],
    note: 'Itens listados sem níveis de proficiência — apenas presença confirmada no ecossistema de trabalho.',
  },
];
