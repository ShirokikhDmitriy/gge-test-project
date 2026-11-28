import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, ROUTES } from '@shared/config';
import { cn } from '@shared/lib';
import './Sidebar.css';

export const Sidebar = () => (
    <aside className="sidebar">
        <div className="sidebar__brand">
            <span className="sidebar__logo">GGE</span>
            <span className="sidebar__brand-text">Test Project</span>
        </div>

        <nav className="sidebar__nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
                <NavLink
                    key={item.id}
                    to={item.path}
                    end={item.path === ROUTES.home}
                    className={({ isActive }) => cn('sidebar__link', isActive && 'sidebar__link--active')}>
                    <span className="sidebar__icon" aria-hidden="true">
                        {item.icon}
                    </span>
                    <span>{item.label}</span>
                </NavLink>
            ))}
        </nav>

        <div className="sidebar__footer">Vite · React · TypeScript</div>
    </aside>
);
