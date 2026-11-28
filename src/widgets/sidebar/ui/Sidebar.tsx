import { NAV_ITEMS } from '@shared/config';
import type { PageId } from '@shared/config';
import { cn } from '@shared/lib';
import './Sidebar.css';

type SidebarProps = {
    activePage: PageId;
    onNavigate: (page: PageId) => void;
};

export const Sidebar = ({ activePage, onNavigate }: SidebarProps) => (
    <aside className="sidebar">
        <div className="sidebar__brand">
            <span className="sidebar__logo">GGE</span>
            <span className="sidebar__brand-text">Test Project</span>
        </div>

        <nav className="sidebar__nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => {
                const isActive = item.id === activePage;

                return (
                    <button
                        key={item.id}
                        type="button"
                        className={cn('sidebar__link', isActive && 'sidebar__link--active')}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onNavigate(item.id)}>
                        <span className="sidebar__icon" aria-hidden="true">
                            {item.icon}
                        </span>
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </nav>

        <div className="sidebar__footer">Vite · React · TypeScript</div>
    </aside>
);
