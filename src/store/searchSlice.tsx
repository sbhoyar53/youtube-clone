import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SearchState {
  cacheSearch: Record<string, string[]>;
}

const initialState: SearchState = {
  cacheSearch: {},
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    cacheSearchResult: (state, action: PayloadAction<Record<string, string[]>>) => {
      state.cacheSearch = { ...state.cacheSearch, ...action.payload };
    },
    clearSearchCache: (state) => {
      state.cacheSearch = {};
    },
  },
});

export const { cacheSearchResult, clearSearchCache } = searchSlice.actions;
export default searchSlice.reducer;
