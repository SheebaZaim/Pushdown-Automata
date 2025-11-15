import { configureStore } from '@reduxjs/toolkit';
import pdaReducer from './pdaSlice';

const store = configureStore({
  reducer: {
    pda: pdaReducer,
  },
});

export default store;
