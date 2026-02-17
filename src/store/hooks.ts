import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import { periodsData } from '../data/data';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const usePeriodData = () => {
    const activeIndex = useAppSelector(state => state.period.activeIndex);
    const currentPeriod = periodsData[activeIndex];
    const totalPeriods = periodsData.length;

    return {
        activeIndex,
        currentPeriod,
        totalPeriods,
    };
};
