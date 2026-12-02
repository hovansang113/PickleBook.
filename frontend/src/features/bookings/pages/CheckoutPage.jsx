import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CourtPhoto, courtApi } from '../../courts';
import Icon from '../../../components/Icon';
import paymentApi from '../api/paymentApi';

const HOLD_MINUTES = 15;
const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'full', timeZone: 'UTC' });

function formatCountdown(seconds) {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function CheckoutPage() {
    const { state: booking } = useLocation();
    const [court, setCourt] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(HOLD_MINUTES * 60);
    const [isPaying, setIsPaying] = useState(false);

    useEffect(() => {
        if (!booking) return;
        let ignore = false;
        courtApi.getCourtById(booking.courtId).then(
            (data) => { if (!ignore) setCourt(data); },
            () => { if (!ignore) setCourt(null); },
        );
        return () => { ignore = true; };
    }, [booking]);

    useEffect(() => {
        if (!booking) return;
        const timer = setInterval(() => {
            setSecondsLeft((previous) => Math.max(previous - 1, 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [booking]);

    const confirmPayment = () => {
        setIsPaying(true);
        paymentApi.createVNPayPayment(booking.id).then((data) => {
            window.location.assign(data.paymentUrl);
        }).catch(() => {
            toast.error('Chưa thể mở VNPay. Vui lòng thử lại.');
            setIsPaying(false);
        });
    };

    if (!booking) {
        return (
            <div className="site-container py-10">
                <div className="mx-auto max-w-lg rounded-2xl border border-outline bg-white p-7 text-center shadow-soft">
                    <h1 className="text-xl font-extrabold">Không tìm thấy thông tin đặt sân</h1>
                    <Link to="/courts" className="site-button site-button-primary mt-5">Chọn sân <Icon name="arrow" className="size-4" /></Link>
                </div>
            </div>
        );
    }

    return (
        <div className="site-container max-w-5xl py-5 sm:py-9">
            <Link to={`/courts/${booking.courtId}`} className="mb-4 inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-bold text-primary hover:underline">
                <Icon name="arrow" className="size-4 rotate-180" /> Xem sân
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-primary p-5 sm:px-7 sm:py-6">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Thanh toán đặt cọc</h1>
                    <p className="mt-1 text-sm text-white/80">Đơn đặt sân #{booking.id}</p>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white sm:text-sm">
                    Thời gian giữ sân <strong className="text-base text-accent tabular-nums">{formatCountdown(secondsLeft)}</strong>
                </div>
            </div>

            <div className="mt-5 grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <section className="rounded-2xl border border-outline bg-white p-4 shadow-soft sm:p-6" aria-labelledby="checkout-method">
                    <h2 id="checkout-method" className="text-lg font-extrabold">Phương thức thanh toán</h2>
                    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-outline bg-neutral-50 p-3.5">
                        <span className="rounded-md bg-white px-2 py-1.5 text-sm font-extrabold text-[#174b8d]">VN<span className="text-[#a23430]">PAY</span></span>
                        <p className="text-sm font-medium text-neutral-600">Thẻ ngân hàng, ví điện tử hoặc QR Pay</p>
                    </div>
                </section>

                <section className="rounded-2xl border border-outline bg-white p-4 shadow-soft sm:p-6" aria-labelledby="checkout-summary">
                    <h2 id="checkout-summary" className="mb-4 text-lg font-extrabold">Chi tiết đặt sân</h2>
                    <div className="flex items-start gap-3">
                        {court && (
                            <div className="w-20 shrink-0">
                                <CourtPhoto court={court} className="h-16 w-full rounded-lg object-cover" creditClassName="mt-1 block text-[.65rem] text-neutral-600 hover:underline" />
                            </div>
                        )}
                        <div className="min-w-0">
                            <p className="font-bold break-words text-neutral-900">{booking.courtName}</p>
                            {court?.address && <p className="text-sm break-words text-neutral-600">{court.address}</p>}
                        </div>
                    </div>
                    <dl className="mt-4 space-y-2 border-t border-outline pt-4 text-sm">
                        <div className="flex justify-between gap-3"><dt className="text-neutral-600">Ngày chơi</dt><dd className="text-right font-semibold">{dateFormat.format(new Date(booking.bookingDate))}</dd></div>
                        <div className="flex justify-between gap-3"><dt className="text-neutral-600">Khung giờ</dt><dd className="text-right font-semibold">{booking.startTime.slice(0, 5)} – {booking.endTime.slice(0, 5)}</dd></div>
                    </dl>
                    <dl className="mt-4 space-y-2 border-t border-outline pt-4 text-sm">
                        <div className="flex justify-between gap-3"><dt className="text-neutral-600">Giá thuê sân</dt><dd className="font-semibold whitespace-nowrap">{currency.format(booking.totalPrice)}</dd></div>
                        {booking.discountApplied > 0 && <div className="flex justify-between gap-3"><dt className="text-neutral-600">Giảm giá thành viên</dt><dd className="font-semibold whitespace-nowrap text-success">−{currency.format(booking.discountApplied)}</dd></div>}
                        <div className="flex justify-between gap-3"><dt className="text-neutral-600">Trả tại sân</dt><dd className="font-semibold whitespace-nowrap">{currency.format(booking.remainingAmount)}</dd></div>
                    </dl>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-neutral-100 p-3.5">
                        <span className="text-sm font-bold text-primary">Cọc thanh toán ngay</span>
                        <strong className="text-lg whitespace-nowrap text-primary">{currency.format(booking.depositAmount)}</strong>
                    </div>
                    <button type="button" onClick={confirmPayment} disabled={isPaying} className="site-button site-button-primary mt-4 min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-50">
                        {isPaying ? 'Đang mở VNPay…' : 'Thanh toán qua VNPay'} <Icon name="arrow" className="size-4" />
                    </button>
                </section>
            </div>
        </div>
    );
}
