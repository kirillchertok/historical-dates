import { ButtonGroup, ButtonSide } from '../../types/Button';
import { Button } from '../ui/Button/Button';
import { PeriodDataBlock } from './PeriodDataBlock/PeriodDataBlock';
import styles from './PeriodInfo.module.scss';

export const PeriodInfo = () => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.header__text}>Исторические даты</span>
            </div>
            <div className={styles.period}>
                <span className={`${styles.year} ${styles.year__start}`}>2015</span>
                <span className={`${styles.year} ${styles.year__end}`}>2022</span>
            </div>
            <div className={styles.current_preriod}>
                <span className={styles.page_number}>01/06</span>
                <div className={styles.page_number__changers}>
                    <Button
                        side={ButtonSide.LEFT}
                        group={ButtonGroup.PRIMARY}
                    />

                    <Button
                        side={ButtonSide.RIGHT}
                        group={ButtonGroup.PRIMARY}
                    />
                </div>
            </div>
            <div className={styles.period_data}>
                <div className={styles.period_data__changers}>
                    <Button
                        side={ButtonSide.LEFT}
                        group={ButtonGroup.SECONDARY}
                    />

                    <Button
                        side={ButtonSide.RIGHT}
                        group={ButtonGroup.SECONDARY}
                    />
                </div>
                {Array.from({ length: 3 }).map((_, i) => (
                    <PeriodDataBlock />
                ))}
            </div>
        </div>
    );
};
