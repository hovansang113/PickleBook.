import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourtGrid from '../components/CourtGrid';
import Icon from '../../../components/Icon';
import useCourts from '../hooks/useCourts';

const filters = [
    { label: 'Tất cả', value: '' },
    { label: 'Trong nhà', value: 'INSIDE' },
    { label: 'Ngoài trời', value: 'OUTSIDE' },
];

const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd').trim();

export default function CourtsPage() {
    const [params, setParams] = useSearchParams();
    const { courts, status, retry } = useCourts();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const query = params.get('q') ?? '';
    const activeFilter = filters.find(({ value }) => value === params.get('type'))?.value ?? '';
    const search = normalize(query);
    const filteredCourts = courts.filter((court) => (
        (!activeFilter || court.court_type === activeFilter) &&
        normalize(`${court.name} ${court.address ?? ''}`).includes(search)
    ));

    const setFilter = (name, value, replace = false) => {
        const next = new URLSearchParams(params);
        if (value) next.set(name, value);
        else next.delete(name);
        setParams(next, { replace });
    };

    return (
        <div className="site-container py-5 sm:py-8">
            <section className="relative isolate overflow-hidden rounded-2xl bg-primary px-5 py-6 text-white sm:rounded-3xl sm:px-8 sm:py-8" aria-labelledby="courts-title">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-24 -z-10 size-72 rounded-full border-[42px] border-white/10 sm:-right-4 sm:size-96" />
                <h1 id="courts-title" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Tìm sân pickleball</h1>
                <p className="mt-3 max-w-md text-sm text-white/80 sm:text-base">Chọn sân để xem ngày và khung giờ còn trống.</p>
            </section>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-outline bg-white p-3 shadow-soft sm:p-4">
                <label className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-outline bg-neutral-50 px-3 text-primary sm:w-80">
                    <Icon name="search" className="size-4" />
                    <span className="sr-only">Tìm theo tên sân hoặc địa chỉ</span>
                    <input type="search" value={query} onChange={(event) => setFilter('q', event.target.value, true)} placeholder="Tên sân hoặc địa chỉ" className="min-w-0 grow rounded-sm text-base text-neutral-900 placeholder:text-neutral-500" />
                </label>
                <div aria-label="Loại sân" role="group" className="flex flex-wrap gap-2">
                    {filters.map(({ value, label }) => (
                        <button key={label} type="button" aria-pressed={activeFilter === value} onClick={() => setFilter('type', value)} className={`min-h-10 rounded-lg px-3 text-xs font-bold transition-colors sm:text-sm ${activeFilter === value ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-5 pb-10">
                {status === 'ready' && <p aria-live="polite" className="mb-3 text-sm font-semibold text-neutral-600">{filteredCourts.length} sân</p>}
                <CourtGrid courts={filteredCourts} status={status} retry={retry} clearFilters={activeFilter || search ? () => setParams({}) : undefined} />
            </div>
        </div>
    );
}
