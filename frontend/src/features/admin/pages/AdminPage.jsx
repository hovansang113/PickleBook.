import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import adminApi from '../api/adminApi';
import Icon from '../../../components/Icon';
import AdminBookingStatus from '../components/AdminBookingStatus';

const formatPrice = (price) => new Intl.NumberFormat('vi-VN').format(price) + 'đ';

const formatCompactPrice = (price) => {
    if (price >= 1_000_000) return `đ${(price / 1_000_000).toFixed(1)}M`;
    if (price >= 1_000) return `đ${(price / 1_000).toFixed(0)}K`;
    return formatPrice(price);
};

function MetricLabel({ icon, children }) {
    return (
        <p className="flex items-center gap-2 text-sm font-semibold text-neutral-600">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><Icon name={icon} className="size-4" /></span>
            {children}
        </p>
    );
}

const AdminPage = () => {
    const [stats, setStats] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        adminApi.getDashboardStats()
            .then((data) => setStats(data))
            .finally(() => setIsLoading(false));
    }, []);

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
                        Bảng Điều Khiển
                    </h1>
                    <p className="mt-1 text-neutral-500">
                        Tổng quan hoạt động kinh doanh hôm nay.
                    </p>
                </div>
                <Link to="/admin/calendar" className="site-button site-button-outline">
                    <Icon name="calendar" className="size-4" /> Xem lịch sân
                </Link>
            </div>

            {isLoading ? (
                <p className="mt-8 text-neutral-500">Đang tải dữ liệu...</p>
            ) : (
                <>
                    {/* Stat cards */}
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-xl border border-outline bg-white p-5 shadow-soft">
                            <MetricLabel icon="wallet">Tổng Doanh Thu</MetricLabel>
                            <p className="mt-2 text-2xl font-semibold text-neutral-900">
                                {formatCompactPrice(stats.totalRevenue)}
                            </p>
                            <p className={`mt-1 flex items-center gap-1 text-xs ${stats.revenueChangePercent >= 0 ? 'text-success' : 'text-error'}`}>
                                <Icon name={stats.revenueChangePercent >= 0 ? 'trendUp' : 'trendDown'} className="size-4" /> {Math.abs(stats.revenueChangePercent).toFixed(1)}% so với tuần trước
                            </p>
                        </div>

                        <div className="rounded-xl border border-outline bg-white p-5 shadow-soft">
                            <MetricLabel icon="clipboard">Tổng Lượt Đặt</MetricLabel>
                            <p className="mt-2 text-2xl font-semibold text-neutral-900">
                                {stats.totalBookings}
                            </p>
                            <p className="mt-1 text-xs text-neutral-400">Tổng cộng từ trước tới nay</p>
                        </div>

                        <div className="rounded-xl border border-outline bg-white p-5 shadow-soft">
                            <MetricLabel icon="users">Người Dùng Hoạt Động</MetricLabel>
                            <p className="mt-2 text-2xl font-semibold text-neutral-900">
                                {stats.activeUsers}
                            </p>
                        </div>

                        <div className="rounded-xl border border-outline bg-white p-5 shadow-soft">
                            <MetricLabel icon="court">Tỷ Lệ Lấp Đầy (hôm nay)</MetricLabel>
                            <p className="mt-2 text-2xl font-semibold text-neutral-900">
                                {stats.fillRate.toFixed(0)}%
                            </p>
                            <div className="mt-2 h-1.5 w-full rounded-full bg-neutral-200">
                                <div
                                    className="h-1.5 rounded-full bg-primary"
                                    style={{ width: `${Math.min(100, stats.fillRate)}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Weekly revenue chart */}
                    <div className="mt-6 overflow-x-auto rounded-xl border border-outline bg-white p-5">
                        <h2 className="flex items-center gap-2 font-semibold"><Icon name="chart" className="size-4 text-primary" /> Doanh thu hàng tuần</h2>
                        <div className="mt-4 h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.weeklyRevenue}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e6e0d2" vertical={false} />
                                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#7d7460' }} axisLine={false} tickLine={false} />
                                    <YAxis
                                        tick={{ fontSize: 12, fill: '#7d7460' }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={(value) => formatCompactPrice(value)}
                                    />
                                    <Tooltip formatter={(value) => formatPrice(value)} />
                                    <Bar dataKey="revenue" fill="#4a7c59" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Recent bookings */}
                    <div className="mt-6 overflow-x-auto rounded-xl border border-outline bg-white p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="flex items-center gap-2 font-semibold"><Icon name="clock" className="size-4 text-primary" /> Đặt sân gần đây</h2>
                        </div>
                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full min-w-[42rem] text-left text-sm">
                                <thead>
                                    <tr className="text-neutral-500">
                                        <th className="pb-3 font-medium">Khách Hàng</th>
                                        <th className="pb-3 font-medium">Sân</th>
                                        <th className="pb-3 font-medium">Ngày & Giờ</th>
                                        <th className="pb-3 font-medium">Trạng Thái</th>
                                        <th className="pb-3 text-right font-medium">Số Tiền</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.recentBookings.map((booking) => (
                                        <tr key={booking.id} className="border-t border-outline">
                                            <td className="py-3 text-neutral-900">{booking.customerName}</td>
                                            <td className="py-3 text-neutral-600">
                                                {booking.courtName} - {booking.courtType === 'INSIDE' ? 'Trong nhà' : 'Ngoài trời'}
                                            </td>
                                            <td className="py-3 text-neutral-600">
                                                {booking.bookingDate}, {booking.startTime.slice(0, 5)} - {booking.endTime.slice(0, 5)}
                                            </td>
                                            <td className="py-3">
                                                <AdminBookingStatus status={booking.status} />
                                            </td>
                                            <td className="py-3 text-right font-medium text-neutral-900">
                                                {formatPrice(booking.amount)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
};

export default AdminPage;
