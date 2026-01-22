import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api";

export const fetchServices = createAsyncThunk(
  "servicesList/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await apiRequest({ path: "/services" });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const servicesListSlice = createSlice({
  name: "servicesList",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to load services";
      });
  },
});

export default servicesListSlice.reducer;
