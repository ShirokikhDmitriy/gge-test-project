export type PageId = 'home' | 'import';

export type NavItem = {
    id: PageId;
    label: string;
    icon: string;
};

export const NAV_ITEMS: NavItem[] = [
    { id: 'home', label: 'Главная', icon: '🏠' },
    { id: 'import', label: 'Импорт файла', icon: '📥' },
];
