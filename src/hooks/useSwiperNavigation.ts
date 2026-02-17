import { RefObject, useCallback, useState } from 'react';

import type { Swiper as SwiperType } from 'swiper';

export const useSwiperNavigation = (swiperRef: RefObject<SwiperType | null>) => {
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const handleSwiperPrev = useCallback(() => {
        swiperRef.current?.slidePrev();
    }, [swiperRef]);

    const handleSwiperNext = useCallback(() => {
        swiperRef.current?.slideNext();
    }, [swiperRef]);

    const handleSlideChange = useCallback((swiper: SwiperType) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    }, []);

    const resetSwiper = useCallback(
        (eventsCount: number) => {
            if (swiperRef.current) {
                swiperRef.current.slideTo(0, 0);
            }
            setIsBeginning(true);
            setIsEnd(eventsCount <= 3);
        },
        [swiperRef]
    );

    return {
        isBeginning,
        isEnd,
        setIsBeginning,
        setIsEnd,
        handleSwiperPrev,
        handleSwiperNext,
        handleSlideChange,
        resetSwiper,
    };
};
