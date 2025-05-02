import { configureStore } from '@reduxjs/toolkit';
import answerReducer from './answersSlice';

const store = configureStore({
  reducer: {
    answers: answerReducer,
  },
});

export default store;
