import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../auth';
import Brand from '../../../components/Brand';
import Icon from '../../../components/Icon';

const navItems = [
    { label: 'Tổng quan', icon: 'dashboard', to: '/admin', end: true },
    { label: 'Sân', icon: 'court', to: '/admin/courts' },
    { label: 'Lịch sân', icon: 'calendar', to: '/admin/calendar' },
    { label: 'Đơn đặt', icon: 'clipboard', to: '/admin/bookings' },
];

export default function AdminSidebar() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="flex shrink-0 flex-col gap-3 bg-primary px-4 py-3 text-white lg:w-60 lg:gap-6 lg:p-5">
            <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <Brand inverse className="text-base" />
                    <span className="text-xs font-semibold whitespace-nowrap text-white/75">Quản trị</span>
                </div>
                <button type="button" onClick={onLogout} className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold whitespace-nowrap text-white/80 hover:bg-white/10 focus-visible:outline-accent lg:hidden"><Icon name="logout" className="size-4" /> Đăng xuất</button>
            </div>
            <nav aria-label="Điều hướng quản trị" className="grid grid-cols-4 gap-1.5 lg:grid-cols-1">
                {navItems.map(({ label, icon, to, end }) => (
                    <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-1 text-[.68rem] font-bold whitespace-nowrap focus-visible:outline-accent sm:min-h-10 sm:flex-row sm:gap-2 sm:px-2 sm:text-sm lg:justify-start lg:px-3 ${isActive ? 'bg-accent text-ink' : 'text-white/85 hover:bg-white/10'}`}>
                        <Icon name={icon} className="size-4" /> {label}
                    </NavLink>
                ))}
            </nav>
            <div className="mt-auto hidden border-t border-white/20 pt-4 lg:block">
                <p className="truncate px-2 text-sm font-semibold">{user?.username}</p>
                <button type="button" onClick={onLogout} className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold text-white/80 hover:bg-white/10 focus-visible:outline-accent"><Icon name="logout" className="size-4" /> Đăng xuất</button>
            </div>
        </aside>
    );
}
