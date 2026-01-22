import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api";

export const fetchUsers = createAsyncThunk(
  "usersList/fetch",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      return await apiRequest({ path: "/users", token });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const usersListSlice = createSlice({
  name: "usersList",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to load users";
      });
  },
});

export default usersListSlice.reducer;
