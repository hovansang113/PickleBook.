import heroPhoto from '../../../assets/pickleball-hero.jpg';

export default function AuthLayout({ children }) {
    return (
        <div className="site-container grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-6 md:py-8">
            <div className="hidden min-h-[34rem] overflow-hidden rounded-3xl bg-primary md:block">
                <img src={heroPhoto} alt="" className="h-full w-full object-cover object-[73%_center]" />
            </div>
            <div className="flex min-w-0 items-center justify-center rounded-2xl border border-outline bg-white px-4 py-8 shadow-soft sm:px-8 md:rounded-3xl md:py-10">
                {children}
            </div>
        </div>
    );
}
