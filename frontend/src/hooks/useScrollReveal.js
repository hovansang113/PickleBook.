import { useEffect, useRef } from 'react';

let observer;

function getObserver() {
    observer ??= new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (isIntersecting) {
                target.dataset.reveal = 'shown';
                currentObserver.unobserve(target);
            }
        });
    }, { rootMargin: '0px 0px 24px 0px' });
    return observer;
}

export default function useScrollReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        const currentObserver = getObserver();
        currentObserver.observe(element);
        return () => currentObserver.unobserve(element);
    }, []);

    return ref;
}
