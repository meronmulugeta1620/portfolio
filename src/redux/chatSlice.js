import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpen: false,
  messages: [
    {
      id: 1,
      sender: 'bot',
      text: "Hello Meron! 👋 I'm your portfolio assistant. Ask me about your skills, projects, or experience — or use the contact page to reach out!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  isTyping: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    openChat: (state) => {
      state.isOpen = true;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },
    addChatMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        sender: action.payload.sender,
        text: action.payload.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    },
    setTyping: (state, action) => {
      state.isTyping = action.payload;
    },
  },
});

export const { toggleChat, openChat, closeChat, addChatMessage, setTyping } = chatSlice.actions;
export default chatSlice.reducer;
