import { createSlice } from "@reduxjs/toolkit";

interface AppState {
  isMenuOpen: boolean;
  isLoading: boolean;
}

const initialState: AppState = {
  isMenuOpen: true,
  isLoading: false,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    closeMenu: (state) => {
      state.isMenuOpen = false;
    },
    loadSpinner: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { toggleMenu, closeMenu, loadSpinner } = appSlice.actions;
export default appSlice.reducer;
