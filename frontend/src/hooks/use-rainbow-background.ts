import { useEffect, useState } from 'react';
import { RAINBOW_MAX_INTERVAL_MS, RAINBOW_MIN_INTERVAL_MS, RAINBOW_PALETTE } from '@/theme/rainbow-background.ts';

export function useRainbowBackground(random: () => number = Math.random): string | undefined {
    const [index, setIndex] = useState(0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        if (reducedMotion) return;
        let timer: ReturnType<typeof setTimeout>;
        const schedule = () => {
            const delay = RAINBOW_MIN_INTERVAL_MS + random() * (RAINBOW_MAX_INTERVAL_MS - RAINBOW_MIN_INTERVAL_MS);
            timer = setTimeout(() => {
                setIndex((current) => (current + 1) % RAINBOW_PALETTE.length);
                schedule();
            }, delay);
        };
        schedule();
        return () => clearTimeout(timer);
    }, [reducedMotion, random]);

    return reducedMotion ? undefined : RAINBOW_PALETTE[index];
}
