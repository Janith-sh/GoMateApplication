import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchDestinations } from '../../services/api';

export const loadDestinations = createAsyncThunk('dest/load', async () => {
  const data = await fetchDestinations();
  return data;
});

const destinationsSlice = createSlice({
  name: 'destinations',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadDestinations.pending, state => { state.status = 'loading'; })
      .addCase(loadDestinations.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
      .addCase(loadDestinations.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message; });
  }
});

export default destinationsSlice.reducer;
