import styles from './PeriodDataBlock.module.scss';

interface PeriodDataBlockProps {
    year: number;
    description: string;
}

export const PeriodDataBlock = ({ year, description }: PeriodDataBlockProps) => {
    return (
        <div className={styles.container}>
            <span className={styles.year}>{year}</span>
            <span className={styles.info}>{description}</span>
        </div>
    );
};
