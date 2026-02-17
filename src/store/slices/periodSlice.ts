import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { periodsData } from '../../data/data';

interface PeriodState {
    activeIndex: number;
}

const initialState: PeriodState = {
    activeIndex: 0,
};

export const periodSlice = createSlice({
    name: 'period',
    initialState,
    reducers: {
        setActiveIndex(state, action: PayloadAction<number>) {
            const index = action.payload;
            if (index >= 0 && index < periodsData.length) {
                state.activeIndex = index;
            }
        },
        goNext(state) {
            state.activeIndex = (state.activeIndex + 1) % periodsData.length;
        },
        goPrev(state) {
            state.activeIndex = (state.activeIndex - 1 + periodsData.length) % periodsData.length;
        },
    },
});

export const { setActiveIndex, goNext, goPrev } = periodSlice.actions;
export default periodSlice.reducer;
