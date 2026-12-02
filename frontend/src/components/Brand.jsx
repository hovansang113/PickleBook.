import { Link } from 'react-router-dom';

export default function Brand({ inverse = false, className = 'text-[1.4rem] sm:text-2xl' }) {
    return (
        <Link to="/" aria-label="SangPickle, trang chủ" className={`inline-block shrink-0 rounded-sm leading-none font-extrabold tracking-tight ${inverse ? 'text-white focus-visible:outline-accent' : 'text-primary'} ${className}`}>
            SangPickle
        </Link>
    );
}
