import { createSlice } from "@reduxjs/toolkit";

export const exampleSlice = createSlice({
  name: "example",
  initialState: { test: "", loading: false },

  reducers: {
    sayExSuccess: (state) => {
      state.test = "example success!";
      state.loading = false;
    },

    sayExFailure: (state) => {
      state.loading = false;
    },

    sayExRequest: (state) => {
      state.loading = true;
    },
  },
});

export const { sayExRequest, sayExFailure, sayExSuccess } =
  exampleSlice.actions;
export default exampleSlice.reducer;
