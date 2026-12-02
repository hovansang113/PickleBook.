import { Link } from 'react-router-dom';
import { useAuthStore } from '../../features/auth';
import Brand from '../../components/Brand';
import Icon from '../../components/Icon';

const footerLink = 'inline-flex min-h-9 w-fit items-center rounded-sm text-sm text-white/75 transition-colors hover:text-accent focus-visible:outline-accent';

export default function Footer() {
    const user = useAuthStore((state) => state.user);

    const scrollToTop = () => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    return (
        <footer className="mt-auto border-t border-white/10 bg-ink text-white">
            <div className="site-container">
                <div className="grid grid-cols-2 gap-x-4 gap-y-7 pt-8 pb-7 sm:gap-8 sm:pt-11 sm:pb-9 lg:grid-cols-[1.25fr_.65fr_.7fr_1.1fr] lg:gap-7 lg:pt-13 lg:pb-11">
                    <div className="col-span-2 lg:col-span-1">
                        <Brand inverse className="text-2xl" />
                        <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-white/75">
                            Tìm sân pickleball, xem lịch trống và đặt giờ chơi cùng bạn bè.
                        </p>
                    </div>

                    <nav aria-labelledby="footer-explore">
                        <h2 id="footer-explore" className="mb-1 text-sm font-bold text-white">Khám phá</h2>
                        <ul>
                            <li><Link className={footerLink} to="/courts">Tìm sân</Link></li>
                            <li><Link className={footerLink} to="/rewards">Điểm thưởng</Link></li>
                            <li><Link className={footerLink} to="/about">Giới thiệu</Link></li>
                        </ul>
                    </nav>

                    <nav aria-labelledby="footer-account">
                        <h2 id="footer-account" className="mb-1 text-sm font-bold text-white">Tài khoản</h2>
                        <ul>
                            {user ? (
                                <>
                                    <li><Link className={footerLink} to="/my-bookings">Lịch sử đặt sân</Link></li>
                                    {user.role === 'ADMIN' && <li><Link className={footerLink} to="/admin">Quản trị</Link></li>}
                                </>
                            ) : (
                                <>
                                    <li><Link className={footerLink} to="/login">Đăng nhập</Link></li>
                                    <li><Link className={footerLink} to="/register">Tạo tài khoản</Link></li>
                                </>
                            )}
                        </ul>
                    </nav>

                    <section aria-labelledby="footer-support" className="col-span-2 rounded-2xl border border-white/12 bg-white/5 p-4 sm:p-5 lg:col-span-1">
                        <h2 id="footer-support" className="text-sm font-bold text-white">Cần hỗ trợ?</h2>
                        <p className="mt-1 text-sm leading-relaxed text-white/75">Trao đổi với SangPickle về lịch đặt hoặc thanh toán.</p>
                        <Link to="/about#contact" className="mt-3 inline-flex min-h-10 w-fit items-center gap-2 rounded-lg bg-accent px-3 text-sm font-bold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-accent">
                            Liên hệ <Icon name="arrow" className="size-4" />
                        </Link>
                    </section>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/15 py-3 sm:py-4">
                    <p className="text-xs text-white/65">© {new Date().getFullYear()} SangPickle</p>
                    <button type="button" onClick={scrollToTop} className="inline-flex min-h-10 items-center gap-2 rounded-sm text-xs font-semibold text-white/75 hover:text-accent focus-visible:outline-accent">
                        Về đầu trang <Icon name="arrow" className="size-4 -rotate-90" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
