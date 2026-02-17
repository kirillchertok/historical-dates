import classNames from 'classnames';

import styles from './Dot.module.scss';

interface DotProps {
    index: number;
    label: string;
    dotNumber: number;
    isActive: boolean;
    totalCount: number;
    onClick: () => void;
}

export const Dot = ({ index, label, dotNumber, isActive, totalCount, onClick }: DotProps) => {
    return (
        <div
            className={styles.dotWrapper}
            style={
                {
                    '--i': index,
                    '--count': totalCount,
                } as React.CSSProperties
            }
        >
            <button
                className={classNames(styles.dot, {
                    [styles.active]: isActive,
                })}
                onClick={onClick}
            >
                <span className={styles.number}>{dotNumber}</span>
            </button>
            {isActive && <span className={styles.name}>{label}</span>}
        </div>
    );
};
