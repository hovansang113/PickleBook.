import { useEffect, useState } from 'react';
import courtApi from '../api/courtApi';

export default function useCourts() {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState({ status: 'loading', courts: [] });

    useEffect(() => {
        let ignore = false;
        courtApi.getAllCourts().then(
            (courts) => {
                if (!ignore) setResult({ status: 'ready', courts });
            },
            () => {
                if (!ignore) setResult({ status: 'error', courts: [] });
            },
        );
        return () => {
            ignore = true;
        };
    }, [attempt]);

    const retry = () => {
        setResult({ status: 'loading', courts: [] });
        setAttempt((value) => value + 1);
    };

    return { ...result, retry };
}
