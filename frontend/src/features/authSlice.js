import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api";

const safeParseJson = (value) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
};

const storedTokenRaw = localStorage.getItem("accessToken");
const storedToken =
  storedTokenRaw && storedTokenRaw !== "undefined" ? storedTokenRaw : null;
const storedUserRaw = localStorage.getItem("userProfile");
const storedUser = storedUserRaw && storedUserRaw !== "undefined" ? storedUserRaw : null;

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const tokenData = await apiRequest({
        path: "/token/",
        method: "POST",
        body: { username, password },
      });

      const user = await apiRequest({
        path: "/users/profile",
        token: tokenData.access,
      });

      return { token: tokenData.access, user };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: storedToken || null,
    user: storedUser ? safeParseJson(storedUser) : null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userProfile");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        localStorage.setItem("accessToken", action.payload.token);
        localStorage.setItem("userProfile", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
