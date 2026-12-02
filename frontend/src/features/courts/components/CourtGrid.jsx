import CourtCard from './CourtCard';
import Icon from '../../../components/Icon';

export default function CourtGrid({ courts, status, retry, clearFilters }) {
    if (status === 'loading') {
        return (
            <div role="status" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <span className="sr-only">Đang tải danh sách sân…</span>
                {[0, 1, 2].map((item) => (
                    <div key={item} aria-hidden="true" className="overflow-hidden rounded-2xl border border-outline bg-white motion-safe:animate-pulse">
                        <div className="aspect-[1.75] bg-neutral-200" />
                        <div className="space-y-3 p-5">
                            <div className="h-5 w-2/5 rounded bg-neutral-200" />
                            <div className="h-4 w-3/5 rounded bg-neutral-100" />
                            <div className="h-9 rounded bg-neutral-100" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (status === 'error' || courts.length === 0) {
        const failed = status === 'error';
        return (
            <div role="status" className="grid justify-items-center rounded-2xl border border-dashed border-outline-strong bg-white px-5 py-12 text-center">
                <span className="mb-4 grid size-12 place-items-center rounded-full bg-neutral-100 text-primary">
                    <Icon name={failed ? 'court' : 'search'} />
                </span>
                <p className="font-bold text-neutral-900">{failed ? 'Chưa tải được danh sách sân' : clearFilters ? 'Không tìm thấy sân phù hợp' : 'Chưa có sân nào'}</p>
                <p className="mt-1 text-sm text-neutral-600">{failed ? 'Vui lòng thử tải lại.' : clearFilters ? 'Thử từ khóa hoặc loại sân khác.' : 'Vui lòng quay lại sau.'}</p>
                {failed && <button type="button" className="site-button site-button-outline mt-5" onClick={retry}>Thử lại</button>}
                {!failed && clearFilters && <button type="button" className="site-button site-button-outline mt-5" onClick={clearFilters}>Xóa bộ lọc</button>}
            </div>
        );
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courts.map((court, index) => <CourtCard key={court.id} court={court} revealDelay={(index % 3) * 60} />)}
        </div>
    );
}
