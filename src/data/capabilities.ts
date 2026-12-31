export interface CapabilityCategory {
  code: string;
  title: string;
  items: string[];
  note?: string;
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    code: 'REG-01',
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite'],
  },
  {
    code: 'REG-02',
    title: 'Backend',
    items: ['Node.js', 'Python', 'FastAPI', 'APIs REST', 'Autenticação'],
  },
  {
    code: 'REG-03',
    title: 'Mobile & Desktop',
    items: ['Android', 'Kotlin', 'Jetpack Compose', 'Flutter', 'Tauri'],
  },
  {
    code: 'REG-04',
    title: 'Linguagens',
    items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Rust (em aprendizado)'],
  },
  {
    code: 'REG-05',
    title: 'Dados & Bancos',
    items: ['Supabase', 'PostgreSQL', 'SQLite', 'Firebase', 'JSON'],
  },
  {
    code: 'REG-06',
    title: 'Linux & Sistemas',
    items: ['Linux', 'Shell scripting', 'Git', 'CLI / terminal'],
  },
  {
    code: 'REG-07',
    title: 'Ferramentas & Integrações',
    items: ['Baileys', 'qrcode', 'wa-sticker-formatter', 'Lucide Icons', 'Ollama'],
  },
  {
    code: 'REG-08',
    title: 'Infra & Ambiente',
    items: ['VPS / SSH (básico)', 'CachyOS', 'Hyprland', 'Kitty', 'Zed'],
    note: 'Itens listados sem níveis de proficiência — apenas presença confirmada no ecossistema de trabalho.',
  },
];
