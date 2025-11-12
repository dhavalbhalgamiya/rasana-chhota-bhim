import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  register: {
    loading: false,
    response: {},
    error: "",
  },
};

export const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    registerBegin: (state) => {
      state.register.loading = true;
    },
    registerSuccess: (state, action) => {
      state.register.response = action.payload;
      state.register.loading = false;
    },
    registerFailure: (state, action) => {
      state.register.error = action.payload;
      state.register.loading = false;
    },
  },
});

export default registerSlice.reducer;

export const { registerBegin, registerFailure, registerSuccess } =
  registerSlice.actions;
