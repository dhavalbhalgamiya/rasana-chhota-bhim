import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedLanguage: "english",
  loading: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setSelectedLanguage: (state, action) => {
      state.selectedLanguage = action.payload;
    },
    showLoader: (state, action) => {
      state.loading = true;
    },
    hideLoader: (state, action) => {
      state.loading = false;
    },
  },
});

export default appSlice.reducer;

export const { setSelectedLanguage, showLoader, hideLoader } = appSlice.actions;
