import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    activeItemIndex: 0,
};

const gallerySlice = createSlice({
    name: 'gallery',
    initialState,
    reducers: {
        setActiveItem: (state, action) => {
            state.activeItemIndex = action.payload;
        },
    }
});

export const { setActiveItem } = gallerySlice.actions;
export default gallerySlice.reducer;
