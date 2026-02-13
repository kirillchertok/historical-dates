import styles from './PeriodDataBlock.module.scss';

export const PeriodDataBlock = () => {
    return (
        <div className={styles.container}>
            <span className={styles.year}>2015</span>
            <span className={styles.info}>
                13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды
            </span>
        </div>
    );
};
