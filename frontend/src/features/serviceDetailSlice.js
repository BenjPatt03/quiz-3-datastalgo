import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api";

export const fetchServiceDetail = createAsyncThunk(
  "serviceDetail/fetch",
  async (serviceId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      return await apiRequest({
        path: `/service/${serviceId}`,
        token,
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const serviceDetailSlice = createSlice({
  name: "serviceDetail",
  initialState: {
    item: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServiceDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchServiceDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to load service details";
      });
  },
});

export default serviceDetailSlice.reducer;
