import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  courses: [], // stores all enrolled courses
  user:null,
};

const enrollSlice = createSlice({
  name: "enrolled",
  initialState,
  reducers: {
    addCourse: (state, action) => {
      state.courses.push(action.payload);

    },
     setUser: (state, action) => {
      state.user = action.payload; // set the user when they sign up or log in
    },
    logoutUser: (state) => {
      state.user = null;
      state.courses = [];
    }
  },
});

// Action
export const { addCourse ,logoutUser,setUser} = enrollSlice.actions;

// Reducer
export default enrollSlice.reducer;
