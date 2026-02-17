import { useCallback, useEffect, useRef, useState } from 'react';

import { FadeState } from '../types/FadeState';
import { getCircleDuration } from '../utils/getCircleDuration';

interface UseFadeTransitionProps {
    activeIndex: number;
    onTransitionMiddle?: () => void;
}

export const useFadeTransition = ({ activeIndex, onTransitionMiddle }: UseFadeTransitionProps) => {
    const prevIndexRef = useRef(activeIndex);
    const [fadeState, setFadeState] = useState<FadeState>(FadeState.VISIBLE);

    useEffect(() => {
        if (prevIndexRef.current === activeIndex) return;
        prevIndexRef.current = activeIndex;

        setFadeState(FadeState.HIDDEN);

        const duration = getCircleDuration();

        const timer = setTimeout(() => {
            onTransitionMiddle?.();
            setFadeState(FadeState.APPEARING);
        }, duration);

        return () => clearTimeout(timer);
    }, [activeIndex, onTransitionMiddle]);

    const handleAnimationEnd = useCallback(() => {
        if (fadeState === FadeState.APPEARING) {
            setFadeState(FadeState.VISIBLE);
        }
    }, [fadeState]);

    return { fadeState, handleAnimationEnd };
};
