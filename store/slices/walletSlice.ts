import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WalletState {
  balance: number;
}

const initialState: WalletState = {
  balance: 150, // Default starting balance
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    addFunds: (state, action: PayloadAction<number>) => {
      state.balance += action.payload;
    },
    deductFunds: (state, action: PayloadAction<number>) => {
      if (state.balance >= action.payload) {
        state.balance -= action.payload;
      }
    },
  },
});

export const { addFunds, deductFunds } = walletSlice.actions;
export default walletSlice.reducer;
