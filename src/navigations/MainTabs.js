import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import MainStack from './MainStack';
import FavouritesScreen from '../screens/FavouritesScreen';
import TipsScreen from '../screens/TipsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const favourites = useSelector(state => state.favourites.items);
  const { theme } = useSelector(state => state.theme);

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home';
          else if (route.name === 'Favourites') iconName = focused ? 'heart' : 'heart';
          else if (route.name === 'Tips') iconName = 'compass';
          else if (route.name === 'Profile') iconName = 'user';
          return <Feather name={iconName} size={size} color={color} fill={route.name === 'Favourites' && focused ? color : 'none'} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.placeholder,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBarBackground,
          borderTopWidth: 1,
          borderTopColor: theme.colors.tabBarBorder,
          height: 88,
          paddingBottom: 20,
          paddingTop: 8,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4
        },
        headerShown: false
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={MainStack} 
        options={{ 
          title: 'Explore',
          tabBarLabel: 'Explore'
        }} 
      />
      <Tab.Screen 
        name="Favourites" 
        component={FavouritesScreen} 
        options={{ 
          title: 'Favourites',
          tabBarLabel: 'Favourites',
          tabBarBadge: favourites.length > 0 ? favourites.length : null,
          tabBarBadgeStyle: {
            backgroundColor: '#FF6B6B',
            color: '#FFF',
            fontSize: 10,
            fontWeight: '600'
          }
        }}
      />
      <Tab.Screen 
        name="Tips" 
        component={TipsScreen} 
        options={{ 
          title: 'Tips & Guides',
          tabBarLabel: 'Tips'
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ 
          title: 'Profile',
          tabBarLabel: 'Profile'
        }}
      />
    </Tab.Navigator>
  );
}
