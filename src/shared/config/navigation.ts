export type PageId = 'home' | 'import';

export type NavItem = {
    id: PageId;
    path: string;
    label: string;
    icon: string;
};

export const ROUTES = {
    home: '/',
    import: '/import',
} as const;

export const NAV_ITEMS: NavItem[] = [
    { id: 'home', path: ROUTES.home, label: 'Главная', icon: '🏠' },
    { id: 'import', path: ROUTES.import, label: 'Импорт файла', icon: '📥' },
];
