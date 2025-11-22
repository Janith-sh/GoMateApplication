import { createSlice } from '@reduxjs/toolkit';
import { Appearance } from 'react-native';

const initialState = {
  isDarkMode: Appearance.getColorScheme() === 'dark',
  theme: {
    colors: {
      primary: '#007AFF',
      background: '#FFFFFF',
      card: '#FFFFFF',
      text: '#000000',
      border: '#E1E5E9',
      notification: '#FF3B30',
      surface: '#F8F9FA',
      accent: '#34C759',
      error: '#FF3B30',
      warning: '#FF9500',
      success: '#34C759',
      placeholder: '#8E8E93',
      disabled: '#C7C7CC',
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
    },
    borderRadius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 24,
    },
    shadows: {
      small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      },
      medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      },
      large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
      },
    },
  },
};

// Light theme colors
const lightTheme = {
  colors: {
    primary: '#007AFF',
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#000000',
    border: '#E1E5E9',
    notification: '#FF3B30',
    surface: '#F8F9FA',
    accent: '#34C759',
    error: '#FF3B30',
    warning: '#FF9500',
    success: '#34C759',
    placeholder: '#8E8E93',
    disabled: '#C7C7CC',
    tabBarBackground: '#FFFFFF',
    tabBarBorder: '#E1E5E9',
    headerBackground: '#FFFFFF',
    cardBackground: '#FFFFFF',
    inputBackground: '#F2F2F7',
    buttonText: '#FFFFFF',
    secondaryText: '#666666',
  },
};

// Dark theme colors
const darkTheme = {
  colors: {
    primary: '#0A84FF',
    background: '#000000',
    card: '#1C1C1E',
    text: '#FFFFFF',
    border: '#38383A',
    notification: '#FF453A',
    surface: '#1C1C1E',
    accent: '#30D158',
    error: '#FF453A',
    warning: '#FF9F0A',
    success: '#30D158',
    placeholder: '#8E8E93',
    disabled: '#48484A',
    tabBarBackground: '#1C1C1E',
    tabBarBorder: '#38383A',
    headerBackground: '#1C1C1E',
    cardBackground: '#2C2C2E',
    inputBackground: '#2C2C2E',
    buttonText: '#FFFFFF',
    secondaryText: '#AEAEB2',
  },
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    ...initialState,
    theme: {
      ...initialState.theme,
      colors: initialState.isDarkMode ? darkTheme.colors : lightTheme.colors,
    },
  },
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      state.theme.colors = state.isDarkMode ? darkTheme.colors : lightTheme.colors;
    },
    setTheme: (state, action) => {
      state.isDarkMode = action.payload;
      state.theme.colors = action.payload ? darkTheme.colors : lightTheme.colors;
    },
    updateSystemTheme: (state, action) => {
      const systemIsDark = action.payload === 'dark';
      state.isDarkMode = systemIsDark;
      state.theme.colors = systemIsDark ? darkTheme.colors : lightTheme.colors;
    },
  },
});

export const { toggleTheme, setTheme, updateSystemTheme } = themeSlice.actions;
export default themeSlice.reducer;