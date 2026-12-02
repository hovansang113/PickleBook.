import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/Icon';
import { useAuthStore } from '../../auth';
import { courtApi } from '../../courts';
import { getVenueDateKey, parseDateKey } from '../../../utils/date';
import bookingApi from '../api/bookingApi';

const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
const fullDate = new Intl.DateTimeFormat('vi-VN', { timeZone: 'UTC', dateStyle: 'full' });
const weekdays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const weekLength = 7;

const periods = ['Sáng', 'Chiều', 'Tối'];

const showDate = ({ key }) => `${key.slice(8)}/${key.slice(5, 7)}`;
const showTime = (slot) => `${slot.startTime.slice(0, 5)} – ${slot.endTime.slice(0, 5)}`;

function buildDays() {
    const today = parseDateKey(getVenueDateKey());
    return Array.from({ length: weekLength * 2 }, (_, index) => {
        const date = new Date(today);
        date.setUTCDate(date.getUTCDate() + index);
        return { date, key: date.toISOString().slice(0, 10), today: index === 0 };
    });
}

function getPeriod(slot) {
    const hour = Number(slot.startTime.slice(0, 2));
    return hour < 12 ? 0 : hour < 18 ? 1 : 2;
}

export default function CourtBookingPanel({ court, initialSelection, courtSearch }) {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const [days] = useState(buildDays);
    const [dayIndex, setDayIndex] = useState(() => Math.max(0, days.findIndex((day) => day.key === initialSelection?.date)));
    const [weekIndex, setWeekIndex] = useState(() => Math.floor(dayIndex / weekLength));
    const [selectedPeriod, setSelectedPeriod] = useState(null);
    const [selectedStartTime, setSelectedStartTime] = useState(() => days[dayIndex].key === initialSelection?.date ? initialSelection.startTime : null);
    const [availability, setAvailability] = useState({ status: 'loading', slots: [] });
    const [attempt, setAttempt] = useState(0);
    const [isBooking, setIsBooking] = useState(false);
    const [bookingError, setBookingError] = useState('');
    const day = days[dayIndex];

    useEffect(() => {
        let ignore = false;
        courtApi.getTimeSlots(court.id, day.key).then(
            (slots) => {
                if (!ignore) setAvailability({ status: 'ready', slots });
            },
            () => {
                if (!ignore) setAvailability({ status: 'error', slots: [] });
            },
        );
        return () => { ignore = true; };
    }, [court.id, day.key, attempt]);

    const slotGroups = periods.map((label, index) => {
        const slots = availability.slots.filter((slot) => getPeriod(slot) === index);
        return { label, slots, openCount: slots.filter((slot) => slot.available).length };
    });
    const totalOpen = slotGroups.reduce((total, group) => total + group.openCount, 0);
    const selectedSlot = availability.slots.find((slot) => slot.available && slot.startTime === selectedStartTime);
    const firstOpenPeriod = slotGroups.findIndex((group) => group.openCount > 0);
    const currentPeriod = selectedPeriod ?? (selectedSlot ? getPeriod(selectedSlot) : Math.max(firstOpenPeriod, 0));
    const weekDays = days.slice(weekIndex * weekLength, (weekIndex + 1) * weekLength);

    const clearSlots = () => {
        setSelectedStartTime(null);
        setSelectedPeriod(null);
        setAvailability({ status: 'loading', slots: [] });
    };

    const selectDay = (index) => {
        if (index !== dayIndex) {
            setBookingError('');
            setDayIndex(index);
            clearSlots();
        }
    };

    const selectWeek = (index) => {
        setWeekIndex(index);
        selectDay(index * weekLength);
    };

    const reloadSlots = () => {
        clearSlots();
        setAttempt((value) => value + 1);
    };

    const bookNow = async () => {
        if (!selectedSlot || isBooking) return;
        if (!user) {
            navigate('/login', {
                state: {
                    returnTo: `/courts/${court.id}`,
                    courtSearch,
                    bookingSelection: { date: day.key, startTime: selectedSlot.startTime },
                },
            });
            return;
        }

        setBookingError('');
        setIsBooking(true);
        try {
            const booking = await bookingApi.createBooking({
                courtId: court.id,
                bookingDate: day.key,
                startTime: selectedSlot.startTime,
                endTime: selectedSlot.endTime,
            });
            navigate('/checkout', { state: booking });
        } catch (error) {
            if (error.response?.status === 409) {
                setBookingError('Khung giờ vừa thay đổi. Hãy chọn một giờ khác.');
                reloadSlots();
            } else {
                setBookingError('Chưa thể giữ chỗ. Bạn có thể thử lại.');
            }
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <section aria-labelledby="booking-title" className="min-w-0 rounded-2xl border border-outline bg-white shadow-soft lg:col-start-2 lg:row-start-1">
            <header className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl bg-primary px-4 py-3.5 sm:px-5 sm:py-4">
                <h2 id="booking-title" className="text-lg font-extrabold tracking-tight text-white sm:text-xl">Đặt sân</h2>
                <p className="flex items-baseline gap-1.5 text-sm font-extrabold text-accent sm:text-base">
                    {currency.format(court.price_per_hour)} <span className="text-xs font-medium text-white/80">/ giờ</span>
                </p>
            </header>

            <div className="space-y-5 px-3.5 py-4 sm:px-5 sm:py-5">
                <fieldset disabled={isBooking} className="min-w-0">
                    <legend className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                        <Icon name="calendar" className="size-4 text-primary" /> Chọn ngày
                    </legend>
                    <div className="mt-2 flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-neutral-600">{showDate(weekDays[0])} – {showDate(weekDays.at(-1))}</p>
                        <div className="flex gap-1.5">
                            <button type="button" aria-label="Tuần trước" disabled={weekIndex === 0 || isBooking} onClick={() => selectWeek(0)} className="grid size-9 place-items-center rounded-lg border border-outline text-primary hover:bg-neutral-100 disabled:opacity-40">
                                <Icon name="chevron" className="size-4 rotate-180" />
                            </button>
                            <button type="button" aria-label="Tuần sau" disabled={weekIndex === 1 || isBooking} onClick={() => selectWeek(1)} className="grid size-9 place-items-center rounded-lg border border-outline text-primary hover:bg-neutral-100 disabled:opacity-40">
                                <Icon name="chevron" className="size-4" />
                            </button>
                        </div>
                    </div>
                    <div className="mt-2 grid grid-cols-7 gap-1 sm:gap-1.5">
                        {weekDays.map((item, index) => {
                            const absoluteIndex = weekIndex * weekLength + index;
                            const isSelected = absoluteIndex === dayIndex;
                            return (
                                <button key={item.key} type="button" aria-pressed={isSelected} aria-label={`${item.today ? 'Hôm nay, ' : ''}${fullDate.format(item.date)}`} onClick={() => selectDay(absoluteIndex)} className={`min-h-13 min-w-0 rounded-lg border py-1.5 text-center transition-colors ${isSelected ? 'border-primary bg-primary text-white' : 'border-outline bg-neutral-50 text-neutral-800 hover:border-primary hover:bg-neutral-100'}`}>
                                    <span className="block text-[.65rem] font-medium sm:text-xs">{item.today ? 'Nay' : weekdays[item.date.getUTCDay()]}</span>
                                    <span className="block text-base font-extrabold tabular-nums">{item.date.getUTCDate()}</span>
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                <fieldset disabled={isBooking} className="min-w-0 border-t border-outline pt-4">
                    <legend className="sr-only">Chọn khung giờ</legend>
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <p className="flex items-center gap-2 text-sm font-bold text-neutral-900"><Icon name="clock" className="size-4 text-primary" /> Chọn khung giờ</p>
                        {availability.status === 'ready' && totalOpen > 0 && <p className="text-xs font-semibold text-success">{totalOpen} khung giờ trống</p>}
                    </div>

                    {availability.status === 'loading' ? (
                        <p role="status" className="rounded-lg bg-neutral-100 p-3 text-sm text-neutral-600">Đang tải khung giờ…</p>
                    ) : availability.status === 'error' ? (
                        <p role="status" className="rounded-lg bg-error-bg p-3 text-sm text-error">Chưa tải được khung giờ. <button type="button" onClick={reloadSlots} className="font-bold underline underline-offset-2">Thử lại</button></p>
                    ) : totalOpen === 0 ? (
                        <p role="status" className="rounded-lg bg-neutral-100 p-3 text-sm text-neutral-600">Ngày này không còn giờ trống. Hãy chọn một ngày khác.</p>
                    ) : (
                        <>
                            <div role="group" aria-label="Buổi chơi" className="grid grid-cols-3 gap-1 rounded-xl bg-neutral-100 p-1">
                                {slotGroups.map(({ label, openCount }, index) => (
                                    <button key={label} type="button" aria-pressed={currentPeriod === index} aria-label={`${label}, ${openCount} khung giờ trống`} onClick={() => setSelectedPeriod(index)} className={`min-h-10 rounded-lg px-1 text-xs font-bold transition-colors sm:text-sm ${currentPeriod === index ? 'bg-primary-soft text-primary' : 'text-neutral-600 hover:bg-white/70'}`}>
                                        {label} <span className="ml-0.5 text-xs font-semibold text-neutral-600">({openCount})</span>
                                    </button>
                                ))}
                            </div>

                            {slotGroups[currentPeriod].openCount === 0 ? (
                                <p role="status" className="mt-3 rounded-lg bg-neutral-50 p-3 text-sm text-neutral-600">Buổi này không còn giờ trống. Hãy chọn buổi khác.</p>
                            ) : (
                                <>
                                    <div className="mt-3 grid grid-cols-2 gap-2 min-[400px]:grid-cols-3">
                                        {slotGroups[currentPeriod].slots.map((slot) => {
                                            const selected = selectedSlot?.startTime === slot.startTime;
                                            const label = showTime(slot);
                                            return (
                                                <button key={slot.startTime} type="button" disabled={!slot.available || isBooking} aria-pressed={selected} aria-label={slot.available ? label : `${label}, đã kín`} onClick={() => {
                                                    setBookingError('');
                                                    setSelectedStartTime(slot.startTime);
                                                }} className={`min-h-11 rounded-lg border px-1 text-xs font-bold whitespace-nowrap tabular-nums motion-safe:transition-colors ${!slot.available ? 'border-outline bg-neutral-100 text-neutral-500 line-through' : selected ? 'border-ink bg-accent text-ink' : 'border-outline bg-white text-neutral-900 hover:border-primary hover:bg-neutral-50'}`}>
                                                    {label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {slotGroups[currentPeriod].slots.some((slot) => !slot.available) && <p className="mt-2 text-xs text-neutral-600"><span className="line-through">Giờ gạch ngang</span> đã kín.</p>}
                                </>
                            )}
                        </>
                    )}
                </fieldset>
            </div>

            <div className={`rounded-b-2xl border-t border-outline bg-neutral-50 px-3.5 py-3.5 sm:px-5 ${selectedSlot ? 'sticky bottom-0 z-10 shadow-booking-bar lg:static lg:shadow-none' : ''}`}>
                {bookingError && <p role="alert" className="mb-2 text-xs font-semibold text-error">{bookingError}</p>}
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <div aria-live="polite" className="min-w-0">
                        {selectedSlot ? (
                            <>
                                <p className="text-xs text-neutral-600">Lịch đã chọn</p>
                                <p className="mt-0.5 text-sm font-extrabold text-primary">{showDate(day)} · {showTime(selectedSlot)}</p>
                            </>
                        ) : <p className="text-xs font-medium text-neutral-600">Chọn một giờ còn trống</p>}
                    </div>
                    <button type="button" disabled={!selectedSlot || isBooking} onClick={bookNow} className="site-button site-button-primary min-h-11 grow px-3 disabled:cursor-not-allowed disabled:opacity-45 sm:grow-0">
                        {isBooking ? 'Đang giữ chỗ…' : user || !selectedSlot ? 'Đặt sân' : 'Đăng nhập để đặt'} <Icon name="arrow" className="size-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
