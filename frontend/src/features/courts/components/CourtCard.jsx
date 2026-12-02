import { Link, useLocation } from 'react-router-dom';
import CourtPhoto from './CourtPhoto';
import Icon from '../../../components/Icon';
import ScrollReveal from '../../../components/ScrollReveal';
import courtTypeLabel from '../utils/courtTypeLabel';

const priceFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

export default function CourtCard({ court, revealDelay }) {
    const { pathname, search } = useLocation();
    const detailState = pathname === '/courts' ? { courtSearch: search } : undefined;
    return (
        <ScrollReveal as="article" delay={revealDelay} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-outline bg-white shadow-soft transition-shadow hover:shadow-md">
            <div className="relative isolate aspect-[1.75] overflow-hidden bg-neutral-200">
                <CourtPhoto court={court} className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" creditClassName="absolute bottom-3 left-3 rounded-full bg-neutral-900/85 px-2.5 py-1 text-[.65rem] font-medium text-white hover:underline" loading="lazy" />
                {courtTypeLabel[court.court_type] && (
                    <span className="absolute top-3 left-3 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
                        {courtTypeLabel[court.court_type]}
                    </span>
                )}
                {court.rating != null && (
                    <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-neutral-900">
                        <Icon name="star" className="size-3.5 fill-rating text-tertiary" /> {court.rating.toFixed(1)}
                    </span>
                )}
            </div>
            <div className="flex grow flex-col px-4 py-4 sm:p-5">
                <h3 className="text-xl font-extrabold tracking-tight break-words">
                    <Link className="hover:text-primary hover:underline" to={`/courts/${court.id}`} state={detailState}>{court.name}</Link>
                </h3>
                <p className="mt-1.5 flex items-start gap-1.5 text-sm text-neutral-600">
                    <Icon name="pin" className="mt-0.5 size-4 text-neutral-500" />
                    <span className="min-w-0 break-words">{court.address}</span>
                </p>
                <div className="mt-auto pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline pt-3">
                        <p className="font-extrabold text-primary">{priceFormat.format(court.price_per_hour)} <span className="text-xs font-medium text-neutral-500">/ giờ</span></p>
                        <Link to={`/courts/${court.id}`} state={detailState} aria-label={`Chọn giờ ${court.name}`} className="group/choose inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-primary-hover">
                            Chọn giờ <Icon name="chevron" className="size-4 motion-safe:transition-transform motion-safe:group-hover/choose:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </ScrollReveal>
    );
}
