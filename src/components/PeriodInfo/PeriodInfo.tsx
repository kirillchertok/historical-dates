import { useRef, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';

import { ButtonGroup, ButtonSide } from '../../types/Button';
import { Button } from '../ui/Button/Button';
import { PeriodDataBlock } from './PeriodDataBlock/PeriodDataBlock';
import { useAppDispatch, usePeriodData } from '../../store/hooks';
import { goNext, goPrev } from '../../store/slices/periodSlice';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { useFadeTransition } from '../../hooks/useFadeTransition';
import { useSwiperNavigation } from '../../hooks/useSwiperNavigation';
import styles from './PeriodInfo.module.scss';
import classNames from 'classnames';
import { FadeState } from '../../types/FadeState';

export const PeriodInfo = () => {
    const dispatch = useAppDispatch();
    const { activeIndex, currentPeriod, totalPeriods } = usePeriodData();

    const swiperRef = useRef<SwiperType | null>(null);

    const {
        isBeginning,
        isEnd,
        setIsBeginning,
        setIsEnd,
        handleSwiperPrev,
        handleSwiperNext,
        handleSlideChange,
        resetSwiper,
    } = useSwiperNavigation(swiperRef);

    const onTransitionMiddle = useCallback(() => {
        resetSwiper(currentPeriod.events.length);
    }, [currentPeriod.events.length, resetSwiper]);

    const { fadeState, handleAnimationEnd } = useFadeTransition({
        activeIndex,
        onTransitionMiddle,
    });

    const animatedStartYear = useAnimatedNumber(currentPeriod.startYear, 600);
    const animatedEndYear = useAnimatedNumber(currentPeriod.endYear, 600);

    const pageDisplay = String(activeIndex + 1).padStart(2, '0');
    const totalDisplay = String(totalPeriods).padStart(2, '0');

    const handleGoPrev = () => dispatch(goPrev());
    const handleGoNext = () => dispatch(goNext());

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.header__text}>Исторические даты</span>
            </div>

            <div className={styles.period}>
                <span className={`${styles.year} ${styles.year__start}`}>{animatedStartYear}</span>
                <span className={`${styles.year} ${styles.year__end}`}>{animatedEndYear}</span>
            </div>

            <div className={styles.current_preriod}>
                <span className={styles.page_number}>
                    {pageDisplay}/{totalDisplay}
                </span>
                <div className={styles.page_number__changers}>
                    <Button
                        side={ButtonSide.LEFT}
                        group={ButtonGroup.PRIMARY}
                        onClick={handleGoPrev}
                    />
                    <Button
                        side={ButtonSide.RIGHT}
                        group={ButtonGroup.PRIMARY}
                        onClick={handleGoNext}
                    />
                </div>
            </div>

            <div
                className={classNames(styles.period_data, {
                    [styles.period_data__hidden]: fadeState === FadeState.HIDDEN,
                    [styles.period_data__appearing]: fadeState === FadeState.APPEARING,
                })}
                onAnimationEnd={handleAnimationEnd}
            >
                {!isBeginning && (
                    <div className={styles.period_data__changers_left}>
                        <Button
                            side={ButtonSide.LEFT}
                            group={ButtonGroup.SECONDARY}
                            onClick={handleSwiperPrev}
                        />
                    </div>
                )}

                <Swiper
                    modules={[Navigation]}
                    spaceBetween={25}
                    slidesPerView={3}
                    onBeforeInit={(swiper: SwiperType) => {
                        swiperRef.current = swiper;
                    }}
                    onSlideChange={handleSlideChange}
                    onReachBeginning={() => setIsBeginning(true)}
                    onReachEnd={() => setIsEnd(true)}
                    className={styles.swiper}
                >
                    {currentPeriod.events.map((event, i) => (
                        <SwiperSlide key={`${activeIndex}-${i}`}>
                            <PeriodDataBlock
                                year={event.year}
                                description={event.description}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {!isEnd && (
                    <div className={styles.period_data__changers_right}>
                        <Button
                            side={ButtonSide.RIGHT}
                            group={ButtonGroup.SECONDARY}
                            onClick={handleSwiperNext}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};
