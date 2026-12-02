const paths = {
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    down: <path d="m6 9 6 6 6-6"/>,
    search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
    pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
    court: <><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M12 6v12M3 12h18"/></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    calendar: <><rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6m8-6v6M4 11h16"/></>,
    clock: <><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/></>,
    gift: <><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12H8.5A2.5 2.5 0 1 1 11 5.5L12 8Zm0 0h3.5A2.5 2.5 0 1 0 13 5.5L12 8Z"/></>,
    dashboard: <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M9 10h11"/></>,
    clipboard: <><path d="M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M8 12h8m-8 4h8"/></>,
    wallet: <><path d="M20 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M4 8h14"/><path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z"/><path d="M16 13.5h.01"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 19v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M16 5a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v1"/></>,
    chart: <><path d="M4 4v16h16M8 16v-4m4 4V9m4 7V6"/></>,
    trendUp: <path d="m4 16 6-6 4 4 6-7m-5 0h5v5"/>,
    trendDown: <path d="m4 8 6 6 4-4 6 7m-5 0h5v-5"/>,
    filter: <path d="M4 6h16l-6 7v5l-4-2v-3L4 6Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    checkCircle: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
    userMinus: <><circle cx="9" cy="7" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-9h5"/></>,
    logout: <path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m4-12 4 4-4 4m-7-4h11"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    edit: <><path d="m14 6 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15l-1 5h1Z"/></>,
    trash: <path d="M4 7h16m-13 0 1 13h8l1-13M9 7V4h6v3m-4 4v5m2-5v5"/>,
    refresh: <><path d="M19 9a7 7 0 0 0-12-3L4 9m0-5v5h5m-4 6a7 7 0 0 0 12 3l3-3m0 5v-5h-5"/></>,
    star: <path d="m12 3 2.75 5.57 6.15.89-4.45 4.34 1.05 6.13-5.5-2.9-5.5 2.9 1.05-6.13L3.1 9.46l6.15-.89L12 3Z"/>,
};

export default function Icon({ name, className = '' }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`size-5 shrink-0 ${className}`}>
            {paths[name]}
        </svg>
    );
}
