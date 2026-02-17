import { ButtonHTMLAttributes } from 'react';

import { ButtonGroup, ButtonSide } from '../../../types/Button';

import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    group: ButtonGroup;
    side: ButtonSide;
}

export const Button = ({ side, group, disabled, onClick, ...attrs }: ButtonProps) => {
    return (
        <button
            className={`${styles.btn} ${styles[`btn--${group}`]}`}
            onClick={onClick}
            {...attrs}
        >
            <span>{side === ButtonSide.LEFT ? '<' : '>'}</span>
        </button>
    );
};
