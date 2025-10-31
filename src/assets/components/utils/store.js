import { configureStore } from "@reduxjs/toolkit";
import enrolledReducer from "./enrollSlice";
import userRedduser from './enrollSlice'

export const store = configureStore({
  reducer: {
    enrolled: enrolledReducer,
    user:userRedduser
  },
});
