import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: localStorage.getItem('portfolio-admin-logged') === 'true',
  user: JSON.parse(localStorage.getItem('portfolio-admin-user')) || null,
  loading: false,
  loginModalOpen: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    openLoginModal: (state) => {
      state.loginModalOpen = true;
      state.error = null;
    },
    closeLoginModal: (state) => {
      state.loginModalOpen = false;
      state.loading = false;
      state.error = null;
    },
    startLogin: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isLoggedIn = true;
      state.user = action.payload;
      state.loginModalOpen = false;
      localStorage.setItem('portfolio-admin-logged', 'true');
      localStorage.setItem('portfolio-admin-user', JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem('portfolio-admin-logged');
      localStorage.removeItem('portfolio-admin-user');
    },
  },
});

export const {
  openLoginModal,
  closeLoginModal,
  startLogin,
  loginSuccess,
  loginFailure,
  logout,
} = authSlice.actions;
export default authSlice.reducer;
