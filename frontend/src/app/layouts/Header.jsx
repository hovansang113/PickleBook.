import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../features/auth';
import Brand from '../../components/Brand';
import Icon from '../../components/Icon';

const links = [
    { to: '/', label: 'Trang chủ' },
    { to: '/courts', label: 'Tìm sân' },
    { to: '/rewards', label: 'Điểm thưởng' },
    { to: '/about', label: 'Giới thiệu' },
];

const navClass = ({ isActive }) => `rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${isActive ? 'bg-primary-soft text-primary' : 'text-neutral-600 hover:bg-neutral-100 hover:text-primary'}`;

export default function Header() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const { key } = useLocation();
    const [open, setOpen] = useState(null);
    const header = useRef(null);
    const trigger = useRef(null);
    const menu = open?.key === key ? open.menu : null;

    useEffect(() => {
        if (!menu) return;
        const onPointer = (event) => {
            if (!header.current?.contains(event.target)) setOpen(null);
        };
        const onKey = (event) => {
            if (event.key === 'Escape') {
                setOpen(null);
                trigger.current?.focus();
            }
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [menu]);

    const toggle = (name, event) => {
        trigger.current = event.currentTarget;
        setOpen(menu === name ? null : { key, menu: name });
    };
    const signOut = () => {
        setOpen(null);
        logout();
        navigate('/login');
    };

    const accountLinks = (
        <>
            <NavLink to="/my-bookings" onClick={() => setOpen(null)} className={navClass}>Lịch sử đặt sân</NavLink>
            {user?.role === 'ADMIN' && <NavLink to="/admin" onClick={() => setOpen(null)} className={navClass}>Quản trị</NavLink>}
            <button type="button" onClick={signOut} className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-error hover:bg-error-bg">Đăng xuất</button>
        </>
    );

    return (
        <header ref={header} className="relative z-30 border-b border-outline bg-white">
            <div className="site-container flex min-h-[4.5rem] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                <Brand />
                <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
                    {links.map(({ to, label }) => <NavLink end={to === '/'} to={to} key={to} onClick={() => setOpen(null)} className={navClass}>{label}</NavLink>)}
                </nav>
                <div className="hidden items-center justify-end gap-2 lg:flex">
                    {user ? (
                        <div className="relative">
                            <button type="button" aria-expanded={menu === 'account'} aria-controls="account-nav" onClick={(event) => toggle('account', event)} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-neutral-100">
                                <span className="grid size-8 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{user.username?.charAt(0).toUpperCase()}</span>
                                <span className="max-w-32 truncate text-sm font-semibold">{user.username}</span>
                                <Icon name="down" className="size-4" />
                            </button>
                            <nav id="account-nav" aria-label="Tài khoản" hidden={menu !== 'account'} className="absolute top-full right-0 mt-2 w-52 rounded-xl border border-outline bg-white p-1.5 shadow-soft">
                                <div className="grid">{accountLinks}</div>
                            </nav>
                        </div>
                    ) : (
                        <>
                            <NavLink to="/login" onClick={() => setOpen(null)} className={navClass}>Đăng nhập</NavLink>
                            <NavLink to="/register" className="site-button site-button-primary">Đăng ký <Icon name="arrow" className="size-4" /></NavLink>
                        </>
                    )}
                </div>
                <button type="button" aria-label={menu === 'mobile' ? 'Đóng menu' : 'Mở menu'} aria-expanded={menu === 'mobile'} aria-controls="mobile-nav" onClick={(event) => toggle('mobile', event)} className="grid size-11 place-items-center rounded-xl border border-outline text-primary lg:hidden">
                    <Icon name={menu === 'mobile' ? 'close' : 'menu'} />
                </button>
            </div>
            <div id="mobile-nav" hidden={menu !== 'mobile'} className="border-t border-outline bg-white lg:hidden">
                <nav aria-label="Điều hướng trên điện thoại" className="site-container grid gap-1 py-3">
                    {links.map(({ to, label }) => <NavLink end={to === '/'} to={to} key={to} onClick={() => setOpen(null)} className={navClass}>{label}</NavLink>)}
                    <div className="mt-1 grid gap-1 border-t border-outline pt-2">
                        {user ? accountLinks : <>
                            <NavLink to="/login" onClick={() => setOpen(null)} className={navClass}>Đăng nhập</NavLink>
                            <NavLink to="/register" onClick={() => setOpen(null)} className={navClass}>Đăng ký</NavLink>
                        </>}
                    </div>
                </nav>
            </div>
        </header>
    );
}
