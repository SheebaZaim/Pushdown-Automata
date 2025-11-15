import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  states: [],
  inputAlphabet: [],
  stackAlphabet: [],
  transitions: [],
  startState: '',
  acceptStates: [],
  currentConfig: null,
  inputString: '',
};

const pdaSlice = createSlice({
  name: 'pda',
  initialState,
  reducers: {
    setInputString(state, action) {
      state.inputString = action.payload;
    },
    setStartState(state, action) {
      state.startState = action.payload;
    },
    addState(state, action) {
      state.states.push(action.payload);
    },
    addTransition(state, action) {
      state.transitions.push(action.payload);
    },
    addAcceptState(state, action) {
      if (!state.acceptStates.includes(action.payload)) {
        state.acceptStates.push(action.payload);
      }
    },
    setCurrentConfig(state, action) {
      state.currentConfig = action.payload;
    },
    reset(state) {
      state.currentConfig = null;
      state.inputString = '';
    },
  },
});

export const {
  setInputString,
  setStartState,
  addState,
  addTransition,
  addAcceptState,
  setCurrentConfig,
  reset,
} = pdaSlice.actions;
export default pdaSlice.reducer;
