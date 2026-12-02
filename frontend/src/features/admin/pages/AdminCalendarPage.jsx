import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../../../components/Icon';
import { getVenueDateKey } from '../../../utils/date';
import AdminBookingStatus from '../components/AdminBookingStatus';
import adminApi from '../api/adminApi';
import useCalendarRequest from '../hooks/useCalendarRequest';
import { calendarDays, formatCalendarDate, formatCalendarMonth, isCalendarDate, shiftCalendarMonth } from '../utils/calendarDates';
import { bookingStatusLabel } from '../../bookings';

const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export default function AdminCalendarPage() {
    const today = getVenueDateKey();
    const [params, setParams] = useSearchParams();
    const dateParam = params.get('date');
    const selectedDate = isCalendarDate(dateParam) ? dateParam : today;
    const selectDate = (date) => setParams(date === today ? {} : { date }, { replace: true });
    const [courtFilter, setCourtFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [attempt, setAttempt] = useState(0);
    const [courts, setCourts] = useState([]);
    const [courtsFailed, setCourtsFailed] = useState(false);
    const monthResult = useCalendarRequest(adminApi.getCalendarMonth, selectedDate.slice(0, 7), courtFilter, statusFilter, attempt);
    const dayResult = useCalendarRequest(adminApi.getCalendarDay, selectedDate, courtFilter, statusFilter, attempt);

    useEffect(() => {
        let ignore = false;
        adminApi.getAllCourts().then(
            (data) => { if (!ignore) setCourts(data); },
            () => { if (!ignore) setCourtsFailed(true); },
        );
        return () => { ignore = true; };
    }, [attempt]);

    const days = calendarDays(selectedDate);
    const byDay = new Map(monthResult.data.map((day) => [day.date, day]));
    const monthCount = monthResult.data.reduce((count, day) => count + day.bookingCount, 0);
    const selectedBookings = dayResult.data;
    const calendarFailed = monthResult.status === 'error' || dayResult.status === 'error';

    return (
        <section aria-labelledby="admin-calendar-title">
            <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary sm:size-12"><Icon name="calendar" /></span>
                <div>
                    <h1 id="admin-calendar-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Lịch sân</h1>
                    <p className="mt-1 text-sm text-neutral-600">Chọn một ngày để xem giờ chơi và tình trạng đặt sân.</p>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-outline bg-white p-3 sm:gap-3 sm:p-4">
                <label className="min-w-0">
                    <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-neutral-700"><Icon name="court" className="size-4 text-primary" /> Sân</span>
                    <select value={courtFilter} onChange={(event) => setCourtFilter(event.target.value)} className="min-h-11 w-full rounded-xl border border-outline bg-neutral-50 px-3 text-sm text-neutral-900">
                        <option value="">Tất cả</option>
                        {courts.map((court) => <option key={court.id} value={court.id}>{court.name}</option>)}
                    </select>
                </label>
                <label className="min-w-0">
                    <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-neutral-700"><Icon name="filter" className="size-4 text-primary" /> Trạng thái</span>
                    <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="min-h-11 w-full rounded-xl border border-outline bg-neutral-50 px-3 text-sm text-neutral-900">
                        <option value="">Tất cả</option>
                        {Object.entries(bookingStatusLabel).map(([status, label]) => <option key={status} value={status}>{label}</option>)}
                    </select>
                </label>
            </div>

            {(calendarFailed || courtsFailed) && (
                <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-error-bg px-4 py-3 text-sm text-error">
                    <span>{calendarFailed ? 'Chưa tải được lịch sân.' : 'Chưa tải được danh sách sân.'}</span>
                    <button type="button" onClick={() => {
                        setCourtsFailed(false);
                        setAttempt((value) => value + 1);
                    }} className="inline-flex min-h-8 items-center gap-1.5 rounded-sm font-bold underline underline-offset-2">
                        <Icon name="refresh" className="size-4" /> Thử lại
                    </button>
                </div>
            )}

            <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                <section className="min-w-0 rounded-2xl border border-outline bg-white p-3.5 shadow-soft sm:p-5" aria-labelledby="admin-calendar-month">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 id="admin-calendar-month" className="text-lg font-extrabold first-letter:uppercase sm:text-xl">{formatCalendarMonth(selectedDate)}</h2>
                            {monthResult.status === 'ready' && <p aria-live="polite" className="mt-0.5 text-xs text-neutral-600">{monthCount} lượt đặt trong tháng</p>}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button type="button" onClick={() => selectDate(today)} className="min-h-10 rounded-lg border border-outline px-2.5 text-xs font-bold text-primary hover:bg-primary-soft">Hôm nay</button>
                            <button type="button" aria-label="Tháng trước" onClick={() => selectDate(shiftCalendarMonth(selectedDate, -1))} className="grid size-10 place-items-center rounded-lg border border-outline text-primary hover:bg-primary-soft">
                                <Icon name="chevron" className="size-4 rotate-180" />
                            </button>
                            <button type="button" aria-label="Tháng sau" onClick={() => selectDate(shiftCalendarMonth(selectedDate, 1))} className="grid size-10 place-items-center rounded-lg border border-outline text-primary hover:bg-primary-soft">
                                <Icon name="chevron" className="size-4" />
                            </button>
                        </div>
                    </div>

                    <table className="w-full table-fixed border-separate border-spacing-0 text-center" aria-labelledby="admin-calendar-month" aria-busy={monthResult.status === 'loading'}>
                        <thead>
                            <tr>{weekdays.map((label) => <th key={label} scope="col" className="pb-2 text-xs font-bold text-neutral-600">{label}</th>)}</tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: days.length / 7 }, (_, row) => (
                                <tr key={row}>
                                    {days.slice(row * 7, (row + 1) * 7).map((date, column) => {
                                        const count = byDay.get(date)?.bookingCount ?? 0;
                                        const reserved = (byDay.get(date)?.reservedCount ?? 0) > 0;
                                        const selected = date === selectedDate;
                                        const label = date ? formatCalendarDate(date) : '';
                                        const occupancyClass = reserved
                                            ? 'border-primary bg-primary text-white hover:bg-primary-hover'
                                            : 'border-outline bg-neutral-50 text-neutral-900 hover:border-primary hover:bg-primary-soft';
                                        const selectionClass = selected
                                            ? `ring-2 ring-inset ${reserved ? 'ring-accent' : 'ring-primary'}`
                                            : date === today ? 'border-primary' : '';
                                        return (
                                            <td key={column} className="p-0.5 align-top">
                                                {date && (
                                                    <button type="button" onClick={() => selectDate(date)} aria-current={date === today ? 'date' : undefined} aria-pressed={selected} aria-label={monthResult.status === 'ready' ? `${label}, ${count} lượt đặt` : label} className={`flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1 text-xs font-bold tabular-nums transition-colors sm:min-h-16 sm:text-sm ${occupancyClass} ${selectionClass}`}>
                                                        {Number(date.slice(8))}
                                                        {count > 0 && (
                                                            <span className={`max-w-full truncate rounded-full px-1 text-[.65rem] leading-4 sm:px-1.5 sm:text-xs ${reserved ? 'bg-accent text-ink' : 'bg-neutral-200 text-neutral-700'}`} aria-hidden="true">
                                                                {count > 99 ? '99+' : count}<span className="hidden min-[520px]:inline"> lượt</span>
                                                            </span>
                                                        )}
                                                    </button>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-600">
                        <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm bg-primary" aria-hidden="true" /> Có sân đã đặt</span>
                        <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm border-2 border-primary" aria-hidden="true" /> Ngày đang xem</span>
                    </div>
                    <a href="#calendar-agenda" className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:underline xl:hidden">
                        Xem chi tiết ngày đã chọn <Icon name="down" className="size-4" />
                    </a>
                </section>

                <section id="calendar-agenda" className="min-w-0 scroll-mt-4 rounded-2xl border border-outline bg-white shadow-soft" aria-labelledby="admin-calendar-day">
                    <div className="border-b border-outline p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                            <Icon name="clipboard" className="size-4 text-primary" />
                            <h2 id="admin-calendar-day" className="text-base font-extrabold sm:text-lg">Lịch theo ngày</h2>
                        </div>
                        <p className="mt-1 text-sm text-neutral-600 first-letter:uppercase" aria-live="polite">{formatCalendarDate(selectedDate)}</p>
                    </div>
                    <div className="p-4 sm:p-5">
                        {dayResult.status === 'loading' ? <p role="status" className="text-sm text-neutral-600">Đang tải lịch sân…</p>
                            : dayResult.status === 'error' ? <p className="text-sm text-neutral-600">Lịch sẽ hiện sau khi tải lại dữ liệu.</p>
                            : selectedBookings.length === 0 ? (
                                <p role="status" className="rounded-xl bg-neutral-50 p-3 text-sm text-neutral-600">
                                    {courtFilter || statusFilter ? 'Không có lượt đặt nào phù hợp với bộ lọc.' : 'Ngày này chưa có lượt đặt.'}
                                </p>
                            ) : (
                                <ul className="space-y-2.5" aria-label="Các lượt đặt trong ngày">
                                    {selectedBookings.map((booking) => (
                                        <li key={booking.id} className="rounded-xl border border-outline bg-neutral-50 p-3">
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <p className="flex items-center gap-1.5 text-xs font-bold text-primary"><Icon name="clock" className="size-4" /> {booking.startTime.slice(0, 5)} – {booking.endTime.slice(0, 5)}</p>
                                                    <p className="mt-1 text-sm font-extrabold break-words text-neutral-900">{booking.courtName}</p>
                                                </div>
                                                <AdminBookingStatus status={booking.status} />
                                            </div>
                                            <p className="mt-1 flex items-start gap-1.5 text-xs text-neutral-600">
                                                <Icon name="users" className="size-4 text-primary" />
                                                <span className="min-w-0 break-words">{booking.customerName}{booking.customerPhone && ` · ${booking.customerPhone}`}</span>
                                            </p>
                                            {booking.status === 'PENDING_PAYMENT' && !booking.reserved && (
                                                <p className="mt-1 text-xs font-medium text-neutral-600">Đã hết thời gian giữ chỗ</p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        {dayResult.status === 'ready' && selectedBookings.length > 0 && (
                            <Link to={`/admin/bookings?date=${selectedDate}`} className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:underline">
                                Quản lý lượt đặt ngày này <Icon name="arrow" className="size-4" />
                            </Link>
                        )}
                    </div>
                </section>
            </div>
        </section>
    );
}
