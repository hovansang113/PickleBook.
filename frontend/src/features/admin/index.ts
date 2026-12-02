export { default as AdminSidebar } from './components/AdminSidebar';
export { default as AdminBookingsPage } from './pages/AdminBookingsPage';
export { default as AdminCalendarPage } from './pages/AdminCalendarPage';
export { default as AdminCourtsPage } from './pages/AdminCourtsPage';

export const loadAdminPage = () => import('./pages/AdminPage');
