import classNames from 'classnames';
import styles from './Dot.module.scss';

interface DotProps {
    index: number;
    data: number;
    setActiveIndex: (index: number) => void;
    activeIndex: number;
}

export const Dot = ({ index, data, setActiveIndex, activeIndex }: DotProps) => {
    const handleActive = () => setActiveIndex(index);
    const isActive = index === activeIndex;

    return (
        <div
            key={data}
            className={styles.dotWrapper}
            style={{ '--i': index } as React.CSSProperties}
        >
            <button
                className={classNames(styles.dot, {
                    [styles.active]: isActive,
                })}
                onClick={handleActive}
            >
                <span className={styles.number}>{data}</span>
            </button>
            {isActive && <span className={styles.name}>{data}</span>}
        </div>
    );
};
