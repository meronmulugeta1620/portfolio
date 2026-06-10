import { configureStore } from '@reduxjs/toolkit';
import portfolioReducer from './portfolioSlice';
import authReducer from './authSlice';
import themeReducer from './themeSlice';
import chatReducer from './chatSlice';

export const store = configureStore({
  reducer: {
    portfolio: portfolioReducer,
    auth: authReducer,
    theme: themeReducer,
    chat: chatReducer,
  },
});
