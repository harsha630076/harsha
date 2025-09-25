import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import screens
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import MainTabNavigator from './src/components/MainTabNavigator';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD30d8jK7cmuOjZozNlZBAq67McyaevK5o",
  authDomain: "ipolice-65eeb.firebaseapp.com",
  databaseURL: "https://ipolice-65eeb-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "ipolice-65eeb",
  storageBucket: "ipolice-65eeb.firebasestorage.app",
  messagingSenderId: "232642608224",
  appId: "1:232642608224:web:cb42e788fc9850966f1705"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const userSession = await AsyncStorage.getItem('userSession');
      setIsLoggedIn(!!userSession);
    } catch (error) {
      console.log('Error checking login status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isLoggedIn ? "Main" : "Splash"}
        screenOptions={{
          headerShown: false,
          gestureEnabled: false
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Export database for use in other components
export { database };