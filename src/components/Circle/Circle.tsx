import { useState } from 'react';
import styles from './Circle.module.scss';
import { Dot } from './Dot/Dot';

interface CircleProps {
    items: number[];
}

export const Circle = ({ items }: CircleProps) => {
    const [activeIndex, setActiveIndex] = useState(0);
    return (
        <div
            className={styles.circle}
            style={
                {
                    '--count': items.length,
                    '--active': activeIndex,
                } as React.CSSProperties
            }
        >
            {items.map((data, i) => (
                <Dot
                    index={i}
                    data={data}
                    setActiveIndex={setActiveIndex}
                    activeIndex={activeIndex}
                />
            ))}
        </div>
    );
};
