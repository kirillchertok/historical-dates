import { Circle } from '../../components/Circle/Circle';
import { PeriodInfo } from '../../components/PeriodInfo/PeriodInfo';
import styles from './Home.module.scss';

export const Home = () => {
    return (
        <div className={styles.window}>
            <div className={styles.container}>
                <div className={styles.container__elem} />
                <div className={styles.container__elem} />
                <div className={styles.container__elem} />
                <div className={styles.container__elem} />
                <Circle items={[0, 1, 2, 3, 4, 5]} />
                <PeriodInfo />
            </div>
        </div>
    );
};
