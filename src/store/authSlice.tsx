import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { JWT_TOKEN_KEY, USER_DATA_KEY } from "../utils/constants";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  role: string;
  isLoading: boolean;
  error: string | null;
}

// Initialize from localStorage
const storedToken = localStorage.getItem(JWT_TOKEN_KEY);
const storedUser = localStorage.getItem(USER_DATA_KEY);

const initialState: AuthState = {
  isAuthenticated: !!storedToken,
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken,
  role: storedUser ? JSON.parse(storedUser).role || "user" : "user",
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = (action.payload.user as User & { role?: string }).role || "user";
      state.isLoading = false;
      state.error = null;
      
      // Persist to localStorage
      localStorage.setItem(JWT_TOKEN_KEY, action.payload.token);
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(action.payload.user));
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.role = "user";
      state.error = null;
      
      // Clear localStorage
      localStorage.removeItem(JWT_TOKEN_KEY);
      localStorage.removeItem(USER_DATA_KEY);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
