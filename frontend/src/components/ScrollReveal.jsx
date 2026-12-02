import useScrollReveal from '../hooks/useScrollReveal';

export default function ScrollReveal({ as: Element = 'div', delay = 0, ...props }) {
    const ref = useScrollReveal();

    return <Element ref={ref} data-reveal="ready" style={delay ? { '--reveal-delay': `${delay}ms` } : undefined} {...props} />;
}
