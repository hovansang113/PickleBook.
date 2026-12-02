import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../../features/admin';
import { useAuthStore } from '../../features/auth';

export default function AdminLayout() {
    const { pathname } = useLocation();
    const isAdmin = useAuthStore((state) => state.user?.role === 'ADMIN');

    if (!isAdmin) return <Navigate to="/" replace />;

    return (
        <main className="flex min-h-svh flex-col bg-background lg:h-svh lg:flex-row">
            <AdminSidebar />
            <div key={pathname} className="min-w-0 flex-1 p-4 sm:p-6 lg:min-h-0 lg:overflow-y-auto lg:p-8">
                <Outlet />
            </div>
        </main>
    );
}
