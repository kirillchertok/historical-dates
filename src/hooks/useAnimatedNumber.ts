import { useEffect, useRef, useState } from 'react';

export const useAnimatedNumber = (target: number, duration: number = 500) => {
    const [current, setCurrent] = useState(target);
    const rafRef = useRef<number>(null);
    const fromRef = useRef(target);

    useEffect(() => {
        const from = fromRef.current;
        const diff = target - from;

        if (diff === 0) return;

        const startTime = performance.now();

        const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            const value = Math.round(from + diff * eased);

            setCurrent(value);

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                fromRef.current = target;
            }
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            fromRef.current = current;
        };
    }, [target, duration]);

    return current;
};
