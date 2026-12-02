import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CourtPhoto, courtApi, courtTypeLabel } from '../../features/courts';
import Icon from '../../components/Icon';
import { CourtBookingPanel } from '../../features/bookings';

export default function CourtDetailPage() {
    const { id } = useParams();
    const { state } = useLocation();
    return <CourtDetail key={id} id={id} state={state} />;
}

function CourtDetail({ id, state }) {
    const [court, setCourt] = useState(null);
    const [courtStatus, setCourtStatus] = useState('loading');
    const [attempt, setAttempt] = useState(0);
    const listRoute = { pathname: '/courts', search: state?.courtSearch ?? '' };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        let ignore = false;
        courtApi.getCourtById(id).then(
            (data) => {
                if (ignore) return;
                setCourt(data);
                setCourtStatus('ready');
            },
            (error) => {
                if (!ignore) setCourtStatus(error.response?.status === 404 ? 'missing' : 'error');
            },
        );
        return () => { ignore = true; };
    }, [id, attempt]);

    if (courtStatus !== 'ready') {
        return (
            <div className="site-container py-10">
                <div className="rounded-2xl border border-outline bg-white p-6 text-center sm:p-10" role="status">
                    <p className="font-semibold">{courtStatus === 'loading' ? 'Đang tải thông tin sân…' : courtStatus === 'missing' ? 'Không tìm thấy sân.' : 'Chưa tải được thông tin sân.'}</p>
                    {courtStatus === 'missing' && <Link to={listRoute} className="site-button site-button-outline mt-4">Xem danh sách sân</Link>}
                    {courtStatus === 'error' && (
                        <button type="button" className="site-button site-button-outline mt-4" onClick={() => {
                            setCourtStatus('loading');
                            setAttempt((value) => value + 1);
                        }}>Thử lại</button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="site-container max-w-6xl py-4 sm:py-8">
            <Link to={listRoute} className="mb-3 inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline sm:mb-5">
                <Icon name="arrow" className="size-4 rotate-180" /> Danh sách sân
            </Link>

            <div className="mb-5 sm:mb-7">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                    {courtTypeLabel[court.court_type] && <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">{courtTypeLabel[court.court_type]}</span>}
                    {court.rating != null && <span className="flex items-center gap-1 text-sm font-bold text-tertiary"><Icon name="star" className="size-4 fill-rating" /> {court.rating.toFixed(1)}</span>}
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight break-words sm:text-5xl">{court.name}</h1>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-neutral-600 sm:text-base"><Icon name="pin" className="mt-0.5 size-4" /> <span className="min-w-0 break-words">{court.address}</span></p>
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-7">
                <CourtBookingPanel court={court} initialSelection={state?.bookingSelection} courtSearch={listRoute.search} />

                <section className="min-w-0 lg:col-start-1 lg:row-start-1" aria-label="Thông tin sân">
                    <CourtPhoto court={court} className="aspect-[1.7] w-full rounded-2xl object-cover" creditClassName="mt-2 block text-xs text-neutral-600 [&_a]:underline" showAttribution />
                    {court.description && (
                        <div className="mt-4 rounded-2xl border border-outline bg-white p-4 sm:p-6">
                            <h2 className="text-lg font-extrabold tracking-tight">Thông tin sân</h2>
                            <p className="mt-2 break-words text-neutral-600">{court.description}</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
