import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ChatMessage {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

interface ChatState {
  messages: ChatMessage[];
}

const initialState: ChatState = {
  messages: [],
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      // Add to beginning for reverse display, keep last 50
      state.messages.unshift(action.payload);
      if (state.messages.length > 50) {
        state.messages.pop();
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const { addMessage, clearMessages } = chatSlice.actions;
export default chatSlice.reducer;
