import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AdminBookingsPage, AdminCalendarPage, AdminCourtsPage, loadAdminPage } from '../features/admin';
import { LoginPage, RegisterPage } from '../features/auth';
import { CheckoutPage, MyBookingsPage, PaymentResultPage } from '../features/bookings';
import { CourtsPage } from '../features/courts';
import { RewardsPage } from '../features/rewards';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';
import AboutPage from './pages/AboutPage';
import CourtDetailPage from './pages/CourtDetailPage';
import HomePage from './pages/HomePage';

const AdminPage = lazy(loadAdminPage);

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="courts" element={<CourtsPage />} />
                <Route path="courts/:id" element={<CourtDetailPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="payment/result" element={<PaymentResultPage />} />
                <Route path="my-bookings" element={<MyBookingsPage />} />
                <Route path="rewards" element={<RewardsPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="*" element={null} />
            </Route>

            <Route path="admin" element={<AdminLayout />}>
                <Route index element={
                    <Suspense fallback={<p role="status" className="p-6 text-sm text-neutral-600">Đang tải trang quản trị…</p>}>
                        <AdminPage />
                    </Suspense>
                } />
                <Route path="courts" element={<AdminCourtsPage />} />
                <Route path="bookings" element={<AdminBookingsPage />} />
                <Route path="calendar" element={<AdminCalendarPage />} />
            </Route>
        </Routes>
    );
}
