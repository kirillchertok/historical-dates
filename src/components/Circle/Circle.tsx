import styles from './Circle.module.scss';
import { Dot } from './Dot/Dot';
import { useAppDispatch, usePeriodData } from '../../store/hooks';
import { setActiveIndex } from '../../store/slices/periodSlice';
import { periodsData } from '../../data/data';

export const Circle = () => {
    const dispatch = useAppDispatch();
    const { activeIndex } = usePeriodData();

    return (
        <div
            className={styles.circle}
            style={
                {
                    '--count': periodsData.length,
                    '--active': activeIndex,
                } as React.CSSProperties
            }
        >
            {periodsData.map((period, i) => (
                <Dot
                    key={i}
                    index={i}
                    label={period.label}
                    dotNumber={i + 1}
                    isActive={i === activeIndex}
                    totalCount={periodsData.length}
                    onClick={() => dispatch(setActiveIndex(i))}
                />
            ))}
        </div>
    );
};
