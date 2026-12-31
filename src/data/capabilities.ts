export interface CapabilityCategory {
  title: string;
  items: string[];
  note?: string;
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Python', 'FastAPI', 'APIs REST', 'Autenticação'],
  },
  {
    title: 'Mobile & Desktop',
    items: ['Android', 'Kotlin', 'Jetpack Compose', 'Flutter', 'Tauri'],
  },
  {
    title: 'Linguagens',
    items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Rust (em aprendizado)'],
  },
  {
    title: 'Dados & Bancos',
    items: ['Supabase', 'PostgreSQL', 'SQLite', 'Firebase', 'JSON'],
  },
  {
    title: 'Linux & Sistemas',
    items: ['Linux', 'Shell scripting', 'Git', 'CLI / terminal'],
  },
  {
    title: 'Ferramentas & Integrações',
    items: ['Baileys', 'qrcode', 'wa-sticker-formatter', 'Lucide Icons', 'Ollama'],
  },
  {
    title: 'Infra & Ambiente',
    items: ['VPS / SSH (básico)', 'CachyOS', 'Hyprland', 'Kitty', 'Zed'],
    note: 'Itens listados sem níveis de proficiência — apenas presença confirmada no ecossistema de trabalho.',
  },
];
