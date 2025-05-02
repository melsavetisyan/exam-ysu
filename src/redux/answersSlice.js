import { createSlice } from '@reduxjs/toolkit';

const initialState = {};

const answersSlice = createSlice({
  name: 'answers',
  initialState,
  reducers: {
    updateAnswer: (state, action) => {
      const { index, value } = action.payload;
      if (value === undefined || value === null) {
        delete state[index];
      } else {
        state[index] = value;
      }
    },  
    resetAnswers: () => {
      return {};
    },  
  },
});

export const { updateAnswer, resetAnswers } = answersSlice.actions;
export default answersSlice.reducer;