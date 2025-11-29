import { configureStore } from '@reduxjs/toolkit';
import appointmentReducer from './slices/appointmentSlice';
import bookingsReducer from './slices/bookingsSlice';
import walletReducer from './slices/walletSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    wallet: walletReducer,
    appointment: appointmentReducer,
    bookings: bookingsReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
