import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const loadFavourites = createAsyncThunk(
  'favourites/loadFavourites',
  async () => {
    try {
      const favourites = await AsyncStorage.getItem('favourites');
      return favourites ? JSON.parse(favourites) : [];
    } catch (error) {
      console.log('Error loading favourites:', error);
      return [];
    }
  }
);

export const saveFavourites = createAsyncThunk(
  'favourites/saveFavourites',
  async (favourites) => {
    try {
      await AsyncStorage.setItem('favourites', JSON.stringify(favourites));
      return favourites;
    } catch (error) {
      console.log('Error saving favourites:', error);
      return favourites;
    }
  }
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {
    items: []
  },
  reducers: {
    toggleFavourite(state, action) {
      const destination = action.payload;
      const existingIndex = state.items.findIndex(item => item.id === destination.id);
      
      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push(destination);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(saveFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
