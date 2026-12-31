export const NAV_ITEMS = [
  { id: 'home', label: 'Entrada' },
  { id: 'index', label: 'Índice' },
  { id: 'profile', label: 'Perfil' },
  { id: 'archive', label: 'Arquivo' },
  { id: 'capabilities', label: 'Capacidades' },
  { id: 'lastpage', label: 'Contato' },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
