import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  current: localStorage.getItem('portfolio-theme') || 'dark-mode',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.current = action.payload;
      localStorage.setItem('portfolio-theme', action.payload);
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
