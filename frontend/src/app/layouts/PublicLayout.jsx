import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';

export default function PublicLayout() {
    return (
        <div className="flex min-h-svh flex-col">
            <Header />
            <main className="min-h-0 flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
