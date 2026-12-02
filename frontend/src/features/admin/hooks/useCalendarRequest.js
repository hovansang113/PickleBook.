import { useEffect, useState } from 'react';

const loadingResult = { status: 'loading', data: [] };

export default function useCalendarRequest(load, date, courtId, status, attempt) {
    const key = `${date}:${courtId}:${status}:${attempt}`;
    const [result, setResult] = useState(loadingResult);

    useEffect(() => {
        const controller = new AbortController();
        load(date, { courtId: courtId || undefined, status: status || undefined }, controller.signal).then(
            (data) => { if (!controller.signal.aborted) setResult({ key, status: 'ready', data }); },
            () => { if (!controller.signal.aborted) setResult({ key, status: 'error', data: [] }); },
        );
        return () => controller.abort();
    }, [load, date, courtId, status, key]);

    return result.key === key ? result : loadingResult;
}
