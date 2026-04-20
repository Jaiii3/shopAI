import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: false,
  user: null,
  registeredUsers: [], // Mock database to store { phone, password, name }
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      // Check if user already exists
      const existing = state.registeredUsers.find(u => u.phone === action.payload.phone);
      if (!existing) {
        state.registeredUsers.push(action.payload);
      }
    },
    login: (state, action) => {
      const { phone } = action.payload;
      const user = state.registeredUsers.find(u => u.phone === phone);
      if (user) {
        state.isLoggedIn = true;
        state.user = user;
      } else {
        // We'll handle this in the UI
      }
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});

export const { registerUser, login, logout } = authSlice.actions;
export default authSlice.reducer;
