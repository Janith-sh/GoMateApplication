import React, { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from './src/redux/store';
import AuthStack from './src/navigations/AuthStack';
import MainTabs from './src/navigations/MainTabs';
import { loginSuccess } from './src/redux/slices/authSlice';
import { loadFavourites } from './src/redux/slices/favouritesSlice';

function AppContent() {
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    // Load persisted auth and favourites on app start
    const loadPersistedData = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          store.dispatch(loginSuccess(JSON.parse(userData)));
        }
        store.dispatch(loadFavourites());
      } catch (error) {
        console.log('Error loading persisted data:', error);
      }
    };
    loadPersistedData();
  }, []);

  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
        {user ? <MainTabs /> : <AuthStack />}
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
