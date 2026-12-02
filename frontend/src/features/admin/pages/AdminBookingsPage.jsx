import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import adminApi from '../api/adminApi';
import Icon from '../../../components/Icon';
import AdminBookingStatus from '../components/AdminBookingStatus';
import { formatCalendarDate, isCalendarDate } from '../utils/calendarDates';
import { courtTypeLabel } from '../../courts';

const PAGE_SIZE = 8;

const formatPrice = (price) => new Intl.NumberFormat('vi-VN').format(price) + 'đ';

const canCancel = (status) => status === 'PENDING_PAYMENT' || status === 'CONFIRMED';
const canComplete = (status) => status === 'CONFIRMED';

const AdminBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [page, setPage] = useState(1);
    const [processingId, setProcessingId] = useState(null);
    const [params, setParams] = useSearchParams();
    const dateParam = params.get('date');
    const dateFilter = isCalendarDate(dateParam) ? dateParam : null;

    const clearDateFilter = () => {
        const next = new URLSearchParams(params);
        next.delete('date');
        setPage(1);
        setParams(next, { replace: true });
    };

    const loadBookings = () => {
        adminApi.getAllBookings()
            .then((data) => setBookings(data))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const filteredBookings = bookings.filter((booking) => {
        const term = search.trim().toLowerCase();
        const matchesSearch =
            term === '' ||
            booking.customerName.toLowerCase().includes(term) ||
            booking.courtName.toLowerCase().includes(term) ||
            (booking.customerPhone || '').toLowerCase().includes(term);
        const matchesStatus = statusFilter === 'ALL' || booking.status === statusFilter;
        return matchesSearch && matchesStatus && (!dateFilter || booking.bookingDate === dateFilter);
    });

    const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
    const pagedBookings = filteredBookings.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const onCancel = (booking) => {
        if (!window.confirm(`Huỷ booking #${booking.id} của ${booking.customerName}?`)) return;

        setProcessingId(booking.id);
        adminApi.cancelBooking(booking.id)
            .then((updated) => {
                setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
                toast.success('Đã huỷ booking.');
            })
            .catch(() => toast.error('Không thể huỷ booking.'))
            .finally(() => setProcessingId(null));
    };

    const onComplete = (booking) => {
        const remaining = formatPrice(booking.remainingAmount);
        if (!window.confirm(`Xác nhận đã thu ${remaining} tiền còn lại tại quầy và đánh dấu hoàn thành?`)) return;

        setProcessingId(booking.id);
        adminApi.completeBooking(booking.id)
            .then((updated) => {
                setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
                toast.success('Đã xác nhận thanh toán và hoàn thành booking.');
            })
            .catch(() => toast.error('Không thể hoàn thành booking.'))
            .finally(() => setProcessingId(null));
    };

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    <Icon name="clipboard" className="size-6 text-primary" /> Quản lý Booking
                </h1>
                <Link to={dateFilter ? `/admin/calendar?date=${dateFilter}` : '/admin/calendar'} className="site-button site-button-outline">
                    <Icon name="calendar" className="size-4" /> Xem lịch sân
                </Link>
            </div>

            {dateFilter && (
                <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-xl bg-primary-soft py-1 pr-1 pl-3 text-sm font-semibold text-primary">
                    <Icon name="calendar" className="size-4" />
                    <span>{formatCalendarDate(dateFilter)}</span>
                    <button type="button" aria-label="Bỏ lọc theo ngày" onClick={clearDateFilter} className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-white">
                        <Icon name="close" className="size-4" />
                    </button>
                </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input
                    type="text"
                    placeholder="Tìm theo tên khách, số điện thoại hoặc tên sân..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    className="min-w-0 rounded-xl border border-outline bg-white px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setPage(1);
                    }}
                    className="rounded-xl border border-outline bg-neutral-50 px-4 py-2.5 text-sm text-neutral-600"
                >
                    <option value="ALL">Lọc theo trạng thái</option>
                    <option value="PENDING_PAYMENT">Chờ thanh toán</option>
                    <option value="CONFIRMED">Đã xác nhận</option>
                    <option value="COMPLETED">Hoàn thành</option>
                    <option value="CANCELLED">Đã huỷ</option>
                    <option value="NO_SHOW">Không tới</option>
                </select>
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl border border-outline bg-white">
                <table className="w-full min-w-[42rem] text-left text-sm">
                    <thead>
                        <tr className="text-xs uppercase tracking-wide text-neutral-500">
                            <th className="p-4 font-medium">Khách Hàng</th>
                            <th className="p-4 font-medium">SĐT</th>
                            <th className="p-4 font-medium">Sân</th>
                            <th className="p-4 font-medium">Ngày & Giờ</th>
                            <th className="p-4 font-medium">Trạng Thái</th>
                            <th className="p-4 font-medium">Số Tiền</th>
                            <th className="p-4 font-medium">Còn Lại</th>
                            <th className="p-4 text-right font-medium">Thao Tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={8} className="p-6 text-center text-neutral-500">
                                    Đang tải...
                                </td>
                            </tr>
                        ) : pagedBookings.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="p-6 text-center text-neutral-500">
                                    Không tìm thấy booking nào.
                                </td>
                            </tr>
                        ) : (
                            pagedBookings.map((booking) => (
                                <tr key={booking.id} className="border-t border-outline">
                                    <td className="p-4 text-neutral-900">{booking.customerName}</td>
                                    <td className="p-4 text-neutral-600">{booking.customerPhone || '—'}</td>
                                    <td className="p-4 text-neutral-600">
                                        {booking.courtName} - {courtTypeLabel[booking.courtType]}
                                    </td>
                                    <td className="p-4 text-neutral-600">
                                        {booking.bookingDate}, {booking.startTime.slice(0, 5)} - {booking.endTime.slice(0, 5)}
                                    </td>
                                    <td className="p-4">
                                        <AdminBookingStatus status={booking.status} />
                                    </td>
                                    <td className="p-4 font-medium text-neutral-900">
                                        {formatPrice(booking.amount)}
                                    </td>
                                    <td className="p-4 font-medium text-neutral-900">
                                        {canComplete(booking.status) ? formatPrice(booking.remainingAmount) : '—'}
                                    </td>
                                    <td className="p-4 text-right">
                                        {canComplete(booking.status) && (
                                            <button
                                                type="button"
                                                onClick={() => onComplete(booking)}
                                                disabled={processingId === booking.id}
                                                className="mr-2 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-success hover:bg-success-bg disabled:opacity-50"
                                            >
                                                <Icon name="checkCircle" className="size-3.5" /> Hoàn thành
                                            </button>
                                        )}
                                        {canCancel(booking.status) && (
                                            <button
                                                type="button"
                                                onClick={() => onCancel(booking)}
                                                disabled={processingId === booking.id}
                                                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-error hover:bg-error-bg disabled:opacity-50"
                                            >
                                                <Icon name="close" className="size-3.5" /> Huỷ
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {filteredBookings.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-500">
                    <span>
                        Hiển thị {pagedBookings.length} trên tổng số {filteredBookings.length} booking
                    </span>
                    <div className="flex flex-wrap items-center gap-1">
                        <button
                            type="button"
                            aria-label="Trang trước"
                            disabled={page === 1}
                            onClick={() => setPage((p) => p - 1)}
                            className="rounded-lg px-2 py-1 hover:bg-neutral-100 disabled:opacity-30"
                        >
                            <Icon name="chevron" className="size-4 rotate-180" />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setPage(p)}
                                className={
                                    p === page
                                        ? 'flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white'
                                        : 'flex h-7 w-7 items-center justify-center rounded-full hover:bg-neutral-100'
                                }
                            >
                                {p}
                            </button>
                        ))}
                        <button
                            type="button"
                            aria-label="Trang sau"
                            disabled={page === totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            className="rounded-lg px-2 py-1 hover:bg-neutral-100 disabled:opacity-30"
                        >
                            <Icon name="chevron" className="size-4" />
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default AdminBookingsPage;
