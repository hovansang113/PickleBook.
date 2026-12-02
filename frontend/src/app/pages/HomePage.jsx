import { Link, useNavigate } from 'react-router-dom';
import { CourtGrid, useCourts } from '../../features/courts';
import Icon from '../../components/Icon';
import ScrollReveal from '../../components/ScrollReveal';
import heroPhoto from '../../assets/pickleball-hero.jpg';

export default function HomePage() {
    const navigate = useNavigate();
    const { courts, status, retry } = useCourts();

    const findCourts = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const query = data.get('q').trim();
        const type = data.get('type');
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (type) params.set('type', type);
        navigate({ pathname: '/courts', search: params.toString() });
    };

    return (
        <div className="site-container pt-4 pb-14 sm:pt-6 sm:pb-20">
            <section className="home-hero" aria-labelledby="home-title">
                <div className="home-hero-copy min-w-0 self-center px-5 py-8 sm:px-9 sm:py-10 lg:px-12 xl:px-14">
                    <h1 id="home-title" className="text-[clamp(2.1rem,5.1vw,4.35rem)] leading-[1.09] font-extrabold tracking-[-.055em] text-white">
                        Tìm sân dễ.<br />
                        <span className="text-accent">Chơi hết mình.</span>
                    </h1>
                    <p className="mt-4 max-w-[27rem] text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-[1.02rem]">
                        Chọn sân pickleball, xem khung giờ và đặt lịch chơi cùng bạn bè.
                    </p>
                    <Link to="/courts" className="site-button site-button-accent mt-6 min-h-12 px-4.5 focus-visible:outline-white sm:mt-7">
                        Khám phá sân <Icon name="arrow" className="size-4" />
                    </Link>
                </div>
                <div className="home-hero-photo">
                    <img src={heroPhoto} alt="" fetchPriority="high" />
                </div>
            </section>

            <form role="search" aria-label="Tìm sân pickleball" onSubmit={findCourts} className="home-search grid gap-2 rounded-2xl border border-outline bg-white p-2.5 shadow-soft sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] sm:items-center sm:p-3">
                <label className="flex min-w-0 items-center gap-3 rounded-xl bg-neutral-50 px-3 py-1.5 sm:bg-white">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-neutral-100 text-primary"><Icon name="pin" /></span>
                    <span className="grid min-w-0 grow">
                        <span className="text-xs font-bold text-neutral-900">Tên sân hoặc địa chỉ</span>
                        <input type="search" name="q" placeholder="Nhập tên sân, khu vực…" className="min-h-6 min-w-0 rounded-sm text-base placeholder:text-neutral-500 sm:text-sm" />
                    </span>
                </label>
                <label className="flex min-w-0 items-center gap-3 rounded-xl bg-neutral-50 px-3 py-1.5 sm:border-l sm:border-outline sm:bg-white">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-neutral-100 text-primary"><Icon name="court" /></span>
                    <span className="grid min-w-0 grow">
                        <span className="text-xs font-bold text-neutral-900">Loại sân</span>
                        <select name="type" className="min-h-6 min-w-0 rounded-sm bg-transparent text-base text-neutral-600 sm:text-sm">
                            <option value="">Tất cả loại sân</option>
                            <option value="INSIDE">Trong nhà</option>
                            <option value="OUTSIDE">Ngoài trời</option>
                        </select>
                    </span>
                </label>
                <button className="site-button site-button-primary min-h-12 px-5" type="submit"><Icon name="search" className="size-4" /> Tìm sân</button>
            </form>

            <section className="mt-12 sm:mt-16" aria-labelledby="featured-courts">
                <ScrollReveal className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
                    <div>
                        <h2 id="featured-courts" className="text-3xl leading-tight font-extrabold tracking-tight sm:text-[2.5rem]">Sân pickleball</h2>
                        <p className="mt-2 text-sm text-neutral-600 sm:text-base">Xem giá và lịch trống để chọn sân phù hợp.</p>
                    </div>
                    <Link to="/courts" className="site-button site-button-outline">Tất cả sân <Icon name="arrow" className="size-4" /></Link>
                </ScrollReveal>
                <CourtGrid courts={courts.slice(0, 3)} status={status} retry={retry} />
            </section>
        </div>
    );
}
