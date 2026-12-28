export const NAV_ITEMS = [
  { id: 'home', label: 'Início' },
  { id: 'identity', label: 'Identidade' },
  { id: 'projects', label: 'Projetos' },
  { id: 'capabilities', label: 'Capacidades' },
  { id: 'contact', label: 'Contato' },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
